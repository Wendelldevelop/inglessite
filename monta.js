/* Depois de mudar idiomas/XX.json ou as lições, rode: node monta.js   (gera idiomas/XX.js, que o site carrega) */
const fs = require('fs'), D = __dirname + '/';
const arq = ['conteudo.js', 'curso2.js', 'curso3.js', 'curso4.js'].filter(f => fs.existsSync(D + f)).map(f => fs.readFileSync(D + f, 'utf8')).join('\n');
const { LEVAS, IDIOMAS } = new Function(arq + `;return{LEVAS:[CURSO,MAIS,CONVERSAS,MAIS2,CONVERSAS2,MAIS3,CONVERSAS3${arq.includes('const MAIS4') ? ',MAIS4,CONVERSAS4' : ''}],IDIOMAS}`)();
let n = 0; for (const x of LEVAS) n += Array.isArray(x) ? x.reduce((a, c) => a + c.l.length, 0) : Object.values(x).flat().reduce((a, l) => a + l.p.length, 0);
for (const c in IDIOMAS) { const x = JSON.parse(fs.readFileSync(D + 'idiomas/' + c + '.json', 'utf8'));
  x.exemplos = [...new Set(x.sons.flatMap(g => g.i.map(s => s.ex)))];
  if (x.frases.length !== n) throw Error(`${c}: ${x.frases.length} frases, o curso tem ${n}`);
  fs.writeFileSync(D + 'idiomas/' + c + '.js', `(window.LINGUA??={}).${c}=${JSON.stringify({ f: x.frases.map(f => [f.t, f.r || '', f.alt || []]), d: x.dicas, s: x.sons, x: x.exemplos || [], a: fs.existsSync(D + 'audio/' + c + '.json') ? JSON.parse(fs.readFileSync(D + 'audio/' + c + '.json')) : {} })}`); console.log(c, 'ok'); }
