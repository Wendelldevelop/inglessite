/* simula 210 dias seguindo sempre o botão principal. uso: node sim7.js */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs');const D='/home/user/pipa';
(async()=>{const mt={js:'text/javascript',css:'text/css',html:'text/html',mp3:'audio/mpeg',woff2:'font/woff2'};
const s=http.createServer((q,r)=>{let f=D+decodeURIComponent(q.url.split(/[?#]/)[0]);if(f.endsWith('/'))f+='index.html';if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[f.split('.').pop()]||'text/plain'});let b=fs.readFileSync(f);if(f.endsWith('app.js'))b=b.toString().replace(/\}\s*$/,'window.X={A,P,missao,vencidos,segue,responde,at,feitas,S,L:()=>L,set:l=>{L=l}};\n}');r.end(b)});await new Promise(k=>s.listen(0,k));const U='http://localhost:'+s.address().port+'/';
const b=await chromium.launch();
const run=async(tag,modo,lang,nivel,acerto,meta)=>{const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>console.log('JS',e.message));await p.clock.install({time:new Date('2027-01-04T10:00:00')});await p.goto(U);
await p.evaluate(([m,l,n,t])=>{localStorage.pipa=JSON.stringify({cur:'x',perfis:{x:{lang:l,modo:m,nivel:n,fitas:{},srs:{},sk:{},total:0}},dias:{},meta:t,rom:true,efeito:false})},[modo,lang,nivel,meta]);await p.goto(U+'#trilha');await p.reload();await p.waitForSelector('.tr');
const out=[],D0=Date.UTC(2027,0,4,13);const t0=Date.now();
for(let d=0;d<210;d++){await p.clock.setFixedTime(new Date(D0+d*864e5));
 out.push(await p.evaluate(([ac])=>{const X=window.X,A=X.A,r=[];let q=0;while(q++<8&&X.feitas(X.P())<X.S.meta){const m=X.missao(X.P());r.push(m[0]);if(m[0]==='subir'){X.P().nivel++;X.P().mes=0;continue}A[m[0]](m[3]);let g=0;while(X.L()&&!X.L().fim&&g++<90){const e=X.at();if(['novo','dica','hist','som'].includes(e.k))X.segue();else if(e.k==='livre')A['livre-ok']();else{X.responde(e.rep||Math.random()<ac?1:0,{});X.segue()}}}
  return{r,bateu:X.feitas(X.P())>=X.S.meta,selos:Object.keys(X.P().selos).length,v:X.vencidos(X.P()).length,t:X.P().total,ult:X.missao(X.P())[1]}},[acerto]))}
const c={};out.flatMap(o=>o.r).forEach(x=>c[x]=(c[x]||0)+1);const nov=out.map((o,i)=>o.r.some(x=>x!=='revisao')?i+1:0),fim=Math.max(...nov);
console.log(`${tag}: ${JSON.stringify(c)} | meta batida ${out.filter(o=>o.bateu).length} de 210 dias | selos ${out.at(-1).selos}, dia de cada selo ${[...Array(7)].map((_,i)=>out.findIndex(o=>o.selos>i)+1).filter(Boolean)} | último dia com coisa nova ${fim} | fitas ${out.at(-1).t} | vencidas no fim ${out.at(-1).v} | ${out.at(-1).ult} | ${Date.now()-t0} ms`);await p.close()};
const Q={a:[['adulto 90% inglês','a','en',1,.9,2],['adulto 80% japonês','a','ja',1,.8,2]],b:[['kids 88% inglês','k','en',1,.88,2],['adulto nível 2, 88%','a','es',2,.88,2]]}[process.argv[2]||'a'];
await Promise.all(Q.map(q=>run(...q)));await b.close();s.close()})()
