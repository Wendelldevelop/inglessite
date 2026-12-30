/* Respostas, navegação entre telas e tudo que acontece quando a pessoa toca em algo. */

/* ---------- responder ---------- */
const BOAS = { pick: ['Isso mesmo.', 'Você reconheceu.'], ouve: ['Você entendeu de ouvido.', 'Ouvido afiado.'], volta: ['Certo.', 'Boa escolha.'], lacuna: ['Encaixou.', 'Frase completa.'], monta: ['Você montou sozinho.', 'Tudo no lugar.'], digita: ['Escreveu de memória.', 'Sem cola nenhuma.'], fala: ['Deu para entender você.', 'Falou bem.'], pares: ['Todos os pares certos.'], perg: ['Você entendeu a história.'], letra: ['Você leu certo.', 'Essa você já conhece.'] };
/* até onde cada tipo de exercício prova que a pessoa lembra, e em quantos dias a frase volta */
const TETO = { pick: 3, volta: 3, lacuna: 4, monta: 4, digita: 5, fala: 5 };
const PRAZO = [1, 2, 5, 12, 25, 50];
const memoria = (p, e, ok, peso) => {
  const s = p.srs[e.n] || { b: 0 }, hj = hojeN(), nova = s.d === undefined;
  if (!ok) { s.b = Math.max(0, s.b - 2); s.d = hj + 1; }
  else if (nova) { s.b = 1; s.d = hj + 1; }
  else if (s.d <= hj && peso) { if (s.b >= 2) L.lemb++; s.b = Math.max(s.b, Math.min(s.b + 1, TETO[e.k] || 1)); s.d = hj + PRAZO[s.b]; }
  p.srs[e.n] = s;
};
const vibra = t => { if (S.efeito) try { navigator.vibrate?.(t); } catch {} };
/* põe a frase errada de volta na fila, com mais ajuda, e alivia a lição depois de três erros seguidos */
const repete = (p, c, e, v) => {
  const lim = L.tipo === 'exame' ? 0 : p.modo === 'k' ? 2 : 5;
  if (!e.rep && L.reps < lim) {
    L.reps++;
    const f = { ...(e.n != null && !e.cv ? facil(c, e, v) : structuredClone(e)), rep: 1, org: L.tot };
    if (f.pos) f.pos = []; if (f.ops) f.ops = mix(f.ops); f.txt = f.dito = ''; f.viu = f.tent = 0; f.pct = f.partes = null;
    L.ex.splice(Math.min(L.ex.length, L.i + 4), 0, f);
    if (p.modo === 'a' && ['digita', 'monta'].includes(e.k) && !e.cv && L.reps < lim) { L.reps++; L.ex.push({ ...structuredClone(e), pos: e.pos && [], txt: '', rep: 1, org: L.tot }); }
  }
  if (L.seguidos === 3 && lim) for (let i = L.i + 1, q = 0; i < L.ex.length && q < 2; i++) { const y = L.ex[i]; if (['digita', 'monta'].includes(y.k) && !y.cv) { L.ex[i] = { ...facil(c, y), rep: y.rep }; q++; } }
};
/* o = { v: opção tocada, nota, dito: o que a pessoa escreveu ou falou, peso: conta para a memória, neutro } */
const responde = (ok, o = {}) => {
  if (rota() === 'teste') return respTeste(ok);
  const p = P(), e = L.ex[L.i], c = p.lang; if (L.r) return;
  if (!e.rep) { L.tot++; if (ok) L.pri++; else if (e.n != null) L.errados.push(e.n); }
  if (ok) { L.certos++; L.serie++; L.seguidos = 0; p.sk[e.s] = (p.sk[e.s] || 0) + 1; if (!o.mudo) toca([660, 880]); vibra(12); }
  else { L.erros++; L.serie = 0; L.seguidos++; vibra([30, 40, 30]); repete(p, c, e, o.v); }
  if (e.n != null && !o.neutro) memoria(p, e, ok, o.peso !== 0);
  const msg = ok ? (o.nota && e.k === 'digita' ? 'Quase perfeito.' : L.serie % 5 === 0 ? `${L.serie} seguidas.` : sorte(BOAS[e.audio && e.k !== 'digita' ? 'ouve' : e.k]))
    : o.quase ? 'Quase. Falta só o que está marcado.' : e.rep ? 'Essa ainda está difícil. Ela volta amanhã.' : L.tipo === 'exame' ? 'Ainda não. Ela volta nas revisões.' : 'Ainda não. Já já ela volta, com mais ajuda.';
  L.r = { ok, fala: o.fala, v: o.v, perto: ok ? null : o.perto, quase: !ok && o.quase && e.k === 'digita', nota: o.nota, dito: ok ? null : o.dito ?? null, msg };
  salvar(); guardaL(); desenha(); $('#cont')?.focus({ preventScroll: true }); $('#cont')?.scrollIntoView({ block: 'nearest' });
  if (e.n != null && !o.fala && !L.mudo && !(ok && e.audio)) { const lic = L, i = L.i; setTimeout(() => { if (L === lic && L.i === i && L.r && rota() === 'licao') falar(c, e.n, 0, 1); }, ok ? 420 : 0); }
};
const segue = () => { aviso(''); L.i++; L.r = null; if (L.i >= L.ex.length) fecha(); else { guardaL(); desenha(1); } };
const MARCOS = [3, 7, 14, 30, 60, 100, 150, 200];
/* fim da rodada: conta o dia, prende a fita e junta as pequenas vitórias */
const fecha = () => {
  if (!L.certos) { L = null; guardaL(); ir('trilha'); aviso('Rodada sem respostas não ganha fita. Tente outra quando puder.'); return; }
  const p = P(), h = dia(), antes = S.dias[h] || 0, exame = L.tipo === 'exame', bom = L.tot ? L.pri / L.tot >= (exame ? .8 : .6) : true, m = [], d1 = !p.total;
  S.dias[h] = antes + 1; L.bom = bom;
  if (L.tipo !== 'revisao') S.novas = { d: h, n: (S.novas?.d === h ? S.novas.n : 0) + 1 }; else p.rev = h;
  if (L.id) { p.ult = L.id; delete meio[L.p + ':' + L.id]; gravar('pipa-meio', meio); }
  if (L.tipo === 'sons' && (bom || p.modo === 'k')) p.sons[L.g] = 1;
  if (bom) {
    p.total++;
    if (L.tipo === 'licao') p.fitas[L.id] = Math.max(p.fitas[L.id] || 0, L.fita + 1);
    if (L.tipo === 'conversa') { p.conv[L.cid] = Math.max(p.conv[L.cid] || 0, L.fita + 1); if (L.fita === 2) m.push('Você manteve a conversa do começo ao fim.'); }
    if (L.tipo === 'voz') { const ps = L.ex.filter(e => e.pct != null).map(e => e.pct), md = ps.length && Math.round(ps.reduce((a, b) => a + b) / ps.length); p.voz[L.vid] = Math.max(p.voz[L.vid] || 1, md || 1); if (md) m.push(`O site entendeu ${md}% do que você falou.`); }
    if (exame) { p.selos[L.mes] = Math.max(p.selos[L.mes] || 0, Math.round(L.pri / L.tot * 100)); m.push(MES[p.modo][L.mes - 1].d); }
    if (d1) m.push('Sua primeira fita. A pipa saiu do chão.'); if (p.total % 14 === 0) m.push('Rabiola completa. A próxima fita dá cores novas à sua pipa.'); if (L.prova) m.push('Você já sabia mesmo: três fitas de uma vez.');
  }
  if (L.lemb) m.push(`Você lembrou de ${plural(L.lemb, 'frase', 'frases')} depois de alguns dias.`);
  if (L.tipo === 'licao' && firme(p, LES[L.id]) && !(p.ja ??= {})[L.id]) { p.ja[L.id] = 1; m.push('Já consigo ' + LES[L.id].can + '.'); }
  const nd = Object.keys(S.dias).length; if (!antes && MARCOS.includes(nd)) m.push(`${nd} dias de estudo no total.`);
  if (!L.erros && L.tot > 3) m.push('Nenhum erro nesta rodada.');
  L.fim = m; salvar(); guardaL(); if (bom) toca([523, 659, 784, 1047]); desenha(1);
};
/* guarda até 5 lições paradas no meio, para continuar do mesmo passo */
let meio = ler('pipa-meio', {});
const guardaMeio = () => { if (!L || L.fim || !L.i || L.tipo !== 'licao' || !L.id || L.prova) return; const k = L.p + ':' + L.id; delete meio[k]; meio[k] = { ...L, r: null, i: L.i + (L.r ? 1 : 0) }; for (const x of Object.keys(meio).slice(0, -5)) delete meio[x]; gravar('pipa-meio', meio); };
const parada = (p, id) => { const m = L && !L.fim && L.i && L.p === S.cur && L.id === id && !L.prova ? L : meio[S.cur + ':' + id]; return m && m.tipo === 'licao' && m.i < m.ex.length && m.fita === Math.min(2, p.fitas[id] || 0) ? m : null; };
const comeca = l => { guardaMeio(); L = l; L.p = S.cur; guardaL(); ir('licao'); };

/* ---------- começo e teste ---------- */
const avanca = () => { R.passo = !R.modo ? 0 : !R.lang ? 1 : R.nivel == null ? 2 : 3; gravar('pipa-rascunho', R);
  if (R.passo === 3 && R.nivel === 0) { R.passo = 2; delete R.nivel; gravar('pipa-rascunho', R); iniciaTeste(); return; } ir('comecar'); };
const criaPerfil = () => { const k = R.lang + '-' + R.modo;
  S.perfis[k] ??= { lang: R.lang, modo: R.modo, nivel: 1, fitas: {}, srs: {}, sk: {}, total: 0, conv: {}, sons: {}, voz: {}, selos: {} };
  S.perfis[k].nivel = R.nivel; S.perfis[k].mes = verMes = MES[R.modo][(R.mes || 0) - 1]?.nv === R.nivel ? R.mes : 0; S.cur = k; salvar();
  R = { passo: 0 }; gravar('pipa-rascunho', R); L = null; guardaL(); };
const iniciaTeste = async () => { const c = R.lang, m = R.modo;
  try { await carrega(c); } catch { aviso('Não consegui carregar o idioma. Confira a internet e tente de novo.'); ir('comecar'); return; }
  T = { lang: c, modo: m, i: 0, acertos: [0, 0, 0], r: null, ex: [1, 2, 3].flatMap(n => { const v = mix(CURSO[m + n].flatMap(l => l.i)).filter(x => pedacos(c, x)); return [EX.pick(c, v[0]), EX.pick(c, v[1], 1), EX.pick(c, v[2]), EX.monta(c, v[3], 0, m === 'k')]; }) };
  gravar('pipa-teste2', T); ir('teste'); };
const respTeste = ok => { const f = T.i / 4 | 0; if (ok) T.acertos[f]++; T.i++;
  if (T.i % 4 === 0) { const passou = T.acertos[f] >= (T.modo === 'k' && f === 2 ? 4 : 3); if (!passou || T.i === 12) T.fim = passou ? 3 : Math.max(1, f); }
  gravar('pipa-teste2', T); desenha(1); };

/* ---------- caderno: ouvir todas em sequência ---------- */
/* toca a frase, espera o tempo de repetir em voz alta e passa para a próxima */
let fila = null;
const pintaFila = () => {
  const b = $('#tocaf'), f = fila; document.querySelectorAll('.fr.agora').forEach(x => x.classList.remove('agora')); if (!b) return;
  b.hidden = !f; if (!f) { b.innerHTML = ''; return; }
  const n = f.ns[f.i], x = TX[f.c][n], li = $(`.fr[data-n="${n}"]`); li?.classList.add('agora');
  b.innerHTML = `<div class="tf-tx"><b lang="${f.c}">${x.t}</b><span>${pt(f.c, n)}</span></div><div class="tf-b"><button data-a="fila-lento" aria-pressed="${!!f.lento}">Devagar</button><button class="tf-p" data-a="fila-pausa" aria-label="${f.on ? 'Pausar' : 'Continuar'}">${f.on ? ICN.pausa : ICN.toca}</button><button data-a="fila-pula" aria-label="Próxima frase">${ICN.pula}</button><button data-a="fila-fecha" aria-label="Parar de ouvir">${ICN.fecha}</button></div><span class="tf-n">${f.i + 1} de ${f.ns.length}. Repita em voz alta na pausa.</span>`;
};
const paraFila = () => { if (!fila) return; clearTimeout(fila.t); fila = null; cala(); pintaFila(); };
const tocaFila = async () => { const f = fila; if (!f) return; clearTimeout(f.t); f.on = true; pintaFila(); $('.fr.agora')?.scrollIntoView({ block: 'center', behavior: calmo.matches ? 'auto' : 'smooth' });
  const espera = falar(f.c, f.ns[f.i], f.lento), meu = pedido, tocou = await espera; if (fila !== f || pedido !== meu) return;
  if (tocou) f.ped = meu; else { f.on = false; pintaFila(); } };
tocador.addEventListener('ended', () => { const f = fila; if (!f || !f.on || f.ped !== pedido) return;
  f.t = setTimeout(() => { if (fila !== f || !f.on || f.ped !== pedido) return; if (f.i + 1 >= f.ns.length) { paraFila(); aviso('Você ouviu todas.'); return; } f.i++; tocaFila(); }, 700 + (tocador.duration || 1.5) * 1000 / tocador.playbackRate); });

/* ---------- navegação ---------- */
const ir = h => { aviso(''); if (location.hash === '#' + h) desenha(1); else location.hash = h; };
const comPerfil = v => P() ? v : vComecar;
const TELAS = { comecar: () => vComecar, teste: () => T ? vTeste : vComecar, progresso: () => vProgresso, licao: () => P() && L ? (L.fim ? vVitoria : vLicao) : comPerfil(vTrilha),
  trilha: () => comPerfil(vTrilha), treinar: () => comPerfil(vTreinar), frases: () => comPerfil(vFrases), conquistas: () => comPerfil(vConquistas), adulto: () => comPerfil(vAdulto) };
const COM_IDIOMA = [vTrilha, vTreinar, vFrases, vLicao, vVitoria];
const vazio = h => `<div class="ap solto"><div class="pag vazio">${h}</div></div>`;
/* baixa antes os áudios da lição que vem */
const adiantaTela = (c, v) => { const x = v === vTrilha && proxima(P()), w = v === vTeste ? T : v === vLicao ? L : null;
  const ns = x ? (x.g != null ? ['x0'] : x.l?.i || CONVERSAS[x.cv]?.i || []) : w ? [...w.ex.map(e => e.n), ...(w.cid != null ? CONVERSAS[w.cid].i : []), ...(w.id && LES[w.id] ? LES[w.id].i : []), ...(w.tipo === 'sons' ? ['x0'] : [])] : [];
  adianta(c, new Set(ns.map(n => AUDIO[c][n]?.[0]).filter(Boolean))); };
/* o que toca sozinho quando o exercício abre */
const tocaSozinho = (c, w) => { const e = w.ex[w.i]; if (w.r || w.mudo) return;
  if (e.cv) falar(c, CONVERSAS[e.cv[0]].i[e.cv[1] - 1], 0, 1);
  else if (e.n != null && (e.audio || e.ajuda || e.k === 'novo' || (e.k === 'fala' && !e.cego))) falar(c, e.n, 0, 1);
  else if (e.k === 'som') falar(c, exemplo(c, SONS[c][e.g].i[e.x].ex), 0, 1); };
/* quando o painel de resposta entra, o chão sobe em vez de pular */
const PISO = ['.chao', '.palco'];
const alturas = () => PISO.map(s => app.querySelector('.lic ' + s)?.getBoundingClientRect().top);
const assenta = antes => { if (calmo.matches) return; PISO.forEach((s, i) => { const el = app.querySelector('.lic ' + s), d = el && antes[i] != null ? antes[i] - el.getBoundingClientRect().top : 0; if (Math.abs(d) > 2) el.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' }); }); };
/* se a lição não couber na tela, aperta: o céu diminui e somem as opções que já não importam */
const aperta = () => { const q = app.querySelector('.lic'); if (!q) return; q.classList.remove('curto'); if (document.documentElement.scrollHeight > innerHeight + 2) q.classList.add('curto'); };
addEventListener('resize', aperta);
const desenha = topo => {
  fechaEscuta(); modo(); if (topo) abreMic = '';
  const h = rota(); if (h !== 'progresso') chegou = null; if (L && L.p !== S.cur) L = null;
  const v = TELAS[h]?.() || null, outra = !v && [...mais.querySelectorAll('section')].find(x => x.id === h && !(P()?.modo === 'k' && ['cursos', 'videos'].includes(h)));
  if (v !== vFrases || topo) paraFila();
  poeBotoes(); fechaMenu(); mais.querySelectorAll('section').forEach(x => x.hidden = x !== outra);
  mais.hidden = !outra; casa.hidden = !!v || !!outra; app.hidden = !v; $('footer').hidden = $('header').hidden = !!v;
  const c = v === vTeste ? T.lang : COM_IDIOMA.includes(v) ? P().lang : null;
  if (c && !TX[c]) { app.innerHTML = vazio(`<div class="espera">${MARCA}</div><p>Carregando suas lições…</p>`); carrega(c).then(() => desenha(1), () => { app.innerHTML = vazio(`<h2>Não consegui carregar este idioma</h2><p>Confira a internet. Seu progresso está guardado.</p>${btn('de-novo', 'Tentar de novo')}`); }); return; }
  if (c && topo) adiantaTela(c, v);
  if (!v) { if (!topo) return; app.innerHTML = ''; if (outra) scrollTo(0, 0); else (h && document.getElementById(h) || document.body).scrollIntoView(); return; }
  const at = document.activeElement, da = !topo && app.contains(at) && at.dataset.a, dv = at?.dataset?.v, antes = topo ? [] : alturas();
  app.innerHTML = v(); aperta();
  if (!topo) { assenta(antes); if (da) (app.querySelector(`[data-a="${da}"][data-v="${dv}"]:not(:disabled)`) || app.querySelector(`[data-a="${da}"]:not(:disabled)`) || app.querySelector('[data-a="conf-monta"]:not(:disabled)') || app.querySelector('h2'))?.focus({ preventScroll: true }); return; }
  app.firstElementChild.classList.add('entra'); scrollTo(0, 0); app.querySelector('h2')?.focus({ preventScroll: true }); $('#dig')?.focus({ preventScroll: true }); $('.chat .bo:last-child')?.scrollIntoView({ block: 'center' });
  if (v === vLicao || (v === vTeste && !T.fim)) tocaSozinho(c, W());
};
addEventListener('hashchange', () => { rec?.cancela(); rec = null; cala(); desenha(1); });
addEventListener('storage', e => { if (e.key === 'pipa') { Object.assign(S, ler('pipa', {})); desenha(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && rota() === 'trilha') desenha(); });

/* ---------- fala ---------- */
const avalia = alt => {
  S.falou = 1; const c = lang(), e = L.ex[L.i], x = TX[c][e.n]; alt.sort((a, b) => notaFala(c, b, x) - notaFala(c, a, x)); const n = notaFala(c, alt[0], x);
  const outra = n < 1 && FAIXA.some((f, i) => i !== e.n && f === FAIXA[e.n] && notaFala(c, alt[0], TX[c][i]) > n), ok = !outra && n >= (junto(c) ? .5 : .65);
  e.tent = (e.tent || 0) + 1; e.dito = alt[0]; e.pct = Math.max(e.pct || 0, Math.round(n * 100)); e.quase = !outra && n >= .4; e.partes = partes(c, x, alt[0], n);
  if (ok) { responde(1, { fala: 1, mudo: 1, nota: e.viu && e.cego ? 'Na próxima, tente sem olhar.' : '', peso: e.cego && !e.viu ? 1 : 0 }); responda('certo' + (1 + e.tent % 3)); }
  else if (e.tent > 2) { responde(0, { fala: 1, neutro: 1, mudo: 1 }); responda('fim', c, e.n); }
  else { e.viu = 1; guardaL(); vibra([30, 40, 30]); desenha(); $('#bmic')?.focus({ preventScroll: true }); $('.veredito')?.scrollIntoView({ block: 'center' }); responda(e.quase ? 'quase' : 'errado', c, e.n); }
};
/* toque no microfone: abre a tela de escuta, mostra o que está entendendo e confere sozinho no fim */
let abreMic = '';
const ouveMic = () => {
  const c = lang(), e = at(); if (rec) { rec.para(); return; }
  if (micFora()) { abreMic = 'fora'; desenha(); $('.avmic')?.scrollIntoView({ block: 'nearest' }); return; }
  if (kid() && !S.micKids) { abreMic = 'kids'; desenha(); $('[data-a="mic-liga"]')?.focus(); return; }
  abreMic = ''; cala(); const lic = L, idx = L.i, vivo = () => L === lic && L.i === idx && !L.r && rota() === 'licao';
  escuta(c, t => { if ($('#parcial')) $('#parcial').textContent = t; }, alt => { if (vivo()) avalia(alt); }, E => {
    if (!vivo()) return fechaEscuta();
    if (E === 'no-speech' || E === 'hidden') aviso('Não ouvi nada. Toque no microfone e fale a frase bem perto.');
    else if (E === 'network' || E === 'upstream_error' || E === 'rate_limited') aviso('O reconhecimento de voz falhou agora. Tente de novo.');
    else if (micFora()) abreMic = 'fora'; else if (E !== 'dismissed' && E !== 'aborted') aviso('Toque no microfone mais uma vez.');
    desenha(); $('#bmic')?.focus({ preventScroll: true }); $('.avmic')?.scrollIntoView({ block: 'nearest' }); });
  if (!rec) return;
  const d = document.createElement('dialog'), x = TX[c][e.n]; d.id = 'escuta'; d.setAttribute('aria-label', 'Estou ouvindo');
  d.innerHTML = `<p class="esc-t">Estou ouvindo. Fale agora</p>${e.cego && !e.viu ? `<p class="esc-f">${pt(c, e.n)}</p>` : `<p class="esc-f" lang="${c}">${x.t}</p>${rom(x.r)}`}<button class="esc-mic" data-a="mic" aria-label="Parar e conferir">${MIC}</button><p id="parcial" class="parcial" lang="${c}" aria-live="polite"></p><button class="volta" data-a="mic-cancela">Cancelar</button>`;
  d.addEventListener('cancel', ev => { ev.preventDefault(); A['mic-cancela'](); }); document.body.append(d); d.showModal();
};
const fechaEscuta = () => $('#escuta')?.remove();

/* ---------- toques ---------- */
const conferir = d => { const c = lang(), e = at(), r = confere(c, d, TX[c][e.n]); if (!r) return aviso('Escreva sua resposta primeiro.'); responde(r.ok, { nota: r.nota || '', dito: d, quase: r.quase, neutro: r.quase, perto: r.perto }); };
const at = () => W().ex[W().i];
/* a palavra tocada voa do banco para a frase, e de volta */
const voa = (de, sel) => { const el = app.querySelector(sel); if (!de || !el || calmo.matches) return; const p = el.getBoundingClientRect(); el.animate([{ transform: `translate(${de.x - p.x}px,${de.y - p.y}px)` }, { transform: 'none' }], { duration: 190, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
const lugar = (a, v) => app.querySelector(`[data-a="${a}"][data-v="${v}"]`)?.getBoundingClientRect();
const copiaTexto = async (texto, el, ok, falhou) => { try { await navigator.clipboard.writeText(texto); aviso(ok); } catch { el(); let foi = false; try { foi = document.execCommand('copy'); } catch {} aviso(foi ? ok : falhou); } };
const mexeCaderno = () => { paraFila(); $('#caderno').innerHTML = listaCaderno(P()); };
const A = {
  /* página inicial */
  menu: () => { const on = $('header').classList.toggle('aberto'); $('.abre').setAttribute('aria-expanded', on); },
  oi: v => { if (v === J.fila[J.i] && !J.ouviu) { J.ouviu = 1; pintaJogo($('#brinca').contains(document.activeElement) && '.ouvir'); } tocaBytes(() => pacote('oi', v)); },
  palpite: v => { J.r = v; if (v === J.fila[J.i]) J.certas++; pintaJogo('[data-a="palpite-segue"]'); },
  'palpite-segue': () => { J.i++; sorteia(); pintaJogo(J.fila[J.i] ? '.ouvir' : '#brinca .fala'); if (J.fila[J.i]) A.oi(J.fila[J.i]); },
  'jogo-de-novo': () => { novaRodada(); pintaJogo('.ouvir'); },
  'am-poe': v => { FRASE.pos.push(+v); if (pintaFrase('#amostra .blocos .bl:not(:disabled)')) { toca([660, 880]); setTimeout(() => A['am-som'](), 450); } },
  'am-tira': v => { FRASE.pos.splice(v, 1); pintaFrase('#amostra .blocos .bl:not(:disabled)'); }, 'am-som': () => window.somDaPagina(10, 'en'),
  'pag-lang': v => { const g = [...document.querySelectorAll('[data-linguas]')].findIndex(x => x.contains(document.activeElement)); trocaPagina(v); if (g >= 0) document.querySelectorAll('[data-linguas]')[g].querySelector(`[data-v="${v}"]`).focus({ preventScroll: true }); },
  'casa-som': v => window.somDaPagina(v, pagLang), 'ver-cursos': () => { cursoLang = pagLang; pintaCursos(); ir('cursos'); },
  'curso-lang': v => { cursoLang = v; pintaCursos(); $(`[data-a="curso-lang"][data-v="${v}"]`).focus({ preventScroll: true }); },
  'jor-modo': v => { jModo = v; pintaJornada(`[data-a="jor-modo"][data-v="${v}"]`); },
  'jor-vai': v => { const M = MES[jModo][v - 1]; if (P()?.modo === jModo) { verMes = P().mes = M.n; P().nivel = M.nv; salvar(); return ir('trilha'); } R = { modo: jModo, nivel: M.nv, mes: M.n }; avanca(); },
  /* começo */
  'ini-lang': v => { R = { lang: v }; avanca(); }, 'ini-modo': v => { R = { modo: v }; avanca(); }, 'ini-nivel': v => { R = { nivel: +v }; avanca(); },
  modo: v => { R.modo = v; avanca(); }, lang: v => { R.lang = v; avanca(); }, nivel: v => { R.nivel = +v; avanca(); },
  meta: async v => { S.meta = +v; criaPerfil(); const p = P(); if (p.total) return ir('trilha'); try { await carrega(p.lang); } catch { return ir('trilha'); } const m = missao(p); A[m.a](m.v); },
  'passo-volta': () => { const t = ['modo', 'lang', 'nivel'][--R.passo]; delete R[t]; gravar('pipa-rascunho', R); desenha(1); },
  'nao-sei': () => respTeste(0), 'teste-ok': () => { R = { modo: T.modo, lang: T.lang, nivel: T.fim }; T = null; gravar('pipa-teste2', T); avanca(); },
  'teste-outro': () => { R = { modo: T.modo, lang: T.lang }; avanca(); }, 'teste-sair': () => A['teste-outro'](), comecar: () => ir('comecar'),
  /* partes do curso */
  trilha: () => ir('trilha'), sair: () => ir('trilha'), adulto: () => ir('adulto'), ajustar: () => ir('adulto'), 'de-novo': () => desenha(1), retoma: () => ir('licao'),
  troca: v => { S.cur = v; verMes = 0; CAD.f = 'sei'; CAD.q = ''; R = { passo: 0 }; gravar('pipa-rascunho', R); salvar(); ir('trilha'); }, outro: () => { R = { passo: 0 }; gravar('pipa-rascunho', R); ir('comecar'); },
  'ver-mes': v => { const p = P(); verMes = p.mes = +v; p.nivel = MES[p.modo][v - 1].nv; salvar(); desenha(); $(`[data-a="ver-mes"][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  subir: () => { verMes = P().mes = 0; P().nivel++; salvar(); desenha(1); }, descer: () => { verMes = P().mes = 0; P().nivel--; L = null; guardaL(); salvar(); ir('trilha'); },
  'meta-muda': v => { S.meta = +v; salvar(); desenha(); }, efeito: () => { S.efeito = !S.efeito; salvar(); desenha(); }, 'mic-kids': () => { S.micKids = !S.micKids; salvar(); desenha(); }, rom: () => { S.rom = !S.rom; salvar(); desenha(); },
  'cad-filtro': v => { CAD.f = v; CAD.max = 40; paraFila(); desenha(); $(`.filtro [data-v="${v}"]`)?.focus({ preventScroll: true }); }, 'cad-mais': () => { CAD.max += 40; mexeCaderno(); },
  'cad-ouvir': () => { const p = P(); fila = { c: p.lang, ns: achaFrases(p).slice(0, CAD.max), i: 0 }; tocaFila(); $('[data-a="fila-pausa"]')?.focus({ preventScroll: true }); },
  'fila-pausa': () => { const f = fila; if (!f.on) return tocaFila(); f.on = false; clearTimeout(f.t); cala(); pintaFila(); $('[data-a="fila-pausa"]')?.focus({ preventScroll: true }); },
  'fila-pula': () => { const f = fila; if (f.i + 1 >= f.ns.length) return paraFila(); f.i++; tocaFila(); $('[data-a="fila-pula"]')?.focus({ preventScroll: true }); },
  'fila-lento': () => { fila.lento = !fila.lento; tocaFila(); $('[data-a="fila-lento"]')?.focus({ preventScroll: true }); }, 'fila-fecha': () => { paraFila(); $('[data-a="cad-ouvir"]')?.focus({ preventScroll: true }); },
  progresso: async () => { codigo = P() ? await fazCodigo() : ''; ir('progresso'); },
  'copia-codigo': () => copiaTexto(codigo, () => { $('#codigo').focus(); $('#codigo').select(); }, 'Código copiado. Agora cole numa mensagem para você.', 'O código está selecionado. Segure nele e toque em Copiar.'),
  traz: async () => { const t = $('#traz').value; if (!t.trim()) { $('#traz').focus(); return aviso('Cole o código primeiro.'); } const d = await leCodigo(t); if (!d) return aviso('Esse código não está completo. Copie de novo no outro aparelho e cole tudo.'); chegou = d; desenha(1); },
  'traz-ok': () => { Object.assign(S, chegou); chegou = null; L = null; guardaL(); salvar(); ir('trilha'); aviso('Progresso trazido. Bom estudo!'); }, 'traz-nao': () => { chegou = null; desenha(1); },
  /* abrir uma rodada */
  licao: v => { const p = P(); if (L && !L.fim && L.id === v && L.tipo === 'licao' && !L.prova) return ir('licao'); comeca(parada(p, v) || criaLicao(p, LES[v], Math.min(2, p.fitas[v] || 0))); }, prova: v => comeca(criaLicao(P(), LES[v], 2, 1)),
  treino: v => comeca(criaTreino(P(), v)), revisao: () => comeca(criaRevisao(P())), conversa: v => comeca(criaConversa(P(), +v)), sons: v => comeca(criaSons(P(), +v)),
  voz: v => { if (L && !L.fim && L.tipo === 'voz' && L.vid === v) return ir('licao'); comeca(criaVoz(P(), LES[v])); },
  exame: v => { const p = P(), M = MES[p.modo][v - 1]; if (L && !L.fim && L.tipo === 'exame' && L.mes === M.n) return ir('licao'); comeca(criaExame(p, M)); },
  refaz: () => { const c = P().lang, l = L; comeca(base(l.tipo, l.t, [...new Set(l.errados)].flatMap(n => [EX.pick(c, n), EX.monta(c, n)]), { id: l.prova ? undefined : l.id, fita: l.fita, cid: l.cid, g: l.g, ...(l.prova || l.tipo !== 'licao' ? { tipo: 'treino' } : {}) })); },
  /* dentro da lição */
  som: v => { paraFila(); falar(lang(), v); }, lento: v => falar(lang(), v, 1), 'fala-txt': v => falar(lang(), exemplo(lang(), v)),
  'sem-ouvir': () => { const w = W(), e = at(), c = lang(); cala(); w.mudo = 1; w.ex[w.i] = { ...(e.k === 'pick' ? EX.pick(c, e.n) : e.k === 'monta' ? EX.monta(c, e.n) : EX.digita(c, e.n)), rep: e.rep }; if (w === L) guardaL(); else gravar('pipa-teste2', T); desenha(1); },
  visto: () => segue(), prox: () => segue(), pagina: () => { at().pg++; guardaL(); desenha(1); A.som(LES[at().id].i[at().pg]); }, 'livre-ok': () => { L.certos++; P().sk.falar = (P().sk.falar || 0) + 1; salvar(); segue(); },
  resp: v => { const e = at(), o = e.ops[v], c = e.k === 'lacuna' ? e.certa : e.k === 'perg' ? LES[e.id].q[1] : e.k === 'letra' ? e.x : e.n; responde(o === c ? 1 : 0, { v: o }); },
  'nao-lembro': () => responde(0),
  'par-a': v => { const e = at(); e.sel = +v; e.mal = null; A.som(v); desenha(); },
  'par-b': v => { const e = at(); if (e.sel == null) return aviso('Toque primeiro numa palavra da esquerda.'); if (e.sel === +v) { e.ok.push(+v); e.sel = null; if (e.ok.length === e.ns.length) return responde(1, { nota: e.err ? '' : 'De primeira.' }); } else { e.err++; e.mal = [e.sel, +v]; e.sel = null; } guardaL(); desenha(); e.mal = null; },
  poe: v => { const e = at(), de = lugar('poe', v); if (e.pos.includes(+v)) return; e.pos.push(+v); guardaL(); desenha(); voa(de, '.linha .bl:last-child'); },
  tira: v => { const e = at(), de = lugar('tira', v), [b] = e.pos.splice(v, 1); guardaL(); desenha(); voa(de, `[data-a="poe"][data-v="${b}"]`); },
  'conf-monta': () => { const e = at(), d = e.pos.map(i => e.w[i]).join(' '), x = TX[lang()][e.n], l = limpa(d); responde(e.w.map(limpa).join('') === l || formas(x).some(f => limpa(f) === l) ? 1 : 0); },
  'conf-dig': () => conferir($('#dig').value), ver: () => { at().viu = 1; guardaL(); desenha(); }, mic: ouveMic,
  'mic-liga': () => { S.micKids = true; salvar(); ouveMic(); }, 'mic-fecha': () => { abreMic = ''; desenha(); $('#bmic')?.focus(); },
  'mic-cancela': () => { rec?.cancela(); rec = null; desenha(); $('#bmic')?.focus({ preventScroll: true }); }, 'mic-de-novo': () => { recNegado = !Rec; ditNegado = false; abreMic = ''; ouveMic(); },
  copia: () => copiaTexto(ENDERECO, () => { const s = getSelection(), f = document.createRange(); f.selectNodeContents($('#link')); s.removeAllRanges(); s.addRange(f); }, 'Link copiado. Agora cole no Chrome.', 'O link está selecionado. Segure nele e toque em Copiar.'),
  valeu: () => { const p = P(), e = at(); if (!L.r?.quase) return; cala(); if (!e.rep) { L.pri++; L.errados.pop(); const antes = L.ex.length; L.ex = L.ex.filter((x, i) => i <= L.i || !x.rep || x.org !== L.tot); L.reps -= antes - L.ex.length; }
    L.erros--; L.certos++; L.seguidos = 0; p.sk[e.s] = (p.sk[e.s] || 0) + 1; memoria(p, e, 1, 0); salvar(); segue(); },
  'fala-ok': () => responde(1, { peso: 0 }),
  'fala-pula': () => { rec?.cancela(); rec = null; const e = at(); L.ex[L.i] = { ...EX.monta(lang(), e.n), cv: e.cv, rep: e.rep }; guardaL(); desenha(1); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.tagName === 'A') e.preventDefault(); const a = b.dataset.a;
  if (a.startsWith('ini-') && P()?.modo === 'k') { ir('adulto'); return; }
  A[a](b.dataset.v); });
/* teclado: números escolhem, Enter segue, Backspace tira a última palavra */
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !['licao', 'teste'].includes(rota()) || $('#escuta') || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (/^[1-9]$/.test(e.key)) (app.querySelectorAll('[data-a="resp"]')[e.key - 1] || app.querySelectorAll('[data-a="poe"]')[e.key - 1])?.click();
  else if (e.key === 'Enter' && !e.target.closest('button,a,summary')) { const b = $('#cont') || app.querySelector('.pe-l .btn:not(.ghost,:disabled)'); if (b) { e.preventDefault(); b.click(); } }
  else if (e.key === 'Backspace') [...app.querySelectorAll('[data-a="tira"]:not(:disabled)')].at(-1)?.click(); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'fdig') A['conf-dig'](); });
let esperaBusca;
document.addEventListener('input', e => { const t = e.target;
  if (['dig', 'livre'].includes(t.id)) { at().txt = t.value; if (rota() === 'licao') guardaL(); }
  if (t.id === 'busca') { CAD.q = t.value; CAD.max = 40; clearTimeout(esperaBusca); esperaBusca = setTimeout(mexeCaderno, 120); } });
document.addEventListener('change', e => { if (e.target.id === 'hora') { S.hora = e.target.value; salvar(); $('#agenda').href = linkAgenda(S.hora); } });
if (P() && location.hash.length < 2) history.replaceState(null, '', '#trilha');
if (rota() === 'progresso' && P()) fazCodigo().then(c => { codigo = c; desenha(1); }); else desenha(location.hash.length > 1);
