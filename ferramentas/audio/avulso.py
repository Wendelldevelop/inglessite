# grava áudios avulsos: python avulso.py lista.json parte total   (lista: [[id, idioma, [textos para falar], texto certo, voz]])
import sys,json,os,soundfile as sf
from lib import *
Q=json.load(open(sys.argv[1]))[int(sys.argv[2])::int(sys.argv[3])];os.makedirs('out/novo',exist_ok=True)
T=ST();A=ASR();R={}
def corta(w,sr):
  a=np.abs(w);i=np.where(a>.012*max(a.max(),1e-6)*1.5)[0];a0=max(0,i[0]-int(.06*sr));a1=min(len(w),i[-1]+int(.16*sr));w=w[a0:a1].copy();n=int(.01*sr);w[:n]*=np.linspace(0,1,n);w[-n:]*=np.linspace(1,0,n);return w/np.abs(w).max()*.89
for id,l,tx,certo,v in Q:
  best=None;curto=len(certo)<9
  for k in range(6):
    t=tx[k%len(tx)];j=k//len(tx)
    if curto and j%2: t=t.rstrip('.。')+('。' if l=='ja' else '.')
    w=corta(T.say(t,l,voice=v if k<5 else {'F1':'F2','M1':'M2'}[v],speed=.88 if curto else .95,steps=8+3*k),T.sr);h=A.ouve(w,T.sr,l);q=nota(certo,h,l)
    if best is None or q>best[0]+1e-6:best=(q,h,k,w,t)
    if q>=.99:break
  sf.write(f'out/novo/{l}-{id}.wav',best[3],T.sr);R[f'{l}-{id}']=[round(best[0],2),certo,best[1],best[2],round(len(best[3])/T.sr,2),best[4]];print(f'{l}-{id}',*R[f'{l}-{id}'],flush=True)
json.dump(R,open(f'out/novo/rel-{sys.argv[2]}.json','w'),ensure_ascii=False)
