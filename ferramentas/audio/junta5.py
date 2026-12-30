# monta todos os pacotes de áudio: frases antigas (copiadas sem recomprimir) e novas (356 a 944)
import json,subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor as TP
M='/tmp/claude-0/s/102702092667/scratchpad/m7/';V='/tmp/claude-0/s/102702092667/scratchpad/v/';R='/home/user/pipa/audio/';PK=json.load(open(M+'pacotes.json'))
for l in sys.argv[1:]:
  B=json.load(open(M+f'base/{l}.json'));C={}
  def velho(n):
    k,i,t=B[str(n)];f=f'{M}base/audio/{l}-{k}.mp3'
    if f not in C:C[f]=open(f,'rb').read()
    b=C[f][i:i+t];assert len(b)==t,(l,n);return b
  enc=lambda n:subprocess.check_output(['ffmpeg','-v','error','-i',f'{V}out/{l}/{n}.wav','-af','loudnorm=I=-17:TP=-1.5:LRA=11,apad=pad_dur=0.12','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','56k','-write_xing','0','-id3v2_version','0','-write_id3v1','0','-f','mp3','-'])
  X={k:v for k,v in B.items() if not k.isdigit()};assert all(v[0]=='x' for v in X.values())
  novos=dict(zip(range(356,945),TP(4).map(enc,range(356,945))));P={}
  for n in range(945):
    b=velho(n) if n<356 else novos[n];assert len(b)>1200,(l,n,len(b));q=P.setdefault(PK[n],bytearray());X[str(n)]=[PK[n],len(q),len(b)];q+=b
  for f in os.listdir(R):
    if f.startswith(l+'-') and f!=l+'-x.mp3':os.remove(R+f)
  for k in P:open(f'{R}{l}-{k}.mp3','wb').write(P[k])
  json.dump(X,open(R+l+'.json','w'),separators=(',',':'));print(l,len(X),len(P),'pacotes',sum(map(len,P.values()))//1024,'KB; maior',max(map(len,P.values()))//1024,'KB',flush=True)
