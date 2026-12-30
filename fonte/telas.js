/* As telas do curso. Cada função devolve o HTML de uma tela; quem troca de tela é o navega.js.
   Toda tela cheia tem céu (o que a pessoa lê ou ouve) e chão (onde ela responde). */

/* ---------- peças ---------- */
const op = (a, v, t, d = '', sel = 0, big = '') => `<button class="op ${sel ? 'sel' : ''}" data-a="${a}" data-v="${v}">${big ? `<span class="big">${big}</span>` : ''}<span>${t}${d ? `<small>${d}</small>` : ''}</span></button>`;
const btn = (a, t, v = '', cl = '') => `<button class="btn ${cl}" data-a="${a}" data-v="${v}">${t}</button>`;
const barraDe = (v, max, rot) => `<div class="prog" role="progressbar" aria-label="${rot}" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="${max}"><i style="width:${Math.min(100, v / max * 100)}%"></i></div>`;
const quadro = ({ tipo, topo = '', ceu, chao, pe = '', cl = '' }) => `<div class="lic ${cl}" data-tipo="${tipo}">${topo ? `<div class="ltop">${topo}</div>` : ''}
  <section class="lceu"><div class="palco">${ceu}</div></section>
  <section class="chao"><div class="miolo">${chao}</div>${pe}</section></div>`;
const pes = h => h ? `<div class="pe-l">${h}</div>` : '';

/* moldura das partes do curso: topo com o idioma e a meta, e as quatro abas (embaixo no celular, em cima no computador) */
const ABAS = [['trilha', 'Hoje', 'hoje'], ['treinar', 'Treinar', 'treinar'], ['frases', 'Frases', 'frases'], ['conquistas', 'Progresso', 'progresso']];
const anel = (v, max) => `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="4" opacity=".28"/>${v ? `<circle cx="12" cy="12" r="9" fill="none" stroke="var(--anel)" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.min(100, v / max * 100)} 100" transform="rotate(-90 12 12)"/>` : ''}</svg>`;
const casca = (aba, corpo) => {
  const p = P(), l = IDIOMAS[p.lang], h = Math.min(feitas(p), S.meta);
  return `<div class="ap" data-aba="${aba}"><div class="barra"><div class="w">
    <a class="marca" href="#inicio" aria-label="Página inicial do Pipa">${MARCA}</a>
    <button class="curso" data-a="ajustar" aria-label="Curso: ${l.nome}, ${p.modo === 'k' ? 'kids' : 'adulto'}. Trocar"><b>${l.nome}</b>${ICN.desce}</button>
    <nav class="abas" aria-label="Partes do curso">${ABAS.map(([r, t, i]) => `<a href="#${r}" ${r === aba ? 'aria-current="page"' : ''}>${ICN[i]}<span>${t}</span></a>`).join('')}</nav>
    <span class="meta-b" role="img" aria-label="Meta de hoje: ${h} de ${S.meta}">${anel(h, S.meta)}<b>${h}/${S.meta}</b></span>
    <a class="engr" href="#adulto" aria-label="Ajustes">${ICN.ajustes}</a>
  </div></div>${corpo}</div>`;
};

/* ---------- começar: quatro escolhas ---------- */
const XICARA = '<svg viewBox="0 0 120 96" aria-hidden="true"><path d="M46 8q-8 9 0 17t0 16M66 8q-8 9 0 17t0 16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/><path d="M84 50h9a12 12 0 0 1 0 24h-12" fill="none" stroke="#ffd12e" stroke-width="8"/><path d="M22 44h64v18a26 26 0 0 1-26 26H48a26 26 0 0 1-26-26Z" fill="#ffd12e"/><path d="M54 44h32v18a26 26 0 0 1-26 26h-6Z" fill="#121b45" opacity=".12"/></svg>';
const NIVEIS = [[1, 'Não sei nada', 'Começo do zero'], [2, 'Sei mais ou menos', 'Entendo o básico, mas travo'], [3, 'Sou experiente, quero só manter', 'Quero textos e desafios curtos']];
const METAS = [[1, 'Uma', 'Uns 6 minutos, com a revisão'], [2, 'Duas', 'Uns 10 minutos, com a revisão. É o ritmo dos sete meses'], [4, 'Quatro', 'Uns 15 minutos, com a revisão']];
const degraus = n => `<svg class="degr" viewBox="0 0 44 36" aria-hidden="true">${[0, 1, 2].map(i => `<rect x="${i * 15 + 1}" y="${24 - i * 11}" width="12" height="${11 + i * 11}" rx="4" fill="${i < n ? 'var(--vivo)' : 'var(--line)'}"/>`).join('')}</svg>`;
const vComecar = () => {
  const ps = R.passo, nome = R.lang && minus(R.lang);
  const [q, h, cl] = [
    () => [nome ? `Quem vai aprender ${nome}?` : 'Quem vai aprender?', `<button class="op tile a" data-a="modo" data-v="a">${XICARA}<span>Adulto<small>Café, viagem, trabalho e conversa</small></span></button><button class="op tile k" data-a="modo" data-v="k"><i aria-hidden="true">🐱</i><span>Kids<small>Bichos, cores, lanche e histórias</small></span></button>`, 'dois'],
    () => ['Qual idioma?', LISTA.map(c => `<button class="op lin" data-a="lang" data-v="${c}"><b class="big" lang="${c}">${IDIOMAS[c].oi}</b><span>${IDIOMAS[c].nome}</span></button>`).join(''), 'dois'],
    () => [`Quanto você já sabe de ${nome}?`, NIVEIS.map(([n, t, d]) => `<button class="op" data-a="nivel" data-v="${n}">${degraus(n)}<span>${t}<small>${d}</small></span></button>`).join('') + '<button class="op teste" data-a="nivel" data-v="0"><span>Não sei meu nível<small>Fazer o teste rápido, até 12 perguntas</small></span></button>', ''],
    () => ['Quantas lições por dia?', METAS.map(([n, t, d]) => op('meta', n, t, d, S.meta === n, String(n))).join(''), 'metas']
  ][ps]();
  return quadro({ tipo: 'comecar', cl: 'passo' + ps,
    topo: `${ps ? `<button class="x" data-a="passo-volta" aria-label="Voltar">${ICN.volta}</button>` : `<a class="x" href="#${P() ? 'trilha' : 'inicio'}" aria-label="Sair">${ICN.fecha}</a>`}${barraDe(ps + 1, 4, 'Passo do começo')}`,
    ceu: `<svg class="voa" viewBox="-190 -130 300 330" aria-hidden="true"><path d="M-28 114C-70 150-40 176-96 178S-150 150-184 196" fill="none" stroke="currentColor" stroke-width="4"/>${[[-50, 154, 20], [-92, 178, -4], [-143, 172, -20]].slice(0, ps).map(([x, y, g], i) => `<g transform="rotate(${g} ${x} ${y})">${laco(x, y, CORES[i], .44, i === ps - 1 ? 'class="nova"' : '')}</g>`).join('')}${corpo(0, 0, 1, 14)}</svg><h2 tabindex="-1">${q}</h2>`,
    chao: `<div class="ops ${cl}">${h}</div>`, pe: ps || P() ? '' : pes('<button class="volta" data-a="progresso">Já uso o Pipa: trazer meu progresso</button>') });
};

/* ---------- teste de nível ---------- */
const PARTIDA = ['', 'começar pela base', 'destravar o que você já sabe', 'manter e refinar'];
const DEPOIS = ['', 'Vamos construir com calma. Se já souber uma lição, toque em “Já sei esta” e prove em uma rodada.', 'Você já entende as palavras mais comuns. Agora é montar frases sem travar.', 'Você entende frases longas. Histórias, conversas e desafios curtos mantêm isso vivo.'];
const vTeste = () => {
  if (T.fim) return quadro({ tipo: 'vit', cl: 'vit', ceu: `<div class="sobe3">${degraus(T.fim)}</div><h2 tabindex="-1">Seu ponto de partida: ${PARTIDA[T.fim]}</h2><p>Nível ${T.fim} de 3</p>`,
    chao: `<p>${DEPOIS[T.fim]}</p><p class="nota">Você acertou ${T.acertos.reduce((a, b) => a + b)} de ${T.i}. O teste é curto: serve como ponto de partida, não como certificado.</p>`,
    pe: pes(btn('teste-ok', 'Começar por aqui') + btn('teste-outro', 'Escolher outro nível', '', 'ghost')) });
  const e = T.ex[T.i], t = tela(e, T.lang, null);
  return quadro({ tipo: e.k, topo: `<button class="x" data-a="teste-sair" aria-label="Sair do teste">${ICN.fecha}</button>${barraDe(T.i, 12, 'Perguntas do teste')}`, ceu: t.ceu, chao: t.chao, pe: pes((t.pe || '') + btn('nao-sei', 'Não sei', '', 'ghost')) });
};

/* ---------- hoje: a próxima coisa a fazer e a linha da pipa com as lições do mês ---------- */
const RODADA = ['Rodada 1 de 3: conhecer.', 'Rodada 2 de 3: montar.', 'Rodada 3 de 3: usar sem ajuda.'], FALAS = ['Escolha o que responder.', 'Monte suas respostas.', 'Responda falando.'];
const semNum = t => t.replace(/^\d+\. /, '');
/* a = ação do botão, v = valor, q = etiqueta, t = título, x = texto, b = botão */
const missao = p => {
  const k = p.modo === 'k', v = vencidos(p).length, x = proxima(p), jaRev = p.rev === dia(), sei = vistos(p).length, alf = IDIOMAS[p.lang].rom;
  if (L && !L.fim && L.p === S.cur && L.i) return { a: 'retoma', q: 'Você parou no meio', t: L.t, x: `Passo ${L.i + 1} de ${L.ex.length}. O que você já fez está guardado.`, b: 'Continuar de onde parei' };
  if (p.nivel === 3 && !jaRev && sei >= 4) return { a: 'revisao', q: 'Aquecimento do dia', t: 'Desafio de 3 minutos', x: 'Um pouco de cada habilidade para não enferrujar.', b: 'Fazer o desafio' };
  if (v >= 5 && !jaRev) return { a: 'revisao', q: 'Antes da lição nova', t: 'Revisão de hoje', x: `${Math.min(v, k ? 9 : 12)} frases estão na hora de voltar.`, b: 'Revisar agora' };
  if (k && !jaRev && sei >= 4 && feitas(p) >= 1) return { a: 'revisao', q: 'Brincar de lembrar', t: 'O que já sei', x: 'Uma rodada curta com o que você já aprendeu.', b: 'Vamos lembrar' };
  if (x?.prova) return { a: 'exame', v: x.M.n, q: 'Fim do mês', t: `Prova do mês ${x.M.n}`, x: 'Você terminou as lições. Acerte 8 em cada 10 e ganhe o selo.', b: 'Fazer a prova' };
  if (x?.l) return { a: 'licao', v: x.l.id, q: p.total ? 'Próxima lição' : 'Sua primeira lição', t: x.l.t, x: `${maiuscula(x.l.can)}. ${RODADA[x.f]}`, b: p.total ? 'Começar' : 'Fazer a primeira lição' };
  if (x?.g != null) return { a: 'sons', v: x.g, q: alf ? 'Letras novas' : 'Som difícil', t: semNum(SONS[p.lang][x.g].t), x: alf ? 'Veja a letra, ouça e leia.' : 'Ouça, compare e leia em voz alta.', b: alf ? 'Aprender as letras' : 'Treinar este som' };
  if (x) return { a: 'conversa', v: x.cv, q: 'Conversa', t: CONVERSAS[x.cv].t, x: `Fale com ${ARTIGO[CONVERSAS[x.cv].quem] || CONVERSAS[x.cv].quem}. ${FALAS[x.f]}`, b: 'Começar a conversa' };
  if (p.nivel < 3) return { a: 'subir', q: `Nível ${p.nivel} completo`, t: `Nível ${p.nivel + 1}`, x: 'Você completou todos os meses deste nível.', b: `Subir para o nível ${p.nivel + 1}` };
  return { a: 'revisao', q: 'Curso completo', t: 'Manter tudo vivo', x: 'Você completou os sete meses. As revisões mantêm o que você aprendeu.', b: 'Fazer uma revisão' };
};
/* laço da linha: cada fita ganha pinta uma parte, a alça esquerda, a direita e o nó */
const LACOS = ['#ff3f86', '#ffd12e', '#5fe0c0', '#ff8a3d', '#a9c1ff'];
const no = (f, i) => { const cor = LACOS[i % 5], v = 'var(--bg)'; return `<svg class="no" viewBox="-32 -24 64 48" aria-hidden="true"><path d="M0 0C-8-17-29-18-28-1-28 16-8 15 0 0Z" fill="${f > 0 ? cor : v}"/><path d="M0 0C8-17 29-18 28-1 28 16 8 15 0 0Z" fill="${f > 1 ? cor : v}"/><circle r="6" fill="${f > 2 ? 'var(--ink)' : v}"/></svg>`; };
const segs = f => `<span class="segs" role="img" aria-label="${f} de 3 fitas">${[0, 1, 2].map(i => `<i class="${i < f ? 'on' : ''}"></i>`).join('')}</span>`;
const CORDA = '<svg class="corda" width="16" aria-hidden="true"><defs><pattern id="onda" width="16" height="56" patternUnits="userSpaceOnUse"><path d="M8-14Q14 0 8 14T8 42T8 70" fill="none" stroke="currentColor" stroke-width="3"/></pattern></defs><rect width="16" height="100%" fill="url(#onda)"/></svg>';
const linha = ({ a, v, marca, t, d, f, aqui, extra = '' }) => `<li class="${aqui ? 'prox' : ''}"><button class="les" data-a="${a}" data-v="${v}">${marca}<span class="lt"><b>${t}</b><span>${d}</span></span>${segs(f)}</button>${extra}</li>`;
const linhaLicao = (p, l, i, aqui) => {
  const f = Math.min(3, p.fitas[l.id] || 0), par = parada(p, l.id), k = p.modo === 'k', pf = PIC[l.i[0]];
  const marca = k && pf ? `<span class="no fig${f > 2 ? ' ok' : ''}" aria-hidden="true">${pf[0] === '#' ? `<i style="background:${pf}"></i>` : pf}</span>` : no(f, i);
  return linha({ a: 'licao', v: l.id, marca, t: l.t, f, aqui, d: par ? `Parou no passo ${par.i + 1} de ${par.ex.length}` : firme(p, l) ? 'Já consigo ' + l.can : f > 2 ? 'Completa. Agora ela volta nas revisões' : maiuscula(l.can),
    extra: aqui && !f && !k ? `<button class="volta" data-a="prova" data-v="${l.id}">Já sei esta, quero provar</button>` : '' });
};
const linhaConversa = (p, i, aqui) => linha({ a: 'conversa', v: i, marca: `<span class="no balao" aria-hidden="true">${ICN.conversa}</span>`, t: CONVERSAS[i].t, d: `Conversa com ${ARTIGO[CONVERSAS[i].quem] || CONVERSAS[i].quem}`, f: Math.min(3, p.conv[i] || 0), aqui });
const semana = () => {
  const seg = new Date(); seg.setDate(seg.getDate() - (seg.getDay() + 6) % 7);
  return `<div class="sem">${['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map((d, i) => { const x = new Date(seg); x.setDate(x.getDate() + i); const n = S.dias[dia(x)] || 0; return `<span class="${dia(x) === dia() ? 'hj' : ''}"><i class="${n ? 'on' : ''}">${n ? ICN.certo : ''}</i>${d}<span class="so-leitor">: ${plural(n, 'rodada', 'rodadas')}</span></span>`; }).join('')}</div>`;
};
const diasTexto = () => { const nd = Object.keys(S.dias).length, sg = seguidos(); return nd ? `${plural(nd, 'dia', 'dias')} de estudo${sg > 1 ? `, ${sg} seguidos` : ''}.` : 'Sua primeira lição já conta aqui.'; };
const rabo = t => { const falta = 14 - t % 14; return !t ? 'Cada lição prende uma fita na rabiola.' : t < 14 ? `Faltam ${falta} para completar a rabiola.` : t % 14 ? `${plural(t / 14 | 0, 'rabiola completa', 'rabiolas completas')}. ${falta === 1 ? 'Falta 1 fita' : `Faltam ${falta} fitas`} para a próxima.` : `${t / 14}ª rabiola completa. A próxima fita dá cores novas à sua pipa.`; };
const contaFitas = t => t ? `Sua pipa tem ${plural(t, 'fita', 'fitas')}` : 'Sua pipa está pronta para subir';
let verMes = 0;
/* o mês aberto na tela: o que a pessoa escolheu, o próximo a estudar ou o último do nível */
const mesAberto = p => { const Ms = mesesDo(p); return Ms.find(x => x.n === verMes) || proxima(p)?.M || Ms[Ms.length - 1]; };
const vTrilha = () => {
  const p = P(), k = p.modo === 'k', m = missao(p), px = proxima(p), M = mesAberto(p), h = feitas(p);
  const fila = filaMes(M, p), fez = fila.filter(x => jaFez(p, x)).length, falta = fila.length - fez, tem = p.selos[M.n], pronto = M.ls.every(l => p.fitas[l.id]);
  const por = k ? Math.max(1, S.meta - 1) : S.meta, dias = Math.ceil(falta / por);
  const conta = E => E.l.reduce((a, l) => a + Math.min(3, p.fitas[l.id] || 0), 0) + (E.cv == null ? 0 : Math.min(3, p.conv[E.cv] || 0));
  const total = E => E.l.length * 3 + (E.cv == null ? 0 : 3), aberta = Math.max(0, M.et.findIndex(E => conta(E) < total(E)));
  const meses = [1, 2, 3].map(v => { const ms = MES[p.modo].filter(x => x.nv === v && x.ls.length); return `<div class="jn" style="--n:${ms.length}"><div>${ms.map(x => `<button data-a="ver-mes" data-v="${x.n}" aria-pressed="${x.n === M.n}" aria-label="Mês ${x.n}: ${x.t}${p.selos[x.n] ? ', com selo' : ''}">${selo(x.n, p.selos[x.n])}</button>`).join('')}</div><span>Nível ${v}</span></div>`; }).join('');
  return casca('trilha', `<section class="ceu"><div class="w">
    <div class="hj"><p class="hj-q">${h >= S.meta ? 'Meta de hoje cumprida. Quer mais uma?' : m.q}</p><h2 tabindex="-1">${m.t}</h2><p>${m.x}</p>
      <div class="acts">${btn(m.a, m.b, m.v ?? '')}</div></div>
    <div class="fitas">${minhaPipa(p.total)}<p><b>${contaFitas(p.total)}.</b> ${rabo(p.total)}</p></div>
  </div></section>
  <section class="mesf"><div class="w"><div><h2 class="mt">Mês ${M.n}: ${M.t}</h2><p>${M.d}</p>${barraDe(fez, fila.length, 'Fitas do mês')}<p class="nota">${fez} de ${fila.length} fitas.${tem ? ` Selo conquistado com ${tem}% de acerto.` : falta ? ` Com ${por === 1 ? 'uma lição' : por + ' lições'} por dia, ${dias === 1 ? 'falta 1 dia' : `faltam ${dias} dias`}.` : ' Só falta a prova.'}</p></div>
    <div class="jorn" role="group" aria-label="Seus 7 meses">${meses}</div></div></section>
  <div class="tr"><div class="trl">${CORDA}
    ${M.et.map((E, e) => { const f = conta(E), t = total(E); return `<details class="etapa" ${e === aberta ? 'open' : ''}><summary><h3>Etapa ${e + 1}</h3><span>${f === t ? 'Completa' : `${f} de ${t} fitas`}</span>${ICN.desce}</summary><ul>${E.l.map(l => linhaLicao(p, l, M.ls.indexOf(l), px?.l?.id === l.id)).join('')}${E.cv == null ? '' : linhaConversa(p, E.cv, px?.cv === E.cv)}</ul></details>`; }).join('')}
    <div class="exame ${tem ? 'tem' : ''}">${selo(M.n, tem)}<div><h3>Prova do mês ${M.n}</h3><p>${tem ? `Você ganhou este selo com ${tem}%. Pode refazer quando quiser.` : pronto ? 'São frases do mês inteiro. Acerte 8 em cada 10 e ganhe o selo.' : 'Fica para o fim do mês. Já sabe tudo isto? Acerte 8 em cada 10 agora e pule o mês.'}</p>${btn('exame', tem ? 'Refazer a prova' : pronto ? 'Fazer a prova' : 'Já sei, quero provar', M.n, 'sm ' + (pronto && !tem ? '' : 'ghost'))}</div></div>
  </div>
  <aside class="lado" aria-label="Resumo"><h3>Esta semana</h3>${semana()}<p class="nota">${diasTexto()}</p>
    <h3>Treinar só uma coisa</h3><div class="habs">${habilidades(p)}</div></aside></div>`);
};

/* ---------- treinar ---------- */
const habilidades = p => ['ouvir', 'falar', 'ler', 'escrever'].map(s => `<button class="hab ${s}" data-a="treino" data-v="${s}">${ICN[s]}<b>${SKILL[s]}</b>${p.modo === 'k' ? '' : `<span>${plural(p.sk[s] || 0, 'acerto', 'acertos')}</span>`}</button>`).join('');
const resto = (itens, n, t) => `<ul class="lista">${itens.slice(0, n).join('')}</ul>${itens.length > n ? `<details class="mais"><summary>${t(itens.length - n)}</summary><ul class="lista">${itens.slice(n).join('')}</ul></details>` : ''}`;
const item = (a, v, ic, t, d, ok) => `<li><button class="it ${ok ? 'feito' : ''}" data-a="${a}" data-v="${v}"><span class="it-i">${ok ? ICN.certo : ic}</span><span><b>${t}</b><span>${d}</span></span></button></li>`;
const vTreinar = () => {
  const p = P(), c = p.lang, k = p.modo === 'k', M = mesAberto(p), v = vencidos(p).length, sei = vistos(p).length, alf = IDIOMAS[c].rom, sons = !k || alf ? SONS[c] : [];
  const cvs = mesesDo(p).flatMap(M => M.cv), voz = [...M.ls].sort((a, b) => !!p.voz[a.id] - !!p.voz[b.id]);
  const unis = k ? [] : [...UNIVERSIDADES[c]].sort((a, b) => Math.abs(a.n - p.nivel) - Math.abs(b.n - p.nivel) || (a.g === 'talvez') - (b.g === 'talvez')).slice(0, 2);
  return casca('treinar', `<section class="ceu curto"><div class="w"><h2 tabindex="-1">O que você quer treinar?</h2><p>Cada rodada leva uns 3 minutos e também prende uma fita na pipa.</p></div></section>
  <div class="pag"><div class="habs grandes">${habilidades(p)}</div>
    ${sei >= 4 ? `<div class="faixa">${ICN.revisar}<div><h3>${v ? `${plural(v, 'frase', 'frases')} na hora de voltar` : 'Nada para rever hoje'}</h3><p>${v ? 'Rever agora é o que faz a frase ficar.' : 'Se quiser, faça uma rodada extra com o que já viu.'}</p></div>${btn('revisao', v ? 'Revisar' : 'Rever mesmo assim', '', 'sm' + (v ? '' : ' ghost'))}</div>` : ''}
    <div class="cols"><section><h3 class="sub">Conversas</h3><p class="nota">Você responde como se estivesse lá.</p>${resto(cvs.map(i => linhaConversa(p, i, 0)), 3, n => n === 1 ? 'Ver mais uma conversa' : `Ver mais ${n} conversas`)}</section>
    <section><h3 class="sub">Fale e o site confere</h3><p class="nota">Ouça, repita no microfone e veja quais palavras saíram certas.</p>${resto(voz.map(l => item('voz', l.id, MIC, l.t, p.voz[l.id] > 1 ? `Melhor: ${p.voz[l.id]}% entendido` : p.voz[l.id] ? 'Praticada' : plural(l.i.length, 'frase', 'frases'), p.voz[l.id])), 3, n => n === 1 ? 'Ver mais uma aula de fala' : `Ver mais ${n} aulas de fala deste mês`)}</section></div>
    ${sons.length ? `<section><h3 class="sub">${alf ? 'Letras e sons' : 'Sons difíceis para brasileiros'}</h3><div class="sons">${sons.map((g, i) => `<button class="somt ${p.sons[i] ? 'feito' : ''}" data-a="sons" data-v="${i}"><span class="chips" lang="${c}">${g.i.slice(0, 4).map(z => `<i>${esc(z.s)}</i>`).join('')}</span><span>${semNum(g.t)}</span>${p.sons[i] ? `<em>${ICN.certo}<span class="so-leitor">feito</span></em>` : ''}</button>`).join('')}</div></section>` : ''}
    ${unis.length ? `<section class="unis"><h3 class="sub">Para ir além</h3><p class="nota">Cursos de universidades em ${minus(c)}, perto do seu nível.</p><ul class="cursos">${unis.map(cartaoCurso).join('')}</ul></section>` : ''}
  </div>`);
};

/* ---------- caderno de frases ---------- */
const DIZ = {}; CONVERSAS.forEach((C, i) => C.i.forEach(n => DIZ[n] = i));
const deOnde = n => DA[n] ? LES[DA[n]].t : 'Conversa: ' + CONVERSAS[DIZ[n]].t;
const FILTROS = [['sei', 'Aprendidas'], ['rever', 'Para rever'], ['dif', 'Difíceis'], ['tudo', 'Curso inteiro']];
const CAD = { f: 'sei', q: '', max: 40 };
const quando = d => { const n = d - hojeN(); return n <= 0 ? 'volta hoje' : n === 1 ? 'volta amanhã' : `volta em ${n} dias`; };
const ORDEM = Object.values(CURSO).flat().flatMap(l => l.i).concat(CONVERSAS.flatMap(C => C.i)).reduce((o, n, i) => (o[n] = i, o), {});
const achaFrases = p => {
  const c = p.lang, q = limpa(CAD.q), hj = hojeN();
  let ns = CAD.f === 'tudo' ? FAIXA.map((_, n) => n).filter(n => FAIXA[n][0] === p.modo) : Object.keys(p.srs).map(Number).filter(n => FAIXA[n]?.[0] === p.modo);
  if (CAD.f === 'rever') ns = ns.filter(n => p.srs[n].d <= hj); if (CAD.f === 'dif') ns = ns.filter(n => p.srs[n].b < 1);
  if (q) ns = ns.filter(n => [TX[c][n].t, TX[c][n].r, pt(c, n)].some(t => t && limpa(t).includes(q)));
  return ns.sort((a, b) => CAD.f === 'sei' ? ORDEM[b] - ORDEM[a] : ORDEM[a] - ORDEM[b]);
};
const linhaCaderno = (p, n) => { const x = TX[p.lang][n], s = p.srs[n]; return `<li class="fr" data-n="${n}"><button class="ouv" data-a="som" data-v="${n}" aria-label="Ouvir: ${esc(x.t)}">${SOM}</button><span class="fr-t"><b lang="${p.lang}">${x.t}</b>${x.r && S.rom ? `<i>${x.r}</i>` : ''}<span>${pt(p.lang, n)}</span></span><span class="fr-m">${s ? `<span class="forca" role="img" aria-label="Memória ${s.b} de 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= s.b ? 'on' : ''}"></i>`).join('')}</span>${quando(s.d)}` : 'nova'}</span></li>`; };
const listaCaderno = p => {
  const ns = achaFrases(p); let antes = '', h = '';
  if (!ns.length) return `<div class="vazio">${CAD.q ? `<p><b>Nada com “${esc(CAD.q)}”.</b> ${CAD.f === 'tudo' ? 'Tente uma palavra só, em português ou no idioma.' : 'Procure também em “Curso inteiro”.'}</p>${CAD.f === 'tudo' ? '' : btn('cad-filtro', 'Procurar no curso inteiro', 'tudo', 'sm ghost')}` : CAD.f === 'rever' ? '<p><b>Nenhuma frase para rever hoje.</b> Elas aparecem aqui no dia certo de voltar.</p>' : CAD.f === 'dif' ? '<p><b>Nenhuma frase difícil agora.</b> As que você errar ficam aqui até você acertar.</p>' : `<p><b>Seu caderno está vazio.</b> Cada frase que você aprende entra aqui sozinha.</p>${btn('trilha', 'Ir para a lição de hoje', '', 'sm')}`}</div>`;
  for (const n of ns.slice(0, CAD.max)) { const g = deOnde(n); if (g !== antes) { h += `${antes ? '</ul>' : ''}<h3>${g}</h3><ul class="cad">`; antes = g; } h += linhaCaderno(p, n); }
  return `<div class="cad-top"><p>${plural(ns.length, 'frase', 'frases')}</p>${btn('cad-ouvir', ICN.toca + 'Ouvir todas', '', 'sm')}</div>${h}</ul>${ns.length > CAD.max ? btn('cad-mais', `Mostrar mais ${Math.min(40, ns.length - CAD.max)}`, '', 'ghost sm') : ''}`;
};
const vFrases = () => { const p = P(); return casca('frases', `<section class="ceu curto"><div class="w"><h2 tabindex="-1">Seu caderno de frases</h2>
    <label class="busca"><span class="so-leitor">Procurar uma frase</span>${ICN.busca}<input type="search" id="busca" placeholder="Procure em português ou ${minus(p.lang)}" value="${esc(CAD.q)}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label></div></section>
  <div class="pag"><div class="filtro" role="group" aria-label="Quais frases">${FILTROS.map(([f, t]) => `<button data-a="cad-filtro" data-v="${f}" aria-pressed="${f === CAD.f}">${t}</button>`).join('')}</div><div id="caderno">${listaCaderno(p)}</div></div><div id="tocaf" hidden></div>`); };

/* ---------- progresso ---------- */
const calendario = () => { const hj = new Date(), seg = new Date(hj); seg.setDate(seg.getDate() - (seg.getDay() + 6) % 7 - 28); let n = 0;
  const c = Array.from({ length: 35 }, (_, i) => { const d = new Date(seg); d.setDate(d.getDate() + i); const q = S.dias[dia(d)] || 0; if (q) n++; return `<i class="${q >= S.meta ? 'on' : q ? 'meio' : ''}${dia(d) === dia(hj) ? ' hj' : ''}${d > hj ? ' fut' : ''}"></i>`; }).join('');
  return `<div class="cal" role="img" aria-label="Nas últimas cinco semanas você estudou em ${plural(n, 'dia', 'dias')}"><div class="cal-d" aria-hidden="true">${['s', 't', 'q', 'q', 's', 's', 'd'].map(x => `<span>${x}</span>`).join('')}</div><div class="cal-g">${c}</div></div>`; };
const vConquistas = () => {
  const p = P(), k = p.modo === 'k', nd = Object.keys(S.dias).length, sg = seguidos(), srs = Object.keys(p.srs).filter(n => FAIXA[n]?.[0] === p.modo), max = Math.max(20, ...Object.values(p.sk));
  const cans = Object.values(LES).filter(l => l.k[0] === p.modo && firme(p, l)).reverse().map(l => `<li>${ICN.certo}<span>${maiuscula(l.can)}</span></li>`);
  return casca('conquistas', `<section class="ceu"><div class="w"><div class="hj"><h2 tabindex="-1">${contaFitas(p.total)}</h2><p>${rabo(p.total)}</p>
      <dl class="placar"><div><dt>${nd === 1 ? 'dia de estudo' : 'dias de estudo'}</dt><dd>${nd}</dd></div><div><dt>${sg === 1 ? 'dia seguido' : 'dias seguidos'}</dt><dd>${sg}</dd></div><div><dt>${srs.length === 1 ? 'frase vista' : 'frases vistas'}</dt><dd>${srs.length}</dd></div></dl></div>
    <div class="fitas">${minhaPipa(p.total)}</div></div></section>
  <div class="pag cols"><section><h3 class="sub">Selos dos meses</h3><div class="selos">${MES[p.modo].filter(M => M.ls.length).map(M => `<div>${selo(M.n, p.selos[M.n])}<span>${p.selos[M.n] ? p.selos[M.n] + '%' : 'Mês ' + M.n}</span></div>`).join('')}</div>
      <h3 class="sub">Já consigo</h3>${cans.length ? `<ul class="cans">${cans.slice(0, 6).join('')}</ul>${cans.length > 6 ? `<details class="mais"><summary>Ver todas as ${cans.length}</summary><ul class="cans">${cans.slice(6).join('')}</ul></details>` : ''}` : '<p class="nota">Ganhe as três fitas de uma lição e acerte as revisões nos dias seguintes. Aí ela vira uma conquista aqui.</p>'}</section>
    <section><h3 class="sub">Últimas cinco semanas</h3>${calendario()}
      <h3 class="sub">Suas habilidades</h3>${Object.entries(SKILL).map(([s, n]) => `<div class="sk"><b>${n}</b>${k ? '' : `<span>${plural(p.sk[s] || 0, 'acerto', 'acertos')}</span>`}${barraDe(p.sk[s] || 0, max, n)}</div>`).join('')}
      <div class="acts">${btn('progresso', 'Guardar ou trazer progresso', '', 'ghost sm')}</div></section></div>`);
};

/* ---------- ajustes ---------- */
const liga = (a, on, t, d) => `<button class="liga" role="switch" aria-checked="${!!on}" data-a="${a}"><span><b>${t}</b><span>${d}</span></span><i></i></button>`;
const HORAS = ['07:00', '08:00', '12:30', '18:00', '19:30', '21:00'];
/* abre a agenda do Google com um aviso que se repete todo dia; nada é enviado antes do toque */
const linkAgenda = h => { const p = P(), d = new Date(), [H, M] = h.split(':'); if (d.getHours() * 60 + d.getMinutes() > H * 60 + +M) d.setDate(d.getDate() + 1); const f = (m) => dia(d).replace(/-/g, '') + 'T' + H + String(+M + m).padStart(2, '0') + '00';
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(`Lição de ${minus(p.lang)} no Pipa`) + `&dates=${f(0)}/${f(15)}&recur=RRULE:FREQ=DAILY&details=` + encodeURIComponent('Minha lição de hoje: ' + ENDERECO); };
const vAdulto = () => {
  const p = P(), k = p.modo === 'k', hora = HORAS.includes(S.hora) ? S.hora : '19:30';
  return casca('', `<div class="pag ajustes"><h2 tabindex="-1">Ajustes</h2>
    <h3 class="sub">Seus cursos</h3><div class="ops">${Object.entries(S.perfis).map(([id, q]) => op('troca', id, `${IDIOMAS[q.lang].nome}, ${q.modo === 'k' ? 'kids' : 'adulto'}`, `Nível ${q.nivel}. ${plural(q.total, 'fita', 'fitas')}`, id === S.cur, IDIOMAS[q.lang].oi)).join('')}<button class="op novo-c" data-a="outro"><span>Começar outro curso<small>Outro idioma, outro nível ou outra pessoa</small></span></button></div>
    <h3 class="sub">Meta por dia</h3><div class="filtro" role="group" aria-label="Lições por dia">${[1, 2, 4].map(n => `<button data-a="meta-muda" data-v="${n}" aria-pressed="${S.meta === n}">${plural(n, 'lição', 'lições')}</button>`).join('')}</div>
    <h3 class="sub">Durante a lição</h3><div class="ligas">${liga('efeito', S.efeito, 'Sons e voz de resposta', 'Um toque quando acerta e a voz que diz se a fala saiu certa')}${IDIOMAS[p.lang].rom ? liga('rom', S.rom, 'Mostrar a pronúncia', 'A leitura em letras do nosso alfabeto, embaixo da frase') : ''}${k ? liga('mic-kids', S.micKids, 'Microfone', 'O áudio vai para o serviço de voz do navegador virar texto') : ''}</div>
    ${k ? '' : `<h3 class="sub">Lembrete diário</h3><p>Escolha a hora e o Google Agenda avisa todo dia.</p><div class="lemb"><label class="so-leitor" for="hora">Hora do lembrete</label><select id="hora">${HORAS.map(h => `<option ${h === hora ? 'selected' : ''}>${h}</option>`).join('')}</select><a class="btn sm" id="agenda" href="${linkAgenda(hora)}" target="_blank" rel="noopener">${ICN.agenda}Criar lembrete</a></div>`}
    <h3 class="sub">Seu progresso</h3><p>Ele fica guardado só neste navegador. Para usar em outro aparelho, leve um código.</p><div class="acts">${btn('progresso', 'Guardar ou trazer progresso', '', 'ghost sm')}</div>
    <p class="nota pe-aj"><a href="#inicio">Página inicial</a>${k ? '' : '<a href="#planos">Planos</a><a href="#cursos">Cursos de universidades</a>'}<a href="#duvidas">Dúvidas</a><a href="#privacidade">Privacidade e créditos</a></p></div>`);
};

/* ---------- levar o progresso para outro aparelho ---------- */
let codigo = '', chegou = null;
const fitasDe = s => plural(Object.values(s.perfis).reduce((a, p) => a + p.total, 0), 'fita', 'fitas');
const vProgresso = () => {
  const h = chegou ? `<h2 tabindex="-1">Trazer este progresso?</h2><p>O código tem ${fitasDe(chegou)}: ${Object.values(chegou.perfis).map(p => `${minus(p.lang)} ${p.modo === 'k' ? 'kids' : 'adulto'}`).join(', ')}.</p>${P() ? `<div class="cuidado"><b>Ele substitui o que está neste aparelho.</b><p>Aqui você tem ${fitasDe(S)}. Se quiser manter, volte e copie o seu código antes.</p></div>` : ''}<div class="acts">${btn('traz-ok', 'Trazer')}${btn('traz-nao', 'Cancelar', '', 'ghost')}</div>`
    : `<h2 tabindex="-1">${P() ? 'Guardar ou trazer progresso' : 'Trazer meu progresso'}</h2>${P() ? `<h3 class="sub">Guardar</h3><p>Copie o código e mande para você mesmo, por mensagem ou e-mail. Ele vale para o progresso de agora: depois de novas lições, copie outro.</p><textarea id="codigo" rows="3" readonly aria-label="Seu código">${codigo}</textarea><div class="acts">${btn('copia-codigo', 'Copiar código')}</div><h3 class="sub">Trazer de outro aparelho</h3>` : ''}<label for="traz">Cole aqui o código que você copiou</label><textarea id="traz" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="PIPA1…"></textarea><div class="acts">${btn('traz', 'Conferir código', '', P() ? 'ghost' : '')}<button class="volta" data-a="${P() ? 'adulto' : 'comecar'}">Voltar</button></div>`;
  return P() ? casca('', `<div class="pag ajustes">${h}</div>`) : `<div class="ap solto"><div class="pag ajustes">${h}</div></div>`;
};

/* ---------- telas dos exercícios ---------- */
const figura = (n, cl = '') => PIC[n] ? (PIC[n][0] === '#' ? `<span class="cor ${cl}" style="background:${PIC[n]}"></span>` : `<div class="pic ${cl}" aria-hidden="true">${PIC[n]}</div>`) : '';
/* quanto maior a frase, menor a letra; ideogramas e hangul contam em dobro */
const tam = t => { const n = [...t].reduce((s, x) => s + (/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(x) ? 1.9 : 1), 0); return n > 60 ? 't3' : n > 32 ? 't2' : n > 15 ? 't1' : 't0'; };
const alvo = (h, t, lg) => `<p class="alvo ${tam(t)}"${lg ? ` lang="${lg}"` : ''}>${h}</p>`;
const rom = r => r && S.rom ? `<p class="rom">${r}</p>` : '';
const mostra = (c, n) => alvo(TX[c][n].t, TX[c][n].t, c) + rom(TX[c][n].r);
const bSom = (n, grande) => `<div class="som${grande ? ' grande' : ''}"><button data-a="som" data-v="${n}">${SOM}<span>Ouvir</span></button><button data-a="lento" data-v="${n}">Devagar</button></div>`;
const en = t => `<h2 class="enun" tabindex="-1">${t}</h2>`;
const inicial = C => `<span class="rosto" aria-hidden="true">${C.quem[0]}</span>`;
const bolhas = (c, e) => { const [i, j] = e.cv, C = CONVERSAS[i]; return `<div class="chat"><p class="cena">${inicial(C)}<span><b>${C.quem}</b>${C.t}</span></p>${C.i.slice(0, j).map((n, z) => `<div class="bo ${z % 2 ? 'eu' : ''}"><button data-a="som" data-v="${n}" lang="${c}" aria-label="${z % 2 ? 'Você' : C.quem}. Ouvir: ${esc(TX[c][n].t)}">${TX[c][n].t}</button>${rom(TX[c][n].r)}<details><summary>Ver em português</summary>${pt(c, n)}</details></div>`).join('')}</div>`; };
const ouviu = (c, e) => `<div class="ouviu"><p>${e.partes.map(([b, ok]) => `<span class="${ok ? 'foi' : 'nao'}" lang="${c}">${b}<span class="so-leitor">${ok ? ' (certa)' : ' (treinar)'}</span></span>`).join(junto(c) ? '' : ' ')}</p><p class="nota">O site ouviu: “<span lang="${c}">${esc(e.dito)}</span>”. ${e.pct}% da frase.</p></div>`;
const veredito = quase => `<div class="veredito nao ${quase ? 'quase' : ''}" role="status">${quase ? ICN.quase : ICN.erro}<b>${quase ? 'Quase' : 'Errado'}</b></div>`;
const NAOSEI = '<button class="volta" data-a="nao-lembro">Não sei</button>';

/* devolve { ceu, chao, pe }: o que se lê, onde se responde e os botões do pé. r = resposta já dada */
const tela = (e, c, r) => {
  const x = e.n != null && TX[c][e.n], k = kid(), noTeste = rota() === 'teste';
  let ceu = '', chao = '', pe = '';
  const ops = (rot, certa, dois) => `<div class="ops ${dois ? 'dois' : ''}">${e.ops.map((o, i) => { const st = r ? (o === certa ? 'certo' : o === r.v ? 'erro' : 'fica') : ''; return `<button class="op ${st}" data-a="resp" data-v="${i}" ${r ? 'disabled' : ''}><span>${rot(o)}</span>${st === 'certo' ? ICN.certo : st === 'erro' ? ICN.erro : ''}</button>`; }).join('')}</div>`;
  const txt = o => `<span lang="${c}">${TX[c][o].t}</span>` + (TX[c][o].r && S.rom ? `<small>${TX[c][o].r}</small>` : '');
  const ouvido = () => bSom(e.n, 1) + (r ? '' : '<button class="volta" data-a="sem-ouvir">Não posso ouvir agora</button>');
  const portugues = () => alvo(pt(c, e.n), pt(c, e.n));
  const naoSei = noTeste ? '' : NAOSEI;
  switch (e.k) {
    case 'novo':
      ceu = en(k ? 'Olhe, ouça e repita' : 'Frase nova') + figura(e.n) + mostra(c, e.n) + bSom(e.n);
      chao = `<p class="quer">${pt(c, e.n)}</p>`; pe = btn('visto', 'Entendi'); break;
    case 'dica':
      ceu = `<span class="lamp">${ICN.dica}</span>` + en(k ? 'Você sabia?' : 'Vale saber') + `<p class="dica">${esc(DICA[c][e.id])}</p>`; pe = btn('visto', 'Continuar'); break;
    case 'som': { const z = SONS[c][e.g].i[e.x];
      ceu = en('Letra ou som novo') + `<p class="letra" lang="${c}">${esc(z.s)}</p><p class="alvo t1">${esc(z.r)}</p>`;
      chao = `<p class="como">${esc(z.como)}</p><div class="exemplo"><button class="ouv" data-a="fala-txt" data-v="${esc(z.ex)}" aria-label="Ouvir ${esc(z.ex)}">${SOM}</button><span><b lang="${c}">${esc(z.ex)}</b>${z.exr ? ` (${esc(z.exr)})` : ''}<br>${esc(z.pt)}</span></div>`; pe = btn('visto', 'Entendi'); break; }
    case 'letra': { const G = SONS[c][e.g].i, z = G[e.x];
      ceu = en(e.inv ? 'Qual se lê assim?' : 'Como se lê?') + (e.inv ? alvo(esc(z.r), z.r) : `<p class="letra" lang="${c}">${esc(z.s)}</p>`);
      chao = ops(o => e.inv ? `<span class="big" lang="${c}">${esc(G[o].s)}</span>` : esc(G[o].r), e.x, 1); pe = naoSei; break; }
    case 'pick':
      ceu = e.audio ? en('Ouça. O que quer dizer?') + ouvido() : en(e.ajuda ? 'Ouça e escolha de novo' : 'O que isto quer dizer?') + mostra(c, e.n) + (e.ajuda ? bSom(e.n) : '');
      chao = ops(o => figura(o, 'med') + pt(c, o), e.n, k && e.ops.every(o => PIC[o])); pe = naoSei; break;
    case 'volta':
      ceu = e.cv ? bolhas(c, e) : en('Como se diz?') + figura(e.n) + portugues();
      chao = (e.cv ? en('O que você responde?') : '') + ops(txt, e.n); pe = naoSei; break;
    case 'lacuna':
      ceu = en('Complete a frase') + figura(e.n) + alvo(e.w.map((w, i) => i === e.g ? (r ? `<u>${w}</u>` : '<span class="falta" role="img" aria-label="lacuna"></span>') : w).join(' '), e.w.join(' '), c) + `<p class="trad">${pt(c, e.n)}</p>`;
      chao = ops(o => `<span lang="${c}">${o}</span>`, e.certa, k); pe = naoSei; break;
    case 'pares':
      ceu = en(e.ns.some(n => PT[n].split(' ').length > 2) ? 'Ligue cada frase ao significado' : 'Ligue cada palavra ao significado');
      chao = `<div class="pares"><div class="ops">${e.a.map(n => `<button class="op ${e.sel === n ? 'sel' : ''} ${e.ok.includes(n) ? 'certo' : ''} ${e.mal?.[0] === n ? 'treme' : ''}" data-a="par-a" data-v="${n}" ${e.ok.includes(n) ? 'disabled' : ''} aria-pressed="${e.sel === n}"><span>${txt(n)}</span></button>`).join('')}</div><div class="ops">${e.b.map(n => `<button class="op ${e.ok.includes(n) ? 'certo' : ''} ${e.mal?.[1] === n ? 'treme' : ''}" data-a="par-b" data-v="${n}" ${e.ok.includes(n) ? 'disabled' : ''}><span>${figura(n, 'peq')}${pt(c, n)}</span></button>`).join('')}</div></div>`; break;
    case 'monta': { const bl = i => `${e.w[i]}${e.r && S.rom ? `<small>${e.r[i]}</small>` : ''}`, junta = junto(c) || !x.s.includes(' ') ? '' : ' ';
      ceu = e.cv ? bolhas(c, e) : e.audio ? en('Monte o que você ouviu') + ouvido() : en(x.s.includes(' ') ? 'Monte a frase' : 'Monte a palavra') + figura(e.n) + portugues();
      chao = (e.cv ? en('Monte sua resposta') + `<p class="trad">${pt(c, e.n)}</p>` : '') + `<div class="linha" role="group" lang="${c}" aria-label="Sua resposta: ${esc(e.pos.map(i => e.w[i]).join(junta))}">${e.pos.map((b, i) => `<button class="bl ${r && !r.ok && e.w[b] !== e.w[i] ? 'fora' : ''}" data-a="tira" data-v="${i}" ${r ? 'disabled' : ''}>${bl(b)}</button>`).join('')}</div>${r ? '' : `<div class="blocos" lang="${c}">${e.banco.map(i => `<button class="bl" data-a="poe" data-v="${i}" ${e.pos.includes(i) ? 'disabled' : ''}>${bl(i)}</button>`).join('')}</div>`}`;
      pe = `<button class="btn" data-a="conf-monta" ${e.pos.length < e.w.length ? 'disabled' : ''}>Conferir</button>` + naoSei; break; }
    case 'digita':
      ceu = e.audio ? en('Escreva o que você ouviu') + ouvido() : en('Escreva em ' + minus(c)) + portugues();
      chao = r ? `<p class="escrito" lang="${c}">${esc(e.txt || '')}</p>` : `<form id="fdig"><input type="text" id="dig" lang="${c}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Sua resposta" aria-label="Sua resposta" value="${esc(e.txt || '')}"></form>${x.r ? '<p class="nota">Pode escrever com as letras do idioma ou com a pronúncia.</p>' : ''}`;
      pe = btn('conf-dig', 'Conferir') + naoSei; break;
    case 'fala': { const ve = !e.cego || e.viu || r, fora = micFora();
      const frase = (e.cego ? (e.cv ? `<p class="trad">${pt(c, e.n)}</p>` : portugues()) : '') + (ve ? (e.cego ? `<div class="cola">${mostra(c, e.n)}</div>` : mostra(c, e.n) + `<p class="trad">${pt(c, e.n)}</p>`) + bSom(e.n) : '<button class="volta" data-a="ver">Ver a frase</button>');
      if (e.cv) { ceu = bolhas(c, e); chao = en('Responda em voz alta') + `<div class="dizer">${frase}</div>`; }
      else ceu = en(e.cego ? 'Diga em ' + minus(c) : 'Ouça e fale em voz alta') + figura(e.n) + frase;
      if (r?.fala) chao += ouviu(c, e);
      if (r) break;
      if (e.dito) chao += veredito(e.quase) + ouviu(c, e) + `<p class="nota">Tentativa ${e.tent} de 3. Ouça a frase e fale de novo.</p>`;
      if (abreMic === 'kids' && !fora) chao += `<div class="avmic"><b>Chame um adulto para ligar o microfone</b><p>É só na primeira vez. O áudio vai para o serviço de voz do navegador virar texto.</p><div class="acts">${btn('mic-liga', 'Ligar e falar')}${btn('mic-fecha', 'Agora não', '', 'ghost')}</div></div>`;
      else {
        chao += `<button class="micao" id="bmic" data-a="mic"><i>${MIC}</i><span>${e.dito ? 'Toque e fale de novo' : 'Toque e fale'}</span></button>`;
        if (fora && abreMic) chao += `<div class="avmic" role="status"><b>O microfone está bloqueado aqui</b><p>O aplicativo do Claude não deixa nenhuma página ouvir você. No Chrome funciona direto: toque no microfone e fale.</p><div class="acts"><a class="btn" href="${ENDERECO}" target="_blank" rel="noopener">Abrir no navegador</a>${btn('copia', 'Copiar link', '', 'ghost')}</div><p class="link" id="link">${ENDERECO}</p>${Rec ? '<p class="nota">Já está no Chrome? Toque no ícone ao lado do endereço, permita o microfone e <button class="volta" data-a="mic-de-novo">tente de novo</button></p>' : ''}</div>`;
        else if (!fora && !e.dito && !S.falou) chao += '<p class="nota">O microfone só liga quando você toca. O áudio pode ir para o serviço de voz do navegador virar texto.</p>';
      }
      pe = (fora ? (ve ? '<button class="volta" data-a="fala-ok">Já falei em voz alta, continuar</button>' : '<button class="volta" data-a="ver">Mostrar a frase</button>') : '') + '<button class="volta" data-a="fala-pula">Montar a frase em vez de falar</button>'; break; }
    case 'hist': { const l = LES[e.id];
      if (k) { const n = l.i[e.pg], fim = e.pg === l.i.length - 1;
        ceu = en(`${l.t}, parte ${e.pg + 1} de ${l.i.length}`) + figura(n) + mostra(c, n) + bSom(n); chao = `<details class="mais"><summary>Ver em português</summary><p>${pt(c, n)}</p></details>`; pe = btn(fim ? 'visto' : 'pagina', fim ? 'Fim da história' : 'Virar a página'); }
      else { ceu = `<h2 tabindex="-1">${l.t}</h2><p class="trad">Leia o texto. Toque em uma frase para ouvir.</p>`;
        chao = `<ul class="texto">${l.i.map(n => `<li><button data-a="som" data-v="${n}" lang="${c}">${TX[c][n].t}</button>${rom(TX[c][n].r)}</li>`).join('')}</ul><details class="mais"><summary>Ver em português</summary>${l.i.map(n => `<p>${pt(c, n)}</p>`).join('')}</details>`; pe = btn('visto', 'Já li'); }
      break; }
    case 'perg': ceu = en('Sobre o texto') + alvo(LES[e.id].q[0], LES[e.id].q[0]); chao = ops(o => o, LES[e.id].q[1]); pe = naoSei; break;
    case 'livre': { const l = LES[e.id], q = l.q ? `Reconte “${l.t}” com as suas palavras, sem olhar o texto. Pode ser em voz alta ou por escrito.` : l.k[1] === '1' ? 'Pegue uma frase desta lição e troque um pedaço para falar de você: outro nome, lugar, hora ou gosto.' : `Diga ou escreva duas frases suas sobre “${l.t.toLowerCase()}”.`;
      ceu = en('Agora é você') + `<p class="dica">${q}</p>`;
      chao = `<label for="livre" class="nota">Escreva aqui, se quiser</label><textarea id="livre" rows="3" lang="${c}" spellcheck="false">${esc(e.txt || '')}</textarea>` + (e.viu ? `<div class="compara"><b>Compare com as frases da lição</b><ul>${l.i.map(n => `<li lang="${c}">${TX[c][n].t}</li>`).join('')}</ul><p class="nota">O site não corrige este exercício. Quem avalia é você.</p></div>` : '');
      pe = e.viu ? btn('livre-ok', 'Consegui') + btn('visto', 'Foi quase', '', 'ghost') : btn('ver', 'Terminei, quero comparar'); break; }
  }
  return { ceu, chao, pe };
};

/* o painel de certo ou errado, no pé da tela */
const resposta = (c, e, r) => {
  const x = e.n != null && TX[c][e.n], z = e.k === 'letra' && SONS[c][e.g].i[e.x];
  const certa = x ? `<div class="certa"><button class="ouv" data-a="som" data-v="${e.n}" aria-label="Ouvir a frase">${SOM}</button><p><b class="modelo" lang="${c}">${r.dito != null && !r.perto ? destaca(c, x, r.dito) : x.t}</b>${x.r && S.rom ? `<i class="rom">${x.r}</i>` : ''}<span>${pt(c, e.n)}</span></p></div>` : e.k === 'perg' ? `<p>${LES[e.id].q[1]}</p>` : z ? `<p>${esc(z.s)}: ${esc(z.r)}. ${esc(z.como)}</p>` : '';
  return `<div class="fb ${r.ok ? 'bom' : 'ruim'} ${r.quase ? 'quase' : ''}"><div class="fb-in"><div role="status"><p class="fb-t">${r.ok ? ICN.certo : r.quase ? ICN.quase : ICN.erro}<b>${r.msg}</b></p>${r.nota ? `<p>${r.nota}</p>` : ''}${r.perto ? `<p>Do seu jeito fica: <b class="jeito" lang="${c}">${destaca(c, { s: r.perto }, r.dito)}</b></p>` : ''}${certa}</div>${r.quase && !r.fala && L.tipo !== 'exame' ? '<p class="nota">Existe mais de um jeito de dizer. Se a sua frase quer dizer o mesmo, <button class="volta" data-a="valeu">a minha também está certa</button></p>' : ''}<button class="btn" id="cont" data-a="prox">Continuar</button></div></div>`;
};
const vLicao = () => {
  const p = P(), c = p.lang, e = L.ex[L.i], r = L.r, t = tela(e, c, r), n = L.ex.length;
  return quadro({ tipo: e.k, cl: `${L.tipo === 'exame' ? 'prova' : ''} ${e.cv ? 'papo' : ''} ${r ? 'dada' : ''}`,
    topo: `<button class="x" data-a="sair" aria-label="Sair e guardar a lição">${ICN.fecha}</button><span class="lt-nome">${L.t}</span>${barraDe(L.i + (r ? 1 : 0), n, 'Progresso da lição')}${IDIOMAS[c].rom ? `<button class="brom" data-a="rom" aria-pressed="${S.rom}">Pronúncia</button>` : ''}`,
    ceu: t.ceu, chao: t.chao, pe: r ? resposta(c, e, r) : pes(t.pe) });
};

/* ---------- vitória ---------- */
const frasesDe = l => [...new Set(l.ex.flatMap(e => e.n != null ? [e.n] : e.ns || []))];
const linhaFrase = (c, n) => `<li><button class="ouv" data-a="som" data-v="${n}" aria-label="Ouvir: ${esc(TX[c][n].t)}">${SOM}</button><span><b lang="${c}">${TX[c][n].t}</b><span>${pt(c, n)}</span></span></li>`;
const CONFETE = () => `<div class="confete" aria-hidden="true">${[...CORES, ...CORES, ...CORES].map((c, i) => `<i style="left:${(i * 37 + 5) % 97}%;background:${c === '#ffffff' ? '#1f4fe0' : c};animation-delay:${i % 6 * .12}s"></i>`).join('')}</div>`;
const vVitoria = () => {
  const p = P(), c = p.lang, k = p.modo === 'k', h = feitas(p), ff = frasesDe(L), m = missao(p), prova = L.tipo === 'exame', ruim = !L.bom && L.errados.length, desce = !L.bom && L.tipo === 'licao' && p.nivel > 1 && L.pri / L.tot < .5, so = !k && L.tipo === 'revisao'; /* a revisão do adulto é extra: mostra que foi feita, e não 0 da meta */
  const zap = prova && L.bom && !k ? 'https://wa.me/?text=' + encodeURIComponent(`Ganhei o selo do mês ${L.mes} de ${minus(c)} no Pipa. Estude comigo: ${ENDERECO}`) : '';
  const titulo = prova ? (L.bom ? `Selo do mês ${L.mes} conquistado` : 'Quase lá') : L.bom ? (L.prova ? 'Lição provada' : 'Fita nova na sua pipa') : 'Treino feito';
  const texto = L.bom ? L.t : prova ? 'O selo vem com 8 em cada 10. Revise o que errou e faça a prova de novo quando quiser.' : 'A fita vem com 6 em cada 10, e falta pouco para isso ficar firme.';
  return quadro({ tipo: 'vit', cl: `vit ${L.bom ? 'festa' : ''}`,
    ceu: `${L.bom && k ? CONFETE() : ''}${prova ? `<div class="selao">${selo(L.mes, L.bom)}</div>` : `<div class="fitas">${minhaPipa(p.total, L.bom, 1)}</div>`}<h2 tabindex="-1">${titulo}</h2><p>${texto}</p>`,
    chao: `<dl class="placar"><div><dt>certas de primeira</dt><dd>${L.pri} de ${L.tot}</dd></div>${prova ? `<div><dt>de acerto</dt><dd>${Math.round(L.pri / L.tot * 100)}%</dd></div>` : `<div><dt>${ff.length === 1 ? 'frase treinada' : 'frases treinadas'}</dt><dd>${ff.length}</dd></div>`}<div><dt>${h >= S.meta ? 'meta cumprida' : so ? 'revisão feita' : 'da meta de hoje'}</dt><dd>${h >= S.meta || so ? ICN.certo : `${h} de ${S.meta}`}</dd></div></dl>
      ${L.bom && L.tipo === 'licao' && LES[L.id] ? `<p class="agora">Você treinou: ${LES[L.id].can}.</p>` : ''}${L.fim.length ? `<ul class="feitos">${L.fim.map(x => `<li>${ICN.certo}<span>${x}</span></li>`).join('')}</ul>` : ''}
      ${!prova && ff.length ? `<details class="mais" ${ff.length < 4 ? 'open' : ''}><summary>Ouvir as frases desta rodada</summary><ul class="hoje">${ff.map(n => linhaFrase(c, n)).join('')}</ul></details>` : ''}
      ${desce ? '<p>As frases deste nível estão pesadas? <button class="volta" data-a="descer">Ir para o nível anterior</button></p>' : ''}${zap ? `<p><a class="volta" href="${zap}" target="_blank" rel="noopener">Contar no WhatsApp</a></p>` : ''}`,
    pe: pes((ruim ? btn('refaz', 'Refazer só o que errei') : btn(m.a, m.a === 'licao' ? 'Próxima: ' + m.t : m.b, m.v ?? '')) + btn('trilha', 'Voltar para Hoje', '', 'ghost')) });
};
