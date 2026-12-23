#!/usr/bin/env python3
"""12장면 기준선 결과(개발판 '⏱ 성능 측정' → '12장면 기준선'이 복사한 글)를 표 한 줄로 바꿔 실기기-기준선.md에 더한다.
쓰기: python3 bench2md.py 붙여넣은글.txt [실기기-기준선.md]
글 안의 {"kind":"ndm-bench-12",...} JSON만 읽는다."""
import json,sys,re,os
src=open(sys.argv[1],encoding='utf8').read()
out=sys.argv[2] if len(sys.argv)>2 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'실기기-기준선.md')
i=src.index('{"kind":"ndm-bench-12"');s=json.JSONDecoder().raw_decode(src[i:])[0]
d=s['dev'];names=[r['n'] for r in s['R']]
if not os.path.exists(out):
    open(out,'w',encoding='utf8').write('# 실기기 12장면 기준선\n\n장면: '+', '.join(names)+'\n\n'
    '| 날짜 | 판 | 기기(GPU) | 화면·비율·등급 | '+' | '.join(n.split('_',1)[0] for n in names)+' | 호출 합 |\n|'+'---|'*(len(names)+5)+'\n')
row=f"| {s['when'][:10]} | {s['ver']} | {d.get('gpu') or d['ua'][:40]} | {d['w']}x{d['h']} ×{d['pr']} {d['tier']} | "+' | '.join(f"{r['fps']:.0f}fps {r['calls']}" for r in s['R'])+f" | {s['total']} |\n"
open(out,'a',encoding='utf8').write(row);print(row)
