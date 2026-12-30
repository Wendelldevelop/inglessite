# grava tudo de um idioma: python gera.py en   -> out/en/<id>.wav + out/en/rel.json
import sys,json,os,soundfile as sf
from lib import *
l=sys.argv[1];D='/home/user/pipa/idiomas/';J=json.load(open(D+l+'.json'));os.makedirs('out/'+l,exist_ok=True)
tk=[]
F=json.load(open('/tmp/claude-0/s/102702092667/scratchpad/m7/fonte.json'));VZ={f['n']:('M1' if 'quem' in f and f['quem']!='quem estuda' else 'F1') for b in F for f in b['frases']}
J=json.load(open(f'/tmp/claude-0/s/102702092667/scratchpad/m7/t/{l}.json'))
for f in J['frases']:
  t=f['t'].replace(' ','') if l in('ja','zh') else f['t'];tk.append((str(f['n']),t,f.get('r',''),VZ[f['n']]))
tk=tk[int(sys.argv[2])::int(sys.argv[3])]
A=ASR();T=ZH() if l=='zh' else ST();import time;t0=time.time();rel={}
P=f'out/{l}/m7-{sys.argv[2]}.json'
if os.path.exists(P):rel={k:v for k,v in json.load(open(P)).items() if k in{x[0] for x in tk} and v[1]=={x[0]:x[1] for x in tk}[k]}
def corta(w,sr):
  a=np.abs(w);i=np.where(a>.012*max(a.max(),1e-6)*1.5)[0];a0=max(0,i[0]-int(.06*sr));a1=min(len(w),i[-1]+int(.16*sr));w=w[a0:a1].copy();n=int(.01*sr);w[:n]*=np.linspace(0,1,n);w[-n:]*=np.linspace(1,0,n);return w/np.abs(w).max()*.89
def fala_zh(x,k,curto):
  sp=[.9,.82,.96,.76,.86,.72][k];w,_=T.say('请听，'+(x if x[-1] in '。？！' else x+'。'),speed=sp);sr=T.sr;h=int(.01*sr)
  e=np.array([np.abs(w[i:i+h]).max() for i in range(0,len(w)-h,h)]);e=np.convolve(e,np.ones(3)/3,'same');a,b=int(72*.9/sp),int(108*.9/sp);q=e[a:b];m=q.min();i=a+max(np.where(q<=m*1.6+.002)[0]);return w[max(0,i-2)*h:]

sz=lambda:json.dump(rel,open(P,'w'),ensure_ascii=False)
cur=lambda t:(len(t)<5 if l=='zh' else len(t.split())<2 and len(t)<9)
LEJ=json.load(open('ja_ler.json')) if l=='ja' else {}
KJ=[('明日','あした'),('今日中','きょうじゅう'),('私','わたし'),('最初','さいしょ')]
def faz(t,v,k,id=''):
  if l=='ja':
    for a,b in LEJ.get(id,[]):t=t.replace(a,b,1)
    for a,b in KJ:t=t.replace(a,b)
  c=cur(t)
  if l=='zh':return corta(fala_zh(t,k,c),T.sr)
  x=t if k%2==0 or not c else t.rstrip('.。')+('。' if l=='ja' else '.')
  return corta(T.say(x,l,voice=v if k<3 else {'F1':'F2','M1':'M2'}[v],speed=.88 if c else .95,steps=8+4*k),T.sr)
D={id:(t,v) for id,t,r,v in tk};W={}
def poe(id,q,h,k,w):
  sf.write(f'out/{l}/{id}.wav',w,T.sr);rel[id]=[round(q,2),D[id][0],h,k,round(len(w)/T.sr,2)]
for id,(t,v) in D.items():
  if id in rel:continue
  w=faz(t,v,0,id);poe(id,-1,'',0,w);
  if len(rel)%10==0:sz()
sz();print('GRAVADO',round(time.time()-t0),flush=True)
def le(id):return sf.read(f'out/{l}/{id}.wav')[0].astype(np.float32)
fila=[i for i in D if rel[i][0]<0];lote=[];dur=0;lotes=[]
for i in fila:
  d=rel[i][4]+.9
  if dur+d>27:lotes.append(lote);lote=[];dur=0
  lote.append(i);dur+=d
if lote:lotes.append(lote)
import difflib
for lt in lotes:
  g=np.zeros(int(.9*T.sr),np.float32);w=np.concatenate([x for i in lt for x in (le(i),g)]);h=A.ouve(w,T.sr,l);H=chave(h,l);E=[chave(D[i][0],l) for i in lt];e=''.join(E);m=np.zeros(len(e))
  for b in difflib.SequenceMatcher(None,e,H,autojunk=False).get_matching_blocks():m[b.a:b.a+b.size]=1
  p=0
  for i,x in zip(lt,E):
    c=m[p:p+len(x)].mean() if x else 0;p+=len(x)
    if c>=.95:rel[i][0]=round(float(c),2);rel[i][2]='(lote)'
sz();sus=[i for i in D if rel[i][0]<0];print('LOTES',len(lotes),'suspeitos',len(sus),round(time.time()-t0),flush=True)
for i in sus:
  t,v=D[i];best=None
  for k in range(5 if l=='zh' and cur(t) else 3):
    w=le(i) if k==0 else faz(t,v,k,id);h=A.ouve(w,T.sr,l);q=nota(t,h,l)
    if best is None or q>best[0]:best=(q,h,k,w)
    if q>=.93:break
  poe(i,best[0],best[1],best[2],best[3]);sz()
print('FIM',l,len(rel),round(time.time()-t0),[(i,*x[:3]) for i,x in rel.items() if x[0]<.93],flush=True)
