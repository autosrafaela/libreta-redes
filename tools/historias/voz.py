# Voz + tiempos por palabra. Uso: python3 voz.py <carpeta con guion.json>  -> voz.wav, tiempos.json
import json,os,re,sys,numpy as np,soundfile as sf
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','voice.py')).read().replace('\nmain()\n','\n')
exec(src)
d=sys.argv[1]; g=json.load(open(d+'/guion.json'))
import sherpa_onnx
# Voz del narrador: Supertonic 3 (voz masculina 5). Se baja sola la primera vez.
ST="sherpa-onnx-supertonic-3-tts-int8-2026-05-11"; D=os.path.join(CACHE,ST)+"/"
if not os.path.exists(D+"voice.bin"):
    os.makedirs(CACHE,exist_ok=True); tb=CACHE+"/st.tar.bz2"
    urllib.request.urlretrieve("https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/"+ST+".tar.bz2",tb)
    with tarfile.open(tb) as q: q.extractall(CACHE)
_t=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(num_threads=2,supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(duration_predictor=D+"duration_predictor.int8.onnx",text_encoder=D+"text_encoder.int8.onnx",vector_estimator=D+"vector_estimator.int8.onnx",vocoder=D+"vocoder.int8.onnx",tts_json=D+"tts.json",unicode_indexer=D+"unicode_indexer.bin",voice_style=D+"voice.bin"))))
class tts:
    @staticmethod
    def generate(x,sid=0,speed=1.05):
        c=sherpa_onnx.GenerationConfig();c.sid=g.get('voz',5);c.num_steps=16;c.speed=speed;c.extra={'lang':'es'};return _t.generate(x,c)
EXTRA=list(g.get('pronunciar',{}).items())  # cómo se dicen números y nombres raros
GAP=.42; out=[];t=0.0;scenes=[]
def spoken(w):
    for a,b in EXTRA: w=re.sub(re.escape(a),b,w)
    return fix(w)
for s in g['scenes']:
    a=tts.generate(spoken(s['say']),sid=0,speed=g.get('voiceSpeed',1.05)); sr=a.sample_rate; x=np.array(a.samples,dtype='float32')
    h=int(sr*.01); e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)]); v=e>max(e)*.035
    i0=v.argmax(); i1=len(v)-v[::-1].argmax(); x=x[max(0,i0-2)*h:(i1+6)*h]; v=v[max(0,i0-2):i1+6]
    # silencios internos
    gaps=[];i=0
    while i<len(v):
        if not v[i]:
            j=i
            while j<len(v) and not v[j]: j+=1
            if i>5 and j<len(v)-7: gaps.append((i*.01,j*.01))
            i=j
        else:i+=1
    ws=s['say'].split(); chunks=[[]]
    for w in ws:
        chunks[-1].append(w)
        if re.search(r'[.,:;?]$',w): chunks.append([])
    chunks=[c for c in chunks if c]
    L=len(x)/sr
    # elige, para cada signo de puntuación, el silencio que mejor cae donde se lo espera
    W=[sum(len(re.sub(r'\W','',spoken(w)))+1.5 for w in c) for c in chunks]; exp=np.cumsum(W)[:-1]/sum(W)*L
    import itertools
    n=len(exp); best=None
    cand=sorted(gaps,key=lambda q:q[0]-q[1])[:12]; cand.sort()
    for co in itertools.combinations(cand,n):
        c=sum(abs((q[0]+q[1])/2-e)-3*(q[1]-q[0]) for q,e in zip(co,exp))
        if best is None or c<best[0]: best=(c,co)
    big=list(best[1]) if best else []
    if len(big)<n: chunks=[ws]; big=[]
    edges=[0]+[z for q in big for z in q]+[L-.05]; words=[]
    for k,c in enumerate(chunks):
        A,B=edges[2*k],edges[2*k+1]; wt=[len(re.sub(r'\W','',spoken(w)))+1.5 for w in c]; p=A
        for w,q in zip(c,wt):
            n=p+(B-A)*q/sum(wt); words.append({'w':w,'a':round(p,3),'b':round(n,3)}); p=n
    scenes.append({'id':s['id'],'start':round(t,3),'dur':round(L+GAP,3),'words':words})
    out+=[x,np.zeros(int(GAP*sr),'float32')]; t+=L+GAP
tail=1.6; scenes[-1]['dur']=round(scenes[-1]['dur']+tail,3); out.append(np.zeros(int(tail*sr),'float32'))
sf.write(d+'/voz.wav',np.concatenate(out),sr); json.dump({'total':round(t+tail,3),'scenes':scenes},open(d+'/tiempos.json','w'),ensure_ascii=False)
for s in scenes: print(s['id'],s['start'],s['dur'],' '.join(f"{w['w']}@{w['a']:.2f}" for w in s['words']))
print('total',t+tail)
