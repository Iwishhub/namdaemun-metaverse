import json,struct,requests,torch,numpy as np
from safetensors.torch import save_file
U='https://huggingface.co/ACE-Music/acestep-v15-xl-turbo/resolve/main/model-00004-of-00004.safetensors'
s=requests.Session();g=lambda a,b:s.get(U,headers={'Range':f'bytes={a}-{b-1}'}).content
n=struct.unpack('<Q',g(0,8))[0];h=json.loads(g(8,8+n));o={}
for k,v in h.items():
    if k.split('.')[0] in('tokenizer','detokenizer'):
        a,b=v['data_offsets'];o[k]=torch.frombuffer(bytearray(g(8+n+a,8+n+b)),dtype={'BF16':torch.bfloat16,'F32':torch.float32}[v['dtype']]).reshape(v['shape']).float()
save_file(o,'tok.safetensors');print(len(o))
