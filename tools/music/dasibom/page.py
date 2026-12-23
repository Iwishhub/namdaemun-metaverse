#!/usr/bin/env python3
"""page.py sung.wav sung.mp3 band.wav band.mp3 out.html : fill player.html with both versions, their level bars and lyrics.txt"""
import base64, json, os, sys, numpy as np
from scipy.io import wavfile
here = os.path.dirname(os.path.abspath(__file__)); rd = lambda p: open(p, encoding='utf8').read()
def song(wav, mp3):
    x = wavfile.read(wav)[1].astype(float).mean(1); r = np.array([np.sqrt((c ** 2).mean()) for c in np.array_split(x, 64)])
    return {'w': np.clip(np.round((r / r.max()) ** 1.8 * 96), 6, 96).astype(int).tolist(), 'b': base64.b64encode(open(mp3, 'rb').read()).decode()}
parts = [p for p in rd(here + '/lyrics.txt').split('\n\n') if '\n' in p.strip()]
lyr = ['\n'.join(l for l in p.strip().split('\n') if not l.startswith('[')) for p in parts]
h = rd(here + '/player.html').replace('/*SONGS*/', json.dumps([song(*sys.argv[1:3]), song(*sys.argv[3:5])])).replace('/*LYRICS*/', json.dumps(lyr, ensure_ascii=False))
open(sys.argv[5], 'w', encoding='utf8').write(h)
