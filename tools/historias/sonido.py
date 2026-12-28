# Música + efectos + voz. Uso: python3 sonido.py <carpeta>  (lee tiempos.json, voz.wav y efectos.json)
import json,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
d=sys.argv[1];SR=44100;TM=json.load(open(d+'/tiempos.json'));N=int(TM['total']*SR);rng=np.random.default_rng(4)
v,sr=sf.read(d+'/voz.wav');v=resample_poly(v,SR,sr)[:N];v=np.pad(v,(0,N-len(v)))
def filt(x,f,t):return sosfilt(butter(2,f,t,fs=SR,output='sos'),x)
def pluck(f,dur,b=.5):
    n=int(SR*dur);p=int(SR/f);buf=filt(rng.uniform(-1,1,p*4),3500,'low')[-p:];o=np.empty(n)
    for i in range(0,n,p):
        o[i:i+p]=buf[:min(p,n-i)];buf=.5*(buf+np.roll(buf,1))*.985
    return o*np.exp(-np.arange(n)/SR*4*b)
mus=np.zeros(N+SR*2);mz=lambda m:440*2**((m-69)/12)
def put(b,x,t,g=1):
    i=int(t*SR)
    if 0<=i<len(b):x=x[:len(b)-i];b[i:i+len(x)]+=x*g
bpm=116;bt=60/bpm;ch=[(48,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67])]
mel=[76,None,79,76,74,None,72,None,72,74,76,None,72,None,69,None,77,None,76,74,72,None,69,None,71,None,74,None,79,None,None,None]
cache={}
def pk(m,dur):
    if (m,dur) not in cache:cache[(m,dur)]=pluck(mz(m),dur)
    return cache[(m,dur)]
t=0;b=0
while t<TM['total']:
    r,c=ch[(b//4)%4]
    if b%2==0:put(mus,pk(r-(5 if b%4==2 else 0),.6),t,.9)
    else:
        for m in c:put(mus,pk(m,.25),t,.3)
    for h in(0,1):
        m=mel[(b*2+h)%32]
        if m and ((b//16)%2==0 or b>=48):put(mus,pk(m,.5),t+h*bt/2,.42)
    n=int(.04*SR);put(mus,filt(rng.normal(0,1,n),6000,'high')*np.exp(-np.arange(n)/300),t+bt/2,.10)
    t+=bt;b+=1
mus=mus[:N];mus/=abs(mus).max()
def env(n,k):return np.exp(-np.arange(n)/SR*k)
def fx(k):
    n=int(SR*.5);T=np.arange(n)/SR
    if k=='pop':return np.sin(2*np.pi*(380*T+900*T**2))*env(n,26)
    if k=='golpe':return (np.sin(2*np.pi*170*T)*env(n,28)+.6*filt(rng.normal(0,1,n),1800,'high')*env(n,60))
    if k=='ding':return sum(np.sin(2*np.pi*f*T)*a for f,a in((1568,.6),(2093,.5),(3136,.2)))*env(n,8)
    if k=='chispa':return filt(rng.normal(0,1,n),2500,'high')*(rng.random(n//441+1)>.55).repeat(441)[:n]*env(n,3)*.6
    if k=='bocina':
        g=(T<.16)|((T>.22)&(T<.42));return (np.sign(np.sin(2*np.pi*233*T))*.35+np.sin(2*np.pi*466*T)*.3)*g
    if k=='corcho':return np.sin(2*np.pi*(300*T+2600*T**2))*env(n,18)
    if k=='zum':
        x=filt(rng.normal(0,1,int(SR*.34)),[500,3000],'band');return x*np.hanning(len(x))
    if k=='telegrafo':
        o=np.zeros(n)
        for a,l in((0,.05),(.09,.05),(.18,.13),(.36,.05)):
            i,j=int(a*SR),int((a+l)*SR);o[i:j]=np.sin(2*np.pi*780*np.arange(j-i)/SR)
        return o*.6
    if k=='motor':
        n=int(SR*2.6);o=np.zeros(n)
        for i in range(0,n-3000,int(SR/11)):o[i:i+3000]+=np.sin(2*np.pi*85*np.arange(3000)/SR)*env(3000,45)*(1+.3*rng.random())
        return o*np.hanning(n)**.4
S=np.zeros(N+SR*4);PP={s['id']:s for s in TM['scenes']}
for s in TM['scenes'][1:]:put(S,fx('zum'),s['start']-.17,.5)
for e in json.load(open(d+'/efectos.json')):
    s=PP[e['escena']];a=next(w['a'] for w in s['words'] if w['w'].startswith(e['palabra'])) if 'palabra' in e else 0
    put(S,fx(e['fx']),s['start']+a+e.get('mas',0),e.get('vol',.5))
S=S[:N]
e=filt(abs(v),4,'low');duck=1-.45*np.clip(e/(e.max()*.35),0,1)
v/=abs(v).max();m=mus*.12*duck
fo=np.ones(N);k=int(.7*SR);fo[-k:]=np.linspace(1,0,k)
sf.write(d+'/mezcla.wav',(v*.85+(m+S*.17)*fo)*.8,SR)
