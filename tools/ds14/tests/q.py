import sys,json,urllib.request
print(urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8901/',json.dumps(dict(eval=sys.argv[1])).encode()),timeout=60).read().decode()[:3000])
