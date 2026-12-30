/* A página inicial: idioma, frases dos níveis, jogo, meses, cursos de fora e planos. A aula dentro do celular fica em aula.js. */
const preenche = (s, v) => document.querySelectorAll(s).forEach(x => x.textContent = v);
for (const m of ['a', 'k']) { preenche(`[data-n="${m}"]`, [1, 2, 3].reduce((s, n) => s + CURSO[m + n].length, 0)); preenche(`[data-n="c${m}"]`, CONVERSAS.filter(c => c.k[0] === m).length); }
preenche('[data-n="f"]', PT.length);
const ICO = { youtube: ['YouTube', 'Aulas completas', '<rect x="2" y="8" width="40" height="28" rx="9" fill="#e5262b"/><path d="m18 15 12 7-12 7Z" fill="#fff"/>'], tiktok: ['TikTok', 'Dicas de um minuto', '<rect x="4" y="4" width="36" height="36" rx="10" fill="#121b45"/><path d="M23 11v15.500a5 5 0 1 1-5-5M23 11q1 7 8 7.500" fill="none" stroke="#fff" stroke-width="4"/>'], instagram: ['Instagram', 'Frases para salvar', '<rect x="4" y="4" width="36" height="36" rx="10" fill="#ff3f86"/><rect x="11" y="11" width="22" height="22" rx="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="22" cy="22" r="5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="29" cy="15.500" r="1.800" fill="#fff"/>'] };
const temRede = k => /^https:\/\//.test(REDES[k]), fig = i => `<svg viewBox="0 0 44 44" aria-hidden="true">${i}</svg>`;
const canais = Object.entries(ICO).filter(([k]) => temRede(k));   // vira link quando o endereço entra em conteudo.js
$('#redes').innerHTML = canais.map(([k, [t, d, i]]) => `<a href="${esc(REDES[k])}" target="_blank" rel="noopener" class="rede">${fig(i)}<span><b>${t}</b><span>${d}</span></span></a>`).join('');
if (!canais.length) document.querySelectorAll('#videos,a[href="#videos"]').forEach(x => x.remove());
const ZAP = 'https://wa.me/?text=' + encodeURIComponent('Olha este site para aprender idiomas em lições de três minutos: ' + ENDERECO);
$('#atalhos').innerHTML = `<li><a href="${ZAP}" target="_blank" rel="noopener">${fig('<rect x="4" y="4" width="36" height="36" rx="10" fill="#0b7a4b"/><path d="M13 32l1.700-5.200A10 10 0 1 1 18 30Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>')}<span><b>WhatsApp</b><span>Mande o Pipa para um amigo</span></span></a></li><li><a href="#pesquisas">${fig('<rect x="4" y="4" width="36" height="36" rx="10" fill="#1f4fe0"/><path d="M13 31V20M22 31V12M31 31v-7" stroke="#fff" stroke-width="4" stroke-linecap="round"/>')}<span><b>Pesquisas</b><span>De onde vêm os métodos</span></span></a></li>`
  + Object.entries(ICO).map(([k, [t, d, i]]) => temRede(k) ? `<li><a href="${esc(REDES[k])}" target="_blank" rel="noopener">${fig(i)}<span><b>${t}</b><span>${d}</span></span></a></li>` : `<li><div>${fig(i)}<span><b>${t}</b><span>${d}, em breve</span></span></div></li>`).join('');
$('#pe-lang').innerHTML = LISTA.map(c => `<a href="#comecar" data-a="ini-lang" data-v="${c}">${IDIOMAS[c].nome}</a>`).join('');
$('#pe-redes').innerHTML = Object.entries(ICO).map(([k, [t]]) => temRede(k) ? `<a href="${esc(REDES[k])}" target="_blank" rel="noopener">${t}</a>` : `<span>${t}, em breve</span>`).join('') + `<a href="${ZAP}" target="_blank" rel="noopener">Mandar no WhatsApp</a>`;

/* um idioma só na página inteira: a aula, as frases, os cursos e o botão de começar mudam juntos */
let pagLang = P()?.lang || 'en';
/* AMOSTRA traz estas três frases em cada idioma; o monta.js copia de idiomas/XX.json */
const DEGRAUS = [[10, 1, 'Não sei nada', 'meses 1 e 2', 'Cumprimentar, pedir comida, achar o caminho e falar da sua rotina.'], [49, 2, 'Sei mais ou menos', 'meses 3 a 5', 'Viajar, ir ao médico, contar o que viveu e dar conselhos.'], [245, 3, 'Sou experiente, quero só manter', 'meses 6 e 7', 'Defender uma ideia, negociar, narrar e imaginar hipóteses.']];
const pintaNiveis = () => { const c = pagLang; $('#niv').innerHTML = DEGRAUS.map(([n, v, t, m, d]) => { const [f, r] = AMOSTRA[c][n]; return `<article class="nv n${v}"><p class="qual">Nível ${v}, ${m}</p><h3>${t}</h3><p>${d}</p><button class="frase" data-a="casa-som" data-v="${n}" aria-label="Ouvir em ${minus(c)}: ${esc(PT[n])}">${SOM}<span><b lang="${c}">${f}</b>${r ? `<i>${r}</i>` : ''}<span>${PT[n]}</span></span></button><a class="btn" href="#comecar" data-a="ini-nivel" data-v="${v}">Começar no nível ${v}</a></article>`; }).join(''); };
const abreNiveis = () => { const c = pagLang; pintaNiveis(); return carrega(c).then(() => { if (pagLang === c) pintaNiveis(); }).catch(() => aviso('As frases não carregaram. Confira a internet e toque de novo.')); };
const poeBotoes = () => { const tem = !!P(); document.querySelectorAll('[data-comeca]').forEach(x => { x.textContent = tem ? (x.id === 'navcta' ? 'Continuar' : 'Continuar meu curso') : x.id === 'navcta' ? 'Começar' : `Começar ${minus(pagLang)} grátis`; x.href = tem ? '#trilha' : '#comecar'; if (tem) { delete x.dataset.a; delete x.dataset.v; } else { x.dataset.a = 'ini-lang'; x.dataset.v = pagLang; } }); };
const pintaLinguas = () => document.querySelectorAll('[data-linguas]').forEach(g => g.innerHTML = LISTA.map(c => `<button data-a="pag-lang" data-v="${c}" aria-pressed="${c === pagLang}">${IDIOMAS[c].nome}</button>`).join(''));
let viuNiveis = 0;
const trocaPagina = v => { pagLang = v; pintaLinguas(); poeBotoes(); pintaUnis(); viuNiveis ? abreNiveis() : pintaNiveis(); window.aulaIdioma?.(v); };
/* a aula da abertura fica em aula.js e toca o som por aqui */
window.somDaPagina = (n, c) => carrega(c).then(() => falar(c, n)).catch(() => aviso('O áudio não carregou. Confira a internet e toque de novo.'));

/* jogo: que idioma é este? */
const J = { fila: [], i: 0, certas: 0, r: null, ops: [], ouviu: 0 }, FRASE = { w: ['A', 'coffee,', 'please'], banco: [2, 0, 1], pos: [] };
const pintaFrase = foco => { const F = FRASE, cheia = F.pos.length === 3, certa = cheia && F.pos.every((x, i) => x === i);
  $('#amostra').innerHTML = `<h3>Agora monte sua primeira frase em inglês</h3><p class="pede">Um café, por favor</p><div class="linha" lang="en" role="group" aria-label="Sua frase">${F.pos.map((b, i) => `<button class="bl" data-a="am-tira" data-v="${i}" ${certa ? 'disabled' : ''}>${F.w[b]}</button>`).join('')}</div>${certa ? `<p class="fala" role="status"><b>Pronto.</b> Você já sabe pedir um café em inglês.</p><div class="acts"><a class="btn azul" href="${P() ? '#trilha' : '#comecar'}" ${P() ? '' : 'data-a="ini-lang" data-v="en"'}>${P() ? 'Continuar meu curso' : 'Continuar em inglês'}</a><button class="btn ghost" data-a="am-som">Ouvir de novo</button></div>${P() ? '' : '<p><a class="volta" href="#inicio">Quero outro idioma</a></p>'}` : `<div class="blocos" lang="en">${F.banco.map(i => `<button class="bl" data-a="am-poe" data-v="${i}" ${F.pos.includes(i) ? 'disabled' : ''}>${F.w[i]}</button>`).join('')}</div>${cheia ? '<p class="fala" role="status"><b>Quase.</b> Toque numa palavra para tirar e tente outra ordem.</p>' : ''}`}`;
  if (foco) ($(foco) || $('#amostra .btn'))?.focus({ preventScroll: true }); return certa; };
const novaRodada = () => { J.fila = mix(Object.keys(IDIOMAS)).slice(0, 3); J.i = 0; J.certas = 0; sorteia(); };
const sorteia = () => { J.r = null; J.ouviu = 0; const c = J.fila[J.i]; if (c) J.ops = mix([c, ...mix(Object.keys(IDIOMAS).filter(x => x !== c)).slice(0, 2)]); };
const pintaJogo = foco => { const c = J.fila[J.i];
  $('#brinca').innerHTML = !c ? `<p class="fala" tabindex="-1"><b>${J.certas === 3 ? 'Três de três!' : `Você acertou ${J.certas} de 3.`}</b> ${J.certas ? 'Seu ouvido já separa um idioma do outro.' : 'Tudo bem, o ouvido se acostuma com o treino.'}</p><div id="amostra"></div><button class="volta" data-a="jogo-de-novo">Jogar de novo</button>`
    : `<div class="mesa"><button class="btn azul ouvir" data-a="oi" data-v="${c}">${SOM} Ouvir</button><div class="palpites" role="group" aria-label="Qual idioma você ouviu?">${J.ops.map(o => `<button data-a="palpite" data-v="${o}" ${J.r || !J.ouviu ? 'disabled' : ''} class="${J.r ? (o === c ? 'certo' : o === J.r ? 'erro' : '') : ''}">${IDIOMAS[o].nome}</button>`).join('')}</div></div>${J.r ? `<p class="fala" role="status"><b>${J.r === c ? 'Certo!' : 'Era ' + minus(c) + '.'}</b> <span lang="${c}">${IDIOMAS[c].oi}</span> é um jeito de dizer oi em ${minus(c)}.</p><button class="btn azul" data-a="palpite-segue">${J.i < 2 ? 'Próximo' : 'Ver resultado'}</button>` : `<p class="fala">${J.ouviu ? 'Que idioma você ouviu?' : 'Toque em Ouvir primeiro.'} ${J.i + 1} de 3</p>`}`;
  if (!c) { FRASE.pos = []; pintaFrase(); } if (foco) $(foco)?.focus({ preventScroll: true }); };
novaRodada(); pintaJogo();

/* os sete meses, com a lista de lições de cada um */
let jModo = P()?.modo || 'a';
const pintaJornada = foco => { const k = jModo === 'k';
  $('#voos').innerHTML = `<div class="filtro" role="group" aria-label="Curso">${[['a', 'Adulto'], ['k', 'Kids']].map(([m, t]) => `<button data-a="jor-modo" data-v="${m}" aria-pressed="${m === jModo}">${t}</button>`).join('')}</div>`;
  $('#mes').innerHTML = MES[jModo].map(M => `<details class="mes" ${M.n === 1 && innerWidth > 640 ? 'open' : ''}><summary>${selo(M.n, 1)}<span class="mtx"><b>Mês ${M.n}: ${M.t}</b><span>${M.d}</span></span><span class="tem"><span>Nível ${M.nv}</span> ${plural(M.ls.length, 'lição', 'lições')} e ${plural(M.cv.length, 'conversa', 'conversas')}</span></summary><div class="dentro"><ul>${M.ls.map(l => `<li>${l.t}</li>`).join('')}${M.cv.map(i => `<li class="cv">${CONVERSAS[i].t}</li>`).join('')}</ul><p>Cada lição é feita em três rodadas diferentes${k ? ', com uma lição nova e uma revisão por dia' : ''}. No fim do mês tem a prova.</p><a class="btn azul sm" href="#comecar" data-a="jor-vai" data-v="${M.n}">Começar pelo mês ${M.n}</a></div></details>`).join('');
  if (foco) $(foco)?.focus({ preventScroll: true }); };
/* conta até o número quando ele aparece; o texto final já está na página */
const conta1 = el => { const fim = +el.textContent.replace('.', ''), t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(fim * (1 - (1 - k) ** 3)).toLocaleString('pt-BR', { useGrouping: 'always' }); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
const olho = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; olho.unobserve(e.target); if (!calmo.matches) conta1(e.target); }), { threshold: .25 });
document.querySelectorAll('.num').forEach(x => olho.observe(x));
const perto = new IntersectionObserver(([e]) => { if (e.isIntersecting) { perto.disconnect(); viuNiveis = 1; abreNiveis(); } }, { rootMargin: '500px' }); perto.observe($('#niveis'));

/* ---------- cursos de universidades ---------- */
const GRATIS = { livre: ['Grátis', 'sim'], assistir: ['Grátis para assistir', 'sim'], talvez: ['Pode cobrar', 'tv'] };
const cartaoCurso = u => `<li><a href="${u.u}" target="_blank" rel="noopener"><b lang="en">${u.t}</b></a><span class="q">${u.q}</span><p>${u.d}</p><p class="nota"><span class="selo ${GRATIS[u.g][1]}">${GRATIS[u.g][0]}</span> Nível ${u.n}. Aula em ${u.em || 'inglês'}. ${u.h}.${u.ate ? ` Turma aberta até ${u.ate}.` : ''}${u.conta ? ' Precisa criar conta.' : ''}</p></li>`;
let cursoLang = pagLang;
const pintaCursos = () => { $('#unis').innerHTML = `<div class="filtro" role="group" aria-label="Idioma dos cursos">${Object.keys(IDIOMAS).map(c => `<button data-a="curso-lang" data-v="${c}" aria-pressed="${c === cursoLang}">${IDIOMAS[c].nome}</button>`).join('')}</div><ul class="cursos">${[...UNIVERSIDADES[cursoLang]].sort((a, b) => (a.g === 'talvez') - (b.g === 'talvez') || a.n - b.n).map(cartaoCurso).join('')}</ul>`; };
pintaCursos();
const pintaUnis = () => { const c = pagLang, u = [...UNIVERSIDADES[c]].sort((a, b) => (a.g === 'talvez') - (b.g === 'talvez') || a.n - b.n); $('#unis-casa').innerHTML = `<ul class="cursos">${u.slice(0, 3).map(cartaoCurso).join('')}</ul><a class="btn ghost sm" href="#cursos" data-a="ver-cursos">${u.length > 3 ? `Ver os ${u.length} cursos de ${minus(c)}` : 'Ver cursos de outros idiomas'}</a>`; };

/* ---------- planos ---------- */
const precoMeses = n => PLANOS.primeiro + PLANOS.porMes * (n - 1), reais = c => 'R$ ' + (c / 100).toFixed(2).replace('.', ',');
const meses = n => n === 1 ? '1 mês' : n + ' meses';
const precoDe = { 1: precoMeses(1), 6: precoMeses(PLANOS.maximo), v: PLANOS.vitalicio };
document.querySelectorAll('[data-p]').forEach(x => x.textContent = reais(precoDe[x.dataset.p]));
$('#plano').innerHTML = `<article class="pl agora"><h3>Agora, no lançamento</h3><p class="valor">R$ 0</p><p>Tudo aberto, sem cartão e sem cadastro.</p><ul><li>Os 6 idiomas e os 3 níveis</li><li>Curso adulto e curso Kids</li><li>Ler, escrever, falar e ouvir</li><li>Teste de nível, provas e selos</li></ul><a class="btn" id="planocta" data-comeca href="#comecar">Começar grátis</a></article>
  <article class="pl"><h3>De 1 a 6 meses</h3><p>Depois do lançamento. Você escolhe por quanto tempo quer tudo aberto.</p><table><thead><tr><th scope="col">Tempo</th><th scope="col">Total</th><th scope="col">Dá por mês</th></tr></thead><tbody>${Array.from({ length: PLANOS.maximo }, (_, i) => i + 1).map(n => `<tr><th scope="row">${meses(n)}</th><td><b>${reais(precoMeses(n))}</b></td><td>${reais(Math.round(precoMeses(n) / n))}</td></tr>`).join('')}</tbody></table><p class="ainda">Ainda não está à venda.</p></article>
  <article class="pl vita"><h3>Vitalício</h3><p class="valor">${reais(PLANOS.vitalicio)}</p><p>Depois do lançamento. Você paga uma vez e não tem prazo para acabar.</p><ul><li>Os 7 meses de curso inteiros</li><li>Revisões para sempre</li><li>Todos os idiomas e níveis</li><li>Vale para um CPF</li></ul><p class="ainda">Ainda não está à venda.</p></article>`;
pintaLinguas(); pintaNiveis(); pintaUnis(); poeBotoes();
pintaJornada();
