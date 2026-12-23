# gen.py jobs.json : each job {out, task, src?, prompt, lyrics, seeds, dur, strength?, key?}
import torch,json,sys,time,soundfile as sf,numpy as np
from scipy.signal import resample_poly
from diffusers import AceStepPipeline
torch.set_num_threads(4);t0=time.time()
p=AceStepPipeline.from_pretrained('m',torch_dtype=torch.bfloat16);p.vae.to(torch.float32)
_d=p.vae.decode;p.vae.decode=lambda z,*a,**k:_d(z.float(),*a,**k)
from diffusers import AceStepAudioTokenizer,AceStepAudioTokenDetokenizer
from safetensors.torch import load_file
w=load_file('tok.safetensors')
def ren(k):
    for a,b in(('q_proj','to_q'),('k_proj','to_k'),('v_proj','to_v'),('o_proj','to_out.0'),('q_norm','norm_q'),('k_norm','norm_k')):k=k.replace('self_attn.'+a,'self_attn.'+b)
    return k
A=AceStepAudioTokenizer();D=AceStepAudioTokenDetokenizer()
A.load_state_dict({ren(k[10:]):v for k,v in w.items() if k.startswith('tokenizer.')});D.load_state_dict({ren(k[12:]):v for k,v in w.items() if k.startswith('detokenizer.')})
p.register_modules(audio_tokenizer=A.to(torch.bfloat16),audio_token_detokenizer=D.to(torch.bfloat16))
print('load',time.time()-t0,flush=True)
def load(f):
    x,sr=sf.read(f,always_2d=True);assert sr==44100;x=resample_poly(x,160,147,axis=0);return torch.tensor(x.T.copy(),dtype=torch.float32)
for j in json.load(open(sys.argv[1])):
    for s in j['seeds']:
        t=time.time();k=dict(prompt=j['prompt'],lyrics=j['lyrics'],audio_duration=j['dur'],vocal_language='ko',num_inference_steps=j.get('steps',8),shift=j.get('shift',3.0),bpm=136,keyscale=j.get('key','D major'),timesignature='4',task_type=j['task'],generator=torch.Generator().manual_seed(s))
        if j.get('src'):k['src_audio']=load(j['src'])
        if 'strength' in j:k['audio_cover_strength']=j['strength']
        k.update(j.get('extra',{}))
        with torch.inference_mode(): a=p(**k).audios[0]
        a=a.float().cpu().numpy().T;f='%s_s%d.wav'%(j['out'],s);sf.write(f,a,48000,subtype='PCM_16');print(f,a.shape,abs(a).max(),'%.0fs'%(time.time()-t),flush=True)
