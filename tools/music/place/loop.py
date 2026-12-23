#!/usr/bin/env python3
"""Place music, step 3: line a take up with its guide, cut the seamless loop, set the loudness, write the mp3.
Usage: loop.py GUIDES TAKES OUT [seed or piece=seed ...]   (default seed 7)"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, resample_poly, sosfilt, stft

SR, PAD, LUFS = 48000, .1, -16.
G, T, OUT = map(Path, sys.argv[1:4])
seed = {k: v for k, _, v in (a.rpartition('=') for a in sys.argv[4:])}
info = json.loads((G / 'info.json').read_text())


def read(f):
    sr, x = wavfile.read(f)
    return sr, x.astype(np.float64) / 32768


def onset(x, sr, hop=.005):
    _, _, Z = stft(x.mean(1), sr, nperseg=int(sr * .04), noverlap=int(sr * .04) - int(sr * hop), boundary=None)
    return np.maximum(0, np.diff(np.log(1e-3 + np.abs(Z)), axis=1)).mean(0)


def chroma(x, sr):
    f, _, Z = stft(x.mean(1), sr, nperseg=8192, noverlap=4096)
    k = (f > 110) & (f < 2000)
    c = np.zeros((12, Z.shape[1]))
    np.add.at(c, np.round(12 * np.log2(f[k] / 440)).astype(int) % 12, np.abs(Z[k]))
    return c / (np.linalg.norm(c, axis=0) + 1e-9)


def lufs(x):
    wavfile.write('/tmp/loop.wav', SR, x.astype(np.float32))
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', '/tmp/loop.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])


OUT.mkdir(parents=True, exist_ok=True)
table = {}
for k, i in info.items():
    f = T / f"{k}_s{seed.get(k, seed.get('', '7'))}.wav"
    if not f.exists():
        continue
    _, x = read(f)
    g = resample_poly(read(G / f'{k}.wav')[1], 160, 147, axis=0)    # same rate as the take, so the time grids do not drift apart
    a, b = onset(g, SR), onset(x, SR)
    n = min(len(a), len(b)) - 80
    lags = range(-40, 41)
    c = [np.corrcoef(a[40:n], b[40 + d:n + d])[0, 1] for d in lags]
    off = lags[int(np.argmax(c))] * .005 if max(c) > .12 else 0.    # no clear beat to match in the calm pieces
    ca, cb = chroma(g, SR), chroma(x, SR)
    m = np.linspace(0, 1, 200, endpoint=False)
    harm = float((ca[:, (m * ca.shape[1]).astype(int)] * cb[:, (m * cb.shape[1]).astype(int)]).sum(0).mean())
    s, L, F = int(round((i['lead'] + off) * SR)), int(round(i['loop'] * SR)), int(round(i['bar'] * SR))
    x = sosfilt(butter(2, 32, 'high', fs=SR, output='sos'), x, axis=0)
    y = x[s:s + L].copy()
    u = np.linspace(0, np.pi / 2, F)[:, None]
    y[-F:] = y[-F:] * np.cos(u) + x[s - F:s] * np.sin(u)            # the last bar melts into the bar before the start
    y *= 10 ** ((LUFS - lufs(np.concatenate([y, y]))) / 20)
    for _ in range(2):                                              # soft ceiling at -1.5 dB, then make up what it took
        y = np.where(np.abs(y) > .6, np.sign(y) * (.6 + .24 * np.tanh((np.abs(y) - .6) / .24)), y)
        y *= 10 ** (min(0, LUFS - lufs(y)) / 20)
    p = int(PAD * SR)
    wavfile.write('/tmp/loop.wav', SR, np.concatenate([y[-p:], y, y[:p]]).astype(np.float32))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/loop.wav', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '96k',
                    '-joint_stereo', '1', str(OUT / f'{k}.mp3')], check=True)
    r = [20 * np.log10(np.sqrt((q ** 2).mean()) + 1e-9) for q in np.array_split(y, round(i['loop'] / i['bar']))]
    seam = np.abs(np.diff(np.concatenate([y[-2000:], y[:2000]]).mean(1)))
    table[k] = dict(len=round(L / SR, 4), bar=round(i['bar'], 4))
    print(f"{k:10} offset {off * 1000:+4.0f} ms (match {max(c):.2f})  harmony {harm:.2f}  bars {min(r):.0f}..{max(r):.0f} dB  "
          f"seam step {seam[1999] / (seam.max() + 1e-9):.2f}  peak {np.abs(y).max():.2f}  {(OUT / f'{k}.mp3').stat().st_size // 1000} KB", flush=True)
(OUT / 'loops.json').write_text(json.dumps(table))
