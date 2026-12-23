# Builds the two effect packs (sfx13_fx.mp3, sfx13_bed.mp3) and their table (sfx13.json) from CC0 recordings (FSD50K / freesound.org).
# Usage: python build_sfx.py <raw folder> <out folder>     needs numpy, scipy, soundfile, ffmpeg
import sys,os,json,subprocess,tempfile,numpy as np,soundfile as sf
from scipy.signal import butter,sosfiltfilt,resample_poly
RAW,OUT=sys.argv[1],sys.argv[2];SR=32000
def load(n):
    x,r=sf.read(f'{RAW}/{n}.wav',always_2d=True);x=x.mean(1);g=np.gcd(r,SR);return resample_poly(x,SR//g,r//g)
def flt(x,hp=0,lp=0):
    if hp:x=sosfiltfilt(butter(2,hp,'high',fs=SR,output='sos'),x)
    if lp and lp<SR/2:x=sosfiltfilt(butter(2,lp,'low',fs=SR,output='sos'),x)
    return x
def rate(x,k):return np.interp(np.arange(0,len(x)-1,k),np.arange(len(x)),x)
def rms100(x):
    n=int(.1*SR)
    if len(x)<=n:return np.sqrt((x**2).sum()/n)
    c=np.cumsum(np.r_[0,x**2]);return np.sqrt((c[n:]-c[:-n]).max()/n)
def norm(x,t=-20):
    x=x*10**(t/20)/max(rms100(x),1e-9);p=abs(x).max();lim=10**(-1.5/20)
    if p>lim:x=np.tanh(x/lim*1.0)*lim if p<lim*1.6 else x*lim/p
    return x
def fade(x,a=.003,b=.03):
    x=x.copy();n=max(1,int(a*SR));m=min(len(x)//2,int(b*SR));x[:n]*=np.linspace(0,1,n);x[-m:]*=np.cos(np.linspace(0,np.pi/2,m))**2;return x
def cut(n,a,b,hp=60,lp=0,f=(.003,.05)):x=flt(load(n),hp,lp);return fade(x[int(a*SR):int(b*SR)],*f)
def quiet(x,k=.5):# downward expander: pulls the recording's own background down between hits
    n=int(.005*SR);e=np.sqrt(np.convolve(x**2,np.ones(n*4)/(n*4),'same'));t=e.max()*10**(-28/20);g=np.minimum(1,(e/t+1e-6)**k);return x*np.convolve(g,np.ones(n)/n,'same')
def loop(n,a,L,hp=60,lp=0,xf=1.0,lev=1):
    x=flt(load(n),hp,lp);i=int(a*SR);l=int(L*SR);f=int(xf*SR);y=x[i:i+l+f].copy()
    if lev:# even out slow swells so that the loop has no hump
        w=int(.8*SR);e=np.sqrt(np.convolve(np.pad(y**2,w//2,'edge'),np.ones(w)/w,'same')[w//2:w//2+len(y)]);y*=np.clip(np.median(e)/(e+1e-9),.4,2.5)
    u=np.linspace(0,np.pi/2,f);o=y[:l].copy();o[:f]=y[:f]*np.sin(u)+y[l:l+f]*np.cos(u)
    p=int(.12*SR);return np.r_[o[-p:],o,o[:p]]
rng=np.random.default_rng(13)
def buk():# the ceremony's big drum: a real low drum hit slowed down, over a tuned skin
    h=rate(load('timp_422315'),.72);t=np.arange(int(1.5*SR))/SR;y=np.zeros_like(t)
    for r,a,d in((1,1,.42),(1.59,.45,.24),(2.14,.28,.17),(2.65,.16,.12)):y+=a*np.sin(2*np.pi*(74*r*t+3*r*(1-np.exp(-t*22))/22*4))*np.exp(-t/d)
    h=h/abs(h).max();y=y/abs(y).max()*.8;y[:len(h)]+=h[:len(y)]*.9;n=int(.02*SR);y[:n]+=flt(rng.normal(size=SR)*.25,500,2500)[:n]*np.linspace(1,0,n);return fade(y,.001,.4)
def nagak():# the shell horn: breath and a few soft partials, a slow scoop up to the note, no buzz saw
    T=3.4;t=np.arange(int(T*SR))/SR;f=208*(1-.07*np.exp(-t*5))*(1+.004*np.sin(2*np.pi*4.6*t)*np.clip(t-1,0,1));ph=2*np.pi*np.cumsum(f)/SR
    env=np.clip(t/.35,0,1)**1.4*np.clip((T-t)/.7,0,1);y=np.zeros_like(t)
    for k,a in enumerate((1,.62,.4,.2,.11,.06,.03),1):y+=a*np.sin(ph*k+k)*env**(1+.28*k)
    y+=.07*flt(rng.normal(size=len(t)),350,1500)*env;y=flt(y,120,2200);r=np.zeros(int(.9*SR));i=rng.integers(0,len(r),260);r[i]=rng.normal(size=260)*np.exp(-i/SR/.28);r[0]=0
    w=np.convolve(y,r)[:len(y)+len(r)//2];y=np.r_[y,np.zeros(len(w)-len(y))];return fade(y/abs(y).max()+.22*w/abs(w).max(),.01,.3)
def notes(src,seq,L):
    b=load(src);b=b/abs(b).max();o=np.zeros(int(L*SR))
    for t,k,g in seq:
        q=rate(b,k);i=int(t*SR);m=min(len(q),len(o)-i);o[i:i+m]+=q[:m]*g
    return fade(o,.001,.3)
def step(n,on,L=.3,pre=.015,k0=.5,**k):return[quiet(cut(n,o-pre,o+L,**k),k0) for o in on]
P=lambda *s:[2**(v/12) for v in s]
stone=step('step_stone_219673',(.68,1.23,1.76,2.35,2.93),.4,hp=70,k0=.25)
def wet():
    s=[]
    for i,x in enumerate(stone[:3]):
        d=SPL[i];n=max(len(x),len(d));y=np.zeros(n);y[:len(x)]+=x/rms100(x)*.5;y[:len(d)]+=d/rms100(d)*.6;s.append(y)
    return s
SPL=[fade(quiet(x)) for x in(cut('puddle_A',*w,hp=250) for w in json.load(open(f'{RAW}/puddle.json')))]
FX={
 'step_stone':stone,'step_dirt':step('step_dirt_353799',(.33,1.32,2.28,3.21,4.18),.34,hp=90,lp=7000),
 'step_wood':step('step_wood_423710',(.30,1.07,2.07,2.59,3.07),.4,hp=60,k0=.2),'step_wet':wet(),
 'coin':[cut('coin_400112',.0,.42,hp=300),cut('coin_400113',.0,.55,hp=300)],'earn':[cut('coin_119441',.06,.75,hp=300)],
 'shutter':[cut('camera_338220',.02,.64)],'wind':[cut('camera_337176',.03,1.6,hp=150)],'click':[cut('camera_167556',.17,.5)],
 'horn':[cut('horn_164625',.36,.95,hp=150,lp=5000)],'dang':[cut('bell_353233',.1,2.1,hp=200,lp=7000,f=(.001,.9))],
 'handbell':[cut('bell_200318',.1,2.3,hp=300,f=(.003,.8))],'buk':[buk()],'nagak':[nagak()],
 'clap':[cut('clap_208875',0,.2,hp=150),cut('clap_388544',0,.22,hp=150)]+[quiet(cut('clap_399666',o-.02,o+.17,hp=150)) for o in(.87,1.37,2.07)]+[quiet(cut('clap_164435',o-.02,o+.2,hp=150)) for o in(2.7,3.54)],
 'laugh_f':[cut('laugh_f_235100',.02,1.05,hp=120),cut('laugh_f_235104',.05,1.45,hp=120),cut('laugh_f_119450',.36,1.15,hp=120)],
 'laugh_m':[cut('laugh_m_127032',.62,2.2,hp=90,f=(.02,.4)),cut('laugh_m_154529',.02,.8,hp=90)],
 'sniff':[cut('sniff_157163',.9,1.3,hp=200),cut('sniff_157163',3.75,4.2,hp=200)],
 'meow':[cut('meow_156643',.05,.8,hp=250),cut('meow_138044',.05,1.02,hp=500)],'purr':[cut('purr_126150',8,10.4,hp=70,f=(.25,.5))],
 'magpie':[cut('magpie_179855',.08,.68,hp=1200,f=(.02,.08)),cut('magpie_179855',1.2,2.35,hp=1200,f=(.02,.1))],
 'bird':[cut('bird_182503',4.4,6.4,hp=1500,f=(.05,.2)),cut('bird_182503',8.9,10.9,hp=1500,f=(.05,.2))],
 'crunch':[cut('chew_191653',.08,.52,hp=120),cut('chew_169188',.15,.95,hp=120),cut('chew_169188',3.1,3.6,hp=120)],'chew':[cut('chew_250106',.66,1.1,hp=100,lp=5000)],
 'sip':[cut('drink_320139',.05,1.42,hp=150)],'door':[cut('gate_376477',.08,1.5,hp=70)],
 'tap':[cut('tap_406270',0,.12,hp=250,lp=5000)],'paper':[cut('paper_13848',.22,.72,hp=250,lp=8000,f=(.01,.15))],
 'chime':[cut('chime_375626',.1,2.6,hp=1200,f=(.02,1.2))],
 # small fanfares played on a real desk bell and ship bell, in the pentatonic scale the game's music uses
 'win':[notes('bell_434627',[(0,P(-24)[0],.6),(.12,P(-20)[0],.6),(.24,P(-17)[0],.65),(.38,P(-12)[0],.8)],1.9)],
 'stamp':[notes('bell_434627',[(0,P(-17)[0],.7),(.09,P(-12)[0],.7)],1.1)]}
BED={'crowd':[loop('crowd_338254',4.2,6,hp=140,lp=3200)],'rain':[loop('rain_323427',.5,6,hp=150,lev=0)],'fry':[loop('fry_235537',2,5,hp=500,lev=0)],
 'traffic':[loop('traffic_319184',2,7,hp=50,lp=2500)],'cricket':[loop('cricket_263865',.3,5.5,hp=2500,lp=9000,xf=.6,lev=0)],
 'engine':[loop('engine_386793',2,3,hp=45,lp=1300,xf=.5,lev=0)],'thunder':[cut('thunder_187772',2.6,9.5,hp=30,lp=1500,f=(.1,3))]}
T={'v':1,'sr':SR}
os.makedirs(OUT+'/wav',exist_ok=True)
for pack,D,br in(('fx',FX,40),('bed',BED,32)):
    blob=b'';tab={}
    for k,L in D.items():
        tab[k]=[]
        for i,x in enumerate(L):
            x=norm(x);w=f'{OUT}/wav/{k}_{i}.wav';sf.write(w,x,SR,subtype='PCM_16');m=w[:-3]+'mp3'
            subprocess.run(['ffmpeg','-y','-v','error','-i',w,'-ac','1','-c:a','libmp3lame','-b:a',f'{br}k','-map_metadata','-1','-id3v2_version','0','-write_id3v1','0',m],check=True)
            b=open(m,'rb').read();tab[k].append([len(blob),len(b),round(len(x)/SR,3)]);blob+=b
    open(f'{OUT}/sfx13_{pack}.mp3','wb').write(blob);T[pack]={'n':len(blob),'c':tab};print(pack,len(blob),{k:sum(c[1] for c in v) for k,v in tab.items()})
json.dump(T,open(f'{OUT}/sfx13.json','w'),separators=(',',':'))
