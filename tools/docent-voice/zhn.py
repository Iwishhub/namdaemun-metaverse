# Chinese reading rules: four-digit years digit by digit (一九五四年), other numbers as amounts (六百年, 一千家),
# letters spelled out. Used for reading only; the subtitle is unchanged.
import re
DG='零一二三四五六七八九'
def amt(n):
    if n==0:return '零'
    o='';z=False
    for u,c in((10000,'万'),(1000,'千'),(100,'百'),(10,'十')):
        q=n//u
        if q:
            if z:o+='零';z=False
            o+=('' if (q==1 and u==10 and not o) else (amt(q) if u==10000 else DG[q]))+c;n%=u
        elif o:z=True
    if n:o+=('零' if z else '')+DG[n]
    return o
def norm(t):
    t=t.replace('U.S.','U S').replace('PX','P X')
    t=re.sub(r'(\d),(\d{3})',r'\1\2',t)
    t=re.sub(r'(\d+)%',lambda m:'百分之'+amt(int(m.group(1))),t)
    t=re.sub(r'(?<!\d)(1[3-9][0-9]{2}|20[0-9]{2})(?!\d)',lambda m:''.join(DG[int(c)] for c in m.group(1)),t)
    t=re.sub(r'\d+',lambda m:amt(int(m.group())),t)
    t=t.replace('“','').replace('”','').replace('（','，').replace('）','，').replace('(','，').replace(')','，')
    t=re.sub(r'[，,]+','，',t);t=re.sub(r'，\s*([。？！])',r'\1',t)
    return t
