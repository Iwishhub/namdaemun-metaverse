#!/usr/bin/env python3
"""'다시봄' dance arrangement: 136 bpm, 24 bars (0-7 verse, 8-15 chorus, 16-23 last chorus a whole tone up, 23 = final pose).

Acoustic parts are sampled instruments (FluidR3 GM soundfont, MIT licence) played by fluidsynth; kick, sub bass,
synth lead, pads and effects are synthesised here. Every part is its own stem, mixed at the end.
Needs: apt fluidsynth fluid-soundfont-gm ffmpeg, pip numpy scipy mido.   Usage: make.py OUTDIR
"""
import os, subprocess, sys, warnings
import mido, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt
from scipy.ndimage import maximum_filter1d, uniform_filter1d

OUT = sys.argv[1]; os.makedirs(OUT + '/stems', exist_ok=True)
SR = 44100; BPM = 136; BEAT = 60 / BPM; S16 = BEAT / 4; BAR = BEAT * 4; BARS = 24
N = int((BARS * BAR + 1.9) * SR)
SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
rng = np.random.default_rng(136)
warnings.filterwarnings('ignore', message='Chunk')

# ---------- composition (written in D; bars 16-23 are played two semitones higher) ----------
# chord: (bass note, voicing) ; a bar holds [(start step, length, chord)]
D9 = (38, [66, 69, 73, 76]); D = (38, [62, 66, 69, 74]); A_C = (37, [64, 69, 73, 76]); A = (33, [64, 69, 73, 76])
Bm7 = (35, [62, 66, 69, 74]); Gmaj = (31, [62, 66, 71, 74]); Em7 = (40, [62, 67, 71, 74]); Asus = (33, [62, 67, 69, 74])
A7 = (33, [61, 67, 69, 76]); Fsm = (30, [61, 64, 69, 73]); Fsm_B = (35, [62, 66, 69, 73])
Bsus = (35, [64, 66, 69, 76]); B7 = (35, [63, 66, 69, 75]); Bb = (34, [62, 65, 70, 74]); C = (36, [64, 67, 72, 76])
F16 = lambda c: [(0, 16, c)]
H = lambda a, b: [(0, 8, a), (8, 8, b)]
CH = [F16(D9), F16(A_C), F16(Bm7), F16(Gmaj), F16(D9), F16(A_C), F16(Em7), H(Asus, A7),
      F16(Gmaj), F16(A), F16(Fsm), H(Bm7, Fsm_B), F16(Em7), F16(A7), F16(D), H(Bsus, B7),
      F16(Gmaj), F16(A), F16(Fsm), H(Bm7, Fsm_B), F16(Em7), F16(A7), H(Bb, C), F16(D)]
# melody: written in the range a singer can reach; the band-only version plays it, and the sung version uses it as a guide
def ln(steps, notes, end): return [(s, n, e - s) for s, n, e in zip(steps, notes, [*steps[1:], end])]
P7, P6, P5, HOOK = (2, 4, 6, 7, 8, 10, 12), (2, 4, 6, 8, 10, 12), (0, 2, 4, 6, 8), (0, 2, 3, 8, 10, 11)
MEL = [[], [], [], [],                  # bars 0-3: the band alone, a riff on the hook's rhythm (RIFF)
       ln(P7, (69, 74, 74, 73, 71, 73, 74), 16), ln(P6, (73, 74, 76, 74, 73, 69), 16),
       ln(P6, (71, 71, 74, 76, 74, 76), 16), ln((0, 2, 4, 8), (74, 76, 76, 81), 12),
       ln(HOOK, (69, 71, 74, 71, 74, 76), 15), ln(P5, (76, 74, 73, 71, 73), 14),
       ln(HOOK, (69, 71, 73, 71, 73, 76), 15), ln(P5, (78, 76, 74, 73, 74), 14),
       ln((0, 2, 4, 6, 8, 10, 12), (71, 71, 74, 74, 76, 74, 71), 15), ln((0, 2, 4, 6, 8, 10), (73, 76, 76, 74, 73, 76), 15),
       ln(HOOK, (74, 76, 78, 76, 74, 78), 15), ln(P5, (76, 76, 75, 76, 78), 12),
       ln(HOOK, (69, 71, 74, 71, 74, 76), 15), ln(P5, (76, 74, 73, 71, 73), 14),
       ln(HOOK, (69, 71, 73, 71, 73, 76), 15), ln(P5, (78, 76, 74, 73, 74), 14),
       ln((0, 2, 4, 6, 8, 10, 12), (71, 71, 74, 74, 76, 74, 71), 15), ln((0, 2, 4, 6, 8, 10, 12), (73, 73, 76, 76, 74, 76, 78), 16),
       ln((0, 2, 3, 8, 12), (74, 76, 77, 76, 79), 16), [(0, 78, 14)]]
RIFF = [[(0, 81, 2), (2, 83, 1), (3, 86, 4), (8, 83, 2), (10, 86, 1), (11, 88, 4)], [(0, 88, 2), (2, 86, 2), (4, 85, 2), (6, 83, 2), (8, 85, 5)],
        [(0, 81, 2), (2, 83, 1), (3, 86, 4), (8, 83, 2), (10, 86, 1), (11, 90, 4)], [(0, 88, 2), (2, 86, 2), (4, 83, 2), (6, 81, 2), (8, 83, 4)]]
# answering line for strings (verse 2nd half, choruses): fills the gaps the melody leaves
CTR_V = [[(0, 66, 8), (8, 69, 8)], [(0, 69, 6), (6, 73, 2), (8, 76, 8)], [(0, 71, 8), (8, 74, 8)], [(0, 74, 8), (8, 73, 4)]]
CTR_C = [[(0, 74, 6), (6, 76, 2), (8, 78, 8)], [(0, 76, 8), (8, 73, 2), (10, 74, 2), (12, 76, 4)],
         [(0, 73, 6), (6, 74, 2), (8, 76, 8)], [(0, 74, 6), (6, 73, 2), (8, 73, 4), (12, 71, 4)],
         [(0, 71, 8), (8, 74, 4), (12, 76, 4)], [(0, 73, 8), (8, 76, 4), (12, 79, 4)],
         [(0, 78, 8), (8, 76, 4), (12, 74, 4)], [(0, 76, 8), (8, 75, 4)]]
tr = lambda b: 2 if b >= 16 else 0
chorus = lambda b: b >= 8
LAST = 23; BREAK = (7, 15)          # bars whose 4th beat drops out before the chorus lands
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
T = lambda b, s: b * BAR + s * S16 + (S16 * .10 if s % 2 == 1 else 0)   # a light swing on the off 16ths

# ---------- sampled parts through fluidsynth ----------
def sampled(name, prog, notes, bank_drum=False, gain=.6):
    """notes: (time s, length s, midi, velocity)"""
    mid = mido.MidiFile(ticks_per_beat=960); tk = mido.MidiTrack(); mid.tracks.append(tk)
    tk.append(mido.MetaMessage('set_tempo', tempo=500000))      # 120 bpm: 1 s = 1920 ticks
    ch = 9 if bank_drum else 0
    ev = [(0, 0, mido.Message('program_change', channel=ch, program=prog))]
    for t, d, m, v in notes:
        t = max(0, t); v = int(np.clip(v, 1, 127))
        ev += [(t, 2, mido.Message('note_on', channel=ch, note=int(m), velocity=v)),
               (t + d, 1, mido.Message('note_off', channel=ch, note=int(m), velocity=0))]
    ev.sort(key=lambda e: (round(e[0] * 1920), e[1])); last = 0
    for t, _, msg in ev:
        k = round(t * 1920); tk.append(msg.copy(time=k - last)); last = k
    p = f'{OUT}/stems/{name}'; mid.save(p + '.mid')
    subprocess.run(['fluidsynth', '-ni', '-q', '-g', str(gain), '-r', str(SR), '-R', '0', '-C', '0', '-O', 'float',
                    '-T', 'wav', '-F', p + '.wav', SF2, p + '.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    _, x = wavfile.read(p + '.wav'); x = x.astype(np.float64); os.remove(p + '.wav')
    y = np.zeros((N, 2)); n = min(N, len(x)); y[:n] = x[:n]; return y

hum = lambda v, w=6: v + rng.integers(-w, w + 1)
late = lambda w=.004: abs(rng.normal(0, w))
def chord_at(b, s):
    for a, l, c in CH[b]:
        if a <= s < a + l: return [c[0] + tr(b), [n + tr(b) for n in c[1]]]

def piano():
    o = []
    for b in range(BARS):
        if b == LAST: hits = [(0, 15, 112)]
        elif b in BREAK: hits = [(0, 3, 92), (4, 2, 92), (6, 2, 96), (8, 4, 108)]
        elif chorus(b): hits = [(0, 2, 104), (3, 2, 96), (6, 2, 100), (10, 2, 98), (12, 1, 88), (14, 2, 98)]
        else: hits = [(0, 3, 82), (3, 2, 74), (6, 3, 80), (11, 2, 76), (14, 2, 74)]
        for s, l, v in hits:
            bs, vo = chord_at(b, s)
            for i, m in enumerate(vo + ([vo[1] + 12] if chorus(b) else [])):
                o.append((T(b, s) + i * .003, l * S16 * .9, m, hum(v)))
            if s in (0, 8): o.append((T(b, s), l * S16, bs + 12, hum(v - 6)))
    return o

def guitar(side):                      # two takes, left and right, with different ghost strokes
    o = []
    for b in range(8 if side else 0, BARS):
        if b == LAST: hits = [(0, 14, 100)]
        else:
            pat = '1.01.01.1.01.010' if not side else '.01.01.01.1.01.1'
            hits = [(i, 1.3 if c == '1' else .5, (92 if chorus(b) else 78) if c == '1' else 46) for i, c in enumerate(pat) if c != '.']
            if b in BREAK: hits = [h for h in hits if h[0] < 12]
        for s, l, v in hits:
            _, vo = chord_at(b, s); vs = vo[1:] if not side else [vo[2], vo[3], vo[1] + 12]
            for i, m in enumerate(vs): o.append((T(b, s) + i * .006 + late(), l * S16, m, hum(v)))
    return o

def bass():
    o = []
    for b in range(BARS):
        if b == LAST: o.append((T(b, 0), 14 * S16, 28 + 12, 118)); continue
        nxt = CH[b + 1][0][2][0] + tr(b + 1)
        pat = ([(0, 0, 2), (3, 12, 1), (4, 0, 1), (6, 12, 2), (8, 0, 2), (10, 12, 1), (11, 7, 1), (12, 0, 1), (14, 12, 1)] if chorus(b)
               else [(0, 0, 3), (3, 0, 2), (6, 12, 2), (8, 0, 2), (11, 12, 1), (12, 7, 2)])
        for s, iv, l in pat:
            if b in BREAK and s >= 12: continue
            r = chord_at(b, s)[0]; r += 12 if r < 31 else 0
            o.append((T(b, s), l * S16 * .92, r + iv, hum(112 if s % 4 == 0 else 98)))
        if b not in BREAK:             # a step into the next chord's root
            n2 = nxt + (12 if nxt < 31 else 0); o.append((T(b, 15), S16 * .9, n2 - 1 if b % 2 else n2 + 2, hum(94)))
    return o

def strings(low=False):
    o = []
    for b in range(4, BARS):
        if b == LAST:
            for m in ([64, 71, 76, 80, 88] if not low else [40, 52, 59]): o.append((T(b, 0), BAR * .95, m, 112))
            continue
        if low:
            for s, l, c in CH[b]:
                if b >= 8: o += [(T(b, s), l * S16 * .98, c[1][k] + tr(b) - 12 * (k > 1), 84) for k in (0, 2)]
            continue
        if b < 8: line = CTR_V[b - 4]
        elif b == 22: line = [(0, 77, 4), (4, 74, 4), (8, 79, 4), (12, 76, 4)]
        else: line = CTR_C[(b - 8) % 8]
        for s, m, l in line:
            v = 84 if b < 8 else 104
            o.append((T(b, s), l * S16 * 1.02, m + tr(b), v))
            if b >= 16: o.append((T(b, s), l * S16 * 1.02, m + 12 + tr(b), v - 8))
        if b in (11, 19, 21):          # run up into the next phrase
            sc = [66, 67, 69, 71, 73, 74, 76, 78]
            o += [(T(b, 8 + i), S16 * 1.1, m + 12 + tr(b), 88 + i * 3) for i, m in enumerate(sc)]
    return o

def brass():
    o = []
    for b in range(7, BARS):
        if b == LAST: hits = [(0, 12, 120)]
        elif b in BREAK: hits = [(4, 1, 92), (6, 1, 98), (8, 3.5, 116)]
        elif b == 22: hits = [(0, 3, 112), (4, 1, 100), (6, 1.5, 106), (8, 3, 114), (12, 1, 106), (14, 1.6, 116)]
        elif b < 16: hits = [] if b % 2 == 0 else [(12, 1, 104), (14, 1.6, 110)]          # answers the voice, never over it
        else: hits = [(0, 1.5, 112)] if b % 2 == 0 else [(11, .8, 100), (12, 1, 108), (14, 1.6, 114)]
        for s, l, v in hits:
            _, vo = chord_at(b, s)
            for m in vo[1:] + [vo[0]]: o.append((T(b, s) + late(.003), l * S16, m, hum(v, 4)))
    return o

def choir():
    o = []
    for b in range(8, BARS):
        for s, l, c in CH[b]:
            if b in BREAK and s == 8: l = 4
            o += [(T(b, s), l * S16 * .98, m + tr(b), 100) for m in c[1]]
    return o

def bells():
    o = []
    for b in range(BARS):
        if b == LAST: o += [(T(b, i), BEAT * 2, m, 96) for i, m in enumerate([76, 80, 83, 88, 92, 95])]; continue
        if b in BREAK or b < 16: continue
        seq = range(0, 16, 2) if b < 16 else range(16)
        for i, s in enumerate(seq):
            _, vo = chord_at(b, s); p = vo + [vo[1] + 12]
            o.append((T(b, s), BEAT, p[[0, 2, 1, 3, 2, 4, 3, 1][i % 8]] + 12, hum(70 if b < 8 else 80)))
    return o

def percussion():                      # live kit and hand percussion on top of the electronic drums
    o = []; h = lambda b, s, m, v: o.append((T(b, s) + late(.002), .12, m, hum(v, 5)))
    for b in range(BARS):
        if b in (0, 8, 16, LAST): h(b, 0, 49, 116)
        if b in (12, 20): h(b, 0, 57, 100)
        if b == LAST: continue
        for s in range(16):
            if b in BREAK and s >= 12: break
            if s in (4, 12): h(b, s, 38, 112)
            if b in (4, 5) and s % 4 != 2 and s not in (4, 12): continue      # the band steps back when the voice comes in
            if b >= 2 and s in (7, 9, 15): h(b, s, 38, 34)                     # ghost notes
            h(b, s, 42, 84 if s % 4 == 0 else 60 if s % 2 == 0 else 44) if s % 4 != 2 else h(b, s, 46, 92 if chorus(b) else 74)
            if chorus(b): h(b, s, 54, 80 if s % 4 == 2 else 46)                 # tambourine
            if b >= 4 and s in (0, 3, 6, 10, 13): h(b, s, [63, 64, 62, 64, 63][(0, 3, 6, 10, 13).index(s)], 72)   # congas
        if b in (3, 11, 19): [h(b, s, m, v) for s, m, v in ((12, 50, 104), (13, 50, 96), (14, 47, 106), (15, 43, 112))]
        if b == 22: [h(b, s, m, 90 + s) for s, m in zip(range(8, 16), (50, 50, 48, 48, 47, 47, 43, 41))]
        if b in BREAK: [h(b, s, 38, 58 + s * 4) for s in range(4, 12)]; [h(b, s, m, 120) for s, m in ((13, 50), (14, 47), (15, 43))]
    return o

# ---------- synthesised parts ----------
def filt(x, kind, f, order=2): return sosfilt(butter(order, f, kind, fs=SR, output='sos'), x, axis=0)
def saw(f, n, ph=0.):
    dt = f / SR; p = (ph + np.arange(n) * dt) % 1; y = 2 * p - 1       # band-limited with polyBLEP
    a = p < dt; t = p[a] / dt; y[a] -= t + t - t * t - 1
    a = p > 1 - dt; t = (p[a] - 1) / dt; y[a] -= t * t + t + t + 1
    return y
def env(n, a, r, hold):
    t = np.arange(n) / SR; e = np.minimum(1, t / a); k = t > hold; e[k] *= np.exp(-(t[k] - hold) / r); return e
def put(buf, t, y):
    i = int(t * SR); m = min(len(y), N - i)
    if m > 0: buf[i:i + m] += y[:m] if y.ndim == 2 else y[:m, None]
def super_(m, d, det, voices=7, rel=.08, atk=.004):
    n = int((d + rel * 5) * SR); y = np.zeros((n, 2)); f = hz(m)
    for i in range(voices):
        k = (i - (voices - 1) / 2) / ((voices - 1) / 2); g = 1 if i == voices // 2 else .62
        x = saw(f * 2 ** (det * k / 1200), n, rng.random()) * g; pan = .5 + .42 * k * (1 if i % 2 else -1)
        y += np.c_[x * np.cos(pan * np.pi / 2), x * np.sin(pan * np.pi / 2)]
    return y * env(n, atk, rel, d)[:, None] / voices ** .5

def kick_hit():
    n = int(.34 * SR); t = np.arange(n) / SR; ph = 2 * np.pi * (48 * t + (175 - 48) * .030 * (1 - np.exp(-t / .030)))
    click = filt(rng.normal(size=n), 'high', 2500) * np.exp(-t / .004) * .22
    return np.tanh(1.7 * np.sin(ph) * np.exp(-t / .135)) + click
def clap_hit():
    n = int(.3 * SR); t = np.arange(n) / SR; e = np.exp(-t / .075) * .6
    for d in (0, .010, .021): e += (t >= d) * np.exp(-np.maximum(0, t - d) / .005)
    x = np.c_[rng.normal(size=n), rng.normal(size=n)]; return filt(filt(x, 'high', 900), 'low', 7500) * e[:, None] * .3
def crowd_clap():                      # fourteen people clapping, each a little early or late, spread left to right
    n = int(.22 * SR); t = np.arange(n) / SR; y = np.zeros((n, 2))
    for _ in range(14):
        c = rng.uniform(900, 2300); d = int(abs(rng.normal(0, .009)) * SR); p = rng.uniform(.05, .95)
        v = filt(rng.normal(size=n), 'bandpass', (c * .7, c * 1.5)) * np.exp(-t / rng.uniform(.012, .03)); v = np.r_[np.zeros(d), v[:n - d]]
        y += np.c_[v * np.cos(p * np.pi / 2), v * np.sin(p * np.pi / 2)] * rng.uniform(.5, 1)
    return y

def drums_e():
    K = np.zeros((N, 2)); Cx = np.zeros((N, 2)); kt = []
    for b in range(BARS):
        for q in range(4):
            if (b == LAST and q) or (b in BREAK and q == 3): continue
            put(K, b * BAR + q * BEAT, kick_hit()); kt.append(b * BAR + q * BEAT)
            if q % 2: put(Cx, b * BAR + q * BEAT, clap_hit())
        if chorus(b) and b % 4 == 3 and b not in BREAK and b != LAST: put(K, T(b, 14), kick_hit() * .7)
    put(Cx, LAST * BAR, clap_hit() * 1.2)
    return K, Cx, kt

def sub():
    y = np.zeros((N, 2))
    for t, d, m, v in bass():
        n = int((d + .05) * SR); f = hz(m if m < 43 else m - 12); a = np.arange(n) / SR
        put(y, t, (np.sin(2 * np.pi * f * a) + .25 * np.sin(4 * np.pi * f * a)) * env(n, .004, .012, d - .01))
    return y
def synth_bass():
    y = np.zeros((N, 2))
    for t, d, m, v in bass():
        n = int((d + .1) * SR); a = np.arange(n) / SR; x = saw(hz(m), n) + .6 * saw(hz(m) * 1.004, n, .3)
        w = np.exp(-a / .07); x = filt(x, 'low', 420) * (1 - w) + filt(x, 'low', 2300) * w
        put(y, t, np.tanh(x * 1.2) * env(n, .003, .02, d) * v / 127)
    return y

def lead_notes():
    for b in range(BARS):
        for s, m, l in MEL[b]: yield b, s, m + tr(b), l
def harmony(b, s, m):                  # closest chord tone at least a third below the tune
    vo = chord_at(b, s)[1]; c = [n + 12 * k for n in vo for k in (-1, 0, 1) if 3 <= m - n - 12 * k <= 9]; return max(c) if c else m - 12
def lead():
    A_, H_ = np.zeros((N, 2)), np.zeros((N, 2))
    for b, s, m, l in lead_notes():
        d = l * S16 * .93; t = T(b, s)
        if chorus(b):
            put(A_, t, filt(super_(m, d, 9, 3), 'low', 6000) + .4 * filt(super_(m + 12, d, 13), 'low', 7000))
            put(H_, t, filt(super_(harmony(b, s, m), d, 15), 'low', 5200))
        else:                          # verse: a round, singing lead with vibrato on held notes
            n = int((d + .3) * SR); a = np.arange(n) / SR; vib = 1 + .006 * np.sin(2 * np.pi * 5.6 * a) * np.clip((a - .16) / .15, 0, 1)
            ph = np.cumsum(hz(m) * vib) / SR; x = np.tanh(2.2 * np.sin(2 * np.pi * ph)) + .5 * (2 * (ph % 1) - 1) + .25 * np.sin(4 * np.pi * ph)
            put(A_, t, filt(x, 'low', 3600) * env(n, .006, .06, d) * .8)
            if b >= 4: h = harmony(b, s, m); ph = hz(h) * a; put(H_, t, filt(np.tanh(2 * np.sin(2 * np.pi * ph)), 'low', 2400) * env(n, .01, .06, d) * .7)
    return A_, H_
def riff():
    y = np.zeros((N, 2))
    for b in range(4):
        for s, m, l in RIFF[b]: put(y, T(b, s), filt(super_(m, l * S16 * .85, 14, rel=.05), 'low', 6500) + .7 * super_(m - 12, l * S16 * .85, 10, 5, .05))
    return y
def pads():
    y = np.zeros((N, 2))
    for b in range(BARS):
        for s, l, c in CH[b]:
            if b in BREAK and s == 8: l = 4
            for m in c[1]: put(y, T(b, s), super_(m + tr(b), l * S16, 22, 5, .10 if b != LAST else .5, .02))
    lo, hi = filt(y, 'low', 1500), filt(y, 'low', 5200); g = np.zeros(N); i = int(8 * BAR * SR); g[:i] = np.linspace(0, .45, i) ** 2; g[i:] = 1
    return filt(lo * (1 - g[:, None]) + hi * g[:, None], 'high', 220)
def fx():
    y = np.zeros((N, 2)); a = np.arange(int(BAR * SR)) / (BAR * SR); n = len(a)
    for b in (*BREAK, 22):             # risers into the choruses and the last pose
        x = np.c_[rng.normal(size=n), rng.normal(size=n)]; r = np.zeros_like(x); bands = np.geomspace(500, 9000, 9)
        for i, f in enumerate(bands): r += filt(x, 'bandpass', (f * .8, min(f * 1.25, 20000))) * np.exp(-((a * 8 - i) / 1.1) ** 2)[:, None]
        put(y, b * BAR, r * (a ** 1.6)[:, None] * .5)
        f = 220 * 2 ** (a * 2 + .0); put(y, b * BAR, filt(2 * ((np.cumsum(f) / SR) % 1) - 1, 'high', 300) * a ** 2 * .16)
    for b in (8, 16, LAST):            # impact
        m = int(1.1 * SR); t = np.arange(m) / SR; put(y, b * BAR, np.sin(2 * np.pi * (38 * t + 60 * .06 * (1 - np.exp(-t / .06)))) * np.exp(-t / .3) * .55)
        put(y, b * BAR, filt(np.c_[rng.normal(size=m), rng.normal(size=m)], 'high', 3500) * np.exp(-t / .35)[:, None] * .16)
    return y
def crowd():                           # the audience claps along where the chorus answers itself (no voices: synthetic shouts sounded like quacking)
    y = np.zeros((N, 2))
    for b in BREAK: [put(y, T(b, s), crowd_clap()) for s in (12, 14)]
    for b in range(8, LAST):
        if b % 2 and b not in BREAK: [put(y, T(b, s), crowd_clap()) for s in ((4, 6, 12, 14) if b >= 16 else (12, 14))]
    put(y, LAST * BAR, crowd_clap() * 1.2); return y

# ---------- mix ----------
def room(sec, pre, seed):
    r = np.random.default_rng(seed); n = int(sec * SR); t = np.arange(n) / SR; x = r.normal(size=(n, 2)) * np.exp(-t * 6.9 / sec)[:, None]
    x = filt(filt(x, 'high', 260), 'low', 7000); x /= np.sqrt((x ** 2).sum(0)); return np.r_[np.zeros((int(pre * SR), 2)), x]
def wet(x, ir): return np.stack([fftconvolve(x[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
def width(x, w): m = x.mean(1, keepdims=True); return m + (x - m) * w
def pan(x, p): m = x.mean(1); return np.c_[m * np.cos((p + 1) * np.pi / 4), m * np.sin((p + 1) * np.pi / 4)] * 1.41
def rms(x): a = np.abs(x).max(1); k = a > a.max() * .02; return np.sqrt((x[k] ** 2).mean()) + 1e-9

def build():
    K, Cl, kt = drums_e(); L, Hm = lead()
    # name: (audio, level dB relative to a common loudness, high-pass, how hard it ducks under the kick, reverb send)
    P = {
     'kick': (K, -10.5, 28, 0, 0), 'clap': (Cl, -17, 500, 0, .16),
     'percussion': (sampled('percussion', 0, percussion(), True), -14.5, 90, .1, .07),
     'sub': (sub(), -15.5, 30, .85, 0), 'synth_bass': (synth_bass(), -17.5, 70, .6, 0),
     'bass_guitar': (sampled('bass_guitar', 36, bass()), -17.5, 80, .45, 0),
     'piano': (width(sampled('piano', 1, piano()), 1.3), -18, 190, .35, .10),
     'guitar_L': (pan(sampled('guitar_L', 27, guitar(0)), -.8), -21.5, 260, .25, .08),
     'guitar_R': (pan(sampled('guitar_R', 28, guitar(1)), .8), -17.5, 260, .25, .08),
     'strings': (width(sampled('strings', 48, strings()), 1.3), -19, 300, .3, .22),
     'strings_low': (sampled('strings_low', 48, strings(True)), -24, 180, .5, .15),
     'brass': (sampled('brass', 61, brass()), -18.5, 220, .2, .14),
     'choir': (width(sampled('choir', 52, choir()), 1.4), -23, 280, .5, .3),
     'bells': (width(sampled('bells', 11, bells()), 1.3), -23, 500, .3, .28),
     'riff': (riff(), -15, 260, .3, .2), 'pads': (pads(), -22.5, 220, .8, .15),
     'lead': (L, -14, 260, .2, .15), 'harmony': (width(Hm, 1.4), -20, 300, .3, .2),
     'crowd': (crowd(), -19, 500, 0, .2), 'fx': (fx(), -20, 28, .2, .15)}
    duck = np.zeros(N)
    for t in kt:
        i = int(t * SR); m = min(N - i, int(BEAT * .8 * SR)); x = np.arange(m) / m; duck[i:i + m] = np.minimum(1, x * 60) * (1 - x) ** 1.6
    ir = room(1.5, .018, 5); mix = np.zeros((N, 2)); send = np.zeros((N, 2)); stems = {}
    # verse levels per part (dB): the tune steps back into the band, the band stays light, so the choruses open up
    V = {'lead': -5.5, 'harmony': -7, 'kick': -2, 'sub': -1.5, 'piano': 3, 'strings': 4, 'bells': 5, 'guitar_L': 2, 'guitar_R': 2, 'pads': 1, 'percussion': 1, 'clap': 2}
    vs = 1 / (1 + np.exp(np.clip((np.arange(N) / SR - 8 * BAR + .03) / .008, -60, 60))); lift = 10 ** (-2.2 * vs / 20)
    for k, (x, db, hp, dk, rv) in P.items():
        x = x * 10 ** (V.get(k, 0) * vs / 20)[:, None]
        x = filt(x / rms(x) * 10 ** (db / 20), 'high', hp) * (1 - dk * duck)[:, None]
        if k == 'lead':                # dotted-eighth echo, crossing sides
            d = int(3 * S16 * SR); e = np.zeros_like(x); e[d:] += filt(x[:-d], 'high', 500)[:, ::-1] * .22; e[2 * d:] += filt(x[:-2 * d], 'high', 700) * .11; x = x + e
        stems[k] = x; mix += x; send += x * rv
    mix += wet(send, ir) * 1.0
    return mix * lift[:, None], stems

def master(x, drive_db):
    x = filt(x, 'high', 28); lo = filt(x, 'low', 130); x = x - lo + lo.mean(1, keepdims=True)       # mono lows
    x = x + .22 * filt(x, 'high', 7000, 1)                                                         # air
    e = np.sqrt(uniform_filter1d((x ** 2).mean(1), int(.03 * SR))); th = np.percentile(e, 60); g = np.minimum(1, (th / (e + 1e-9))) ** .35   # glue
    x = x * uniform_filter1d(g, int(.02 * SR))[:, None]; x = x / np.abs(x).max() * 10 ** (drive_db / 20)
    x = np.tanh(x * .8) / .8; p = maximum_filter1d(np.abs(x).max(1), int(.006 * SR)); g = np.minimum(1, .84 / p); x = x * uniform_filter1d(g, int(.006 * SR))[:, None]
    f = int(.7 * SR); x[-f:] *= (np.linspace(1, 0, f) ** 1.5)[:, None]; return np.clip(x, -.89, .89)

if __name__ == '__main__':
    mix, stems = build(); y = master(mix, float(os.environ.get('DRIVE', 4.5)))
    for k, s in stems.items(): np.save(f'{OUT}/stems/{k}.npy', s.astype(np.float32))
    wavfile.write(OUT + '/song.wav', SR, (y * 32767).astype(np.int16)); np.save(OUT + '/mix.npy', mix.astype(np.float32))
