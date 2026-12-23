#!/usr/bin/env python3
"""Place music, step 2: the guides performed by ACE-Step 1.5 XL turbo (MIT), "cover" task, instruments only.
Run in the folder that holds the weights (see ../README.md).  Usage: play.py GUIDES OUT [piece ...] [--seed N] [--strength X]"""
import argparse, json, time
from pathlib import Path
import soundfile as sf, torch
from diffusers import AceStepAudioTokenDetokenizer, AceStepAudioTokenizer, AceStepPipeline
from safetensors.torch import load_file
from scipy.signal import resample_poly

NOVOX = ', purely instrumental, no vocals, no singing, no choir, professional studio recording, warm and clear mix'
STYLE = {
    '1897': 'Korean traditional chamber ensemble, gayageum plucked zither, daegeum bamboo flute, haegeum fiddle',
    '1950': 'nostalgic acoustic waltz, accordion, harmonica, nylon string guitar, upright bass',
    '1970': 'vintage 1970s soul pop instrumental, Hammond organ, clean electric guitar, electric bass, analog tape warmth',
    'now': 'modern feel-good city pop instrumental, marimba, electric piano, acoustic guitar, synth pads'}
MOOD = {
    '1897_calm': 'solemn, spacious, slow breathing daegeum flute solo over soft plucked zither, morning mist, dignified',
    '1897_lane': 'gentle walking rhythm, light janggu hourglass drum, plucked melody, friendly old market street',
    '1897_busy': 'lively festive folk rhythm, driving janggu and buk drums, bright plucked melody, bustling old market',
    '1950_calm': 'wistful, quiet, lonely harmonica solo with fingerpicked guitar, evening light, hopeful',
    '1950_lane': 'tender accordion melody, soft brushes, modest and warm, small alley after the war',
    '1950_busy': 'cheerful lively accordion waltz, brushes and upright bass, people rebuilding, bright and hopeful',
    '1970_calm': 'mellow, slow soul ballad, soft clarinet and electric piano, late afternoon, tender',
    '1970_lane': 'laid back groove, tight dry drums, clean guitar licks, organ melody, market alley',
    '1970_busy': 'upbeat funky go-go groove, punchy drums, tambourine, walking bass, organ and brass hooks, energetic market',
    'now_calm': 'calm cinematic ambient, soft flute and vibraphone, warm strings, wide open plaza, peaceful, dignified',
    'now_lane': 'relaxed groovy, finger snaps, light shaker, marimba melody, cozy food alley, smiling',
    'now_busy': 'upbeat bright dance pop groove, punchy drums, funky bass, marimba and guitar hooks, claps, exciting market street'}
KEY = {'1897': 'D major', '1950': 'A minor', '1970': 'G major', 'now': 'C major'}


def ren(k):
    for a, b in (('q_proj', 'to_q'), ('k_proj', 'to_k'), ('v_proj', 'to_v'), ('o_proj', 'to_out.0'), ('q_norm', 'norm_q'), ('k_norm', 'norm_k')):
        k = k.replace('self_attn.' + a, 'self_attn.' + b)
    return k


a = argparse.ArgumentParser()
a.add_argument('guides', type=Path); a.add_argument('out', type=Path); a.add_argument('piece', nargs='*')
a.add_argument('--seed', type=int, default=7); a.add_argument('--strength', type=float, default=.7)
a = a.parse_args()
a.out.mkdir(parents=True, exist_ok=True)
torch.set_num_threads(4)
p = AceStepPipeline.from_pretrained('m', torch_dtype=torch.bfloat16)
p.vae.to(torch.float32)
decode = p.vae.decode
p.vae.decode = lambda z, *x, **k: decode(z.float(), *x, **k)
w, A, D = load_file('tok.safetensors'), AceStepAudioTokenizer(), AceStepAudioTokenDetokenizer()
A.load_state_dict({ren(k[10:]): v for k, v in w.items() if k.startswith('tokenizer.')})
D.load_state_dict({ren(k[12:]): v for k, v in w.items() if k.startswith('detokenizer.')})
p.register_modules(audio_tokenizer=A.to(torch.bfloat16), audio_token_detokenizer=D.to(torch.bfloat16))
info = json.loads((a.guides / 'info.json').read_text())
for name in a.piece or info:
    i, era, t = info[name], name.split('_')[0], time.time()
    x = resample_poly(sf.read(a.guides / f'{name}.wav', always_2d=True)[0], 160, 147, axis=0)
    with torch.inference_mode():
        y = p(prompt=f'{STYLE[era]}, {MOOD[name]}{NOVOX}', lyrics='[Instrumental]', audio_duration=i['dur'], num_inference_steps=8, shift=3.,
              bpm=i['bpm'], keyscale=KEY[era], timesignature=str(i['beats']), task_type='cover', audio_cover_strength=a.strength,
              src_audio=torch.tensor(x.T.copy(), dtype=torch.float32), generator=torch.Generator().manual_seed(a.seed)).audios[0]
    f = a.out / f'{name}_s{a.seed}.wav'
    sf.write(f, y.float().cpu().numpy().T, 48000, subtype='PCM_16')
    print(f, f'{y.shape[-1] / 48000:.1f}s of music in {time.time() - t:.0f}s', flush=True)
