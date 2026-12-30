/* de cada frase para o pacote de áudio: um por etapa (adulto), por mês (Kids) ou por conversa */
const fs=require('fs'),D='/home/user/pipa/';const src=['conteudo','curso2','curso3','curso4'].map(f=>fs.readFileSync(D+f+'.js','utf8')).join('\n');
const {L}=new Function(src+';return{L:[CURSO,MAIS,CONVERSAS,MAIS2,CONVERSAS2,MAIS3,CONVERSAS3,MAIS4,CONVERSAS4]}')();
const INI={a1:1,a2:3,a3:6,k1:1,k2:4,k3:6},cont={},O=[];let c=0;
for(const x of L){if(Array.isArray(x))for(const v of x){v.l.forEach(()=>O.push('c'+c));c++}
 else for(const k in x)for(const l of x[k]){const i=cont[k]=(cont[k]??-1)+1,m=INI[k]+(i/(k[0]==='a'?18:9)|0),p=k[0]==='a'?`m${m}${'abc'[(i%18)/6|0]}`:`k${m}m`;l.p.forEach(()=>O.push(p))}}
fs.writeFileSync(__dirname+'/pacotes.json',JSON.stringify(O));console.log(O.length,new Set(O).size,'pacotes')
