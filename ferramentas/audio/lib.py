import json,re,os,unicodedata,numpy as np,onnxruntime as ort
os.environ['HF_HUB_OFFLINE']='1'
TH=int(os.environ.get('TH','1'))
class ZH:
  def __init__(s):
    from misaki import zh
    s.g=zh.ZHG2P(version='1.1');s.v=json.load(open('m/zh/tok.json'))['model']['vocab'];o=ort.SessionOptions();o.intra_op_num_threads=TH
    s.s=ort.InferenceSession('m/zh/model.onnx',o);s.b=np.fromfile('m/zh/zf_001.bin',np.float32).reshape(-1,1,256);s.sr=24000
  def say(s,x,speed=.9,**k):
    p=s.g(x);p=p[0] if isinstance(p,tuple) else p;t=[s.v[c] for c in p if c in s.v];miss=[c for c in p if c not in s.v]
    if miss:print('MISS',x,miss)
    return s.s.run(None,{'input_ids':np.array([[0,*t,0]]),'style':s.b[len(t)],'speed':np.array([speed],np.float32)})[0].squeeze(),p
class ST:
  def __init__(s):
    from supertonic import TTS
    s.t=TTS(intra_op_num_threads=TH,inter_op_num_threads=1,auto_download=False);s.sr=s.t.sample_rate;s.st={}
  def say(s,x,lang,voice='F1',speed=.95,steps=8):
    s.st.setdefault(voice,s.t.get_voice_style(voice));w,_=s.t.synthesize(x,s.st[voice],lang=lang,total_steps=steps,speed=speed);return w.squeeze()
class ASR:
  def __init__(s):
    from faster_whisper import WhisperModel
    import glob;s.m=WhisperModel(glob.glob('/root/.cache/huggingface/hub/models--Systran--faster-whisper-small/snapshots/*')[0],compute_type='int8',cpu_threads=TH)
  def ouve(s,w,sr,lang,leve=False):
    n=int(len(w)*16000/sr);a=np.interp(np.arange(n)*sr/16000,np.arange(len(w)),w).astype(np.float32)
    g,_=(s.b if leve else s.m).transcribe(np.pad(a,(4000,8000)),language=lang,beam_size=1 if leve else 3,condition_on_previous_text=False,without_timestamps=True);return ''.join(x.text for x in g).strip()
import pypinyin,pykakasi
K=pykakasi.kakasi()
def chave(x,l):
  if l=='zh':return ''.join(pypinyin.lazy_pinyin(re.sub(r'\W','',x)))
  if l=='ja':x=''.join(i['hira'] for i in K.convert(x))
  x=unicodedata.normalize('NFD',x.lower().replace('œ','oe'));return ''.join(c for c in x if c.isalnum() or c in '\u3099\u309a')
def nota(a,b,l):
  import difflib;a,b=chave(a,l),chave(b,l);return difflib.SequenceMatcher(None,a,b).ratio()
