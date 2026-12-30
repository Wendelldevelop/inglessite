/* ajuda comum: perfis, lições prontas e abrir página */
const {chromium}=require('playwright');
const perfil=(lang,modo,nivel=1,o={})=>({cur:lang+'-'+modo,perfis:{[lang+'-'+modo]:{lang,modo,nivel,fitas:{},srs:{},sk:{},total:0,conv:{},sons:{},voz:{},selos:{},...o}},dias:{},meta:2,rom:true,efeito:false,micKids:false});
const lic=(p,ex,o={})=>({tipo:'licao',t:'Pedir no café',ex,i:0,certos:0,erros:0,serie:0,seguidos:0,pri:0,tot:0,reps:0,lemb:0,errados:[],r:null,id:'a1-2',fita:0,p,...o});
const abre=async(b,sv,{w=390,h=844,st,L,T,R,hash='trilha',cs='light',dpr=1,claude}={})=>{const c=await b.newContext({viewport:{width:w,height:h},colorScheme:cs,deviceScaleFactor:dpr,reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(6000);p.erros=[];p.on('pageerror',e=>{p.erros.push(e.message);console.log('JS',e.message)});p.on('response',r=>r.status()>399&&console.log('HTTP',r.status(),r.url()));
await p.addInitScript(([st,L,T,R])=>{if(localStorage.pronto)return;localStorage.pronto=1;if(st)localStorage.pipa=JSON.stringify(st);if(L)localStorage['pipa-licao2']=JSON.stringify(L);if(T)localStorage['pipa-teste2']=JSON.stringify(T);if(R)localStorage['pipa-rascunho']=JSON.stringify(R)},[st,L,T,R]);
await p.goto(sv.U+'#'+hash);await p.waitForTimeout(350);return p};
module.exports={chromium,perfil,lic,abre,sv:require('./sv.js')};
