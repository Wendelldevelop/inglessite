/* O motor do curso: conteúdo, memória, som, microfone, correção das respostas, criação dos exercícios e desenhos.
   Ordem dos arquivos: conteudo, curso2, curso3, curso4, cursos, motor, casa (página inicial), telas (o curso por dentro), navega (toques e troca de tela) e aula (demonstração).
   O monta.js junta motor, casa, telas e navega no app.js. */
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
/* marca só o botão da frase que está tocando */
let tocandoId = null;
const pinta = on => document.querySelectorAll('[data-a="som"],[data-a="fala-txt"]').forEach(b => b.classList.toggle('tocando', on && tocandoId === (b.dataset.a === 'som' ? b.dataset.v : exemplo(lang(), b.dataset.v))));
const bota = (src, lento) => { tocador.src = src; tocador.preservesPitch = true; tocador.defaultPlaybackRate = tocador.playbackRate = lento ? .65 : 1; return tocador.play(); };
tocador.onplaying = () => { liberado = true; if (tocador.src !== MUDO) pinta(true); }; tocador.onpause = tocador.onended = () => pinta(false);
/* id = número da frase, ou "x" + número do exemplo de som. auto = tocou sozinho, sem toque da pessoa. Devolve true quando o som começa */
const falar = async (c, id, lento, auto) => { calaMic(); const eu = ++pedido, a = AUDIO[c]?.[id]; if (!a) return; tocador.pause(); tocandoId = String(id); const lerdo = setTimeout(() => { if (eu === pedido) aviso('Carregando o áudio…'); }, 500);
  try { const b = await pacote(c, a[0]); clearTimeout(lerdo); if ($('#aviso').textContent === 'Carregando o áudio…') aviso(''); if (eu !== pedido) return; if (urlSom) URL.revokeObjectURL(urlSom); urlSom = URL.createObjectURL(new Blob([b.slice(a[1], a[1] + a[2])], { type: 'audio/mpeg' })); await bota(urlSom, lento); return true; }
  catch (e) { clearTimeout(lerdo); if (eu !== pedido || auto || e?.name === 'AbortError') return; aviso('O áudio não carregou. Confira a internet e toque em Ouvir de novo.'); } };
const tocaBytes = async f => { const eu = ++pedido; tocandoId = null; try { const b = await f(); if (eu !== pedido) return; if (urlSom) URL.revokeObjectURL(urlSom); urlSom = URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })); await bota(urlSom); } catch (e) { if (eu === pedido && e?.name !== 'AbortError') aviso('O áudio não carregou. Confira a internet e toque de novo.'); } };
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
  /* ate = última letra já mostrada: as opções não trazem letra que a pessoa ainda não viu */
  letra: (c, g, x, inv, ate = 99) => ({ k: 'letra', s: 'ler', g, x, inv, ops: mix([x, ...mix(SONS[c][g].i.map((_, i) => i).filter(i => i !== x && i <= ate)).slice(0, 3)]) })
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
const criaSons = (p, g) => { const c = p.lang, i = SONS[c][g].i, e = []; i.forEach((_, x) => { e.push(EX.som(c, g, x)); if (x % 2) e.push(EX.letra(c, g, x, 0, x), EX.letra(c, g, x - 1, 1, x)); }); mix(i.map((_, x) => x)).slice(0, 4).forEach((x, z) => e.push(EX.letra(c, g, x, z % 2))); return base('sons', SONS[c][g].t, e, { g }); };

/* ---------- desenho da pipa ---------- */
const CORES = ['#ffd12e', '#ff3f86', '#ffffff', '#5fe0c0', '#ff8a3d', '#a9c1ff'];
const laco = (x, y, cor, r = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${r})"><g ${extra}><ellipse rx="44" ry="30" fill="none" pointer-events="all"/><path d="M0 0C-12-22-40-24-38-2-38 20-12 20 0 0ZM0 0C12-22 40-24 38-2 38 20 12 20 0 0Z" fill="${cor}" class="lp"/><path d="M0 0C-12 6-28 8-37 3-34 20-12 20 0 0ZM0 0C12 6 28 8 37 3 34 20 12 20 0 0Z" fill="#121b45" opacity=".16"/><circle r="6" fill="#121b45" opacity=".55"/></g></g>`;
const TONS = [['#ffd12e', '#ff3f86'], ['#5fe0c0', '#ffd12e'], ['#ff8a3d', '#ffd12e'], ['#ff3f86', '#a9c1ff'], ['#a9c1ff', '#5fe0c0'], ['#ffd12e', '#5fe0c0'], ['#ff3f86', '#ffd12e']];
const corpo = (x, y, r, g = 14, [topo, base] = TONS[0]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${r})"><path d="M0-110 88-14 0 118-88-14Z" fill="${base}" class="lp"/><path d="M0-110 88-14H-88Z" fill="${topo}"/><path d="M0-110 88-14 0 118Z" fill="#121b45" opacity=".12"/><path d="M0-110V118M-88-14H88" stroke="#121b45" stroke-width="3" opacity=".5"/><path d="M0-62 38-14 0 40-38-14Z" fill="#fff"/><path d="M0-62 38-14 0 40Z" fill="#dfe6ff"/></g>`;
const rabiola = n => n ? (n - 1) / 14 | 0 : 0;
/* perto: corta a parte vazia da linha, para a pipa aparecer maior na vitória */
const minhaPipa = (n, nova, perto) => { const z = rabiola(n), m = n ? (n - 1) % 14 + 1 : 0, pts = []; for (let i = 0; i < 14; i++) pts.push([418 - i * 27, 158 + Math.sin(i * .75) * 34 + i * 2]);
  const x0 = perto ? Math.max(0, 350 - m * 27) : 0;
  return `<svg viewBox="${x0} 0 ${560 - x0} 262" role="img" aria-label="Sua pipa com ${n} ${n === 1 ? 'fita' : 'fitas'}"><path d="M452 128 ${pts.map(p => 'L' + p.map(v => v.toFixed(1))).join('')}" fill="none" stroke="var(--fio,currentColor)" stroke-width="2.5" stroke-linejoin="round"/>${corpo(474, 92, .74, 14, z ? TONS[z % 7].slice().reverse() : TONS[0])}${pts.slice(0, m).map((p, i) => laco(p[0].toFixed(1), p[1].toFixed(1), CORES[(i + z) % 6] === '#ffffff' && P()?.modo === 'k' ? '#1f4fe0' : CORES[(i + z) % 6], .46, nova && i === m - 1 ? 'class="nova"' : '')).join('')}</svg>`; };
const fitinha = on => `<svg viewBox="-42 -26 84 50" aria-hidden="true"><path d="M0 0C-12-22-40-24-38-2-38 20-12 20 0 0ZM0 0C12-22 40-24 38-2 38 20 12 20 0 0Z" fill="${on ? 'var(--rosa)' : 'none'}" stroke="${on ? 'none' : 'var(--mut)'}" stroke-width="4"/></svg>`;
const SOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="M16 9q3 3 0 6M19 6q6 6 0 12"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11q0 7 7 7t7-7M12 18v3"/></svg>';
/* selo do mês: uma pipa com o número */
const selo = (n, on) => { const [a, b] = on ? TONS[n - 1] : ['var(--soft)', 'var(--soft)']; return `<svg class="selom" viewBox="-60 -76 120 152" aria-hidden="true"><path d="M0-70 54-10 0 70-54-10Z" fill="${a}" stroke="${on ? '#121b45' : 'var(--bor)'}" stroke-width="4" stroke-linejoin="round"/><path d="M0-70 54-10H-54Z" fill="${b}" stroke="${on ? '#121b45' : 'var(--bor)'}" stroke-width="4" stroke-linejoin="round"/><circle cy="-6" r="24" fill="${on ? '#fff' : 'var(--bg)'}"/><text y="4" text-anchor="middle" font-size="30" font-weight="800" font-family="Gabarito,sans-serif" fill="${on ? '#121b45' : 'var(--ink)'}">${n}</text></svg>`; };
const MARCA = '<svg viewBox="0 0 30 36" aria-hidden="true"><path d="M15 1 28 14 15 30 2 14Z" fill="#ff3f86" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M15 1 28 14H2Z" fill="#ffd12e"/><path d="M15 30q5 2 1 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const ico = (d, g = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICN = {
  hoje: ico('<path d="M12 2.5 19 10l-7 9-7-9Z"/><path d="M5 10h14M12 2.5V19q3 1 1 3"/>'),
  treinar: ico('<path d="M7 7v10M3.5 9.5v5M17 7v10M20.5 9.5v5M7 12h10"/>'),
  frases: ico('<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2Z"/><path d="M9 9h6M9 13h4"/>'),
  progresso: ico('<path d="M5 20v-7M12 20V4M19 20V9"/>', 3),
  ajustes: ico('<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>'),
  ouvir: ico('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="2" fill="currentColor"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="2" fill="currentColor"/>'),
  ler: ico('<path d="M12 7C10 5.5 7 5 3.5 5v13c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2V5C17 5 14 5.5 12 7Zm0 0v13"/>'),
  falar: MIC,
  escrever: ico('<path d="m4 20 1-4.5L16.2 4.3a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19ZM14 6.5l3.5 3.5"/>'),
  conversa: ico('<path d="M4 4.5h16v11.5h-8.5L7 20v-4H4Z"/><path d="M8.5 9h7M8.5 12h4"/>'),
  volta: ico('<path d="m14.5 5-7 7 7 7"/>', 2.8),
  desce: ico('<path d="m6 9.5 6 6 6-6"/>', 2.8),
  certo: ico('<path d="m5 12.5 4.8 4.8L19.5 7"/>', 3.4),
  erro: ico('<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>', 3.4),
  quase: ico('<path d="M4.5 13.5q3.7-5.5 7.5-1.5t7.5-1.5"/>', 3.4),
  fecha: ico('<path d="m6 6 12 12M18 6 6 18"/>', 2.8),
  revisar: ico('<path d="M4.5 12a7.5 7.5 0 0 1 13-5.2L20 9M20 4v5h-5M19.5 12a7.5 7.5 0 0 1-13 5.2L4 15M4 20v-5h5"/>'),
  toca: ico('<path d="M8 5.5v13l11-6.5Z" fill="currentColor"/>'),
  pausa: ico('<path d="M8.5 6v12M15.5 6v12"/>', 3.6),
  pula: ico('<path d="M6 6v12l9-6Z" fill="currentColor"/><path d="M18.5 6v12"/>'),
  busca: ico('<circle cx="10.5" cy="10.5" r="6"/><path d="m15.5 15.5 4.5 4.5"/>', 2.6),
  dica: ico('<path d="M9 17.5c0-2.5-3-3.5-3-7.5a6 6 0 0 1 12 0c0 4-3 5-3 7.5ZM9.5 21h5"/>'),
  agenda: ico('<rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M4 10.5h16M8.5 3v4M15.5 3v4"/>')
};

const maiuscula = s => s[0].toUpperCase() + s.slice(1);
const plural = (n, um, mais) => `${n} ${n === 1 ? um : mais}`;
const minus = c => IDIOMAS[c].nome.toLowerCase();
const LISTA = ['en', 'es', 'fr', 'ja', 'ko', 'zh'];   // ordem dos idiomas em todas as telas
const calmo = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- plano de estudo: o que vem agora ---------- */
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
const firme = (p, l) => (p.fitas[l.id] || 0) > 2 && l.i.filter(n => p.srs[n]?.b >= 2).length >= l.i.length * .8;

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

/* ---------- nota da fala ---------- */
/* compara o que foi ouvido com a frase: nota de 0 a 1 e quais palavras saíram certas */
const notaFala = (c, t, y) => { const d = limpa(prepara(c, t)); return Math.max(...formas(y).map(f => { const a = limpa(prepara(c, f)); return 1 - dist(a, d) / Math.max(a.length, d.length, 1); })); };
const partes = (c, x, dito, n) => { const d = prepara(c, dito), w = [...palavras(d), ...palavras(numeros(c, dito))], tudo = limpa(d); return x.s.split(' ').filter(b => limpa(b)).map(b => { const k = limpa(b); return [b, n > .97 || (junto(c) ? tudo.includes(k) || [...k].filter(z => tudo.includes(z)).length / [...k].length > .6 : w.some(z => z === k || (k.length > 3 && 1 - dist(z, k) / Math.max(z.length, k.length) >= .75)))]; }); };
