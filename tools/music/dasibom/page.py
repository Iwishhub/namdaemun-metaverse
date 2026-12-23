#!/usr/bin/env python3
"""page.py song.wav song.mp3 out.html : fill player.html with the song and its level bars"""
import base64, os, sys, numpy as np
from scipy.io import wavfile
sr, x = wavfile.read(sys.argv[1]); x = x.astype(float).mean(1)
r = np.array([np.sqrt((c ** 2).mean()) for c in np.array_split(x, 64)]); w = np.clip(np.round((r / r.max()) ** 1.8 * 96), 6, 96).astype(int).tolist()
h = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'player.html'), encoding='utf8').read()
h = h.replace('/*WAVE*/', str(w).replace(' ', '')).replace('/*B64*/', base64.b64encode(open(sys.argv[2], 'rb').read()).decode())
open(sys.argv[3], 'w', encoding='utf8').write(h)
