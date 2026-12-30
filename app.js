/* Gerado por node monta.js. Edite os arquivos de fonte/, não este. */
{
const AMOSTRA = {"en":{"10":["A coffee, please",""],"49":["What time does the next bus leave?",""],"245":["I think we've reached a fair deal for both of us.",""]},"zh":{"10":["请给我一杯咖啡","qǐng gěi wǒ yìbēi kāfēi"],"49":["下一班公交车几点开？","xià yìbān gōngjiāochē jǐdiǎn kāi?"],"245":["我觉得我们达成了对双方都公平的协议。","wǒ juéde wǒmen dáchéng le duì shuāngfāng dōu gōngpíng de xiéyì"]},"ko":{"10":["커피 한 잔 주세요","keopi han jan juseyo"],"49":["다음 버스는 몇 시에 출발해요?","daeum beoseuneun myeot sie chulbalhaeyo?"],"245":["서로에게 공정한 합의를 한 것 같아요.","seoroege gongjeonghan habuireul han geot gatayo"]},"fr":{"10":["Un café, s'il vous plaît",""],"49":["À quelle heure part le prochain bus ?",""],"245":["Je crois que nous avons trouvé un accord juste pour tous les deux.",""]},"ja":{"10":["コーヒーをください","kōhī o kudasai"],"49":["次のバスは何時に出ますか？","tsugi no basu wa nanji ni demasu ka?"],"245":["お互いにとって公平な条件でまとまったと思います。","otagai ni totte kōhei na jōken de matomatta to omoimasu"]},"es":{"10":["Un café, por favor",""],"49":["¿A qué hora sale el próximo autobús?",""],"245":["Creo que llegamos a un acuerdo justo para los dos.",""]}};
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
}
