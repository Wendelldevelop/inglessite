# põe t/XX.json dentro do site: frases 356 a 944, dicas novas e correções de pronúncia (pode rodar de novo quantas vezes quiser)
import json,sys
D='/home/user/pipa/idiomas/';B='/tmp/claude-0/s/102702092667/scratchpad/m7/'
F=json.load(open(B+'fonte.json'));ordem=[f['n'] for b in F for f in b['frases']];ids=[b['id'] for b in F if 'id' in b]
L={}
for c in ['en','zh','ko','fr','ja','es']:
    try:T=json.load(open(f'{B}t/{c}.json'))
    except FileNotFoundError:print(c,'ainda não chegou');continue
    J=json.load(open(f'{B}base/idiomas/{c}.json'));t={f['n']:f for f in T['frases']}
    novas=[{'n':n,'t':t[n]['t'],'r':t[n].get('r') or '','alt':t[n].get('alt') or []} for n in ordem]
    J['frases']=J['frases'][:356]+novas
    for n,r in (T.get('corrige') or {}).items():
        f=J['frases'][int(n)];assert f['n']==int(n) or 'n' not in f
        assert len(f['t'].split())==len(r.split()),(c,n,f['t'],r);f['r']=r
    for i in ids:J['dicas'][i]=T['dicas'][i]
    json.dump(J,open(D+c+'.json','w'),ensure_ascii=False,indent=1)
    L[c]={int(k):v for k,v in (T.get('pt') or {}).items()};print(c,len(J['frases']),'frases,',len(J['dicas']),'dicas,',len(L[c]),'detalhes em português,',len(T.get('corrige') or {}),'pronúncias corrigidas')
json.dump(L,open(B+'pt_local.json','w'),ensure_ascii=False,indent=1);print(L)
