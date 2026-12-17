import re
from num2words import num2words as N
MON='January|February|March|April|May|June|July|August|September|October|November|December'
def yr(n):
    n=int(n)
    if 2000<=n<=2009:return N(n)
    return N(n,to='year')
# Korean names the voice misreads, respelled for reading only (the subtitle keeps the official spelling)
SAY={'Seonhyecheong':'Sun-hyeh-chung','Sungnyemun':'Soong-nyeh-moon'}
def norm(t):
    for a,b in SAY.items():t=t.replace(a,b)
    t=t.replace('No. 1','Number 1').replace('PX','P X').replace('US Army','U S Army').replace('U.S.','U S')
    t=re.sub(r"\s*\(completed (\d{4})\)",r", completed in \1,",t)
    t=re.sub(r'\s*\(([^)]*)\)',r', \1,',t)
    t=re.sub(r'(\d{4})\s*[–-]\s*(\d{4})',r'\1 to \2',t)
    t=re.sub(r'(\w)–(\w)',r'\1 to \2',t)
    t=re.sub(r'\b(\d{1,2}) ('+MON+r') (\d{4})',lambda m:f"the {N(int(m.group(1)),to='ordinal')} of {m.group(2)}, {yr(m.group(3))}",t)
    t=re.sub(r'\b('+MON+r') (\d{1,2}), (\d{4})',lambda m:f"{m.group(1)} {N(int(m.group(2)),to='ordinal')}, {yr(m.group(3))}",t)
    t=re.sub(r"\b(1[0-9])([0-9])0s\b",lambda m:(N(int(m.group(1)))+' '+{'0':'hundreds','1':'tens','2':'twenties','3':'thirties','4':'forties','5':'fifties','6':'sixties','7':'seventies','8':'eighties','9':'nineties'}[m.group(2)]),t)
    t=re.sub(r'\b(\d+)%',lambda m:N(int(m.group(1)))+' percent',t)
    t=re.sub(r'\b(1\d{3}|20\d{2})\b',lambda m:yr(m.group(1)),t)
    t=re.sub(r'\b\d{1,3}(,\d{3})+\b',lambda m:N(int(m.group().replace(',',''))),t)
    t=re.sub(r'\b\d+\b',lambda m:N(int(m.group())),t)
    t=re.sub(r"(?<![A-Za-z])'|'(?![A-Za-z])",'',t);t=t.replace('"','')
    t=re.sub(r',\s*,',',',t);t=re.sub(r',\s*([.?!])',r'\1',t);t=re.sub(r'\s+',' ',t).strip()
    return t
if __name__=='__main__':
    import json
    for t,k in json.load(open('en_list.json')):
        n=norm(t)
        if n!=t:print(t,'\n  ->',n)
