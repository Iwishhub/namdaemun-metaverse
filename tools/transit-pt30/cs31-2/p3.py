import json,sys
for f in sys.argv[1:]:
  t=open(f).read();
  try:d=json.loads(t.split('\n')[0])
  except Exception:print(f,t[:500]);continue
  o=d.pop('O',None);print(f,d,t.split('\n')[1])
  for x in o or []:x.pop('st');print('  ',json.dumps({k:v for k,v in x.items() if v},ensure_ascii=False)[:420])
