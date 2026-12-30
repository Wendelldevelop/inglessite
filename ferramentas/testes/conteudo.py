# conferência final do conteúdo que vai para o ar, nos 6 idiomas
import json,re,subprocess,unicodedata
import os;P=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';er=[]
ex=json.loads(subprocess.run(['node','-e','const fs=require("fs"),D=process.argv[1];const x=new Function(["conteudo","curso2","curso3","curso4"].map(f=>fs.readFileSync(D+f+".js","utf8")).join("\\n")+";return [CURSO,MAIS,CONVERSAS,MAIS2,CONVERSAS2,MAIS3,CONVERSAS3,MAIS4,CONVERSAS4]")();const o=[],ids=[];const cont={};for(const y of x){if(Array.isArray(y))y.forEach(c=>c.l.forEach(p=>o.push(p)));else for(const k in y)y[k].forEach(l=>{cont[k]??=0;ids.push(k+"-"+cont[k]++);l.p.forEach(p=>o.push(p))})}console.log(JSON.stringify([o,ids]))',P],capture_output=True,text=True).stdout)
pt,ids=ex;print('frases',len(pt),'lições',len(ids))
lim=lambda s:re.sub(r'[\W_]','',unicodedata.normalize('NFD',s.lower()))
for l in ['en','es','fr','ja','ko','zh']:
    j=json.load(open(f'{P}idiomas/{l}.json'));a=json.load(open(f'{P}audio/{l}.json'));rom=l in('ja','ko','zh')
    if [f['n'] for f in j['frases']]!=list(range(len(pt))):er.append((l,'ordem'))
    for f in j['frases']:
        t=f['t'];n=f['n']
        if not t.strip():er.append((l,n,'vazia'))
        if re.search(r'[—–\d]',t):er.append((l,n,'traço ou número',t))
        if rom and not (f.get('r') or '').strip():er.append((l,n,'sem pronúncia'))
        if len(f.get('alt') or [])>5:er.append((l,n,'alternativas demais'))
        if any(lim(x)==lim(t) for x in f.get('alt') or []) :er.append((l,n,'alternativa repetida',t))
        if l in('zh','ja') and len(t.split())>1 and len(t.split())!=len(f['r'].split()):er.append((l,n,'pedaços',t,f['r']))
        if str(n) not in a:er.append((l,n,'sem áudio'))
    if set(j['dicas'])!=set(ids):er.append((l,'dicas',set(ids)^set(j['dicas'])))
    for k,v in j['dicas'].items():
        if len(v)>216 or re.search('[—–"]',v):er.append((l,k,len(v),v[:60]))
    exs=[]
    for g in j['sons']:
        rs=[z['r'] for z in g['i']]
        if len(set(rs))!=len(rs):er.append((l,g['t'],'leitura repetida',rs))
        for z in g['i']:
            if re.search('[—–"]',z['como']+z['pt']):er.append((l,z['s'],z['como']))
            if z['ex'] not in exs:exs.append(z['ex'])
    for i in range(len(exs)):
        if f'x{i}' not in a:er.append((l,'x',i,'sem áudio'))
    print(l,'grupos de sons',len(j['sons']),'exemplos',len(exs))
print('ERROS',len(er));[print(' ',e) for e in er[:40]]
