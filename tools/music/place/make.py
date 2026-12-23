#!/usr/bin/env python3
"""Place music, step 1: the score. Four eras (1897, 1950, 1970, now), three moods each:

calm  the gate, the wall, rest spots: slow, long notes, no drums
lane  alleys and food streets: the market tune, light percussion
busy  the middle of the market: everything

Writes one guide per piece with sampled instruments (FluidR3 GM soundfont, MIT, through fluidsynth). play.py has them
performed, loop.py cuts the seamless loops. No existing song is quoted; the shared motif is low 5, 1, 2, 5, 3.
Usage: make.py OUTDIR   (needs fluidsynth, fluid-soundfont-gm, ffmpeg, numpy, scipy, mido)
"""
import json, random, re, subprocess, sys, warnings
from pathlib import Path
import mido, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

warnings.simplefilter('ignore', wavfile.WavFileWarning)
SR, SF = 44100, '/usr/share/sounds/sf2/FluidR3_GM.sf2'
NAMES = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def midi(s):
    m = re.fullmatch(r'([A-G])([#b]?)(\d)', s)
    return NAMES[m[1]] + {'#': 1, 'b': -1, '': 0}[m[2]] + 12 * (int(m[3]) + 1)


def line(bars, n, vel=80, legato=.95, accent=8):
    """Bars of n tokens: a note, '-' to hold it, '.' for silence. Gives (step, note, steps, velocity)."""
    toks = []
    for b in bars:
        t = b.split()
        assert len(t) == n, (len(t), b)
        toks += t
    out = []
    for i, t in enumerate(toks):
        if t in '-.':
            continue
        k = i + 1
        while k < len(toks) and toks[k] == '-':
            k += 1
        out.append((i, midi(t), (k - i) * legato, vel + (accent if i % n == 0 else 0)))
    return out


def chords(prog, n, vel, steps=None, legato=.98):
    """One chord a bar; steps lists the positions inside the bar to strike (all of it held by default)."""
    out = []
    for b, c in enumerate(prog):
        at = steps or [0]
        for i, s in enumerate(at):
            end = at[i + 1] if i + 1 < len(at) else n
            out += [(b * n + s, midi(x), (end - s) * legato, vel - (6 if i else 0)) for x in c.split()]
    return out


def arp(prog, n, vel, pattern):
    """Broken chord: pattern is a list of (step, index of the chord tone, octave shift)."""
    return [(b * n + s, midi(c.split()[k % len(c.split())]) + 12 * o, 2.5, vel) for b, c in enumerate(prog)
            for s, k, o in pattern if not (b % 4 == 3 and s > n * .7)]


def drums(pat, bars, n, fill=None):
    """pat: {drum note: 'x..o' with n characters}, x loud, o soft; fill replaces the last bar of every four."""
    out = []
    for b in range(bars):
        for k, p in (fill if fill and b % 4 == 3 else pat).items():
            out += [(b * n + i, k, .5, {'x': 92, 'o': 58, '-': 36}[c]) for i, c in enumerate(p) if c != '.']
    return out


def render(parts, step, bars, n, seed, swing=0.):
    """parts: (program or 'drum', notes, gain, pan -1..1, vibrato 0..1). Three passes, so the middle one wraps cleanly."""
    L = bars * n * step
    rnd = random.Random(seed)
    mid = mido.MidiFile(ticks_per_beat=960)
    tk = lambda s: max(0, int(round(s * 1920)))                      # 120 bpm: 1 s = 1920 ticks
    ev = []
    for ch, (prog, notes, gain, pan, vib) in enumerate(parts):
        c = 9 if prog == 'drum' else ch + (ch >= 9)
        if prog != 'drum':
            ev.append((0, 0, mido.Message('program_change', channel=c, program=prog)))
        ev += [(0, 0, mido.Message('control_change', channel=c, control=7, value=int(127 * gain))),
               (0, 0, mido.Message('control_change', channel=c, control=10, value=int(64 + 63 * pan))),
               (0, 0, mido.Message('control_change', channel=c, control=1, value=int(90 * vib)))]
        jit = [(rnd.gauss(0, .006), rnd.randint(-6, 6)) for _ in notes]
        for p in range(3):
            for (s, m, d, v), (j, dv) in zip(notes, jit):
                sw = swing * step if s % 2 == 1 else 0
                t = p * L + s * step + sw + j + .05
                ev.append((t, 2, mido.Message('note_on', channel=c, note=m, velocity=max(1, min(127, v + dv)))))
                ev.append((t + max(.05, d * step - .02), 1, mido.Message('note_off', channel=c, note=m)))
    tr, last = mido.MidiTrack(), 0
    mid.tracks.append(tr)
    for t, _, m in sorted(ev, key=lambda e: (tk(e[0]), e[1])):
        tr.append(m.copy(time=tk(t) - last))
        last = tk(t)
    tr.append(mido.Message('note_off', channel=0, note=0, time=1920 * 2))
    mid.save('/tmp/place.mid')
    subprocess.run(['fluidsynth', '-ni', '-q', '-g', '.6', '-r', str(SR), '-R', '0', '-C', '0', '-O', 'float', '-T', 'wav',
                    '-F', '/tmp/place.wav', SF, '/tmp/place.mid'], check=True)
    x = wavfile.read('/tmp/place.wav')[1].astype(np.float64)
    a = int(round((L + .05) * SR))
    return x[a:a + int(round(L * SR))]                             # the middle pass, so notes that ring on wrap round


# ---------- the four eras ----------
def now():
    n, step = 8, 60 / 100 / 2
    P = ['C3 G3 E4 B4 D5', 'A2 G3 C4 E4 B4', 'F2 A3 C4 E4 G4', 'G2 B3 D4 E4 A4'] * 2 + \
        ['D3 A3 C4 F4', 'G2 B3 D4 F4', 'E3 B3 D4 G4', 'A2 G3 C4 E4', 'F2 A3 C4 G4', 'G2 B3 D4 A4', 'C3 G3 E4 B4', 'C3 G3 D4 E4']
    tune = ['G4 . C5 D5 . G5 E5 -', '- . D5 C5 D5 E5 C5 -', 'A4 . C5 D5 . A5 G5 -', 'E5 D5 . B4 D5 - - .',
            'G4 . C5 D5 . G5 E5 -', '- . G5 E5 D5 C5 A4 -', 'A4 C5 D5 F5 E5 - D5 C5', 'D5 - - - . . G4 A4',
            'F5 . F5 E5 D5 . A4 -', 'B4 . D5 G5 . F5 E5 D5', 'E5 . G5 . B5 A5 G5 E5', 'A5 - G5 E5 C5 - . .',
            'A4 . C5 D5 . A5 G5 -', 'F5 E5 D5 . E5 F5 G5 -', 'G4 . C5 D5 . G5 E5 -', 'C5 - - . . . . .']
    low = ['. . . . E4 - G4 -', '. . . . . . . .', '. . . . C4 - E4 -', '. . . . . . . .'] * 2 + \
          ['A4 - - - F4 - - -', 'D4 - - - G4 - - -', 'G4 - - - B4 - - -', 'E4 - - - A4 - - -'] + \
          ['. . . . C4 - E4 -', '. . . . B4 - - -', '. . . . E4 - G4 -', 'E4 - - . . . . .']
    calm = ['G4 - - - C5 - - -', 'D5 - - - - - E5 -', 'A5 - - - G5 - E5 -', 'D5 - - - - - . .',
            'G4 - - - C5 - - -', 'E5 - - - - - D5 -', 'C5 - - - A4 - C5 -', 'B4 - - - - - . .',
            'F5 - - - - - E5 -', 'D5 - - - B4 - - -', 'G5 - - - - - E5 -', 'C5 - - - - - . .',
            'A4 - - - C5 - E5 -', 'D5 - - - - - B4 -', 'G4 - - - C5 - D5 -', 'E5 - - - - - . .']
    bass = [x for b, c in enumerate(P) for r in [midi(c.split()[0]) - (12 if midi(c.split()[0]) > 47 else 0)]
            for x in [(b * n, r, 2.6, 96), (b * n + 3, r + 7, .8, 74), (b * n + 4, r + 12, 1.8, 84), (b * n + 7, r + 7, .8, 70)]]
    return dict(n=n, step=step, bars=16, swing=.12, stems=dict(
        bed=[(89, chords(P, n, 58), .55, -.2, 0), (4, chords(P, n, 50, [0, 5]), .8, .2, 0),
             (24, arp(P, n, 46, [(1, 1, 0), (3, 2, 0), (6, 3, 0)]), .6, -.5, 0)],
        calm=[(73, line(calm, n, 66), .8, 0, .35), (11, line(calm, n, 40, .5), .6, .2, 0)],
        tune=[(12, line(tune, n, 92), .9, 0, 0), (25, line(tune, n, 62), .7, -.2, 0), (4, line(low, n, 60), .7, .3, 0)],
        beat=[(33, bass, .85, 0, 0), ('drum', drums({36: 'x....x..', 37: '..x...x.', 42: 'o-o-o-oo', 70: '-o-o-o-o'}, 16, n,
              {36: 'x..x.x..', 37: '..x...xo', 42: 'o-o-o-o.', 70: '-o-o-o-o'}), .8, 0, 0)]))


def y1970():
    n, step = 8, 60 / 112 / 2
    P = ['G2 B3 D4 G4', 'E3 B3 D4 G4', 'C3 C4 E4 G4', 'D3 A3 C4 F#4'] * 2 + \
        ['C3 C4 E4 G4', 'G2 B3 D4 G4', 'A2 A3 C4 E4', 'D3 A3 D4 F#4', 'E3 B3 E4 G4', 'C3 C4 E4 A4', 'D3 A3 C4 F#4', 'G2 B3 D4 G4']
    tune = ['D4 . G4 A4 . D5 B4 -', 'B4 . A4 G4 A4 - B4 .', 'C5 . B4 A4 G4 . E4 G4', 'A4 - - - . . . .',
            'D4 . G4 A4 . D5 B4 -', 'B4 . D5 E5 D5 - B4 .', 'C5 C5 . B4 A4 . G4 A4', 'F#4 - - - . D4 E4 F#4',
            'G4 . G4 E4 G4 . C5 -', 'B4 . B4 A4 G4 . D4 -', 'E4 . A4 B4 C5 . B4 A4', 'D5 - - - . . . .',
            'E5 . D5 B4 G4 . B4 -', 'C5 . B4 A4 E4 . G4 -', 'F#4 . A4 C5 . D5 A4 -', 'G4 - - - . . . .']
    calm = ['D4 - - - G4 - - -', 'A4 - - - B4 - - -', 'G4 - - - - - E4 -', 'A4 - - - - - . .',
            'D4 - - - G4 - - -', 'B4 - - - - - D5 -', 'C5 - - - A4 - G4 -', 'F#4 - - - - - . .',
            'E4 - - - G4 - C5 -', 'B4 - - - - - G4 -', 'C5 - - - B4 - A4 -', 'D5 - - - - - . .',
            'B4 - - - G4 - - -', 'A4 - - - - - E4 -', 'F#4 - - - A4 - - -', 'G4 - - - - - . .']
    bass = [x for b, c in enumerate(P) for r in [midi(c.split()[0]) - (12 if midi(c.split()[0]) > 47 else 0)]
            for x in [(b * n, r, 1.6, 98), (b * n + 2, r + 12, .7, 76), (b * n + 3, r, .8, 82), (b * n + 5, r + 7, .8, 82), (b * n + 6, r + 9, .8, 80), (b * n + 7, r + 7, .8, 74)]]
    return dict(n=n, step=step, bars=16, swing=0, stems=dict(
        bed=[(16, chords(P, n, 50), .5, -.15, .3), (26, chords(P, n, 48, [0, 3]), .7, .35, 0)],
        calm=[(71, line(calm, n, 62), .7, 0, .3), (4, line(calm, n, 46, .6), .6, .2, 0)],
        tune=[(17, line(tune, n, 84, .8), .75, 0, .2), (27, line(tune, n, 78, .7), .8, -.25, 0),
              (28, [(b * n + s, midi(x), .4, 58) for b, c in enumerate(P) for s in (1, 3, 5, 7) for x in c.split()[1:]], .55, .5, 0)],
        beat=[(33, bass, .85, 0, 0), ('drum', drums({36: 'x..x.x..', 38: '..x...x.', 42: 'x-o-x-o-', 54: '..o...o.'}, 16, n,
              {36: 'x..x.x..', 38: '..x..oxo', 42: 'x-o-x-o-', 47: '....o...', 54: '..o...o.'}), .75, 0, 0)]))


def y1950():
    n, step = 6, 60 / 96 / 2                                       # a slow three-four
    P = ['A2 E3 C4', 'A2 E3 C4', 'D3 A3 F4', 'A2 E3 C4', 'F2 C4 A3', 'C3 G3 E4', 'E2 B3 G#3', 'A2 E3 C4',
         'D3 A3 F4', 'G2 B3 F4', 'C3 G3 E4', 'A2 E3 C4', 'D3 A3 F4', 'A2 E3 C4', 'E2 B3 G#3', 'A2 E3 C4'] * 1
    P = P + P[:8] + ['F2 C4 A3', 'G2 B3 D4', 'C3 G3 E4', 'A2 E3 C4', 'D3 A3 F4', 'E2 B3 G#3', 'A2 E3 C4', 'A2 E3 C4']
    tune = ['E4 - A4 - B4 -', 'E5 - - - C5 -', 'D5 - C5 B4 A4 -', 'E4 - - - - .', 'F4 - A4 - C5 -', 'E5 - - D5 C5 -', 'B4 - C5 - D5 -', 'C5 - A4 - . .',
            'D5 - - F5 E5 D5', 'B4 - D5 - . .', 'C5 - - E5 D5 C5', 'A4 - C5 - . .', 'D5 - F5 - D5 -', 'C5 - - B4 A4 -', 'G#4 - B4 - E5 -', 'A4 - - - . .',
            'E4 - A4 - B4 -', 'E5 - - - C5 -', 'D5 - C5 B4 A4 -', 'E4 - - - - .', 'F4 - A4 - C5 -', 'E5 - - D5 C5 -', 'B4 - C5 - D5 -', 'C5 - A4 - . .',
            'A4 - C5 - F5 -', 'D5 - - - B4 -', 'E5 - - D5 C5 -', 'A4 - - - . .', 'F5 - E5 - D5 -', 'B4 - - C5 B4 G#4', 'A4 - - - - -', '- - - . . .']
    calm = ['E4 - - - - -', 'A4 - - - B4 -', 'D5 - - - - -', 'C5 - - - - .', 'A4 - - - - -', 'G4 - - - E4 -', 'G#4 - - - - -', 'A4 - - - . .',
            'F4 - - - A4 -', 'D5 - - - B4 -', 'C5 - - - - -', 'E4 - - - . .', 'F4 - - - - -', 'E4 - - - A4 -', 'B4 - - - G#4 -', 'A4 - - - . .',
            'E4 - - - - -', 'A4 - - - B4 -', 'D5 - - - - -', 'C5 - - - - .', 'A4 - - - - -', 'G4 - - - E4 -', 'G#4 - - - - -', 'A4 - - - . .',
            'C5 - - - A4 -', 'B4 - - - D5 -', 'E5 - - - - -', 'C5 - - - . .', 'D5 - - - A4 -', 'B4 - - - G#4 -', 'A4 - - - - -', '- - - . . .']
    bass = [(b * n, (r := midi(c.split()[0])), 3, 92) for b, c in enumerate(P)] + \
           [(b * n + 4, midi(c.split()[0]) + 7, 1, 62) for b, c in enumerate(P) if b % 2]
    chop = [(b * n + s, midi(x), .9, 56) for b, c in enumerate(P) for s in (2, 4) for x in c.split()[1:]]
    return dict(n=n, step=step, bars=32, swing=.1, stems=dict(
        bed=[(24, arp(P, n, 60, [(0, 0, 0), (1, 1, 0), (2, 2, 0), (3, 1, 1), (4, 2, 0)]), .85, -.25, 0), (49, chords(P, n, 40), .4, .25, 0)],
        calm=[(22, line(calm, n, 62), .7, 0, .4)],
        tune=[(21, line(tune, n, 80), .75, .1, .2), (24, line(tune, n, 58), .6, -.3, 0)],
        beat=[(32, bass, .95, 0, 0), (24, chop, .6, .3, 0),
              ('drum', drums({40: '..-.-.', 42: 'o.-.-.', 36: 'o.....'}, 32, n), .55, 0, 0)]))


def y1897():
    n, step = 12, 60 / 66 / 3                                      # twelve quick pulses in four slow beats
    R = ['D3 A3 D4', 'D3 A3 D4', 'G2 D3 G3', 'D3 A3 D4', 'A2 E3 A3', 'D3 A3 D4', 'G2 D3 B3', 'D3 A3 D4', 'B2 F#3 B3', 'G2 D3 G3', 'A2 E3 A3', 'D3 A3 D4']
    tune = ['A3 . . D4 . E4 A4 - - B4 A4 E4', 'D4 - - - - E4 D4 - B3 A3 - -', 'B3 . . D4 . E4 G4 - - A4 G4 E4', 'D4 - - - - - . . . . . .',
            'A4 . . B4 A4 G4 E4 - - G4 A4 -', 'D4 - E4 D4 B3 - A3 - - . . .', 'G4 . . A4 G4 E4 D4 - - E4 G4 -', 'A4 - - - - - . . . . . .',
            'B4 . . D5 B4 A4 B4 - - A4 G4 E4', 'G4 - A4 G4 E4 - D4 - - . . .', 'E4 . . G4 E4 D4 B3 - D4 A3 - -', 'D4 - - - - - . . . . . .']
    calm = ['A3 - - - - - D4 - - - - -', 'E4 - - - - - - - - D4 - -', 'B3 - - - - - D4 - - - - -', 'A3 - - - - - - - - . . .',
            'E4 - - - - - A4 - - - - -', 'D4 - - - - - - - - . . .', 'G4 - - - - - E4 - - D4 - -', 'A4 - - - - - - - - . . .',
            'B4 - - - - - A4 - - - - -', 'G4 - - - - - E4 - - - - -', 'E4 - - - D4 - B3 - - - - -', 'D4 - - - - - - - - . . .']
    low = [(b * n, midi(c.split()[0]), 9, 84) for b, c in enumerate(R)] + [(b * n + 6, midi(c.split()[1]), 5, 62) for b, c in enumerate(R)]
    J = {36: 'x.....o..x..', 41: 'x.....o.....', 37: '...o.x...o.x', 76: '........-...'}
    F = {36: 'x.....o..o..', 41: 'x.....x..o..', 37: '...o.x.o.oxo', 76: '............'}
    return dict(n=n, step=step, bars=12, swing=0, stems=dict(
        bed=[(42, chords(R, n, 44), .45, -.2, .2), (107, arp(R, n, 56, [(0, 0, 0), (3, 1, 0), (6, 2, 0), (9, 1, 1)]), .8, .3, 0)],
        calm=[(77, line(calm, n, 64), .75, 0, .5)],
        tune=[(107, line(tune, n, 96), 1, -.1, 0), (75, line(tune, n, 58), .6, .25, .4)],
        beat=[(45, low, .8, 0, 0), ('drum', drums(J, 12, n, F), .85, 0, 0), (116, [(b * n, 48, 3, 74) for b in range(0, 12, 2)], .5, 0, 0)]))


ERAS = {'1897': y1897, '1950': y1950, '1970': y1970, 'now': now}
CUT = {'bed': 90, 'calm': 150, 'tune': 140, 'beat': 35}             # low cut, so only the bass layer carries the bottom
LEVEL = {'bed': -26, 'calm': -20, 'tune': -19, 'beat': -21}         # loudness of each layer before mixing, LUFS
MIX = {'calm': {'bed': 1.3, 'calm': 1}, 'lane': {'bed': 1, 'tune': 1, 'beat': .55}, 'busy': {'bed': .9, 'tune': 1.1, 'beat': 1}}
# beats a minute for calm, lane, busy; beats in a bar; how many times round the tune before the loop repeats
PLAN = {'1897': ((52, 66, 84), 4, (1, 1, 2)), '1950': ((78, 96, 114), 3, (1, 1, 1)),
        '1970': ((78, 104, 118), 4, (1, 2, 2)), 'now': ((72, 96, 112), 4, (1, 1, 2))}
LEAD = 2                                                            # bars of run-in and run-out around the loop


def lufs(x):
    wavfile.write('/tmp/l.wav', SR, x.astype(np.float32))
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', '/tmp/l.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])


def main(out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    info = {}
    for era, f in ERAS.items():
        e, (bpms, beats, turns) = f(), PLAN[era]
        for mood, bpm, k in zip(('calm', 'lane', 'busy'), bpms, turns):
            step = 60 / bpm * beats / e['n']
            bar = step * e['n']
            mix = 0
            for i, (name, g) in enumerate(MIX[mood].items()):
                x = render(e['stems'][name], step, e['bars'], e['n'], i, e['swing'])
                x = sosfilt(butter(2, CUT[name], 'high', fs=SR, output='sos'), x, axis=0)
                mix = mix + x * g * 10 ** ((LEVEL[name] - lufs(x)) / 20)
            L = bar * e['bars'] * k
            n, a = int(round(L * SR)), int(round(LEAD * bar * SR))
            t = np.arange(-a, n + a) % len(mix)
            y = np.tanh(mix[t] / np.abs(mix).max() * 1.3) * .8
            wavfile.write(out / f'{era}_{mood}.wav', SR, (y * 32767).astype(np.int16))
            info[f'{era}_{mood}'] = dict(bpm=bpm, beats=beats, bar=bar, loop=L, lead=LEAD * bar, dur=len(y) / SR)
            print(era, mood, info[f'{era}_{mood}'], flush=True)
    (out / 'info.json').write_text(json.dumps(info, indent=1))


if __name__ == '__main__':
    main(sys.argv[1])
