{
const $ = s => document.querySelector(s), app = $('#app'), casa = $('#casa'), mais = $('#mais');
const fechaMenu = () => { $('header').classList.remove('aberto'); $('.abre').setAttribute('aria-expanded', false); };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sorte = a => a[Math.random() * a.length | 0];
const NIVEL = ['', 'Não sei nada', 'Sei mais ou menos', 'Sou experiente'];
const SKILL = { ouvir: 'Ouvir', ler: 'Ler', falar: 'Falar', escrever: 'Escrever' };
const dia = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const hojeN = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

/* ---------- conteúdo ---------- */
/* Cada frase tem um número fixo (n): CURSO, depois MAIS, depois CONVERSAS, MAIS2, CONVERSAS2, MAIS3, CONVERSAS3, MAIS4 e CONVERSAS4. O progresso salvo usa esse número. */
const PT = [], PIC = {}, FAIXA = [], NUM = {};
const entra = (p, f, pic) => { PT.push(p); FAIXA.push(f); if (pic && f[1] === '1') PIC[PT.length - 1] = pic; /* figura só no nível fácil */ return PT.length - 1; };
const poeLicoes = C => { for (const k in C) C[k].forEach((l, x) => {
  l.k = k; if (C !== CURSO) { CURSO[k].push(l); x = CURSO[k].length - 1; } l.id = k + '-' + x;
  l.i = l.p.map((p, j) => entra(p, k, l.pic?.[j]));
  const num = k === 'a1' && { 'Números': [1, 2, 3, 4, 5], 'Números de 6 a 10': [6, 7, 8, 9, 10], 'Números maiores': [11, 15, 20, 50, 100] }[l.t]; if (num) l.i.forEach((n, j) => NUM[num[j]] = n);
}); };
const poeConversas = C => C.forEach(c => { c.i = c.l.map(p => entra(p, c.k + 'c')); if (C !== CONVERSAS) CONVERSAS.push(c); });
poeLicoes(CURSO); poeLicoes(MAIS); poeConversas(CONVERSAS); poeLicoes(MAIS2); poeConversas(CONVERSAS2); poeLicoes(MAIS3); poeConversas(CONVERSAS3); poeLicoes(MAIS4); poeConversas(CONVERSAS4);
/* sete meses: cada nível ocupa meses seguidos, e o mês de uma lição é a posição dela na lista do nível.
   Adulto: 18 lições e 2 conversas por mês. Kids: 9 lições e 1 conversa. Cada mês tem 3 etapas e uma prova. */
const DO_MES = { a: 18, k: 9 }, CONV_MES = { a: 2, k: 1 }, COMECA = { a: [0, 1, 3, 6], k: [0, 1, 4, 6] };
const MES = {}; for (const m of ['a', 'k']) MES[m] = MESES[m].map((x, i) => { const n = i + 1, nv = [3, 2, 1].find(v => n >= COMECA[m][v]), j = n - COMECA[m][nv], por = DO_MES[m], cm = CONV_MES[m];
  const ls = CURSO[m + nv].slice(j * por, (j + 1) * por), cv = CONVERSAS.map((c, z) => z).filter(z => CONVERSAS[z].k === m + nv).slice(j * cm, (j + 1) * cm), et = [0, 1, 2].map(e => ls.slice(e * por / 3, (e + 1) * por / 3)).filter(e => e.length);
  return { ...x, n, nv, ls, cv, et: et.map((l, e) => ({ l, cv: cv[e - (et.length - cv.length)] })) }; });
const ARTIGO = { Atendente: 'o atendente', 'Recepção': 'a recepção', Entrevistadora: 'a entrevistadora', Colega: 'um colega', 'Farmacêutico': 'o farmacêutico', Vendedora: 'a vendedora', Amigo: 'um amigo', Amiga: 'uma amiga', Corretora: 'a corretora', 'Vovó': 'a vovó', 'Vovô': 'o vovô', Papai: 'o papai', 'Mamãe': 'a mamãe' };
const LES = Object.fromEntries(Object.values(CURSO).flat().map(l => [l.id, l]));
const TX = {}, DICA = {}, SONS = {}, AUDIO = {}, EXEMPLO = {};
const semPonto = s => s.replace(/[.,?!。、，？！¿¡]/g, '');
const junto = c => IDIOMAS[c].junto;
const carrega = c => TX[c] ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'idiomas/' + c + '.js'; s.onerror = () => { s.remove(); no(); };
  s.onload = () => { const L = window.LINGUA[c]; TX[c] = L.f.map(([s, r, alt]) => ({ s, r, alt, t: junto(c) ? s.replace(/ /g, '') : s })); DICA[c] = L.d; SONS[c] = L.s; AUDIO[c] = L.a; EXEMPLO[c] = L.x; ok(); }; document.head.append(s); });
const pt = (c, n) => PT_LOCAL[c]?.[n] || PT[n];

/* ---------- memória ---------- */
const ler = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const S = Object.assign({ cur: null, perfis: {}, dias: {}, meta: 2, rom: true, efeito: true, micKids: false }, ler('pipa', {}));
for (const k in S.perfis) { const p = S.perfis[k]; p.nivel ||= 1; p.conv ??= {}; p.sons ??= {}; p.voz ??= {}; p.selos ??= {}; }
let R = Object.assign({ passo: 0 }, ler('pipa-rascunho', {}));   // escolhas do início
let L = ler('pipa-licao2', null), T = ler('pipa-teste2', null);  // lição e teste em andamento
const salvar = () => gravar('pipa', S), guardaL = () => gravar('pipa-licao2', L);
const P = () => S.cur && S.perfis[S.cur];
const licoes = p => CURSO[p.modo + p.nivel];
const rota = () => location.hash.slice(1);
const W = () => rota() === 'teste' ? T : L;           // o que está rodando na tela
const lang = () => rota() === 'teste' ? T.lang : P().lang;
const kid = () => (rota() === 'teste' ? T.modo : P()?.modo) === 'k';
const modo = () => document.documentElement.dataset.mode = (['comecar', 'teste'].includes(rota()) ? R.modo || (rota() === 'teste' && T?.modo) : P()?.modo) || 'a';

/* ---------- som: áudios gravados, guardados no próprio site ---------- */
let rec = null, avT;
const aviso = t => { $('#aviso').textContent = t; clearTimeout(avT); if (t) avT = setTimeout(() => $('#aviso').textContent = '', 5000); };
const tocador = new Audio(), PACOTE = {}; tocador.preload = 'auto'; let pedido = 0, urlSom = null, liberado = false;
const MUDO = 'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YRAAAAAAAAAAAAAAAAAAAAAAAAAA';
/* celulares só deixam tocar depois do primeiro toque na tela */
const libera = () => { if (liberado || !tocador.paused) return; tocador.src = MUDO; tocador.play().catch(() => {}); };
for (const ev of ['touchend', 'click', 'keydown']) addEventListener(ev, libera, true);
const pacote = (c, k) => PACOTE[c + k] ??= fetch(`audio/${c}-${k}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { delete PACOTE[c + k]; throw e; });
const cala = () => { pedido++; tocador.pause(); };
const pinta = on => document.querySelectorAll('[data-a="som"],[data-a="fala-txt"]').forEach(b => b.classList.toggle('tocando', on));
const bota = (src, lento) => { tocador.src = src; tocador.preservesPitch = true; tocador.defaultPlaybackRate = tocador.playbackRate = lento ? .65 : 1; return tocador.play(); };
tocador.onplaying = () => { liberado = true; if (tocador.src !== MUDO) pinta(true); }; tocador.onpause = tocador.onended = () => pinta(false);
/* id = número da frase, ou "x" + número do exemplo de som. auto = tocou sozinho, sem toque da pessoa */
const falar = async (c, id, lento, auto) => { calaMic(); const eu = ++pedido, a = AUDIO[c]?.[id]; if (!a) return; tocador.pause(); const lerdo = setTimeout(() => { if (eu === pedido) aviso('Carregando o áudio…'); }, 500);
  try { const b = await pacote(c, a[0]); clearTimeout(lerdo); if ($('#aviso').textContent === 'Carregando o áudio…') aviso(''); if (eu !== pedido) return; if (urlSom) URL.revokeObjectURL(urlSom); urlSom = URL.createObjectURL(new Blob([b.slice(a[1], a[1] + a[2])], { type: 'audio/mpeg' })); await bota(urlSom, lento); }
  catch (e) { clearTimeout(lerdo); if (eu !== pedido || auto || e?.name === 'AbortError') return; aviso('O áudio não carregou. Confira a internet e toque em Ouvir de novo.'); } };
const tocaBytes = async f => { const eu = ++pedido; try { const b = await f(); if (eu !== pedido) return; if (urlSom) URL.revokeObjectURL(urlSom); urlSom = URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })); await bota(urlSom); } catch (e) { if (eu === pedido && e?.name !== 'AbortError') aviso('O áudio não carregou. Confira a internet e toque de novo.'); } };
/* resposta falada em português; depois dela pode tocar a frase certa */
const responda = async (k, c, n) => { if (!S.efeito) return; await tocaBytes(() => pacote('pt', k)); const eu = pedido; if (n != null) tocador.addEventListener('ended', () => { if (eu === pedido) setTimeout(() => eu === pedido && falar(c, n, 0, 1), 150); }, { once: true }); };
const adianta = (c, ks) => ks.forEach(k => pacote(c, k).catch(() => {}));
const exemplo = (c, t) => 'x' + EXEMPLO[c].indexOf(t);

/* ---------- microfone: transforma a fala em texto ---------- */
let ditado = null; window.claude?.use?.('dictation').then(d => { ditado = d; if (d && rota() === 'licao' && L && !L.fim && !L.r && L.ex[L.i].k === 'fala' && !rec) desenha(); }, () => {});
const calaMic = () => { if (rec) { const r = rec; rec = null; r.cancela(); if ($('#bmic')) desenha(); } };
let ac; const toca = notas => { if (!S.efeito) return; try { ac ??= new AudioContext(); notas.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .11; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .24); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26); }); } catch {} };
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
const semDit = {}, semRec = {}; let recNegado = !Rec, ditNegado = false;
const usaDit = c => ditado && !ditNegado && !semDit[c], usaRec = c => !recNegado && !semRec[c];
const micFora = () => !usaDit(lang()) && !usaRec(lang());
const semMic = () => micFora() || (kid() && !S.micKids);
/* escuta uma frase; fim(textos) recebe as hipóteses, erro(codigo) o motivo */
const escuta = (c, parcial, fim, erro) => { let acabou = false; const uma = f => (...a) => { if (acabou) return; acabou = true; rec = null; f(...a); };
  const ok = uma(fim), mal = uma(erro);
  if (usaDit(c)) { let txt = '', tm; const solta = [], larga = () => { clearTimeout(tm); solta.forEach(f => f()); };
    const para = () => ditado.stop().catch(() => {}); tm = setTimeout(para, 12000);
    solta.push(ditado.onPartial(e => { if (e.text) parcial(txt + e.text); }), ditado.onFinal(e => { txt += e.text; parcial(txt); para(); }),
      ditado.onState(e => { if (e.state !== 'idle') return; larga(); if (txt.trim()) return ok([txt.trim()]); const q = e.reason; if (q === 'unavailable') semDit[c] = 1; if (q === 'not_granted') ditNegado = true; mal(q === 'stopped' || q === 'viewer_stopped' ? 'no-speech' : q); }));
    rec = { para, cancela: () => { acabou = true; larga(); para(); } };
    ditado.start({ language: IDIOMAS[c].voz.slice(0, 2) }).catch(e => { larga(); if (e?.code === 'unavailable') semDit[c] = 1; if (e?.code === 'not_granted') ditNegado = true; mal(e?.code || 'upstream_error'); });
    return; }
  const R = new Rec(); R.lang = IDIOMAS[c].voz; R.maxAlternatives = 4; R.interimResults = true; rec = { para: () => R.stop(), cancela: () => { acabou = true; R.abort(); } };
  R.onresult = e => { const x = e.results[e.results.length - 1]; if (x.isFinal === false) return parcial(x[0].transcript); ok([...x].map(a => a.transcript)); };
  R.onerror = e => { const E = e.error; if (['not-allowed', 'audio-capture', 'service-not-allowed'].includes(E)) recNegado = true; else if (E === 'language-not-supported' || (E === 'network' && ditado)) semRec[c] = 1; mal(E); };
  R.onend = () => mal('no-speech');
  try { R.start(); } catch { recNegado = true; mal('not-allowed'); } };

/* ---------- comparar respostas ---------- */
const limpa = s => s.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[^\p{L}\p{N}\u3099\u309a]/gu, '');
const comAcento = s => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
const longas = s => s.replace(/ou|oo/g, 'o').replace(/uu/g, 'u').replace(/ii/g, 'i').replace(/aa/g, 'a').replace(/ee/g, 'e');
const dist = (a, b) => { let l = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = l[0]; l[0] = i; for (let j = 1; j <= b.length; j++) { const t = l[j]; l[j] = Math.min(l[j] + 1, l[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return l[b.length]; };
const numeros = (c, s) => s.replace(/\d+/g, d => NUM[d] != null && TX[c][NUM[d]] ? TX[c][NUM[d]].t : d);
const CURTA = { am: 'm', is: 's', has: 's', are: 're', have: 've', will: 'll', would: 'd', had: 'd' };
const curta = s => s.replace(/[’']/g, '').replace(/\bcan ?not\b/gi, 'cant').replace(/\bwill not\b/gi, 'wont').replace(/\b(do|does|did|is|are|was|were|have|has|had|could|should|would) not\b/gi, '$1nt')
  .replace(/\b(i|you|he|she|it|we|they|that|what|who|where|there|how) (am|is|has|are|have|will|would|had)\b/gi, (_, a, v) => a + CURTA[v.toLowerCase()]);
/* deixa a resposta no mesmo formato antes de comparar: números por extenso e, em inglês, contrações */
const prepara = (c, s) => c === 'en' ? curta(numeros(c, s)) : numeros(c, s);
const palavras = s => s.split(/\s+/).map(limpa).filter(Boolean);
const formas = x => [x.t, ...x.alt];
const temCJK = s => /[\u3040-\u30ff\u4e00-\u9fff]/.test(s);
/* devolve ok, quase (boa parte certa) ou erro */
const confere = (c, cru, x) => {
  const dito = prepara(c, cru), d = limpa(dito); if (!d) return null;
  for (const a of formas(x)) if (limpa(prepara(c, a)) === d) return { ok: 1, nota: comAcento(dito) !== comAcento(prepara(c, a)) ? 'Só faltou acertar os acentos.' : '' };
  if (x.r && (limpa(x.r) === d || longas(limpa(x.r)) === longas(d))) return { ok: 1, nota: '' };
  const w = palavras(dito); let melhor = 0, perto = null;
  for (const a of [...formas(x), x.r].filter(Boolean)) { if (temCJK(a)) { melhor = Math.max(melhor, 1 - dist(limpa(a), d) / Math.max(limpa(a).length, d.length)); continue; }
    const v = palavras(prepara(c, a));
    if (v.length === w.length) { const dif = v.filter((y, i) => y !== w[i]), i = v.findIndex((y, i) => y !== w[i]);
      if (dif.length === 1 && v[i].length > 4 && dist(v[i], w[i]) === 1 && v[i].at(-1) === w[i].at(-1) && v[i][0] === w[i][0]) return { ok: 1, nota: `Atenção a uma letra em “${prepara(c, a).split(/\s+/).filter(z => limpa(z))[i]}”.` }; }
    const q = v.filter(y => w.includes(y)).length / Math.max(v.length, w.length); if (q > melhor) { melhor = q; perto = a; } }
  return { ok: 0, quase: melhor >= .6, perto: junto(c) || perto === x.t || perto === x.r ? null : perto };
};
/* a frase certa, com o que faltou na resposta em destaque */
const destaca = (c, x, dito) => { const w = [...palavras(dito), ...palavras(prepara(c, dito))], tudo = limpa(dito); return x.s.split(' ').map(b => { const k = limpa(b), tem = junto(c) ? tudo.includes(k) : w.includes(k); return tem || !k ? esc(b) : `<mark>${esc(b)}</mark>`; }).join(junto(c) ? '' : ' '); };

/* ---------- criar exercícios ---------- */
const pedacos = (c, n, k) => { let w = TX[c][n].s.split(' ').map(semPonto).filter(Boolean), r = semPonto(TX[c][n].r).split(' ').filter(Boolean); if (r.length !== w.length) r = null;
  if (w.length > 1) { if (k && w.length > 4) { const g = [], gr = []; let i = 0; for (let q = 0; q < 4; q++) { const t = Math.ceil((w.length - i) / (4 - q)); g.push(w.slice(i, i + t).join(junto(c) ? '' : ' ')); if (r) gr.push(r.slice(i, i + t).join(' ')); i += t; } w = g; r = r && gr; } return { w, r }; }
  const l = [...w[0]]; return l.length > 1 && new Set(l).size > 1 && l.length < 13 ? { w: l, r: null } : null; };
const igual = (c, a, b) => { const A = formas(TX[c][a]).map(limpa), B = formas(TX[c][b]).map(limpa); return PT[a] === PT[b] || A.some(x => B.includes(x)); };
const DA = {}; for (const l of Object.values(LES)) l.i.forEach(n => DA[n] = l.id);
const outros = (c, n, q) => { const b = mix(FAIXA.map((f, i) => i).filter(i => FAIXA[i] === FAIXA[n] && i !== n && !igual(c, i, n))).filter((i, j, t) => t.findIndex(o => PT[o] === PT[i]) === j); if (q > 9) return b.slice(0, q);
  const irma = i => DA[n] && DA[i] === DA[n], longe = i => Math.abs(PT[i].length - PT[n].length), perto = b.filter(irma).slice(0, 2); return [...perto, ...mix(b.filter(i => !irma(i)).sort((x, y) => longe(x) - longe(y)).slice(0, 10)).slice(0, q - perto.length)]; };
const EX = {
  novo: (c, n) => ({ k: 'novo', s: 'ler', n }),
  dica: (c, id) => ({ k: 'dica', s: 'ler', id }),
  pick: (c, n, audio) => ({ k: 'pick', s: audio ? 'ouvir' : 'ler', n, audio, ops: mix([n, ...outros(c, n, 3)]) }),
  volta: (c, n, s = 'escrever') => ({ k: 'volta', s, n, ops: mix([n, ...outros(c, n, 3)]) }),
  pares: (c, ns) => { ns = ns.filter((n, i) => !ns.slice(0, i).some(m => igual(c, n, m))).slice(0, /^k[23]/.test(FAIXA[ns[0]]) ? 3 : 4); return { k: 'pares', s: 'ler', ns, a: mix(ns), b: mix(ns), ok: [], sel: null, err: 0 }; },
  lacuna: (c, n) => { const w = TX[c][n].s.split(' ').map(semPonto).filter(Boolean); if (w.length < 3) return EX.volta(c, n, 'ler');
    const nome = (x, i) => i > 0 && x !== x.toLowerCase(), min = x => c === 'en' && /^I\b/.test(x) ? x : x.toLowerCase();
    const pos = w.map((x, i) => i).filter(i => !nome(w[i], i) && (junto(c) || w[i].length > 2)); if (!pos.length) return EX.volta(c, n, 'ler');
    const g = sorte(pos), lugar = g === 0 ? 0 : g === w.length - 1 ? 2 : 1;
    const ext = outros(c, n, 40).flatMap(i => { const v = TX[c][i].s.split(' ').map(semPonto).filter(Boolean); return v.map((x, j) => ({ x: min(x), nome: nome(x, j), l: j === 0 ? 0 : j === v.length - 1 ? 2 : 1 })); })
      .filter(o => !o.nome && limpa(o.x) && !w.some(z => limpa(z) === limpa(o.x))).filter((o, i, t) => t.findIndex(z => limpa(z.x) === limpa(o.x)) === i)
      .map(o => ({ ...o, d: Math.abs(o.x.length - w[g].length) + (o.l === lugar ? 0 : 3) })).sort((a, b) => a.d - b.d).slice(0, 3).map(o => o.x);
    return { k: 'lacuna', s: 'ler', n, w, g, certa: min(w[g]), ops: mix([min(w[g]), ...ext]) }; },
  monta: (c, n, audio, k = kid()) => { const w = pedacos(c, n, k); return w ? { k: 'monta', s: audio ? 'ouvir' : 'escrever', n, audio, w: w.w, r: w.r, banco: mix(w.w.map((x, i) => i)), pos: [] } : audio ? EX.pick(c, n, 1) : EX.volta(c, n); },
  digita: (c, n, audio) => ({ k: 'digita', s: audio ? 'ouvir' : 'escrever', n, audio }),
  fala: (c, n, cego) => ({ k: 'fala', s: 'falar', n, cego: cego && !kid(), viu: 0 }),
  hist: (c, id) => ({ k: 'hist', s: 'ler', id, pg: 0 }),
  perg: (c, id) => ({ k: 'perg', s: 'ler', id, ops: mix(LES[id].q.slice(1)) }),
  livre: (c, id) => ({ k: 'livre', s: 'falar', id }),
  som: (c, g, x) => ({ k: 'som', s: 'ler', g, x }),
  letra: (c, g, x, inv) => ({ k: 'letra', s: 'ler', g, x, inv, ops: mix([x, ...mix(SONS[c][g].i.map((_, i) => i).filter(i => i !== x)).slice(0, 3)]) })
};
/* f = fase da ajuda: 1 descobrir, 2 montar, 3 usar */
const treino = (p, sk, n, f) => { const c = p.lang, k = p.modo === 'k'; if (k) f = Math.min(f, 2);
  if (sk === 'ouvir') return f === 1 ? EX.pick(c, n, 1) : f === 2 ? EX.monta(c, n, 1, k) : EX.digita(c, n, 1);
  if (sk === 'ler') return f === 1 ? EX.pick(c, n) : EX.lacuna(c, n);
  if (sk === 'falar') return EX.fala(c, n, f === 3);
  return f === 3 ? EX.digita(c, n) : EX.monta(c, n, 0, k); };
/* um degrau mais fácil, para a repetição logo depois do erro */
const facil = (c, e, v) => e.k === 'digita' ? EX.monta(c, e.n, e.audio) : e.k === 'monta' ? EX.lacuna(c, e.n) : ['lacuna', 'volta'].includes(e.k) ? { ...EX.pick(c, e.n), ajuda: 1 } : e.k === 'pick' ? { ...EX.pick(c, e.n), ops: v == null || v === e.n ? e.ops.slice() : [e.n, v], ajuda: 1 } : structuredClone(e);
const fraca = p => Object.keys(SKILL).sort((a, b) => (p.sk[a] || 0) - (p.sk[b] || 0))[0];
const base = (tipo, t, ex, o) => ({ tipo, t, ex, i: 0, certos: 0, erros: 0, serie: 0, seguidos: 0, pri: 0, tot: 0, reps: 0, lemb: 0, errados: [], r: null, ...o });
const criaLicao = (p, l, fita, prova) => { const c = p.lang, k = p.modo === 'k', it = mix(l.i), e = [], nv = p.nivel, N = n => e.push(EX.novo(c, n)), K = (n, a) => e.push(EX.pick(c, n, a));
  if (l.q && fita < 2) e.push(EX.hist(c, l.id), EX.perg(c, l.id));
  if (nv === 1 && k && fita < 2) { const ns = fita ? l.i.slice(3) : l.i.slice(0, 3); ns.forEach((n, i) => { N(n); K(n, i % 2); });
    if (fita) mix(l.i.slice(0, 3)).forEach((n, i) => K(n, i % 2)); e.push(EX.pares(c, fita ? mix(l.i) : ns), EX.fala(c, ns[0])); if (fita) e.push(EX.monta(c, ns[1], 0, 1)); }
  else if (nv === 1 && fita === 0) { const i = l.i; N(i[0]); N(i[1]); K(i[1], 1); K(i[0]); e.push(EX.dica(c, l.id)); N(i[2]); N(i[3]); K(i[2]); K(i[3], 1); N(i[4]); K(i[4], 1); e.push(EX.pares(c, [i[4], ...mix(i.slice(0, 4))]), EX.fala(c, it[0]), EX.monta(c, it[1])); }
  else if (nv === 2 && fita === 0) { const i = l.i; N(i[0]); N(i[1]); K(i[1], 1); e.push(EX.lacuna(c, i[0]), EX.dica(c, l.id)); N(i[2]); N(i[3]); e.push(EX.monta(c, i[2]), EX.pick(c, i[3], 1), EX.pares(c, it), EX.fala(c, it[0])); }
  else if (fita === 1 && nv < 3 || k) { e.push(EX.pares(c, it)); ['ouvir', 'escrever', 'ler', 'ouvir', 'escrever', 'falar'].forEach((s, i) => e.push(treino(p, s, it[i % it.length], i ? 2 : 1))); if (!k) e.push(treino(p, fraca(p), it[2], 2)); }
  else { const f = fita === 0 ? 2 : 3; (fita === 1 ? ['falar', 'ouvir', 'escrever', 'ler', 'ouvir', 'falar'] : ['ler', 'escrever', 'ouvir', 'falar', 'escrever', 'falar']).forEach((s, i) => e.push(treino(p, s, it[i % it.length], f)));
    if (fita === 2 && !prova) e.push(EX.livre(c, l.id)); }
  if (fita === 0 && !e.some(x => x.k === 'dica')) e.splice(l.q ? 2 : 4, 0, EX.dica(c, l.id));
  return base('licao', l.t, e, { id: l.id, fita, prova }); };
const vistos = p => licoes(p).filter(l => p.fitas[l.id] || p.srs[l.i[0]]).flatMap(l => l.i).filter(n => p.srs[n]);
const vencidos = p => Object.keys(p.srs).map(Number).filter(n => FAIXA[n]?.[0] === p.modo && p.srs[n].d <= hojeN()).sort((a, b) => p.srs[a].d - p.srs[b].d);
const criaTreino = (p, sk) => { const c = p.lang, k = p.modo === 'k', v = mix(vistos(p)).slice(0, 6), e = [], f = Math.min(3, p.nivel + (p.sk[sk] > 25 ? 1 : 0));
  const novas = v.length < 6 ? licoes(p).flatMap(l => l.i).filter(n => !p.srs[n]).slice(0, 6 - v.length) : [];
  const um = (n, i) => sk === 'escrever' ? (i % 2 && !k && f > 1 ? EX.digita(c, n) : i % 3 === 2 ? EX.volta(c, n) : EX.monta(c, n)) : sk === 'falar' ? EX.fala(c, n, i % 2 && f > 1) : treino(p, sk, n, i % 2 ? Math.max(2, f) : Math.max(1, f - 1));
  v.forEach((n, i) => e.push(um(n, i))); novas.forEach((n, i) => e.push(EX.novo(c, n), sk === 'falar' ? EX.fala(c, n) : sk === 'escrever' ? EX.monta(c, n) : EX.pick(c, n, sk === 'ouvir')));
  return base('treino', 'Treino de ' + SKILL[sk].toLowerCase(), e); };
const criaRevisao = p => { const c = p.lang, ven = vencidos(p), ns = [...new Set([...ven, ...mix(vistos(p))])].slice(0, Math.min(p.modo === 'k' ? 9 : 12, Math.max(7, ven.length))), ks = mix(Object.keys(SKILL)), e = ns.map((n, i) => treino(p, ks[i % 4], n, Math.min(3, Math.max(1, (p.srs[n]?.b || 0) + 1))));
  if (p.nivel === 3) { e.length = Math.min(e.length, 6); const cv = CONVERSAS.map((_, i) => i).filter(i => p.conv[i]); if (cv.length) e.push(exConv(p, sorte(cv), 1 + 2 * (Math.random() * 3 | 0), 0)); if (p.modo === 'a') { const l = licoes(p).filter(l => p.fitas[l.id]); if (l.length) e.push(EX.livre(c, sorte(l).id)); } }
  return base('revisao', p.nivel === 3 ? 'Desafio de 3 minutos' : 'Revisão', e); };
/* conversa: passagem 0 escolhe a resposta, 1 monta, 2 fala */
const exConv = (p, i, j, passe) => { const c = p.lang, C = CONVERSAS[i], n = C.i[j]; let e;
  if (passe === 0) { const fora = CONVERSAS.filter((x, z) => z !== i && x.k[0] === p.modo && Math.abs(x.k[1] - C.k[1]) < 2).flatMap(x => x.i.filter((_, z) => z % 2)).filter(m => !igual(c, m, n)); e = { k: 'volta', s: 'ler', n, ops: mix([n, ...mix(fora).slice(0, 2)]) }; }
  else e = passe === 1 ? EX.monta(c, n) : EX.fala(c, n, 1);
  return { ...e, cv: [i, j] }; };
const criaConversa = (p, i) => { const f = Math.min(2, p.conv[i] || 0); return base('conversa', CONVERSAS[i].t, [1, 3, 5].map(j => exConv(p, i, j, f)), { cid: i, fita: f }); };
/* prova do mês: frases sorteadas do mês inteiro, sem repetir a mesma */
const criaExame = (p, M) => { const c = p.lang, k = p.modo === 'k', ns = mix(M.ls.flatMap(l => l.i)), fala = !semMic(), e = [];
  const tipos = k ? ['pick', 'ouve', 'monta', 'ouve', 'pick', 'volta', 'ouve', 'monta', 'pick', 'fala'] : M.nv === 1 ? ['ouve', 'lacuna', 'monta', 'volta', 'ouve', 'fala', 'monta', 'ouvemonta', 'lacuna', 'ouve', 'digita', 'monta', 'ouvemonta', 'fala'] : ['ouve', 'lacuna', 'monta', 'ouvemonta', 'fala', 'digita', 'lacuna', 'ouvemonta', 'monta', 'ouve', 'digita', 'lacuna', 'ouvemonta', 'fala'];
  tipos.forEach((t, i) => { const n = ns[i % ns.length]; e.push(t === 'pick' ? EX.pick(c, n) : t === 'ouve' ? EX.pick(c, n, 1) : t === 'lacuna' ? EX.lacuna(c, n) : t === 'volta' ? EX.volta(c, n) : t === 'ouvemonta' ? EX.monta(c, n, 1) : t === 'digita' ? EX.digita(c, n) : t === 'fala' && fala ? EX.fala(c, n, !k) : EX.monta(c, n)); });
  return base('exame', `Prova do mês ${M.n}`, e, { mes: M.n }); };
const criaVoz = (p, l) => { const c = p.lang, e = l.i.map(n => EX.fala(c, n)); if (p.modo === 'a') mix(l.i).slice(0, 3).forEach(n => e.push(EX.fala(c, n, 1))); return base('voz', 'Fala: ' + l.t, e, { vid: l.id }); };
const criaSons = (p, g) => { const c = p.lang, i = SONS[c][g].i, e = []; i.forEach((_, x) => { e.push(EX.som(c, g, x)); if (x % 2) e.push(EX.letra(c, g, x), EX.letra(c, g, x - 1, 1)); }); mix(i.map((_, x) => x)).slice(0, 4).forEach((x, z) => e.push(EX.letra(c, g, x, z % 2))); return base('sons', SONS[c][g].t, e, { g }); };

/* ---------- desenho da pipa ---------- */
const CORES = ['#ffd12e', '#ff3f86', '#ffffff', '#5fe0c0', '#ff8a3d', '#a9c1ff'];
const laco = (x, y, cor, r = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${r})"><g ${extra}><ellipse rx="44" ry="30" fill="none" pointer-events="all"/><path d="M0 0C-12-22-40-24-38-2-38 20-12 20 0 0ZM0 0C12-22 40-24 38-2 38 20 12 20 0 0Z" fill="${cor}" class="lp"/><path d="M0 0C-12 6-28 8-37 3-34 20-12 20 0 0ZM0 0C12 6 28 8 37 3 34 20 12 20 0 0Z" fill="#121b45" opacity=".16"/><circle r="6" fill="#121b45" opacity=".55"/></g></g>`;
const TONS = [['#ffd12e', '#ff3f86'], ['#5fe0c0', '#ffd12e'], ['#ff8a3d', '#ffd12e'], ['#ff3f86', '#a9c1ff'], ['#a9c1ff', '#5fe0c0'], ['#ffd12e', '#5fe0c0'], ['#ff3f86', '#ffd12e']];
const corpo = (x, y, r, g = 14, [topo, base] = TONS[0]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${r})"><path d="M0-110 88-14 0 118-88-14Z" fill="${base}" class="lp"/><path d="M0-110 88-14H-88Z" fill="${topo}"/><path d="M0-110 88-14 0 118Z" fill="#121b45" opacity=".12"/><path d="M0-110V118M-88-14H88" stroke="#121b45" stroke-width="3" opacity=".5"/><path d="M0-62 38-14 0 40-38-14Z" fill="#fff"/><path d="M0-62 38-14 0 40Z" fill="#dfe6ff"/></g>`;
const heroPipa = () => { const pts = [[352, 296], [262, 336], [168, 366], [104, 442], [200, 500], [322, 512]]; const ls = Object.keys(IDIOMAS);
  return `<svg viewBox="0 0 560 580" role="group" aria-label="Pipa com uma fita para cada idioma; toque para ouvir o cumprimento"><g fill="#fff" opacity=".16" class="nuvens"><path d="M20 120q6-34 42-30 16-34 54-16 36-8 40 30 24 2 24 16Z"/><path d="M420 420q4-24 30-22 14-26 42-10 28-4 30 20 18 2 18 12Z"/></g><g class="balanca"><path d="M426 196 560 580" stroke="#fff" stroke-width="1.6" opacity=".7"/><path pathLength="1" class="rabo" d="M397 262C360 300 300 320 262 336S90 370 104 442 250 506 330 512" fill="none" stroke="#fff" stroke-width="3"/>${corpo(425, 150, 1.22)}${pts.map((q, i) => { const w = IDIOMAS[ls[i]].oi; return `<g class="laco" role="button" tabindex="0" data-a="oi" data-v="${ls[i]}" aria-label="Ouvir ${w}, ${IDIOMAS[ls[i]].nome}"><g class="amarra" style="animation-delay:${.7 + i * .16}s">${laco(q[0], q[1], CORES[i], 1.12)}<rect x="${q[0] - w.length * (/[a-z]/i.test(w) ? 6.5 : 12) - 12}" y="${q[1] + 18}" width="${w.length * (/[a-z]/i.test(w) ? 13 : 24) + 24}" height="34" rx="17" fill="#121b45"/><text x="${q[0]}" y="${q[1] + 42}" text-anchor="middle" fill="#fff" font-size="22">${w}</text></g></g>`; }).join('')}</g></svg>`; };
const bairro = () => { const c = ['#ff8a3d', '#ffd12e', '#ff3f86', '#5fe0c0', '#e9edff', '#a9c1ff']; let s = '', x = -20, i = 0;
  while (x < 1460) { const w = 92 + (i * 37 % 60), h = 62 + (i * 53 % 78), y = 190 - h, k = c[i * 5 % 6 | 0] || c[i % 6]; const cor = c[(i * 2 + (i / 3 | 0)) % 6];
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cor}"/><rect x="${x + w * .7}" y="${y}" width="${w * .3}" height="${h}" fill="#121b45" opacity=".17"/><rect x="${x - 4}" y="${y - 7}" width="${w + 8}" height="9" fill="#121b45"/><rect x="${x + 14}" y="${y + 18}" width="20" height="24" fill="#121b45"/><rect x="${x + 44}" y="${y + 18}" width="20" height="24" fill="${i % 2 ? '#fff3b0' : '#121b45'}"/>`;
    if (i % 3 === 1) s += `<path d="M${x + 20} ${y - 34}h34l-4 27h-26Z" fill="#6fa0ff"/><rect x="${x + 17}" y="${y - 39}" width="40" height="7" rx="3" fill="#cfdcff"/>`;
    if (i % 4 === 2) s += `<path d="M${x + 60} ${y - 7}v-34m-14 6h28m-22 10h16" stroke="#121b45" stroke-width="3" fill="none"/>`;
    x += w - 3; i++; }
  return `<svg viewBox="0 0 1400 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`; };
const rabiola = n => n ? (n - 1) / 14 | 0 : 0;
const minhaPipa = (n, nova) => { const z = rabiola(n), m = n ? (n - 1) % 14 + 1 : 0, pts = []; for (let i = 0; i < 14; i++) pts.push([418 - i * 27, 158 + Math.sin(i * .75) * 34 + i * 2]);
  return `<svg viewBox="0 0 560 262" role="img" aria-label="Sua pipa com ${n} ${n === 1 ? 'fita' : 'fitas'}"><path d="M452 128 ${pts.map(p => 'L' + p.map(v => v.toFixed(1))).join('')}" fill="none" stroke="var(--fio,currentColor)" stroke-width="2.5" stroke-linejoin="round"/>${corpo(474, 92, .74, 14, z ? TONS[z % 7].slice().reverse() : TONS[0])}${pts.slice(0, m).map((p, i) => laco(p[0].toFixed(1), p[1].toFixed(1), CORES[(i + z) % 6] === '#ffffff' && P()?.modo === 'k' ? '#1f4fe0' : CORES[(i + z) % 6], .46, nova && i === m - 1 ? 'class="nova"' : '')).join('')}</svg>`; };
const fitinha = on => `<svg viewBox="-42 -26 84 50" aria-hidden="true"><path d="M0 0C-12-22-40-24-38-2-38 20-12 20 0 0ZM0 0C12-22 40-24 38-2 38 20 12 20 0 0Z" fill="${on ? 'var(--rosa)' : 'none'}" stroke="${on ? 'none' : 'var(--mut)'}" stroke-width="4"/></svg>`;
const SOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="M16 9q3 3 0 6M19 6q6 6 0 12"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11q0 7 7 7t7-7M12 18v3"/></svg>';

const maiuscula = s => s[0].toUpperCase() + s.slice(1);

/* ---------- página inicial ---------- */
$('#heropipa').innerHTML = heroPipa(); $('#bairro').innerHTML = bairro();
$('#lang').innerHTML = Object.entries(IDIOMAS).map(([c, l]) => `<button data-a="ini-lang" data-v="${c}"><span class="oi" lang="${c}">${l.oi}</span><b>${l.nome}</b></button>`).join('');
for (const m of ['a', 'k']) document.querySelectorAll(`[data-n="${m}"]`).forEach(x => x.textContent = [1, 2, 3].reduce((s, n) => s + CURSO[m + n].length, 0));
$('#niv').innerHTML = [['Não sei nada', 'Primeiras palavras, com som, repetição e figuras.', 1], ['Sei mais ou menos', 'Frases do dia a dia para destravar.', 2], ['Sou experiente, quero só manter', 'Histórias e um desafio de 3 minutos por dia.', 3], ['Não sei meu nível', 'Um teste rápido de até 12 perguntas responde.', 0]].map(([t, d, v]) => `<a href="#comecar" data-a="ini-nivel" data-v="${v}"><h3>${t}</h3><p>${d}</p></a>`).join('');
const ICO = { youtube: ['YouTube', 'Aulas completas', '<rect x="2" y="8" width="40" height="28" rx="9" fill="#e5262b"/><path d="m18 15 12 7-12 7Z" fill="#fff"/>'], tiktok: ['TikTok', 'Dicas de um minuto', '<rect x="4" y="4" width="36" height="36" rx="10" fill="#121b45"/><path d="M23 11v15.500a5 5 0 1 1-5-5M23 11q1 7 8 7.500" fill="none" stroke="#fff" stroke-width="4"/>'], instagram: ['Instagram', 'Frases para salvar', '<rect x="4" y="4" width="36" height="36" rx="10" fill="#ff3f86"/><rect x="11" y="11" width="22" height="22" rx="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="22" cy="22" r="5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="29" cy="15.500" r="1.800" fill="#fff"/>'] };
const canais = Object.entries(ICO).filter(([k]) => /^https:\/\//.test(REDES[k]));   // só aparece quem já tem link em conteudo.js
$('#redes').innerHTML = canais.map(([k, [t, d, i]]) => `<a href="${esc(REDES[k])}" target="_blank" rel="noopener" class="rede"><svg viewBox="0 0 44 44" aria-hidden="true">${i}</svg><span><b>${t}</b><span>${d}</span></span></a>`).join('');
if (!canais.length) document.querySelectorAll('#videos,a[href="#videos"]').forEach(x => x.remove());

/* ---------- apresentação: jogo, voo dos métodos, frases que crescem ---------- */
const calmo = matchMedia('(prefers-reduced-motion:reduce)');
const J = { fila: [], i: 0, certas: 0, r: null, ops: [], ouviu: 0 }, FRASE = { w: ['A', 'coffee,', 'please'], banco: [2, 0, 1], pos: [] };
const pintaFrase = foco => { const F = FRASE, cheia = F.pos.length === 3, certa = cheia && F.pos.every((x, i) => x === i);
  $('#amostra').innerHTML = `<h3>Agora monte sua primeira frase em inglês</h3><p class="pede">Um café, por favor</p><div class="linha" lang="en" role="group" aria-label="Sua frase">${F.pos.map((b, i) => `<button class="bl" data-a="am-tira" data-v="${i}" ${certa ? 'disabled' : ''}>${F.w[b]}</button>`).join('')}</div>${certa ? `<p class="fala" role="status"><b>Pronto.</b> Você já sabe pedir um café em inglês.</p><div class="acts"><a class="btn azul" href="${P() ? '#trilha' : '#comecar'}" ${P() ? '' : 'data-a="ini-lang" data-v="en"'}>${P() ? 'Minha trilha' : 'Continuar em inglês'}</a><button class="btn ghost" data-a="cresce-som" data-v="10">Ouvir de novo</button></div>${P() ? '' : '<p><a class="volta" href="#idiomas">Quero outro idioma</a></p>'}` : `<div class="blocos" lang="en">${F.banco.map(i => `<button class="bl" data-a="am-poe" data-v="${i}" ${F.pos.includes(i) ? 'disabled' : ''}>${F.w[i]}</button>`).join('')}</div>${cheia ? '<p class="fala" role="status"><b>Quase.</b> Toque numa palavra para tirar e tente outra ordem.</p>' : ''}`}`;
  if (foco) ($(foco) || $('#amostra .btn'))?.focus({ preventScroll: true }); return certa; };
const novaRodada = () => { J.fila = mix(Object.keys(IDIOMAS)).slice(0, 3); J.i = 0; J.certas = 0; sorteia(); };
const sorteia = () => { J.r = null; J.ouviu = 0; const c = J.fila[J.i]; if (c) J.ops = mix([c, ...mix(Object.keys(IDIOMAS).filter(x => x !== c)).slice(0, 2)]); };
const pintaJogo = (nova, foco) => { const c = J.fila[J.i];
  $('#brinca').innerHTML = !c ? `<p class="fala" tabindex="-1"><b>${J.certas === 3 ? 'Três de três!' : `Você acertou ${J.certas} de 3.`}</b> ${J.certas ? 'Sua pipa já tem as primeiras fitas de treino.' : 'Tudo bem, o ouvido se acostuma com o treino.'}</p><div id="amostra"></div><button class="volta" data-a="jogo-de-novo">Jogar de novo</button>`
    : `<button class="btn azul ouvir" data-a="oi" data-v="${c}">${SOM} Ouvir</button><div class="palpites" role="group" aria-label="Qual idioma você ouviu?">${J.ops.map(o => `<button data-a="palpite" data-v="${o}" ${J.r || !J.ouviu ? 'disabled' : ''} class="${J.r ? (o === c ? 'certo' : o === J.r ? 'erro' : '') : ''}">${IDIOMAS[o].nome}</button>`).join('')}</div>${J.r ? `<p class="fala" role="status"><b>${J.r === c ? 'Certo!' : 'Era ' + IDIOMAS[c].nome.toLowerCase() + '.'}</b> <span lang="${c}">${IDIOMAS[c].oi}</span> é um jeito de dizer oi em ${IDIOMAS[c].nome.toLowerCase()}.</p><button class="btn azul" data-a="palpite-segue">${J.i < 2 ? 'Próximo' : 'Ver resultado'}</button>` : `<p class="fala">${J.ouviu ? 'Que idioma você ouviu?' : 'Toque em Ouvir primeiro.'} ${J.i + 1} de 3</p>`}`;
  $('#jogopipa').innerHTML = minhaPipa(J.certas, nova); if (!c) { FRASE.pos = []; pintaFrase(); } if (foco) $(foco)?.focus({ preventScroll: true }); };
novaRodada(); pintaJogo();
/* a pipa ganha altura e uma fita a cada método que passa pela tela */
const RABO = [[176, 268], [226, 300], [172, 334], [222, 368]];
$('#ceuzinho').innerHTML = `<svg viewBox="0 0 400 560" aria-hidden="true"><g fill="#fff" opacity=".16" class="nuvens"><path d="M10 150q6-34 42-30 16-34 54-16 36-8 40 30 24 2 24 16Z"/><path d="M276 330q4-24 30-22 14-26 42-10 28-4 30 20 18 2 18 12Z"/></g><g class="sobe"><path d="M202 146 330 900" stroke="#fff" stroke-width="1.8" opacity=".7"/><path d="M186 236C170 252 170 262 176 268S230 284 226 300 168 318 172 334 226 352 222 368 190 392 200 412" fill="none" stroke="#fff" stroke-width="3"/>${corpo(200, 120, 1)}${RABO.map((q, i) => `<g class="no" data-n="${i + 1}">${laco(q[0], q[1], CORES[i], .8)}</g>`).join('')}</g></svg>`;
document.querySelectorAll('.passo').forEach((x, i) => x.insertAdjacentHTML('afterbegin', `<svg class="pmini" viewBox="0 0 120 190" aria-hidden="true"><path d="M52 96C30 112 78 126 56 142S40 168 56 186" fill="none" stroke="#fff" stroke-width="2.5"/>${corpo(60, 48, .42, 10, TONS[i])}${[[52, 104], [66, 124], [50, 145], [54, 168]].slice(0, i + 1).map((q, z) => laco(q[0], q[1], CORES[z], .32)).join('')}</svg>`));
let passoAtual = 0;
const passa = () => { let n = 0; document.querySelectorAll('.passo').forEach(x => { const r = x.getBoundingClientRect(); if (r.height && r.top < innerHeight * .72) n = +x.dataset.n; });
  if (n === passoAtual) return; passoAtual = n; $('#ceuzinho').style.setProperty('--n', n); document.querySelectorAll('#ceuzinho .no').forEach(x => x.classList.toggle('on', +x.dataset.n <= n)); document.querySelectorAll('.passo').forEach(x => x.classList.toggle('on', +x.dataset.n <= n)); };
let quadro = 0; addEventListener('scroll', () => { quadro ||= requestAnimationFrame(() => { quadro = 0; passa(); }); }, { passive: true }); addEventListener('resize', passa); passa();
/* uma frase de cada nível, sempre as mesmas do curso */
const CRESCE = [[10, 1], [49, 2], [245, 3]]; let cresceLang = 'en';
const pintaCresce = () => { const c = cresceLang, bt = Object.keys(IDIOMAS).map(x => `<button data-a="cresce-lang" data-v="${x}" aria-pressed="${x === c}">${IDIOMAS[x].nome}</button>`).join('');
  $('#cresce').innerHTML = `<div class="filtro" role="group" aria-label="Idioma das frases">${bt}</div><div class="baloes">${CRESCE.map(([n, v]) => `<button class="balao b${v}" data-a="cresce-som" data-v="${n}"><small>Nível ${v}</small><span class="fr" lang="${c}">${TX[c] ? TX[c][n].t : '…'}</span>${TX[c]?.[n].r ? `<span class="rom">${TX[c][n].r}</span>` : ''}<span>${PT[n]}</span><i>${SOM} Ouvir</i></button>`).join('')}</div>`; };
const abreCresce = c => { cresceLang = c; pintaCresce(); return carrega(c).then(() => { if (cresceLang === c) pintaCresce(); }).catch(() => aviso('As frases não carregaram. Confira a internet e toque de novo.')); };
pintaCresce();
/* os sete meses: uma pipa por mês, cada uma mais alta que a outra */
let jModo = 'a', jMes = 1;
const conta2 = (n, um, mais) => `${n} ${n === 1 ? um : mais}`;
const pintaJornada = foco => { const M = MES[jModo][jMes - 1], tot = MES[jModo].reduce((a, x) => a + x.ls.length, 0), k = jModo === 'k';
  $('#voos').innerHTML = `<div class="filtro" role="group" aria-label="Curso">${[['a', 'Adulto'], ['k', 'Kids']].map(([m, t]) => `<button data-a="jor-modo" data-v="${m}" aria-pressed="${m === jModo}">${t}</button>`).join('')}</div><div class="subida"><svg viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 700 0" vector-effect="non-scaling-stroke"/></svg>${MES[jModo].map((x, i) => `<button style="--i:${i}" data-a="jor-mes" data-v="${x.n}" aria-pressed="${x.n === jMes}" aria-label="Mês ${x.n}: ${x.t}">${selo(x.n, 1)}</button>`).join('')}</div>`;
  $('#mes').innerHTML = `<div class="mtx"><h3>Mês ${M.n}: ${M.t}</h3><p>${M.d}</p><p class="nota">Nível ${M.nv}. ${conta2(M.ls.length, 'lição', 'lições')}, ${conta2(M.cv.length, 'conversa', 'conversas')} e a prova. Cada lição é feita em três rodadas diferentes${k ? ', com uma lição nova e uma revisão por dia' : ''}.</p><a class="btn" href="#comecar" data-a="jor-vai" data-v="${M.n}">Começar pelo mês ${M.n}</a></div><ul>${M.ls.map(l => `<li>${l.t}</li>`).join('')}${M.cv.map(i => `<li class="cv">${CONVERSAS[i].t}</li>`).join('')}</ul>`;
  if (foco) $(foco)?.focus({ preventScroll: true }); };
$('#passa').innerHTML = `<svg viewBox="0 0 560 262">${minhaPipa(8).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
/* conta até o número quando ele aparece; o texto final já está na página */
const conta1 = el => { const fim = +el.textContent.replace('.', ''), t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(fim * (1 - (1 - k) ** 3)).toLocaleString('pt-BR', { useGrouping: 'always' }); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
const olho = new IntersectionObserver(es => es.forEach(e => { if (e.target.id === 'inicio') return e.target.classList.toggle('fora', !e.isIntersecting); if (!e.isIntersecting) return; olho.unobserve(e.target);
  if (e.target.id === 'cresce') return abreCresce(cresceLang); if (['passa', 'jornada'].includes(e.target.id)) return e.target.classList.add('vai'); if (!calmo.matches && !document.documentElement.dataset.parado) conta1(e.target); }), { threshold: .25 });
['#inicio', '#cresce', '#passa', '#jornada'].forEach(s => olho.observe($(s))); document.querySelectorAll('.num').forEach(x => olho.observe(x));

/* ---------- cursos de universidades ---------- */
const GRATIS = { livre: ['Grátis', 'sim'], assistir: ['Grátis para assistir', 'sim'], talvez: ['Pode cobrar', 'tv'] };
const cartaoCurso = u => `<li><a href="${u.u}" target="_blank" rel="noopener"><b lang="en">${u.t}</b></a><span class="q">${u.q}</span><p>${u.d}</p><p class="nota"><span class="selo ${GRATIS[u.g][1]}">${GRATIS[u.g][0]}</span> Nível ${u.n}. Aula em ${u.em || 'inglês'}. ${u.h}.${u.ate ? ` Turma aberta até ${u.ate}.` : ''}${u.conta ? ' Precisa criar conta.' : ''}</p></li>`;
let cursoLang = P()?.lang || 'en';
const pintaCursos = () => { $('#unis').innerHTML = `<div class="filtro" role="group" aria-label="Idioma dos cursos">${Object.keys(IDIOMAS).map(c => `<button data-a="curso-lang" data-v="${c}" aria-pressed="${c === cursoLang}">${IDIOMAS[c].nome}</button>`).join('')}</div><ul class="cursos">${[...UNIVERSIDADES[cursoLang]].sort((a, b) => (a.g === 'talvez') - (b.g === 'talvez') || a.n - b.n).map(cartaoCurso).join('')}</ul>`; };
pintaCursos();

/* ---------- planos ---------- */
const precoMeses = n => PLANOS.primeiro + PLANOS.porMes * (n - 1), reais = c => 'R$ ' + (c / 100).toFixed(2).replace('.', ',');
const meses = n => n === 1 ? '1 mês' : n + ' meses';
let plano = 1;
const pintaPlanos = () => { const t = precoMeses(plano);
  $('#plano').innerHTML = `<div class="meses" role="group" aria-label="Quantos meses">${Array.from({ length: PLANOS.maximo }, (_, i) => i + 1).map(n => `<button data-a="plano" data-v="${n}" aria-pressed="${n === plano}"><b>${meses(n)}</b><span>${reais(precoMeses(n))}</span></button>`).join('')}</div>
  <div class="contas"><div class="conta" aria-live="polite"><h3>${meses(plano)}</h3><p class="valor">${reais(t)}</p><p>${plano === 1 ? 'Valor total, para um mês de acesso.' : `Valor total. Dá cerca de ${reais(Math.round(t / plano))} por mês.`}</p></div>
  <div class="conta vita"><h3>Vitalício</h3><p class="valor">${reais(PLANOS.vitalicio)}</p><p>Você paga uma vez e não tem prazo para acabar. Vale para um CPF.</p></div></div><p>O curso completo tem 7 meses. Os planos por mês abrem tudo pelo tempo que você escolher. Para fazer os 7 meses e continuar revisando, o vitalício cobre tudo.</p>`; };
pintaPlanos();

/* ---------- começar ---------- */
const op = (a, v, t, d = '', sel = 0, big = '') => `<button class="op ${sel ? 'sel' : ''}" data-a="${a}" data-v="${v}">${big ? `<span class="big">${big}</span>` : ''}<span>${t}${d ? `<small>${d}</small>` : ''}</span></button>`;
const vCursos = () => `<div class="cx"><h2 tabindex="-1">Qual curso?</h2><div class="ops">${Object.entries(S.perfis).map(([k, p]) => op('troca', k, `${IDIOMAS[p.lang].nome}, ${p.modo === 'k' ? 'kids' : 'adulto'}`, `Nível ${p.nivel}. ${p.total} ${p.total === 1 ? 'fita' : 'fitas'}`, k === S.cur, IDIOMAS[p.lang].oi)).join('')}${op('outro', '', 'Começar outro curso', 'Outro idioma, outro nível ou outra pessoa')}</div><button class="volta" data-a="trilha">Voltar para a trilha</button></div>`;
const vComecar = () => { const ps = R.passo; if (R.escolher && P()) return vCursos();
  const q = [
    () => [R.lang ? `Quem vai aprender ${IDIOMAS[R.lang].nome.toLowerCase()}?` : 'Quem vai aprender?', op('modo', 'a', 'Adulto', 'Café, viagem, trabalho e conversa', R.modo === 'a') + op('modo', 'k', 'Kids', 'Bichos, cores, lanche e histórias', R.modo === 'k')],
    () => ['Qual idioma?', Object.entries(IDIOMAS).map(([c, l]) => op('lang', c, l.nome, '', R.lang === c, l.oi)).join('')],
    () => ['Quanto você já sabe de ' + IDIOMAS[R.lang].nome.toLowerCase() + '?', op('nivel', 1, 'Não sei nada', 'Começo do zero') + op('nivel', 2, 'Sei mais ou menos', 'Entendo o básico, mas travo') + op('nivel', 3, 'Sou experiente, quero só manter', 'Quero textos e desafios curtos') + op('nivel', 0, 'Não sei meu nível', 'Fazer o teste rápido, até 12 perguntas')],
    () => ['Quantas lições por dia?', op('meta', 1, 'Uma', 'Uns 6 minutos, com a revisão', S.meta === 1) + op('meta', 2, 'Duas', 'Uns 10 minutos, com a revisão', S.meta === 2) + op('meta', 4, 'Quatro', 'Uns 15 minutos, com a revisão', S.meta === 4)]
  ][ps]();
  return `<div class="cx"><div class="ltop">${ps ? '<button data-a="passo-volta" aria-label="Voltar">‹</button>' : ''}<div class="prog"><i style="width:${(ps + 1) * 25}%"></i></div></div><h2 tabindex="-1">${q[0]}</h2><div class="ops">${q[1]}</div>${ps || P() ? '' : '<button class="volta" data-a="progresso">Já uso o Pipa: trazer meu progresso</button>'}</div>`; };
const avanca = () => { R.passo = !R.modo ? 0 : !R.lang ? 1 : R.nivel == null ? 2 : 3; gravar('pipa-rascunho', R);
  if (R.passo === 3 && R.nivel === 0) { R.passo = 2; delete R.nivel; gravar('pipa-rascunho', R); iniciaTeste(); return; } ir('comecar'); };
const criaPerfil = () => { const k = R.lang + '-' + R.modo; S.perfis[k] ??= { lang: R.lang, modo: R.modo, nivel: 1, fitas: {}, srs: {}, sk: {}, total: 0, conv: {}, sons: {}, voz: {}, selos: {} }; S.perfis[k].nivel = R.nivel; S.perfis[k].mes = verMes = MES[R.modo][(R.mes || 0) - 1]?.nv === R.nivel ? R.mes : 0; S.cur = k; salvar(); R = { passo: 0 }; gravar('pipa-rascunho', R); L = null; gravar('pipa-licao', L); };

/* ---------- teste de nível ---------- */
const iniciaTeste = async () => { const c = R.lang, m = R.modo; try { await carrega(c); } catch { aviso('Não consegui carregar o idioma. Confira a internet e tente de novo.'); ir('comecar'); return; }
  T = { lang: c, modo: m, i: 0, acertos: [0, 0, 0], r: null, ex: [1, 2, 3].flatMap(n => { const v = mix(CURSO[m + n].flatMap(l => l.i)).filter(x => pedacos(c, x)); return [EX.pick(c, v[0]), EX.pick(c, v[1], 1), EX.pick(c, v[2]), EX.monta(c, v[3], 0, m === 'k')]; }) };
  gravar('pipa-teste2', T); ir('teste'); };
const PARTIDA = ['', 'começar pela base', 'destravar o que você já sabe', 'manter e refinar'];
const vTeste = () => {
  if (T.fim) return `<div class="cx vit"><h2 tabindex="-1">Seu ponto de partida: ${PARTIDA[T.fim]}</h2><p>${['', 'Vamos construir com calma. Se já souber uma lição, toque em “Já sei esta” e prove em uma rodada.', 'Você já entende as palavras mais comuns. Agora é montar frases sem travar.', 'Você entende frases longas. Histórias, conversas e desafios curtos mantêm isso vivo.'][T.fim]}</p><p class="nota">Você acertou ${T.acertos.reduce((a, b) => a + b)} de ${T.i}. O teste é curto: serve como ponto de partida, não como certificado.</p><div class="rod"><button class="btn" data-a="teste-ok">Começar por aqui</button><button class="btn ghost" data-a="teste-outro">Escolher outro nível</button></div></div>`;
  const { h, rod } = tela(T.ex[T.i], T.lang, null);
  return `<div class="cx lic"><div class="ltop"><button data-a="teste-sair" aria-label="Sair do teste">×</button><div class="prog"><i style="width:${T.i / 12 * 100}%"></i></div></div>${h}<div class="rod">${rod}<button class="btn ghost" data-a="nao-sei">Não sei</button></div></div>`; };
const respTeste = ok => { const f = T.i / 4 | 0; if (ok) T.acertos[f]++; T.i++;
  if (T.i % 4 === 0) { const passou = T.acertos[f] >= (T.modo === 'k' && f === 2 ? 4 : 3); if (!passou || T.i === 12) T.fim = passou ? 3 : Math.max(1, f); }
  gravar('pipa-teste2', T); desenha(1); };

/* ---------- trilha ---------- */
/* a ordem do estudo: em cada etapa, todas as lições em 1ª fita, depois 2ª, depois 3ª; a conversa fecha a etapa e a prova fecha o mês */
/* letras e sons no caminho de quem começa do zero. Japonês, coreano e chinês: um grupo a cada 2 lições no 1º mês (Kids: um por etapa). Os outros: um por etapa, só no adulto */
const sonsDaEtapa = (p, M, e) => { const alf = IDIOMAS[p.lang].rom, k = p.modo === 'k'; if (M.nv > 1 || (k && !alf)) return []; const q = alf && !k ? 3 : 1, i = ((M.n - 1) * 3 + e) * q; return SONS[p.lang].map((_, g) => g).slice(i, i + q); };
const filaMes = (M, p) => M.et.flatMap((E, e) => { const g = sonsDaEtapa(p, M, e); return [...E.l.flatMap((l, i) => [{ l, f: 0 }, ...(i % 2 && g.length ? [{ g: g.shift() }] : [])]), ...g.map(z => ({ g: z })), ...[1, 2].flatMap(f => E.l.map(l => ({ l, f }))), ...(E.cv == null ? [] : [0, 1, 2].map(f => ({ cv: E.cv, f })))]; });
const jaFez = (p, x) => x.g != null ? !!p.sons[x.g] : (x.l ? p.fitas[x.l.id] : p.conv[x.cv] || 0) > x.f;
const mesesDo = p => MES[p.modo].filter(M => M.nv === p.nivel && M.ls.length);
const proxima = p => { const Ms = mesesDo(p), i = Math.max(0, Ms.findIndex(M => M.n === p.mes)); for (const M of [...Ms.slice(i), ...Ms.slice(0, i)]) { if (p.selos[M.n]) continue; const x = filaMes(M, p).find(x => !jaFez(p, x)); return x ? { M, ...x } : { M, prova: 1 }; } return null; };
/* quantas rodadas de hoje valem para a meta: no adulto a revisão é extra; no kids tudo conta */
const feitas = p => p.modo === 'k' ? S.dias[dia()] || 0 : S.novas?.d === dia() ? S.novas.n : 0;
const seguidos = () => { const d = new Date(); let n = 0; if (!S.dias[dia(d)]) d.setDate(d.getDate() - 1); while (S.dias[dia(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
const missao = p => { const k = p.modo === 'k', v = vencidos(p).length, x = proxima(p), jaRev = p.rev === dia(), sei = vistos(p).length;
  if (L && !L.fim && L.p === S.cur && L.i) return ['retoma', 'Continuar de onde parei', `${L.t}: passo ${L.i + 1} de ${L.ex.length}.`];
  if (p.nivel === 3 && !jaRev && sei >= 4) return ['revisao', 'Fazer o desafio de 3 minutos', 'Um pouco de cada habilidade para não enferrujar.'];
  if (v >= 5 && !jaRev) return ['revisao', 'Fazer a revisão de hoje', `${Math.min(v, k ? 9 : 12)} frases estão na hora de voltar.`];
  if (p.modo === 'k' && !jaRev && sei >= 4 && feitas(p) >= 1) return ['revisao', 'Lembrar o que já sei', 'Uma rodada curta com o que você já aprendeu.'];
  if (x?.prova) return ['exame', `Fazer a prova do mês ${x.M.n}`, 'Você terminou o mês. Acerte 8 em cada 10 e ganhe o selo.', x.M.n];
  if (x?.l) return ['licao', p.total ? 'Próxima lição' : 'Fazer a primeira lição', `${x.l.t}, ${x.f + 1}ª fita.`, x.l.id];
  if (x?.g != null) return ['sons', IDIOMAS[p.lang].rom ? 'Aprender as letras' : 'Treinar um som difícil', SONS[p.lang][x.g].t.replace(/^\d+\. /, '') + '.', x.g];
  if (x) return ['conversa', 'Próxima conversa', `${CONVERSAS[x.cv].t}, ${x.f + 1}ª fita.`, x.cv];
  if (p.nivel < 3) return ['subir', `Subir para o nível ${p.nivel + 1}`, 'Você completou todos os meses deste nível.'];
  return ['revisao', 'Fazer uma revisão', 'Você completou os sete meses. As revisões mantêm tudo vivo.']; };
const firme = (p, l) => (p.fitas[l.id] || 0) > 2 && l.i.filter(n => p.srs[n]?.b >= 2).length >= l.i.length * .8;
const tres = f => `<span class="tres" role="img" aria-label="${Math.min(3, f)} de 3 fitas">${[0, 1, 2].map(i => fitinha(i < f)).join('')}</span>`;
/* selo do mês: uma pipa com o número */
const selo = (n, on) => { const [a, b] = on ? TONS[n - 1] : ['var(--soft)', 'var(--soft)']; return `<svg class="selom" viewBox="-60 -76 120 152" aria-hidden="true"><path d="M0-70 54-10 0 70-54-10Z" fill="${a}" stroke="${on ? '#121b45' : 'var(--bor)'}" stroke-width="4" stroke-linejoin="round"/><path d="M0-70 54-10H-54Z" fill="${b}" stroke="${on ? '#121b45' : 'var(--bor)'}" stroke-width="4" stroke-linejoin="round"/><circle cy="-6" r="24" fill="${on ? '#fff' : 'var(--bg)'}"/><text y="4" text-anchor="middle" font-size="30" font-weight="800" font-family="Gabarito,sans-serif" fill="${on ? '#121b45' : 'var(--ink)'}">${n}</text></svg>`; };
let verMes = 0; pintaJornada();
const vTrilha = () => { const p = P(), c = p.lang, k = p.modo === 'k', m = missao(p), h = feitas(p), px = proxima(p), Ms = mesesDo(p);
  const M = Ms.find(x => x.n === verMes) || px?.M || Ms[Ms.length - 1], ls = M.ls, fila = filaMes(M, p), fez = fila.filter(x => jaFez(p, x)).length, falta = fila.length - fez;
  const cans = Object.values(LES).filter(l => l.k[0] === p.modo && firme(p, l));
  const max = Math.max(20, ...Object.values(p.sk)), seg = new Date(); seg.setDate(seg.getDate() - (seg.getDay() + 6) % 7);
  const sem = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map((d, i) => { const x = new Date(seg); x.setDate(x.getDate() + i); const n = S.dias[dia(x)] || 0; return `<span><i class="${n ? 'on' : ''}"></i>${d}<span class="so-leitor">: ${n} ${n === 1 ? 'rodada' : 'rodadas'}</span></span>`; }).join('');
  const nd = Object.keys(S.dias).length, sg = seguidos(), sons = !k || IDIOMAS[c].rom ? SONS[c] : [];
  const licaoB = l => { const f = p.fitas[l.id] || 0, pf = PIC[l.i[0]], aqui = px?.l?.id === l.id; return `<button class="les ${aqui ? 'prox' : ''}" data-a="licao" data-v="${l.id}"><span class="lt">${k && pf ? (pf[0] === '#' ? `<i class="cor mini" style="background:${pf}"></i>` : `<i class="mini" aria-hidden="true">${pf}</i>`) : ''}<span><b>${l.t}</b><span>${(m => m ? `Parou no passo ${m.i + 1} de ${m.ex.length}` : '')(parada(p, l.id)) || (firme(p, l) ? 'Já consigo ' + l.can : f > 2 ? 'Completa. Agora ela volta nas revisões' : maiuscula(l.can))}</span></span></span>${tres(f)}</button>${aqui && !f && !k ? `<button class="volta" data-a="prova" data-v="${l.id}">Já sei esta, quero provar</button>` : ''}`; };
  const convB = i => `<button class="les conv ${px?.cv === i ? 'prox' : ''}" data-a="conversa" data-v="${i}"><span><b>Conversa: ${CONVERSAS[i].t}</b><span>Fale com ${ARTIGO[CONVERSAS[i].quem] || CONVERSAS[i].quem}.</span></span>${tres(p.conv[i] || 0)}</button>`;
  const pronto = ls.every(l => p.fitas[l.id]), tem = p.selos[M.n];
  return `<section class="ceu"><div class="w"><div><h2 tabindex="-1">${p.total ? (p.total === 1 ? 'Sua pipa tem 1 fita' : `Sua pipa tem ${p.total} fitas`) : 'Sua pipa está pronta para subir'}</h2>${p.total > 13 ? `<p class="rab">${(z => p.total % 14 ? `${z === 1 ? '1 rabiola completa' : z + ' rabiolas completas'}. Faltam ${14 - p.total % 14} ${14 - p.total % 14 === 1 ? 'fita' : 'fitas'} para a próxima.` : `${z}ª rabiola completa. A próxima fita dá cores novas à sua pipa.`)(p.total / 14 | 0)}</p>` : ''}<p>${IDIOMAS[c].nome}, ${k ? 'kids' : 'adulto'}, ${px ? `mês ${px.M.n} de 7` : `nível ${p.nivel}`}. ${h >= S.meta ? 'Meta de hoje cumprida.' : `Hoje: ${h} de ${S.meta}.`}<br>${m[2]}</p><div class="acts"><button class="btn" data-a="${m[0]}" data-v="${m[3] ?? ''}">${m[1]}</button>${k ? '' : '<button class="btn ghost" data-a="ajustar">Trocar de curso</button>'}</div></div><div class="fitas">${minhaPipa(p.total)}</div></div></section>
  <div class="tr"><div><h2>Seus 7 meses</h2><div class="jorn">${[1, 2, 3].map(v => `<div class="jn ${v === p.nivel ? 'on' : ''}"><b>Nível ${v}</b><span>${NIVEL[v]}</span><div>${MES[p.modo].filter(x => x.nv === v && x.ls.length).map(x => `<button data-a="ver-mes" data-v="${x.n}" aria-pressed="${x.n === M.n}" aria-label="Mês ${x.n}: ${x.t}${p.selos[x.n] ? ', com selo' : ''}">${selo(x.n, p.selos[x.n])}</button>`).join('')}</div></div>`).join('')}</div><p class="nota">Toque em um mês para estudar nele. Suas fitas ficam guardadas em cada um.</p>
    <h2 class="mt">Mês ${M.n}: ${M.t}</h2><p>${M.d}</p><div class="prog" role="img" aria-label="${fez} de ${fila.length} fitas"><i style="width:${fez / fila.length * 100}%"></i></div><p class="nota">${fez} de ${fila.length} fitas.${tem ? ` Selo conquistado com ${tem}% de acerto.` : falta ? (d => ` Com ${k ? 'uma lição nova' : S.meta === 1 ? 'uma lição' : S.meta + ' lições'} por dia, ${d === 1 ? 'falta 1 dia' : `faltam ${d} dias`} de estudo.`)(Math.ceil(falta / (k ? Math.max(1, S.meta - 1) : S.meta))) : ' Só falta a prova.'}</p>
    ${(aqui => M.et.map((E, e) => { const tot = E.l.length * 3 + (E.cv == null ? 0 : 3), f = E.l.reduce((a, l) => a + Math.min(3, p.fitas[l.id] || 0), 0) + (E.cv == null ? 0 : Math.min(3, p.conv[E.cv] || 0)); return `<details class="etapa" ${e === aqui ? 'open' : ''}><summary><h3>Etapa ${e + 1}</h3><span>${f === tot ? 'Completa' : `${f} de ${tot} fitas`}</span></summary>${E.l.map(licaoB).join('')}${E.cv == null ? '' : convB(E.cv)}</details>`; }).join(''))(Math.max(0, M.et.findIndex(E => E.l.some(l => (p.fitas[l.id] || 0) < 3) || (E.cv != null && (p.conv[E.cv] || 0) < 3))))}
    <div class="exame ${tem ? 'tem' : ''}">${selo(M.n, tem)}<div><h3>Prova do mês ${M.n}</h3><p>${tem ? `Você ganhou este selo com ${tem}%. Pode refazer quando quiser.` : pronto ? 'São frases do mês inteiro. Acerte 8 em cada 10 e ganhe o selo.' : 'Fica para o fim do mês, quando todas as lições tiverem uma fita. Já sabe tudo isto? Acerte 8 em cada 10 agora e pule o mês.'}</p><button class="btn sm ${pronto && !tem ? '' : 'ghost'}" data-a="exame" data-v="${M.n}">${tem ? 'Refazer a prova' : pronto ? 'Fazer a prova' : 'Já sei, quero provar'}</button></div></div>
    <div class="bloco"><h2>Fale e o site confere</h2><p class="nota">Ouça, repita no microfone e veja quais palavras saíram certas.</p>${(f => { const o = [...ls].sort((a, b) => !!p.voz[a.id] - !!p.voz[b.id]); return `<div class="sons">${o.slice(0, 4).map(f).join('')}</div>${o.length > 4 ? `<details class="mais"><summary>Ver as outras ${o.length - 4} aulas de fala do mês</summary><div class="sons">${o.slice(4).map(f).join('')}</div></details>` : ''}`; })(l => `<button class="op ${p.voz[l.id] ? 'certo' : ''}" data-a="voz" data-v="${l.id}">${MIC}<span>${l.t}<small>${p.voz[l.id] > 1 ? `Melhor: ${p.voz[l.id]}% entendido` : p.voz[l.id] ? 'Praticada' : l.i.length + ' frases'}</small></span></button>`)}</div>
    ${sons.length ? `<div class="bloco"><h2>${IDIOMAS[c].rom ? 'Letras e sons' : 'Sons difíceis para brasileiros'}</h2><div class="sons">${sons.map((g, i) => `<button class="op ${p.sons[i] ? 'certo' : ''}" data-a="sons" data-v="${i}"><span><span class="big" lang="${c}">${g.i.slice(0, 3).map(z => z.s).join(' ')}</span><small>${g.t.replace(/^\d+\. /, '')}${p.sons[i] ? ', feito' : ''}</small></span></button>`).join('')}</div></div>` : ''}
    ${k ? '' : (us => `<div class="bloco"><h2>Para ir além</h2><p class="nota">Cursos de universidades em ${IDIOMAS[c].nome.toLowerCase()}, perto do seu nível.</p><ul class="cursos">${us.map(cartaoCurso).join('')}</ul></div>`)([...UNIVERSIDADES[c]].sort((a, b) => Math.abs(a.n - p.nivel) - Math.abs(b.n - p.nivel) || (a.g === 'talvez') - (b.g === 'talvez')).slice(0, 2))}
    <div class="bloco"><h2>Já consigo</h2>${cans.length ? (li => `<ul class="cans">${li.slice(0, 8).join('')}</ul>${li.length > 8 ? `<details class="mais"><summary>Ver todas as ${li.length}</summary><ul class="cans">${li.slice(8).join('')}</ul></details>` : ''}`)(cans.reverse().map(l => `<li>${maiuscula(l.can)}</li>`)) : '<p class="nota">Ganhe as três fitas de uma lição e acerte as revisões nos dias seguintes. Aí ela vira uma conquista aqui.</p>'}</div></div>
  <div><h2>Esta semana</h2><div class="sem">${sem}</div>${nd ? `<p class="nota">${nd === 1 ? '1 dia de estudo' : nd + ' dias de estudo'}${sg > 1 ? `, ${sg} seguidos` : ''}.</p>` : ''}<h2>Treinar só uma coisa</h2>${Object.entries(SKILL).map(([s, n]) => `<button class="sk" data-a="treino" data-v="${s}"><b>${n}</b>${k ? '' : `<span class="nota"> ${p.sk[s] || 0} ${(p.sk[s] || 0) === 1 ? 'acerto' : 'acertos'}</span>`}<div class="prog"><i style="width:${(p.sk[s] || 0) / max * 100}%"></i></div></button>`).join('')}
  <div class="bloco">${k ? '' : '<button class="volta" data-a="progresso">Guardar ou trazer progresso</button><br>'}<button class="volta" data-a="efeito">${S.efeito ? 'Desligar' : 'Ligar'} sons de acerto</button><br>${k ? '<button class="volta" data-a="adulto">Ajustes</button>' : ''}</div></div></div>`; };

/* ---------- área do adulto (kids) ---------- */
const vAdulto = () => `<div class="cx"><h2 tabindex="-1">Ajustes</h2><div class="ops">${op('ajustar', '', 'Trocar de curso', 'Outro idioma, outro nível ou outra pessoa.')}${op('mic-kids', '', S.micKids ? 'Desligar o microfone' : 'Ligar o microfone', 'O áudio vai para o serviço de voz do navegador virar texto.')}${op('progresso', '', 'Guardar ou trazer progresso', 'Leva as fitas para outro aparelho.')}${op('trilha', '', 'Voltar para a trilha')}</div></div>`;

/* ---------- progresso em código: leva as fitas para outro aparelho ---------- */
const b64 = u => { let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const de64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const passaPor = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const fazCodigo = async () => { const u = new TextEncoder().encode(JSON.stringify(S)); try { return 'PIPA1' + b64(await passaPor(u, new CompressionStream('deflate-raw'))); } catch { return 'PIPA0' + b64(u); } };
/* o código vem de fora: só passam números e valores conhecidos */
const numero = (v, max) => { v = Math.round(Number(v)); return v > 0 ? Math.min(v, max) : 0; };
const soNumeros = (o, vale, max) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => vale(k)).map(([k, v]) => [k, numero(v, max)]).filter(([, v]) => v));
const DATA = /^\d{4}-\d\d-\d\d$/;
const leCodigo = async t => { t = t.replace(/\s+/g, ''); const m = /^PIPA([01])([\w-]+)$/.exec(t); if (!m || t.length > 200000) return null;
  try { let u = de64(m[2]); if (m[1] === '1') u = await passaPor(u, new DecompressionStream('deflate-raw')); const d = JSON.parse(new TextDecoder().decode(u)), perfis = {};
    for (const lg in IDIOMAS) for (const md of ['a', 'k']) { const q = d.perfis?.[lg + '-' + md]; if (!q) continue; const lic = i => Object.hasOwn(LES, i) && LES[i].k[0] === md;
      const srs = {}; for (const n in q.srs || {}) if (/^\d+$/.test(n) && +n < PT.length) srs[n] = { b: numero(q.srs[n]?.b, 5), d: numero(q.srs[n]?.d, hojeN() + 60) };
      const p = perfis[lg + '-' + md] = { lang: lg, modo: md, nivel: numero(q.nivel, 3) || 1, fitas: soNumeros(q.fitas, lic, 3), srs, sk: soNumeros(q.sk, k => Object.hasOwn(SKILL, k), 1e6), total: numero(q.total, 1e6), conv: soNumeros(q.conv, i => /^\d+$/.test(i) && +i < CONVERSAS.length, 3), sons: soNumeros(q.sons, i => /^\d+$/.test(i), 1), voz: soNumeros(q.voz, lic, 100), ja: soNumeros(q.ja, lic, 1), selos: soNumeros(q.selos, i => /^[1-7]$/.test(i), 100) };
      if (lic(q.ult)) p.ult = q.ult; p.mes = numero(q.mes, 7); if (DATA.test(q.rev)) p.rev = q.rev; }
    const ks = Object.keys(perfis); if (!ks.length) return null;
    return { cur: ks.includes(d.cur) ? d.cur : ks[0], perfis, dias: soNumeros(d.dias, k => DATA.test(k), 1e4), meta: [1, 2, 4].includes(d.meta) ? d.meta : 2, rom: d.rom !== false, efeito: d.efeito !== false, micKids: false }; }
  catch { return null; } };
let codigo = '', chegou = null;
const fitasDe = s => { const n = Object.values(s.perfis).reduce((a, p) => a + p.total, 0); return `${n} ${n === 1 ? 'fita' : 'fitas'}`; };
const vProgresso = () => {
  if (chegou) return `<div class="cx"><h2 tabindex="-1">Trazer este progresso?</h2><p>O código tem ${fitasDe(chegou)}: ${Object.values(chegou.perfis).map(p => `${IDIOMAS[p.lang].nome.toLowerCase()} ${p.modo === 'k' ? 'kids' : 'adulto'}`).join(', ')}.</p>${P() ? `<div class="fb ruim"><b>Ele substitui o que está neste aparelho.</b><p>Aqui você tem ${fitasDe(S)}. Se quiser manter, volte e copie o seu código antes.</p></div>` : ''}<div class="rod"><button class="btn" data-a="traz-ok">Trazer</button><button class="btn ghost" data-a="traz-nao">Cancelar</button></div></div>`;
  return `<div class="cx"><h2 tabindex="-1">${P() ? 'Guardar ou trazer progresso' : 'Trazer meu progresso'}</h2>${P() ? `<h3 class="sub">Guardar</h3><p>Copie o código e mande para você mesmo, por mensagem ou e-mail. Ele vale para o progresso de agora: depois de novas lições, copie outro.</p><textarea id="codigo" rows="3" readonly aria-label="Seu código">${codigo}</textarea><div class="rod"><button class="btn" data-a="copia-codigo">Copiar código</button></div><h3 class="sub">Trazer de outro aparelho</h3>` : ''}<label for="traz">Cole aqui o código que você copiou</label><textarea id="traz" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="PIPA1…"></textarea><div class="rod"><button class="btn ${P() ? 'ghost' : ''}" data-a="traz">Conferir código</button><button class="volta" data-a="${P() ? 'trilha' : 'comecar'}">Voltar</button></div></div>`; };

/* ---------- telas dos exercícios ---------- */
const figura = (n, cl = '') => PIC[n] ? (PIC[n][0] === '#' ? `<span class="cor ${cl}" style="background:${PIC[n]}"></span>` : `<div class="pic ${cl}" aria-hidden="true">${PIC[n]}</div>`) : '';
const bSom = n => `<div class="som"><button data-a="som" data-v="${n}">${SOM}Ouvir</button><button data-a="lento" data-v="${n}">Devagar</button></div>`;
const rom = r => r && S.rom ? `<p class="rom">${r}</p>` : '';
const mostra = (c, n) => `<p class="alvo" lang="${c}">${TX[c][n].t}</p>${rom(TX[c][n].r)}`;
const en = t => `<h2 class="enun" tabindex="-1">${t}</h2>`;
const bolhas = (c, e) => { const [i, j] = e.cv, C = CONVERSAS[i]; return `<div class="chat">${C.i.slice(0, j).map((n, z) => `<div class="bo ${z % 2 ? 'eu' : ''}"><span class="quem">${z % 2 ? 'Você' : C.quem}</span><button data-a="som" data-v="${n}" lang="${c}" aria-label="Ouvir: ${esc(TX[c][n].t)}">${TX[c][n].t}</button>${rom(TX[c][n].r)}<details><summary>Ver em português</summary>${pt(c, n)}</details></div>`).join('')}</div>`; };
const ouviu = (c, e) => `<div class="ouviu"><p>${e.partes.map(([b, ok]) => `<span class="${ok ? 'foi' : 'nao'}" lang="${c}">${b}<span class="so-leitor">${ok ? ' (certa)' : ' (treinar)'}</span></span>`).join(junto(c) ? '' : ' ')}</p><p class="nota">O site ouviu: “<span lang="${c}">${esc(e.dito)}</span>”. ${e.pct}% da frase.</p></div>`;
const tela = (e, c, r) => { const x = e.n != null && TX[c][e.n], k = kid(); let h = '', rod = '';
  const ops = (rot, certa, dois) => `<div class="ops ${dois ? 'dois' : ''}">${e.ops.map((o, i) => `<button class="op ${r ? (o === certa ? 'certo' : o === r.v ? 'erro' : '') : ''}" data-a="resp" data-v="${i}" ${r ? 'disabled' : ''}><span>${rot(o)}</span></button>`).join('')}</div>`;
  const txt = o => `<span lang="${c}">${TX[c][o].t}</span>` + (TX[c][o].r && S.rom ? `<small>${TX[c][o].r}</small>` : '');
  const ouvido = () => bSom(e.n) + (r ? '' : '<button class="volta" data-a="sem-ouvir">Não posso ouvir agora</button>');
  const conv = e.cv ? bolhas(c, e) : '';
  if (e.k === 'novo') { h = en('Novidade') + figura(e.n) + mostra(c, e.n) + `<p>${pt(c, e.n)}</p>` + bSom(e.n); rod = '<button class="btn" data-a="visto">Entendi</button>'; }
  if (e.k === 'dica') { h = en(k ? 'Você sabia?' : 'Vale saber') + `<p class="dica">${esc(DICA[c][e.id])}</p>`; rod = '<button class="btn" data-a="visto">Continuar</button>'; }
  if (e.k === 'som') { const z = SONS[c][e.g].i[e.x]; h = en('Letra ou som novo') + `<p class="letra" lang="${c}">${esc(z.s)}</p><p class="alvo">${esc(z.r)}</p><p>${esc(z.como)}</p><div class="exemplo"><button data-a="fala-txt" data-v="${esc(z.ex)}" aria-label="Ouvir ${esc(z.ex)}">${SOM}</button><span><b lang="${c}">${esc(z.ex)}</b>${z.exr ? ` (${esc(z.exr)})` : ''}<br>${esc(z.pt)}</span></div>`; rod = '<button class="btn" data-a="visto">Entendi</button>'; }
  if (e.k === 'letra') { const G = SONS[c][e.g].i, z = G[e.x]; h = en(e.inv ? 'Qual se lê assim?' : 'Como se lê?') + `<p class="${e.inv ? 'alvo' : 'letra'}" ${e.inv ? '' : `lang="${c}"`}>${esc(e.inv ? z.r : z.s)}</p>` + ops(o => e.inv ? `<span class="big" lang="${c}">${esc(G[o].s)}</span>` : esc(G[o].r), e.x, 1); }
  if (e.k === 'pick') h = (e.audio ? en('Ouça. O que quer dizer?') + ouvido() : en(e.ajuda ? 'Ouça e escolha de novo' : 'O que isto quer dizer?') + mostra(c, e.n) + (e.ajuda ? bSom(e.n) : '')) + ops(o => figura(o, 'med') + pt(c, o), e.n, k && e.ops.every(o => PIC[o]));
  if (e.k === 'volta') h = e.cv ? conv + en('O que você responde?') + ops(txt, e.n) : en('Como se diz?') + figura(e.n) + `<p class="alvo">${pt(c, e.n)}</p>` + ops(txt, e.n);
  if (e.k === 'lacuna') h = en('Complete a frase') + figura(e.n) + `<p class="alvo" lang="${c}">${e.w.map((w, i) => i === e.g ? (r ? `<u>${w}</u>` : '<span aria-label="lacuna">____</span>') : w).join(' ')}</p><p>${pt(c, e.n)}</p>` + ops(o => `<span lang="${c}">${o}</span>`, e.certa, k);
  if (e.k === 'pares') h = en(e.ns.some(n => PT[n].split(' ').length > 2) ? 'Ligue cada frase ao significado' : 'Ligue cada palavra ao significado') + `<div class="pares"><div class="ops">${e.a.map(n => `<button class="op ${e.sel === n ? 'sel' : ''} ${e.ok.includes(n) ? 'certo' : ''} ${e.mal?.[0] === n ? 'treme' : ''}" data-a="par-a" data-v="${n}" ${e.ok.includes(n) ? 'disabled' : ''} aria-pressed="${e.sel === n}"><span>${txt(n)}</span></button>`).join('')}</div><div class="ops">${e.b.map(n => `<button class="op ${e.ok.includes(n) ? 'certo' : ''} ${e.mal?.[1] === n ? 'treme' : ''}" data-a="par-b" data-v="${n}" ${e.ok.includes(n) ? 'disabled' : ''}><span>${figura(n, 'peq')}${pt(c, n)}</span></button>`).join('')}</div></div>`;
  if (e.k === 'monta') { const bl = i => `${e.w[i]}${e.r && S.rom ? `<small>${e.r[i]}</small>` : ''}`, junta = junto(c) || !x.s.includes(' ') ? '' : ' ';
    h = conv + (e.audio ? en('Monte o que você ouviu') + ouvido() : en(e.cv ? 'Monte sua resposta' : x.s.includes(' ') ? 'Monte a frase' : 'Monte a palavra') + figura(e.n) + `<p class="alvo">${pt(c, e.n)}</p>`) + `<div class="linha" role="group" lang="${c}" aria-label="Sua resposta: ${esc(e.pos.map(i => e.w[i]).join(junta))}">${e.pos.map((b, i) => `<button class="bl ${r && !r.ok && e.w[b] !== e.w[i] ? 'fora' : ''}" data-a="tira" data-v="${i}" ${r ? 'disabled' : ''}>${bl(b)}</button>`).join('')}</div>${r ? '' : `<div class="blocos" lang="${c}">${e.banco.map(i => `<button class="bl" data-a="poe" data-v="${i}" ${e.pos.includes(i) ? 'disabled' : ''}>${bl(i)}</button>`).join('')}</div>`}`; if (!r) rod = `<button class="btn" data-a="conf-monta" ${e.pos.length < e.w.length ? 'disabled' : ''}>Conferir</button>`; }
  if (e.k === 'digita') { h = (e.audio ? en('Escreva o que você ouviu') + ouvido() : en('Escreva em ' + IDIOMAS[c].nome.toLowerCase()) + `<p class="alvo">${pt(c, e.n)}</p>`) + (r ? '' : `<form id="fdig"><input type="text" id="dig" lang="${c}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Sua resposta" value="${esc(e.txt || '')}"></form>${x.r ? '<p class="nota">Pode escrever com as letras do idioma ou com a pronúncia.</p>' : ''}`); if (!r) rod = '<button class="btn" data-a="conf-dig">Conferir</button>'; }
  if (e.k === 'fala') { const ve = !e.cego || e.viu || r;
    h = conv + en(e.cv ? 'Responda em voz alta' : e.cego ? 'Diga em ' + IDIOMAS[c].nome.toLowerCase() : 'Ouça e fale em voz alta') + figura(e.n) + (e.cego ? `<p class="alvo">${pt(c, e.n)}</p>` : '') + (ve ? mostra(c, e.n) + (e.cego ? '' : `<p>${pt(c, e.n)}</p>`) + bSom(e.n) : '<button class="volta" data-a="ver">Ver a frase</button>');
const veredito = ok => `<div class="veredito ${ok ? 'sim' : 'nao'}" role="status"><i aria-hidden="true">${ok ? '✓' : '×'}</i><b>${ok ? 'Certo' : e.quase ? 'Quase' : 'Errado'}</b></div>`;
    if (r?.fala) h += veredito(r.ok) + ouviu(c, e);
    if (!r) { const fora = micFora(), botao = (a, t) => `<button class="micao" id="bmic" data-a="${a}">${MIC}<span>${t}</span></button>`;
      if (e.dito) h += veredito(0) + ouviu(c, e) + `<p class="nota">Tentativa ${e.tent} de 3. Ouça a frase e fale de novo.</p>`;
      if (abreMic === 'kids' && !fora) h += `<div class="avmic"><b>Chame um adulto para ligar o microfone</b><p>É só na primeira vez. O áudio vai para o serviço de voz do navegador virar texto.</p><div class="rod"><button class="btn" data-a="mic-liga">Ligar e falar</button><button class="btn ghost" data-a="mic-fecha">Agora não</button></div></div>`;
      else { h += botao('mic', e.dito ? 'Toque e fale de novo' : 'Toque e fale') + (fora ? '' : '<p class="nota">O microfone só liga quando você toca. O áudio pode ir para o serviço de voz do navegador virar texto.</p>');
        if (fora && abreMic) h += `<div class="avmic" role="status"><b>O microfone está bloqueado aqui</b><p>O aplicativo do Claude não deixa nenhuma página ouvir você. No Chrome funciona direto: toque no microfone e fale.</p><div class="rod"><a class="btn" href="${ENDERECO}" target="_blank" rel="noopener">Abrir no navegador</a><button class="btn ghost" data-a="copia">Copiar link</button></div><p class="link" id="link">${ENDERECO}</p>${Rec ? '<p class="nota">Já está no Chrome? Toque no ícone ao lado do endereço, permita o microfone e <button class="volta" data-a="mic-de-novo">tente de novo</button></p>' : ''}</div>`; }
      rod = (fora && ve ? '<button class="volta" data-a="fala-ok">Já falei em voz alta, continuar</button>' : fora ? '<button class="volta" data-a="ver">Mostrar a frase</button>' : '') + '<button class="volta" data-a="fala-pula">Montar a frase em vez de falar</button>'; } }
  if (e.k === 'hist') { const l = LES[e.id];
    if (k) { const n = l.i[e.pg], fim = e.pg === l.i.length - 1; h = `<div class="hist">${en(l.t + `, parte ${e.pg + 1} de ${l.i.length}`)}${figura(n)}${mostra(c, n)}${bSom(n)}<details><summary>Ver em português</summary><p>${pt(c, n)}</p></details></div>`; rod = `<button class="btn" data-a="${fim ? 'visto' : 'pagina'}">${fim ? 'Fim da história' : 'Virar a página'}</button>`; }
    else { h = `<div class="hist"><h2 tabindex="-1">${l.t}</h2><p class="nota">Toque em uma frase para ouvir.</p><ul>${l.i.map(n => `<li><button data-a="som" data-v="${n}" lang="${c}">${TX[c][n].t}</button>${rom(TX[c][n].r)}</li>`).join('')}</ul><details><summary>Ver em português</summary>${l.i.map(n => `<p>${pt(c, n)}</p>`).join('')}</details></div>`; rod = '<button class="btn" data-a="visto">Já li</button>'; } }
  if (e.k === 'perg') h = en('Sobre o texto') + `<p class="alvo">${LES[e.id].q[0]}</p>` + ops(o => o, LES[e.id].q[1]);
  if (e.k === 'livre') { const l = LES[e.id], q = l.q ? `Reconte “${l.t}” com as suas palavras, sem olhar o texto. Pode ser em voz alta ou por escrito.` : l.k[1] === '1' ? 'Pegue uma frase desta lição e troque um pedaço para falar de você: outro nome, lugar, hora ou gosto.' : `Diga ou escreva duas frases suas sobre “${l.t.toLowerCase()}”.`;
    h = en('Agora é você') + `<p class="alvo peq">${q}</p><label for="livre" class="nota">Escreva aqui, se quiser</label><textarea id="livre" rows="3" lang="${c}" spellcheck="false">${esc(e.txt || '')}</textarea>` + (e.viu ? `<div class="fb"><b>Compare com as frases da lição</b>${l.i.map(n => `<p lang="${c}">${TX[c][n].t}</p>`).join('')}<p class="nota">O site não corrige este exercício. Quem avalia é você.</p></div>` : ''); rod = e.viu ? '<button class="btn" data-a="livre-ok">Consegui</button><button class="btn ghost" data-a="visto">Foi quase</button>' : '<button class="btn" data-a="ver">Terminei, quero comparar</button>'; }
  return { h, rod }; };
const vLicao = () => { const p = P(), c = p.lang, e = L.ex[L.i], x = e.n != null && TX[c][e.n], r = L.r, { h, rod } = tela(e, c, r);
  const z = e.k === 'letra' && SONS[c][e.g].i[e.x], certa = x ? `<button class="ouv" data-a="som" data-v="${e.n}" aria-label="Ouvir a frase">${SOM}</button><span class="modelo" lang="${c}">${r?.dito != null && !r.perto ? destaca(c, x, r.dito) : x.t}</span>${x.r ? `<span class="rom">${x.r}</span>` : ''}<span>${pt(c, e.n)}</span>` : e.k === 'perg' ? LES[e.id].q[1] : z ? `${esc(z.s)}: ${esc(z.r)}. ${esc(z.como)}` : '';
  return `<div class="cx lic"><div class="ltop"><button data-a="sair" aria-label="Sair e guardar a lição">×</button><div class="prog" role="progressbar" aria-label="Progresso" aria-valuenow="${L.i}" aria-valuemin="0" aria-valuemax="${L.ex.length}"><i style="width:${(L.i + (r ? 1 : 0)) / L.ex.length * 100}%"></i></div>${IDIOMAS[c].rom ? `<button class="brom" data-a="rom">${S.rom ? 'Esconder' : 'Mostrar'} pronúncia</button>` : ''}</div>${['novo', 'dica', 'som'].includes(e.k) ? `<div class="miolo">${h}</div>` : h}${rod && !r ? `<div class="rod ${['novo', 'dica', 'som', 'monta', 'hist'].includes(e.k) ? 'fixa' : ''}">${rod}</div>` : ''}${r ? `<div class="fb ${r.ok ? 'bom' : 'ruim'}"><div role="status"><b>${r.msg}</b>${r.nota ? `<p>${r.nota}</p>` : ''}${r.perto ? `<p>Do seu jeito fica: <b class="jeito" lang="${c}">${destaca(c, { s: r.perto }, r.dito)}</b></p>` : ''}<p class="certa">${certa}</p></div>${r.quase && !r.fala && L.tipo !== 'exame' ? '<p class="nota">Existe mais de um jeito de dizer. Se a sua frase quer dizer o mesmo, <button class="volta" data-a="valeu">a minha também está certa</button></p>' : ''}<button class="btn" id="cont" data-a="prox">Continuar</button></div>` : ''}</div>`; };

/* ---------- responder ---------- */
const BOAS = { pick: ['Isso mesmo.', 'Você reconheceu.'], ouve: ['Você entendeu de ouvido.', 'Ouvido afiado.'], volta: ['Certo.', 'Boa escolha.'], lacuna: ['Encaixou.', 'Frase completa.'], monta: ['Você montou sozinho.', 'Tudo no lugar.'], digita: ['Escreveu de memória.', 'Sem cola nenhuma.'], fala: ['Deu para entender você.', 'Falou bem.'], pares: ['Todos os pares certos.'], perg: ['Você entendeu a história.'], letra: ['Você leu certo.', 'Essa você já conhece.'] };
/* até onde cada tipo de exercício prova que a pessoa lembra */
const TETO = { pick: 3, volta: 3, lacuna: 4, monta: 4, digita: 5, fala: 5 };
const PRAZO = [1, 2, 5, 12, 25, 50];
const memoria = (p, e, ok, peso) => { const s = p.srs[e.n] || { b: 0 }, hj = hojeN(), nova = s.d === undefined;
  if (!ok) { s.b = Math.max(0, s.b - 2); s.d = hj + 1; } else if (nova) { s.b = 1; s.d = hj + 1; }
  else if (s.d <= hj && peso) { if (s.b >= 2) L.lemb++; s.b = Math.max(s.b, Math.min(s.b + 1, TETO[e.k] || 1)); s.d = hj + PRAZO[s.b]; }
  p.srs[e.n] = s; };
/* o = { v: opção tocada, nota, dito: o que a pessoa escreveu ou falou, peso: conta para a memória, neutro } */
const responde = (ok, o = {}) => { if (rota() === 'teste') return respTeste(ok); const p = P(), e = L.ex[L.i], c = p.lang; if (L.r) return;
  if (!e.rep) { L.tot++; if (ok) L.pri++; else if (e.n != null) L.errados.push(e.n); }
  if (ok) { L.certos++; L.serie++; L.seguidos = 0; p.sk[e.s] = (p.sk[e.s] || 0) + 1; if (!o.mudo) toca([660, 880]); }
  else { L.erros++; L.serie = 0; L.seguidos++; const lim = L.tipo === 'exame' ? 0 : p.modo === 'k' ? 2 : 5;
    if (!e.rep && L.reps < lim) { L.reps++; const f = { ...(e.n != null && !e.cv ? facil(c, e, o.v) : structuredClone(e)), rep: 1, org: L.tot }; if (f.pos) f.pos = []; if (f.ops) f.ops = mix(f.ops); f.txt = f.dito = ''; f.viu = f.tent = 0; f.pct = f.partes = null; L.ex.splice(Math.min(L.ex.length, L.i + 4), 0, f);
      if (p.modo === 'a' && ['digita', 'monta'].includes(e.k) && !e.cv && L.reps < lim) { L.reps++; L.ex.push({ ...structuredClone(e), pos: e.pos && [], txt: '', rep: 1, org: L.tot }); } }
    if (L.seguidos === 3 && lim) { let q = 0; for (let i = L.i + 1; i < L.ex.length && q < 2; i++) { const y = L.ex[i]; if (['digita', 'monta'].includes(y.k) && !y.cv) { L.ex[i] = { ...facil(c, y), rep: y.rep }; q++; } } } }
  if (e.n != null && !o.neutro) memoria(p, e, ok, o.peso !== 0);
  const b = BOAS[e.audio && e.k !== 'digita' ? 'ouve' : e.k];
  L.r = { ok, fala: o.fala, v: o.v, perto: ok ? null : o.perto, quase: !ok && o.quase && e.k === 'digita', nota: o.nota, dito: ok ? null : o.dito ?? null, msg: ok ? (o.nota && e.k === 'digita' ? 'Quase perfeito.' : L.serie % 5 === 0 ? `${L.serie} seguidas.` : sorte(b)) : o.quase ? 'Quase. Falta só o que está marcado.' : e.rep ? 'Essa ainda está difícil. Ela volta amanhã.' : L.tipo === 'exame' ? 'Ainda não. Ela volta nas revisões.' : 'Ainda não. Já já ela volta, com mais ajuda.' };
  salvar(); guardaL(); desenha(); $('#cont')?.focus({ preventScroll: true }); $('#cont')?.scrollIntoView({ block: 'nearest' });
  if (e.n != null && !o.fala && !L.mudo && !(ok && e.audio)) { const lic = L, i = L.i; setTimeout(() => { if (L === lic && L.i === i && L.r && rota() === 'licao') falar(c, e.n, 0, 1); }, ok ? 420 : 0); } };
const segue = () => { aviso(''); L.i++; L.r = null; if (L.i >= L.ex.length) fecha(); else { guardaL(); desenha(1); } };
const fecha = () => { if (!L.certos) { L = null; guardaL(); ir('trilha'); aviso('Rodada sem respostas não ganha fita. Tente outra quando puder.'); return; }
  const p = P(), h = dia(), antes = S.dias[h] || 0, exame = L.tipo === 'exame', bom = L.tot ? L.pri / L.tot >= (exame ? .8 : .6) : true, m = [], d1 = !p.total; S.dias[h] = antes + 1; L.bom = bom;
  if (L.tipo !== 'revisao') S.novas = { d: h, n: (S.novas?.d === h ? S.novas.n : 0) + 1 };
  if (L.tipo === 'revisao') p.rev = h; if (L.id) { p.ult = L.id; delete meio[L.p + ':' + L.id]; gravar('pipa-meio', meio); }
  if (L.tipo === 'sons' && (bom || p.modo === 'k')) p.sons[L.g] = 1;
  if (bom) { p.total++; if (L.tipo === 'licao') p.fitas[L.id] = Math.max(p.fitas[L.id] || 0, L.fita + 1); if (L.tipo === 'conversa') { p.conv[L.cid] = Math.max(p.conv[L.cid] || 0, L.fita + 1); if (L.fita === 2) m.push('Você manteve a conversa do começo ao fim.'); } if (L.tipo === 'voz') { const ps = L.ex.filter(e => e.pct != null).map(e => e.pct); p.voz[L.vid] = Math.max(p.voz[L.vid] || 1, ps.length ? Math.round(ps.reduce((a, b) => a + b) / ps.length) : 1); if (ps.length) m.push(`O site entendeu ${Math.round(ps.reduce((a, b) => a + b) / ps.length)}% do que você falou.`); }
    if (exame) { p.selos[L.mes] = Math.max(p.selos[L.mes] || 0, Math.round(L.pri / L.tot * 100)); m.push(MES[p.modo][L.mes - 1].d); }
    if (d1) m.push('Sua primeira fita. A pipa saiu do chão.'); if (p.total % 14 === 0) m.push('Rabiola completa. A próxima fita dá cores novas à sua pipa.'); if (L.prova) m.push('Você já sabia mesmo: três fitas de uma vez.'); }
  if (L.lemb) m.push(`Você lembrou de ${L.lemb} ${L.lemb === 1 ? 'frase' : 'frases'} depois de alguns dias.`);
  if (L.tipo === 'licao' && firme(p, LES[L.id]) && !(p.ja ??= {})[L.id]) { p.ja[L.id] = 1; m.push('Já consigo ' + LES[L.id].can + '.'); }
  const nd = Object.keys(S.dias).length; if (!antes && [3, 7, 14, 30, 60, 100].includes(nd)) m.push(`${nd} dias de estudo no total.`);
  if (!L.erros && L.tot > 3) m.push('Nenhum erro nesta rodada.');
  L.fim = m; salvar(); guardaL(); if (bom) toca([523, 659, 784, 1047]); desenha(1); };
const frasesDe = l => [...new Set(l.ex.flatMap(e => e.n != null ? [e.n] : e.ns || []))];
const linhaFrase = (c, n) => `<li><button class="ouv" data-a="som" data-v="${n}" aria-label="Ouvir: ${esc(TX[c][n].t)}">${SOM}</button><span><b lang="${c}">${TX[c][n].t}</b><span>${pt(c, n)}</span></span></li>`;
const vVitoria = () => { const p = P(), h = feitas(p), ff = frasesDe(L), zap = L.tipo === 'exame' && L.bom && p.modo === 'a' ? 'https://wa.me/?text=' + encodeURIComponent(`Ganhei o selo do mês ${L.mes} de ${IDIOMAS[p.lang].nome.toLowerCase()} no Pipa. Estude comigo: ${ENDERECO}`) : '', m = missao(p), k = p.modo === 'k', ruim = !L.bom && L.errados.length, desce = !L.bom && L.tipo === 'licao' && p.nivel > 1 && L.pri / L.tot < .5;
  return `<div class="cx vit ${L.bom ? 'festa' : ''}">${L.bom && k ? `<div class="confete" aria-hidden="true">${CORES.concat(CORES, CORES).map((c, i) => `<i style="left:${(i * 37 + 5) % 97}%;background:${c === '#ffffff' ? '#1f4fe0' : c};animation-delay:${i % 6 * .12}s"></i>`).join('')}</div>` : ''}${L.tipo === 'exame' ? `<div class="selao">${selo(L.mes, L.bom)}</div>` : minhaPipa(p.total, L.bom)}<h2 tabindex="-1">${L.tipo === 'exame' ? (L.bom ? `Selo do mês ${L.mes} conquistado` : 'Quase lá') : L.bom ? (L.prova ? 'Lição provada' : 'Fita nova na sua pipa') : 'Treino feito'}</h2><p>${L.bom ? `${L.t}: ${L.pri} de ${L.tot} de primeira.` : `Você acertou ${L.pri} de ${L.tot} de primeira. ${L.tipo === 'exame' ? 'O selo vem com 8 em cada 10. Revise o que errou e faça a prova de novo quando quiser.' : 'A fita vem com 6 em cada 10, e falta pouco para isso ficar firme.'}`}</p>${L.fim.length ? `<div class="fb bom">${L.fim.map(x => `<div><b>${x}</b></div>`).join('')}</div>` : ''}${L.bom && L.tipo === 'licao' && LES[L.id] ? `<p>Você treinou: ${LES[L.id].can}.</p>` : ''}${L.tipo !== 'exame' && ff.length ? `<div class="hoje"><h3>Frases desta rodada</h3><ul>${ff.slice(0, 3).map(n => linhaFrase(p.lang, n)).join('')}</ul>${ff.length > 3 ? `<details class="mais"><summary>Ver todas as ${ff.length}</summary><ul>${ff.slice(3).map(n => linhaFrase(p.lang, n)).join('')}</ul></details>` : ''}</div>` : ''}${desce ? `<p>As frases deste nível estão pesadas? <button class="volta" data-a="descer">Ir para o nível anterior</button></p>` : ''}<div class="rod">${ruim ? '<button class="btn" data-a="refaz">Refazer só o que errei</button>' : `<button class="btn" data-a="${m[0]}" data-v="${m[3] ?? ''}">${m[0] === 'licao' ? 'Próxima: ' + LES[m[3]].t : m[1]}</button>`}<button class="btn ghost" data-a="trilha">Ver minha trilha</button></div>${zap ? `<p><a class="volta" href="${zap}" target="_blank" rel="noopener">Contar no WhatsApp</a></p>` : ''}<p class="nota">${h >= S.meta ? 'Meta de hoje cumprida. Amanhã algumas destas frases voltam para você lembrar.' : `Hoje: ${h} de ${S.meta}. ${S.meta - h === 1 ? 'Falta 1' : 'Faltam ' + (S.meta - h)} para a meta.`}</p></div>`; };
/* guarda até 5 lições paradas no meio, para continuar do mesmo passo */
let meio = ler('pipa-meio', {});
const guardaMeio = () => { if (L && !L.fim && L.i && L.tipo === 'licao' && L.id && !L.prova) { delete meio[L.p + ':' + L.id]; meio[L.p + ':' + L.id] = { ...L, r: null, i: L.i + (L.r ? 1 : 0) }; for (const k of Object.keys(meio).slice(0, -5)) delete meio[k]; gravar('pipa-meio', meio); } };
const parada = (p, id) => { const m = L && !L.fim && L.i && L.p === S.cur && L.id === id && !L.prova ? L : meio[S.cur + ':' + id]; return m && m.tipo === 'licao' && m.i < m.ex.length && m.fita === Math.min(2, p.fitas[id] || 0) ? m : null; };
const comeca = l => { guardaMeio(); L = l; L.p = S.cur; guardaL(); ir('licao'); };

/* ---------- navegação ---------- */
const ir = h => { aviso(''); if (location.hash === '#' + h) desenha(1); else location.hash = h; };
const desenha = topo => { fechaEscuta(); modo(); if (topo) abreMic = ''; const h = rota(), tem = !!P(); let v = null; if (h !== 'progresso') chegou = null;
  if (L && L.p !== S.cur) L = null;
  $('#navcta').textContent = tem ? 'Minha trilha' : 'Começar'; $('#herocta').textContent = $('#partecta').textContent = tem ? 'Minha trilha' : 'Começar grátis'; $('#planocta').textContent = tem ? 'Continuar grátis' : 'Começar grátis'; $('#navcta').href = $('#herocta').href = $('#partecta').href = $('#planocta').href = tem ? '#trilha' : '#comecar';
  if (h === 'comecar') v = vComecar; else if (h === 'teste') v = T ? vTeste : vComecar; else if (h === 'trilha') v = tem ? vTrilha : vComecar; else if (h === 'adulto') v = tem ? vAdulto : vComecar; else if (h === 'progresso') v = vProgresso;
  else if (h === 'licao') v = tem && L ? (L.fim ? vVitoria : vLicao) : tem ? vTrilha : vComecar;
  const outra = !v && [...mais.querySelectorAll('section')].find(x => x.id === h && !(P()?.modo === 'k' && ['cursos', 'videos'].includes(h))); mais.querySelectorAll('section').forEach(x => x.hidden = x !== outra);
  mais.hidden = !outra; casa.hidden = !!v || !!outra; app.hidden = !v; fechaMenu(); $('footer').hidden = $('header').hidden = v === vLicao || (v === vTeste && !T.fim);
  const c = v === vTeste ? T.lang : [vTrilha, vLicao, vVitoria].includes(v) ? P().lang : null;
  if (c && !TX[c]) { app.innerHTML = '<div class="cx"><p>Carregando suas lições…</p></div>'; carrega(c).then(() => desenha(1), () => { app.innerHTML = '<div class="cx"><h2>Não consegui carregar este idioma</h2><p>Confira a internet. Seu progresso está guardado.</p><button class="btn" data-a="de-novo">Tentar de novo</button></div>'; }); return; }
  if (c && topo) { const x = v === vTrilha && proxima(P()), w = v === vTeste ? T : v === vLicao ? L : null;
    adianta(c, new Set((x ? x.g != null ? ['x0'] : x.l?.i || CONVERSAS[x.cv]?.i || [] : w ? [...w.ex.map(e => e.n), ...(w.cid != null ? CONVERSAS[w.cid].i : []), ...(w.id && LES[w.id] ? LES[w.id].i : []), ...(w.tipo === 'sons' ? ['x0'] : [])] : []).map(n => AUDIO[c][n]?.[0]).filter(Boolean))); }
  if (v) { const at = document.activeElement, da = !topo && app.contains(at) && at.dataset.a, dv = at?.dataset?.v;
    app.innerHTML = v();
    if (topo) { scrollTo(0, 0); app.querySelector('h2')?.focus({ preventScroll: true }); $('#dig')?.focus({ preventScroll: true }); $('.chat .bo:last-child')?.scrollIntoView({ block: 'center' });
      const w = W(), e = (v === vLicao || (v === vTeste && !T.fim)) && w.ex[w.i]; if (e && !w.r && !w.mudo) { if (e.cv) falar(c, CONVERSAS[e.cv[0]].i[e.cv[1] - 1], 0, 1); else if (e.n != null && (e.audio || e.ajuda || e.k === 'novo' || (e.k === 'fala' && !e.cego))) falar(c, e.n, 0, 1); else if (e.k === 'som') falar(c, exemplo(c, SONS[c][e.g].i[e.x].ex), 0, 1); } }
    else if (da) (app.querySelector(`[data-a="${da}"][data-v="${dv}"]:not(:disabled)`) || app.querySelector(`[data-a="${da}"]:not(:disabled)`) || app.querySelector('[data-a="conf-monta"]:not(:disabled)') || app.querySelector('h2'))?.focus({ preventScroll: true }); }
  else if (topo && outra) { app.innerHTML = ''; scrollTo(0, 0); }
  else if (topo) { app.innerHTML = ''; (h && document.getElementById(h) || document.body).scrollIntoView(); } };
addEventListener('hashchange', () => { rec?.cancela(); rec = null; cala(); desenha(1); });
addEventListener('storage', e => { if (e.key === 'pipa') { Object.assign(S, ler('pipa', {})); desenha(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && rota() === 'trilha') desenha(); });

/* compara o que foi ouvido com a frase: nota de 0 a 1 e quais palavras saíram certas */
const notaFala = (c, t, y) => { const d = limpa(prepara(c, t)); return Math.max(...formas(y).map(f => { const a = limpa(prepara(c, f)); return 1 - dist(a, d) / Math.max(a.length, d.length, 1); })); };
const partes = (c, x, dito, n) => { const d = prepara(c, dito), w = [...palavras(d), ...palavras(numeros(c, dito))], tudo = limpa(d); return x.s.split(' ').filter(b => limpa(b)).map(b => { const k = limpa(b); return [b, n > .97 || (junto(c) ? tudo.includes(k) || [...k].filter(z => tudo.includes(z)).length / [...k].length > .6 : w.some(z => z === k || (k.length > 3 && 1 - dist(z, k) / Math.max(z.length, k.length) >= .75)))]; }); };
const avalia = alt => { const c = lang(), e = L.ex[L.i], x = TX[c][e.n]; alt.sort((a, b) => notaFala(c, b, x) - notaFala(c, a, x)); const n = notaFala(c, alt[0], x);
  const outra = n < 1 && FAIXA.some((f, i) => i !== e.n && f === FAIXA[e.n] && notaFala(c, alt[0], TX[c][i]) > n), ok = !outra && n >= (junto(c) ? .5 : .65);
  e.tent = (e.tent || 0) + 1; e.dito = alt[0]; e.pct = Math.max(e.pct || 0, Math.round(n * 100)); e.quase = !outra && n >= .4; e.partes = partes(c, x, alt[0], n);
  if (ok) { responde(1, { fala: 1, mudo: 1, nota: e.viu && e.cego ? 'Na próxima, tente sem olhar.' : '', peso: e.cego && !e.viu ? 1 : 0 }); responda('certo' + (1 + e.tent % 3)); }
  else if (e.tent > 2) { responde(0, { fala: 1, neutro: 1, mudo: 1 }); responda('fim', c, e.n); }
  else { e.viu = 1; guardaL(); desenha(); $('#bmic')?.focus({ preventScroll: true }); $('.veredito')?.scrollIntoView({ block: 'center' }); responda(e.quase ? 'quase' : 'errado', c, e.n); } };
/* toque no microfone: abre a tela de escuta, mostra o que está entendendo e confere sozinho no fim */
let abreMic = '';
const ouveMic = () => { const c = lang(), e = at(); if (rec) { rec.para(); return; }
  if (micFora()) { abreMic = 'fora'; desenha(); $('.avmic')?.scrollIntoView({ block: 'nearest' }); return; }
  if (kid() && !S.micKids) { abreMic = 'kids'; desenha(); $('[data-a="mic-liga"]')?.focus(); return; }
  abreMic = ''; cala(); const lic = L, idx = L.i, vivo = () => L === lic && L.i === idx && !L.r && rota() === 'licao';
  escuta(c, t => { if ($('#parcial')) $('#parcial').textContent = t; }, alt => { if (vivo()) avalia(alt); },
  E => { if (!vivo()) return fechaEscuta(); if (E === 'no-speech' || E === 'hidden') aviso('Não ouvi nada. Toque no microfone e fale a frase bem perto.'); else if (E === 'network' || E === 'upstream_error' || E === 'rate_limited') aviso('O reconhecimento de voz falhou agora. Tente de novo.'); else if (micFora()) abreMic = 'fora'; else if (E !== 'dismissed' && E !== 'aborted') aviso('Toque no microfone mais uma vez.'); desenha(); $('#bmic')?.focus({ preventScroll: true }); $('.avmic')?.scrollIntoView({ block: 'nearest' }); });
  if (!rec) return;
  const d = document.createElement('dialog'), x = TX[c][e.n]; d.id = 'escuta'; d.setAttribute('aria-label', 'Estou ouvindo');
  d.innerHTML = `<p class="esc-t">Estou ouvindo. Fale agora</p>${e.cego && !e.viu ? `<p class="esc-f">${pt(c, e.n)}</p>` : `<p class="esc-f" lang="${c}">${x.t}</p>${rom(x.r)}`}<button class="esc-mic" data-a="mic" aria-label="Parar e conferir">${MIC}</button><p id="parcial" class="parcial" lang="${c}" aria-live="polite"></p><button class="volta" data-a="mic-cancela">Cancelar</button>`;
  d.addEventListener('cancel', ev => { ev.preventDefault(); A['mic-cancela'](); }); document.body.append(d); d.showModal(); };
const fechaEscuta = () => $('#escuta')?.remove();

const conferir = d => { const c = lang(), e = W().ex[W().i], r = confere(c, d, TX[c][e.n]); if (!r) return aviso('Escreva sua resposta primeiro.'); responde(r.ok, { nota: r.nota || (r.ok ? '' : 'Você escreveu “' + esc(d) + '”.'), dito: d, quase: r.quase, neutro: r.quase, perto: r.perto }); };
const at = () => W().ex[W().i];
const A = {
  oi: v => { if (v === J.fila[J.i] && !J.ouviu) { J.ouviu = 1; pintaJogo(0, $('#brinca').contains(document.activeElement) && '.ouvir'); } tocaBytes(() => pacote('oi', v)); },
  'am-poe': v => { FRASE.pos.push(+v); if (pintaFrase('#amostra .blocos .bl:not(:disabled)')) { toca([660, 880]); setTimeout(() => A['cresce-som'](10, 'en'), 450); } }, 'am-tira': v => { FRASE.pos.splice(v, 1); pintaFrase('#amostra .blocos .bl:not(:disabled)'); }, som: v => falar(lang(), v), lento: v => falar(lang(), v, 1), 'fala-txt': v => falar(lang(), exemplo(lang(), v)),
  'sem-ouvir': () => { const w = W(), e = at(), c = lang(); cala(); w.mudo = 1; w.ex[w.i] = { ...(e.k === 'pick' ? EX.pick(c, e.n) : e.k === 'monta' ? EX.monta(c, e.n) : EX.digita(c, e.n)), rep: e.rep }; if (w === L) guardaL(); else gravar('pipa-teste2', T); desenha(1); },
  voz: v => { const p = P(); if (L && !L.fim && L.tipo === 'voz' && L.vid === v) return ir('licao'); comeca(criaVoz(p, LES[v])); },
  'ini-lang': v => { R = { lang: v }; avanca(); }, 'ini-modo': v => { R = { modo: v }; avanca(); }, 'ini-nivel': v => { R = { nivel: +v }; avanca(); },
  modo: v => { R.modo = v; avanca(); }, lang: v => { R.lang = v; avanca(); }, nivel: v => { R.nivel = +v; avanca(); },
  meta: async v => { S.meta = +v; criaPerfil(); L = null; guardaL(); const p = P(); if (p.total) return ir('trilha'); try { await carrega(p.lang); } catch { return ir('trilha'); } const m = missao(p); A[m[0]](m[3]); },
  'passo-volta': () => { const t = ['modo', 'lang', 'nivel'][--R.passo]; delete R[t]; gravar('pipa-rascunho', R); desenha(1); },
  'nao-sei': () => respTeste(0), 'teste-ok': () => { R = { modo: T.modo, lang: T.lang, nivel: T.fim }; T = null; gravar('pipa-teste2', T); avanca(); },
  'teste-outro': () => { R = { modo: T.modo, lang: T.lang }; avanca(); }, 'teste-sair': () => { R = { modo: T.modo, lang: T.lang }; avanca(); },
  menu: () => { const on = $('header').classList.toggle('aberto'); $('.abre').setAttribute('aria-expanded', on); },
  comecar: () => ir('comecar'), progresso: async () => { codigo = P() ? await fazCodigo() : ''; ir('progresso'); },
  'copia-codigo': async () => { const t = $('#codigo'); try { await navigator.clipboard.writeText(codigo); aviso('Código copiado. Agora cole numa mensagem para você.'); } catch { t.focus(); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} aviso(ok ? 'Código copiado. Agora cole numa mensagem para você.' : 'O código está selecionado. Segure nele e toque em Copiar.'); } },
  traz: async () => { const t = $('#traz').value; if (!t.trim()) { $('#traz').focus(); return aviso('Cole o código primeiro.'); } const d = await leCodigo(t); if (!d) return aviso('Esse código não está completo. Copie de novo no outro aparelho e cole tudo.'); chegou = d; desenha(1); },
  'traz-ok': () => { Object.assign(S, chegou); chegou = null; L = null; guardaL(); salvar(); ir('trilha'); aviso('Progresso trazido. Bom estudo!'); }, 'traz-nao': () => { chegou = null; desenha(1); },
  adulto: () => ir('adulto'), 'mic-kids': () => { S.micKids = !S.micKids; salvar(); desenha(1); }, efeito: () => { S.efeito = !S.efeito; salvar(); desenha(); },
  troca: v => { S.cur = v; verMes = 0; R = { passo: 0 }; gravar('pipa-rascunho', R); salvar(); ir('trilha'); }, outro: () => { R = { passo: 0 }; gravar('pipa-rascunho', R); desenha(1); },
  ajustar: () => { R = { passo: 0, escolher: 1 }; gravar('pipa-rascunho', R); ir('comecar'); }, trilha: () => ir('trilha'), sair: () => ir('trilha'), 'de-novo': () => desenha(1), retoma: () => ir('licao'),
  licao: v => { const p = P(); if (L && !L.fim && L.id === v && L.tipo === 'licao' && !L.prova) return ir('licao'); const m = parada(p, v); comeca(m || criaLicao(p, LES[v], Math.min(2, p.fitas[v] || 0))); }, prova: v => comeca(criaLicao(P(), LES[v], 2, 1)),
  treino: v => comeca(criaTreino(P(), v)), revisao: () => comeca(criaRevisao(P())), conversa: v => comeca(criaConversa(P(), +v)), sons: v => comeca(criaSons(P(), +v)),
  refaz: () => { const c = P().lang, l = L; comeca(base(l.tipo, l.t, [...new Set(l.errados)].flatMap(n => [EX.pick(c, n), EX.monta(c, n)]), { id: l.prova ? undefined : l.id, fita: l.fita, cid: l.cid, g: l.g, ...(l.prova || l.tipo !== 'licao' ? { tipo: 'treino' } : {}) })); },
  palpite: v => { J.r = v; const ok = v === J.fila[J.i]; if (ok) J.certas++; pintaJogo(ok, '[data-a="palpite-segue"]'); },
  'palpite-segue': () => { J.i++; sorteia(); pintaJogo(0, J.fila[J.i] ? '.ouvir' : '#brinca .fala'); if (J.fila[J.i]) A.oi(J.fila[J.i]); },
  'jogo-de-novo': () => { novaRodada(); pintaJogo(0, '.ouvir'); },
  'cresce-lang': v => abreCresce(v).then(() => $(`[data-a="cresce-lang"][data-v="${v}"]`)?.focus({ preventScroll: true })),
  'cresce-som': (v, lg) => { const c = lg || (document.activeElement?.closest('#amostra') ? 'en' : cresceLang); carrega(c).then(() => falar(c, v)).catch(() => aviso('O áudio não carregou. Confira a internet e toque de novo.')); },
  parar: () => { const d = document.documentElement, on = !d.dataset.parado; if (on) d.dataset.parado = 1; else delete d.dataset.parado; const b = $('.para'); b.setAttribute('aria-pressed', on); },
  'jor-modo': v => { jModo = v; pintaJornada(`[data-a="jor-modo"][data-v="${v}"]`); }, 'jor-mes': v => { jMes = +v; pintaJornada(`[data-a="jor-mes"][data-v="${v}"]`); },
  'jor-vai': v => { const M = MES[jModo][v - 1]; if (P()) { if (P().modo !== jModo) return ir('comecar'); verMes = P().mes = M.n; P().nivel = M.nv; salvar(); return ir('trilha'); } R = { modo: jModo, nivel: M.nv, mes: M.n }; avanca(); },
  plano: v => { plano = +v; pintaPlanos(); $(`[data-a="plano"][data-v="${v}"]`).focus({ preventScroll: true }); },
  'curso-lang': v => { cursoLang = v; pintaCursos(); $(`[data-a="curso-lang"][data-v="${v}"]`).focus({ preventScroll: true }); },
  'ver-mes': v => { const p = P(); verMes = p.mes = +v; p.nivel = MES[p.modo][v - 1].nv; salvar(); desenha(); $(`[data-a="ver-mes"][data-v="${v}"]`)?.focus({ preventScroll: true }); }, exame: v => { const p = P(), M = MES[p.modo][v - 1]; if (L && !L.fim && L.tipo === 'exame' && L.mes === M.n) return ir('licao'); comeca(criaExame(p, M)); },
  subir: () => { verMes = P().mes = 0; P().nivel++; salvar(); desenha(1); }, descer: () => { verMes = P().mes = 0; P().nivel--; L = null; guardaL(); salvar(); ir('trilha'); }, rom: () => { S.rom = !S.rom; salvar(); desenha(); },
  visto: () => segue(), prox: () => segue(), pagina: () => { at().pg++; guardaL(); desenha(1); A.som(LES[at().id].i[at().pg]); }, 'livre-ok': () => { L.certos++; P().sk.falar = (P().sk.falar || 0) + 1; salvar(); segue(); },
  resp: v => { const e = at(), o = e.ops[v], c = e.k === 'lacuna' ? e.certa : e.k === 'perg' ? LES[e.id].q[1] : e.k === 'letra' ? e.x : e.n; responde(o === c ? 1 : 0, { v: o }); },
  'par-a': v => { const e = at(); e.sel = +v; e.mal = null; A.som(v); desenha(); },
  'par-b': v => { const e = at(); if (e.sel == null) return aviso('Toque primeiro numa palavra da esquerda.'); if (e.sel === +v) { e.ok.push(+v); e.sel = null; if (e.ok.length === e.ns.length) return responde(1, { nota: e.err ? '' : 'De primeira.' }); } else { e.err++; e.mal = [e.sel, +v]; e.sel = null; } guardaL(); desenha(); e.mal = null; },
  poe: v => { const e = at(); if (e.pos.includes(+v)) return; e.pos.push(+v); guardaL(); desenha(); }, tira: v => { at().pos.splice(v, 1); guardaL(); desenha(); },
  'conf-monta': () => { const e = at(), d = e.pos.map(i => e.w[i]).join(' '), x = TX[lang()][e.n], l = limpa(d); responde(e.w.map(limpa).join('') === l || formas(x).some(f => limpa(f) === l) ? 1 : 0); },
  'conf-dig': () => conferir($('#dig').value), ver: () => { at().viu = 1; guardaL(); desenha(); }, mic: ouveMic,
  'mic-liga': () => { S.micKids = true; salvar(); ouveMic(); }, 'mic-fecha': () => { abreMic = ''; desenha(); $('#bmic')?.focus(); },
  'mic-cancela': () => { rec?.cancela(); rec = null; desenha(); $('#bmic')?.focus({ preventScroll: true }); }, 'mic-de-novo': () => { recNegado = !Rec; ditNegado = false; abreMic = ''; ouveMic(); },
  copia: async () => { try { await navigator.clipboard.writeText(ENDERECO); aviso('Link copiado. Agora cole no Chrome.'); } catch { const s = getSelection(), f = document.createRange(); f.selectNodeContents($('#link')); s.removeAllRanges(); s.addRange(f); let ok = false; try { ok = document.execCommand('copy'); } catch {} aviso(ok ? 'Link copiado. Agora cole no Chrome.' : 'O link está selecionado. Segure nele e toque em Copiar.'); } },
  valeu: () => { const p = P(), e = at(); if (!L.r?.quase) return; cala(); if (!e.rep) { L.pri++; L.errados.pop(); const antes = L.ex.length; L.ex = L.ex.filter((x, i) => i <= L.i || !x.rep || x.org !== L.tot); L.reps -= antes - L.ex.length; }
    L.erros--; L.certos++; L.seguidos = 0; p.sk[e.s] = (p.sk[e.s] || 0) + 1; memoria(p, e, 1, 0); salvar(); segue(); },
  'fala-ok': () => responde(1, { peso: 0 }),
  'fala-pula': () => { rec?.cancela(); rec = null; const e = at(); L.ex[L.i] = { ...EX.monta(lang(), e.n), cv: e.cv, rep: e.rep }; guardaL(); desenha(1); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.tagName === 'A') e.preventDefault(); const a = b.dataset.a;
  if (a.startsWith('ini-') && P()?.modo === 'k') { ir('adulto'); return; }
  A[a](b.dataset.v); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.laco')) { e.preventDefault(); A.oi(e.target.dataset.v); } });
document.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || !/^[1-4]$/.test(e.key) || /INPUT|TEXTAREA/.test(e.target.tagName) || !['licao', 'teste'].includes(rota())) return; app.querySelectorAll('[data-a="resp"]:not(:disabled)')[e.key - 1]?.click(); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'fdig') A['conf-dig'](); });
document.addEventListener('input', e => { if (['dig', 'livre'].includes(e.target.id)) { at().txt = e.target.value; if (rota() === 'licao') guardaL(); } });
if (P() && location.hash.length < 2) history.replaceState(null, '', '#trilha');
if (rota() === 'progresso' && P()) fazCodigo().then(c => { codigo = c; desenha(1); }); else desenha(location.hash.length > 1);
}
