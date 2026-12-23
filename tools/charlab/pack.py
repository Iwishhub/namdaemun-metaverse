"""Packs the exported bodies for the test page: python pack.py <build dir> <bake.json> <page dir>"""
import base64, gzip, json, sys
d, bake, out = sys.argv[1:4]
b = lambda f: base64.b64encode(gzip.compress(open(f, 'rb').read(), 9, mtime=0)).decode()
V = {v['id']: v for v in json.load(open(bake))}; ids = {'man': 'pm4', 'woman': 'hf1'}
M = {f'{w}_{l}': b(f'{d}/{w}_{l}.glb') for w in ('man', 'lady', 'woman', 'hman', 'robe') for l in ('near', 'far', 'tiny')}
M['face'] = {w: V[i]['face'] for w, i in ids.items()}
M['skin'] = '#e9c3a0'      # the skin tone the game gives both
open(out + '/models.js', 'w').write('window.MODELS=' + json.dumps(M) + ';')
open(out + '/current.js', 'w').write('window.CURRENT=' + open(d + '/current.json').read() + ';')
