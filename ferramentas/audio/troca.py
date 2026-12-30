# troca ou acrescenta áudios num pacote sem mexer nos outros: python troca.py en-325 ko-339 ja-x40 ...
import json,subprocess,sys,collections
V='/tmp/claude-0/s/102702092667/scratchpad/v/';M='/tmp/claude-0/s/102702092667/scratchpad/m7/base/'
enc=lambda f:subprocess.check_output(['ffmpeg','-v','error','-i',f,'-af','loudnorm=I=-17:TP=-1.5:LRA=11,apad=pad_dur=0.12','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','56k','-write_xing','0','-id3v2_version','0','-write_id3v1','0','-f','mp3','-'])
novo=collections.defaultdict(dict)
for a in sys.argv[1:]:
  l,i=a.split('-');novo[l][i]=enc(f'{V}out/novo/{a}.wav')
def refaz(ind,pasta,l,N):
  J=json.load(open(ind));D={}
  for i,(k,a,t) in J.items():
    if k not in D:D[k]=open(f'{pasta}{l}-{k}.mp3','rb').read()
    assert a+t<=len(D[k]),(l,i)
  muda={J[i][0] if i in J else 'x' for i in N};antes={i:D[k][a:a+t] for i,(k,a,t) in J.items()}
  for k in muda:
    ids=sorted([i for i in J if J[i][0]==k],key=lambda i:J[i][1])+[i for i in N if i not in J and k=='x'];b=bytearray()
    for i in ids:
      y=N.get(i,antes.get(i));assert len(y)>1200,(l,i,len(y));J[i]=[k,len(b),len(y)];b+=y
    open(f'{pasta}{l}-{k}.mp3','wb').write(b)
  json.dump(J,open(ind,'w'),separators=(',',':'))
  # confere: tudo o que não foi trocado continua idêntico
  for i,(k,a,t) in J.items():
    y=open(f'{pasta}{l}-{k}.mp3','rb').read()[a:a+t] if k in muda else antes[i];assert y==N.get(i,antes.get(i)),(l,i)
  print(l,pasta.split('/')[-3:],len(J),'áudios; pacotes refeitos:',sorted(muda))
for l,N in novo.items():
  refaz(f'/home/user/pipa/audio/{l}.json','/home/user/pipa/audio/',l,N)
  refaz(f'{M}{l}.json',M+'audio/',l,N)
