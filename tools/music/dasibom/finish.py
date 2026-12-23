#!/usr/bin/env python3
"""finish.py sung.wav out.wav LEAD_MS : put the sung take's first beat at 0 s, 44.1 kHz, tidy ending, even level (-1 dB peak)"""
import sys, numpy as np
from scipy.io import wavfile
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from scipy.signal import resample_poly
sr, x = wavfile.read(sys.argv[1]); assert sr == 48000
x = resample_poly(x / 32768, 147, 160, axis=0); SR = 44100
x = x[int(float(sys.argv[3]) / 1000 * SR):]; n = int(44.25 * SR); y = np.zeros((n, 2)); y[:min(n, len(x))] = x[:n]
f = int(.9 * SR); e = min(n, len(x)); y[e - f:e] *= (np.linspace(1, 0, f) ** 1.5)[:, None]; a = int(.002 * SR); y[:a] *= np.linspace(0, 1, a)[:, None]
y *= 1.45; w = int(.005 * SR); g = np.minimum(1, .87 / (maximum_filter1d(np.abs(y).max(1), 2 * w + 1) + 1e-9)); y *= uniform_filter1d(g, w)[:, None]
wavfile.write(sys.argv[2], SR, (np.clip(y, -.89, .89) * 32767).astype(np.int16))
