const {chromium}=require('playwright');const lg=process.argv[2],so=process.argv[4];let U;
(async()=>{const sv=await require('./sv.js')(process.argv[3]);U=sv.U;const b=await chromium.launch();const errs={},add=(k)=>errs[k]=(errs[k]||0)+1;let tot={};
await Promise.all(['a','k'].map(async m=>{for(const nv of[1,2,3]){if(so&&so!==m+nv)continue;const c=await b.newContext({viewport:{width:360,height:740},reducedMotion:'reduce'});await c.addInitScript(()=>{window.__a=0;HTMLMediaElement.prototype.play=function(){window.__a++;return Promise.resolve()};window.SpeechRecognition=undefined;window.webkitSpeechRecognition=class{start(){window.__r=this}stop(){this.onend()}abort(){}};window.__diz=t=>window.__r.onresult({results:[Object.assign([{transcript:t}],{isFinal:true})]})});const p=await c.newPage();p.on('pageerror',e=>add(m+nv+' JS '+e.message));
await p.goto(U);await p.evaluate(([l,m,n])=>{localStorage.setItem('pipa',JSON.stringify({cur:'x',perfis:{x:{lang:l,modo:m,nivel:n,fitas:{},srs:{},sk:{},total:0}},dias:{},meta:2,rom:true,efeito:false,micKids:true}))},[lg,m,nv]);await p.goto(U+'#trilha');await p.reload();await p.waitForSelector('.tr');
const r=await p.evaluate(async([l,m,nv])=>{const out={},er={},E=k=>er[k]=(er[k]||0)+1,W=()=>new Promise(r=>{const t=setTimeout(r,60);addEventListener('hashchange',()=>{clearTimeout(t);setTimeout(r,0)},{once:true})});const q=s=>document.querySelector('#app '+s);const get=()=>JSON.parse(localStorage.getItem('pipa-licao2'));
const LG=window.LINGUA[l];let step=0;
const run=async(sel,nome)=>{const aba=/=(voz|sons|treino)\]/.test(sel)?'treinar':'trilha';if(!q('.ap[data-aba='+aba+']')){location.hash=aba;await W()}const b0=q(sel);if(!b0)return E('sem botao '+sel);b0.click();await W();
 for(let s=0;s<80;s++){const L=get();if(!L){E('L nulo '+nome);return}if(L.fim)break;const e=L.ex[L.i];step++;out[e.k]=(out[e.k]||0)+1;
  if(document.documentElement.scrollWidth>innerWidth)E('overflow '+e.k+' '+(e.n??e.id??e.g+'-'+e.x));const tx=document.querySelector('#app').innerText;if(/undefined|NaN|\bnull\b|\[object/.test(tx))E('texto ruim '+e.k+' '+tx.match(/.{0,20}(undefined|NaN|null|\[object).{0,10}/)[0]);
  if(e.ops&&(e.ops.length<2||new Set(e.ops).size!==e.ops.length))E('ops '+e.k+' '+e.n+JSON.stringify(e.ops));
  const mal=Math.random()<.18;let ok=true;const C=(a,v)=>{const x=[...document.querySelectorAll('#app [data-a="'+a+'"]')].find(z=>v===undefined||z.dataset.v===String(v));if(!x)E('falta '+a+' em '+e.k);else x.click()};
  if(e.k==='hist'&&m==='k'&&q('[data-a=pagina]')){C('pagina');continue}
  if(['novo','dica','som','hist'].includes(e.k)){C('visto');continue}
  if(e.k==='livre'){C('ver');C('livre-ok');await W();continue}
  if(e.ops){const cert=e.k==='lacuna'?e.certa:e.k==='letra'?e.x:e.k==='perg'?null:e.n;let i=cert===null?0:e.ops.indexOf(cert);if(i<0)E('sem certa');if(mal){i=(i+1)%e.ops.length;ok=false}C('resp',i);if(cert===null)ok=null}
  else if(e.k==='pares'){if(e.ns.length<2)E('pares curto');if(mal){C('par-a',e.ns[0]);C('par-b',e.ns[1])}for(const n of e.ns){C('par-a',n);C('par-b',n)}}
  else if(e.k==='monta'){let o=e.w.map((_,i)=>i);if(mal){o.reverse();ok=null}for(const i of o)C('poe',i);C('conf-monta')}
  else if(e.k==='digita'){const f=LG.f[e.n];const d=q('#dig');const ops=[f[0],f[1]||f[0],...f[2]];d.value=mal?'xyz '+f[0].split(' ')[0]:ops[Math.random()*ops.length|0];C('conf-dig');ok=!mal}
  else if(e.k==='fala'){if(q('#ditado'))E('teclado ainda aparece');if(!q('#bmic')){E('sem microfone');C('fala-pula');continue}
   const z=Math.random();if(z<.15){C('fala-pula');continue}
   const diz=t=>{C('mic');if(!document.querySelector('#escuta[open]'))E('nao abriu escuta');__diz(t)};
   if(mal){for(let z=0;z<3;z++){diz('zzz qqq');if(!q('.veredito.nao,.fb.ruim'))E('sem errado')}}else{diz(LG.f[e.n][0]);if(!q('.fb.bom'))E('sem certo '+e.n)}
   if(document.querySelector('#escuta'))E('escuta ficou');ok=!mal}
  const f=get();if(!q('.fb'))E('sem fb '+e.k+' '+e.n);else if(ok!==null&&!!q('.fb.bom')!==ok)E('julgou errado '+e.k+' n'+e.n+' '+ok+' '+q('.fb').innerText.slice(0,60));if(q('.fb')&&/undefined/.test(q('.fb').innerText))E('fb undefined '+e.k);
  if(document.documentElement.scrollWidth>innerWidth)E('overflow fb '+e.k+' '+e.n);
  C('prox');if(!get()){await W();return}}
 if(!q('.vit'))E('nao terminou '+nome+' '+JSON.stringify(get()?.ex.length));else out['vitoria']=(out.vitoria||0)+1;location.hash='trilha';await W();await W()};
 const meses=[...document.querySelectorAll('#app [data-a=ver-mes]')].map(x=>+x.dataset.v).filter(n=>(m==='a'?(nv===1?[1,2]:nv===2?[3,4,5]:[6,7]):(nv===1?[1,2,3]:nv===2?[4,5]:[6,7])).includes(n));if(!meses.length)E('sem meses');
 const abre=async M=>{if(!q('.tr')){location.hash='trilha';await W()}const b=q(`[data-a=ver-mes][data-v="${M}"]`);if(!b)E('sem mes '+M);else{b.click();await W()}};
 for(const M of meses){await abre(M);if(!q('.etapa'))E('sem etapa');const ids=[...document.querySelectorAll('#app .etapa [data-a=licao]')].map(x=>x.dataset.v);out['licoes'+M]=ids.length;const cv=[...document.querySelectorAll('#app .etapa [data-a=conversa]')].map(x=>x.dataset.v);out['conv'+M]=cv.length;
  for(let f=0;f<3;f++)for(const id of ids){await abre(M);await run(`[data-a=licao][data-v="${id}"]`,id)}
  for(const i of cv)for(let f=0;f<3;f++){await abre(M);await run(`[data-a=conversa][data-v="${i}"]`,'conv'+i)}
  location.hash='treinar';await W();const vz=[...document.querySelectorAll('#app [data-a=voz]')].map(x=>x.dataset.v);out['voz'+M]=vz.length;for(const i of vz){await abre(M);await run(`[data-a=voz][data-v="${i}"]`,'voz'+i)}
  await abre(M);await run(`[data-a=exame][data-v="${M}"]`,'exame'+M);}
 location.hash='treinar';await W();const sn=[...document.querySelectorAll('#app [data-a=sons]')].map(x=>x.dataset.v);out.sons=sn.length;for(const i of sn)await run(`[data-a=sons][data-v="${i}"]`,'sons'+i);
 for(const k of['ler','ouvir','falar','escrever'])await run(`[data-a=treino][data-v="${k}"]`,k);
 const S=JSON.parse(localStorage.pipa);for(const n in S.perfis.x.srs)S.perfis.x.srs[n].d=1;S.perfis.x.fitasOk=1;return{out,er,S,step}},[lg,m,nv]);
for(const k in r.out)tot[k]=(tot[k]||0)+r.out[k];for(const k in r.er)add(m+nv+' '+k+' x'+r.er[k]);
await p.evaluate(S=>{localStorage.pipa=JSON.stringify(S)},r.S);await p.reload();await p.waitForSelector('.tr');const t=await p.innerText('.ceu .hj');if(!/cada habilidade|prova|[Rr]evis/.test(t))add('missao '+t);await p.click('.ceu .btn');await p.waitForTimeout(80);if(!(await p.innerText('#app')).length)add('rev vazia');
await c.close()}}));
console.log(lg,JSON.stringify(tot),Object.entries(errs).slice(0,25).map(x=>'\n  '+x.join(' :')).join(''));sv.s.close();await b.close()})()
