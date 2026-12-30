# uso: python3 confere.py en   -> confere t/en.json contra a fonte
import json,sys,re,unicodedata,collections
c=sys.argv[1];D='/tmp/claude-0/s/102702092667/scratchpad/m7/'
F=json.load(open(D+'fonte.json'));T=json.load(open(D+f't/{c}.json'));V=json.load(open(f'/home/user/pipa/idiomas/{c}.json'))
E=[];A=[];tr={f['n']:f for f in T['frases']};dic=T['dicas']
if len(tr)!=len(T['frases']):E.append('número repetido')
rom=c in('zh','ja','ko');jun=c in('zh','ja')
def lim(s):return re.sub(r'[\W_]','',unicodedata.normalize('NFD',s.lower().replace('œ','oe')),flags=re.U) if not rom else re.sub(r'[\W_]','',unicodedata.normalize('NFC',s.lower()))
nv={}
import subprocess
ex=json.loads(subprocess.run(['node','-e','''const fs=require("fs"),D="/home/user/pipa/";const x=new Function(["conteudo","curso2","curso3"].map(f=>fs.readFileSync(D+f+".js","utf8")).join("\\n")+";return [CURSO,MAIS,CONVERSAS,MAIS2,CONVERSAS2,MAIS3,CONVERSAS3]")();const o=[];for(const y of x){if(Array.isArray(y))y.forEach(c=>c.l.forEach(p=>o.push([c.k+"c",p])));else for(const k in y)y[k].forEach(l=>l.p.forEach(p=>o.push([k,p])))}console.log(JSON.stringify(o))'''],capture_output=True,text=True).stdout)
G=collections.defaultdict(list)
for i,(k,p) in enumerate(ex):G[k].append((i,p,V['frases'][i]))
for b in F:
    if 'id' in b:
        d=dic.get(b['id'])
        if not d:E.append(f"{b['id']}: falta a dica")
        else:
            if len(d)>215:E.append(f"{b['id']}: dica com {len(d)} letras (máximo 215)")
            if '—' in d or '–' in d:E.append(f"{b['id']}: dica com travessão")
    for f in b['frases']:
        x=tr.get(f['n'])
        if not x:E.append(f"{f['n']}: falta ({f['pt']})");continue
        t=x['t'];r=x.get('r') or '';al=x.get('alt')
        if not isinstance(al,list) or any(not isinstance(z,str) or not z.strip() for z in al):E.append(f"{f['n']}: alt tem de ser lista de textos")
        if t!=t.strip() or '  ' in t:E.append(f"{f['n']}: espaço sobrando")
        if re.search(r'\d',t):E.append(f"{f['n']}: número em algarismo no t (use por extenso; algarismo só no alt)")
        if re.search(r'[()\[\]/—–"“”«»]',t):E.append(f"{f['n']}: sinal não permitido no t: {t}")
        if c=='fr' and re.search(r'(?<![ \u00a0\u202f])[?!]',t):E.append(f"{f['n']}: em francês, espaço antes de ? e !")
        fim=t[-1] in '.?!。？！'
        if b['nivel'] in('a1','k1') and t[-1] in '.。':E.append(f"{f['n']}: nível 1 sem ponto final")
        if b['nivel'] not in('a1','k1') and not fim:E.append(f"{f['n']}: falta pontuação final")
        if ('?' in f['pt'])!=(('?' in t) or ('？' in t)):A.append(f"{f['n']}: pergunta diferente do português: {f['pt']} | {t}")
        if rom:
            if not r:E.append(f"{f['n']}: falta a pronúncia (r)")
            elif len(t.split())!=len(r.split()):E.append(f"{f['n']}: {len(t.split())} palavras no t e {len(r.split())} no r: {t} | {r}")
            if r and re.search(r'[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]',r):E.append(f"{f['n']}: r tem letra do idioma")
            if r and re.search(r'[.!。]$',r):E.append(f"{f['n']}: r sem ponto final (só ? é permitido)")
            if jun and len(t.replace(' ',''))>5 and ' ' not in t:A.append(f"{f['n']}: separe as palavras com espaço: {t}")
        elif r:E.append(f"{f['n']}: este idioma não usa r")
        if len(t)>(90 if not rom else 70):A.append(f"{f['n']}: longa ({len(t)}): {t}")
        G[b['nivel']].append((f['n'],f['pt'],{'t':t,'alt':al or []}))
for k,L in G.items():
    dono=collections.defaultdict(set)
    for n,p,x in L:
        for z in [x['t'],*(x.get('alt') or [])]:dono[lim(z)].add((n,p))
    vis=set()
    for n,p,x in L:
        if n<356:continue
        for m,q in dono[lim(x['t'])]|set().union(*[dono[lim(z)] for z in x['alt']] or [set()]):
            if m!=n and q!=p and (min(m,n),max(m,n)) not in vis:vis.add((min(m,n),max(m,n)));E.append(f"{n} e {m} ficaram iguais no nível {k}: “{p}” e “{q}” ({x['t']}). Mude uma das novas ou tire o alt que confunde")
for n,p in (T.get('pt') or {}).items():
    if not str(n).isdigit() or int(n) not in tr:E.append(f"pt: número {n} não existe")
print(c,len(tr),'frases,',len(dic),'dicas,',len(E),'erros,',len(A),'avisos')
for x in E[:60]:print('ERRO',x)
for x in A[:30]:print('aviso',x)
