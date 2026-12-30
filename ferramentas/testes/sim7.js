/* simula 210 dias seguindo sempre o botão principal. uso: node sim7.js */
const {chromium}=require('playwright');const D=require('path').resolve(__dirname,'../..');
(async()=>{const {s,U}=await require('./sv.js')(D,1);
const b=await chromium.launch();
const run=async(tag,modo,lang,nivel,acerto,meta)=>{const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>console.log('JS',e.message));await p.clock.install({time:new Date('2027-01-04T10:00:00')});await p.goto(U);
await p.evaluate(([m,l,n,t])=>{localStorage.pipa=JSON.stringify({cur:'x',perfis:{x:{lang:l,modo:m,nivel:n,fitas:{},srs:{},sk:{},total:0}},dias:{},meta:t,rom:true,efeito:false})},[modo,lang,nivel,meta]);await p.goto(U+'#trilha');await p.reload();await p.waitForSelector('.tr');await p.waitForFunction(()=>!!TX[P().lang]);
const out=[],D0=Date.UTC(2027,0,4,13);const t0=Date.now();
for(let d=0;d<210;d++){await p.clock.setFixedTime(new Date(D0+d*864e5));
 out.push(await p.evaluate(([ac])=>{const r=[];let q=0;while(q++<8&&feitas(P())<S.meta){const m=missao(P());r.push(m.a);if(m.a==='subir'){P().nivel++;P().mes=0;continue}A[m.a](m.v);let g=0;while(L&&!L.fim&&g++<90){const e=at();if(['novo','dica','hist','som'].includes(e.k))segue();else if(e.k==='livre')A['livre-ok']();else{responde(e.rep||Math.random()<ac?1:0,{});segue()}}}
  return{r,bateu:feitas(P())>=S.meta,selos:Object.keys(P().selos).length,v:vencidos(P()).length,t:P().total,ult:missao(P()).t}},[acerto]))}
const c={};out.flatMap(o=>o.r).forEach(x=>c[x]=(c[x]||0)+1);const nov=out.map((o,i)=>o.r.some(x=>x!=='revisao')?i+1:0),fim=Math.max(...nov);
console.log(`${tag}: ${JSON.stringify(c)} | meta batida ${out.filter(o=>o.bateu).length} de 210 dias | selos ${out.at(-1).selos}, dia de cada selo ${[...Array(7)].map((_,i)=>out.findIndex(o=>o.selos>i)+1).filter(Boolean)} | último dia com coisa nova ${fim} | fitas ${out.at(-1).t} | vencidas no fim ${out.at(-1).v} | ${out.at(-1).ult} | ${Date.now()-t0} ms`);await p.close()};
const Q={a:[['adulto 90% inglês','a','en',1,.9,2],['adulto 80% japonês','a','ja',1,.8,2]],b:[['kids 88% inglês','k','en',1,.88,2],['adulto nível 2, 88%','a','es',2,.88,2]]}[process.argv[2]||'a'];
await Promise.all(Q.map(q=>run(...q)));await b.close();s.close()})()
