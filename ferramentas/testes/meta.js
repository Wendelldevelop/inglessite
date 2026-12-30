/* termina uma rodada de verdade (última pergunta certa + Continuar) e lê o placar da tela de fim */
const {chromium}=require('playwright');const {perfil,lic,abre}=require('./base.js');(async()=>{const s=await require('./sv.js')(process.argv[2]);const b=await chromium.launch();
const nn=[0,1,2,3,4,5,6,7,8,9,10,11],srs=Object.fromEntries(nn.map(n=>[n,{b:2,d:99999}]));
const roda=async(modo,tipo,antes)=>{const st=perfil('en',modo,1,{fitas:{},srs,total:3});if(antes)st.novas={d:new Date().toLocaleDateString('sv'),n:antes};
 const id=modo+'1-0',L=lic('en-'+modo,[{k:'pick',s:'ler',n:12,ops:[13,12,10,14]}],{tipo,id:tipo==='licao'?id:undefined,fita:0,certos:3,pri:3,tot:3,i:0});
 const p=await abre(b,s,{w:390,h:844,dpr:1,st,hash:'licao',L});const e=[];p.on('pageerror',x=>e.push(x.message));
 await p.click('.op >> nth=1');await p.waitForTimeout(250);await p.click('[data-a=prox]');await p.waitForTimeout(400);
 const t=await p.evaluate(()=>[...document.querySelectorAll('.placar div')].map(d=>(d.querySelector('dd').textContent.trim()||'✓')+' '+d.querySelector('dt').textContent.trim()));
 console.log(modo,tipo,'antes:',antes||0,'→',t.join(' | '),e.join(' ')||'');await p.context().close()};
await Promise.all([roda('a','licao',0),roda('a','licao',1),roda('a','revisao',0),roda('k','licao',0),roda('k','revisao',0),roda('a','treino',0),roda('a','revisao',2),roda('a','licao',2)].map(x=>x.catch(e=>console.log('ERRO',e.message.split('\n')[0]))));await b.close();s.s.close()})()
