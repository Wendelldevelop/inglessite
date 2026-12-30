import json,urllib.parse,subprocess,soundfile as sf
from pypinyin import pinyin,Style
from concurrent.futures import ThreadPoolExecutor as TP
R='https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/'
def one(z):
  id,t,r=z;o=f'hu7/{id}.mp3'
  for u in [f'hsk/cmn-{t}.mp3']+([f"syllabs/cmn-{pinyin(t,style=Style.TONE3)[0][0].replace('ü','v')}.mp3"] if len(t)==1 else []):
    q=subprocess.run(['curl','-sfL','-m','20','-o',o,R+urllib.parse.quote(u)])
    if q.returncode==0:
      subprocess.run(['ffmpeg','-v','error','-y','-i',o,'-af','silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.1,areverse','-ar','24000','-ac','1',f'hu7/{id}.wav']);return id,t,r,u,round(len(sf.read(f'hu7/{id}.wav')[0])/24000,2)
  return id,t,r,None,q.returncode
F=[(f['n'],f['t'].replace(' ',''),f['r']) for f in json.load(open('../m7/t/zh.json'))['frases']]
C=list(TP(8).map(one,[x for x in F if len(x[1])<=3 and x[1][-1] not in '。？！']))
print('achou',len([x for x in C if x[3]]));print('faltou',[x[:2]+x[4:] for x in C if not x[3]]);print('duracao estranha',[x for x in C if x[3] and not .25<x[4]<1.6]);json.dump(C,open('hu7/lista.json','w'),ensure_ascii=False)
