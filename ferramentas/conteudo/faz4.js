/* junta adulto.json + kids.json em curso4.js */
const fs=require('fs'),D=__dirname+'/',le=f=>fs.existsSync(D+f)?JSON.parse(fs.readFileSync(D+f)):null;const a=le('adulto.json')||{a1:[],a2:[],a3:[],conversas:[],meses:Array.from({length:7},(_,i)=>({t:'Mês '+(i+1),d:'Você vai aprender.'}))},k=le('kids.json');
const j=x=>JSON.stringify(x),li=l=>`    { t: ${j(l.t)}, can: ${j(l.can)}, p: ${j(l.p)}${l.pic?`, pic: ${j(l.pic)}`:''}${l.q?`,\n      q: ${j(l.q)}`:''} }`;
const o=['a1','a2','a3','k1','k2','k3'].map(n=>`  ${n}: [\n${(a[n]||k[n]).map(li).join(',\n')}\n  ]`).join(',\n');
fs.writeFileSync('/home/user/pipa/curso4.js',`/* QUINTA LEVA: completa os sete meses. Vem depois de CONVERSAS3 na numeração. Só acrescente no fim. */
const MAIS4 = {\n${o}\n};
const CONVERSAS4 = [\n${[...a.conversas,...k.conversas].map(c=>`  { k: ${j(c.k)}, t: ${j(c.t)}, quem: ${j(c.quem)}, l: ${j(c.l)} }`).join(',\n')}\n];
/* nome de cada mês e o que a pessoa consegue fazer no fim dele */
const MESES = {\n  a: [\n${a.meses.map(m=>'    '+j(m)).join(',\n')}\n  ],\n  k: [\n${k.meses.map(m=>'    '+j(m)).join(',\n')}\n  ]\n};\n`);
const L=le('pt_local.json')||{},ln=Object.entries(L).filter(([,v])=>Object.keys(v).length).map(([c,v])=>`Object.assign(PT_LOCAL.${c} ??= {}, ${j(v)});`);
if(ln.length)fs.appendFileSync('/home/user/pipa/curso4.js',`/* português mais exato quando o idioma pede um detalhe */\n${ln.join('\n')}\n`);
