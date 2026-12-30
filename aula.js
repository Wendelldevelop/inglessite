/* A aula da abertura: uma lição curta que roda sozinha dentro do celular. Quem quiser, toca e faz.
   As frases são da lição "Pedir no café" e têm o mesmo número do curso, usado para achar o áudio. */
(() => {
  const raiz = document.querySelector('#aula'); if (!raiz) return;
  const q = s => raiz.querySelector(s);
  const PT = { 10: 'Um café, por favor', 12: 'Quanto custa?', 13: 'A conta, por favor' }, OUVE = 12, MONTA = 10, FALA = 13, OPS = [13, 12, 10];
  /* [palavras, pronúncia]. t = palavra marcada para treinar. junto = escrita sem espaço */
  const LG = {
    en: { t: 1, 10: ['A coffee, please'], 12: ['How much is it?'], 13: ['The check, please'] },
    es: { t: 1, 10: ['Un café, por favor'], 12: ['¿Cuánto cuesta?'], 13: ['La cuenta, por favor'] },
    fr: { t: 0, 10: ["Un café, s'il vous plaît"], 12: ['Combien ça coûte\u00a0?'], 13: ["L'addition, s'il vous plaît"] },
    ja: { t: 0, junto: 1, 10: ['コーヒー を ください', 'kōhī o kudasai'], 12: ['いくら です か？', 'ikura desu ka?'], 13: ['お会計 を お願い します', 'okaikei o onegai shimasu'] },
    ko: { t: 0, 10: ['커피 한 잔 주세요', 'keopi han jan juseyo'], 12: ['얼마예요?', 'eolmayeyo?'], 13: ['계산해 주세요', 'gyesanhae juseyo'] },
    zh: { t: 0, junto: 1, 10: ['请 给 我 一杯 咖啡', 'qǐng gěi wǒ yìbēi kāfēi'], 12: ['多少 钱？', 'duōshao qián?'], 13: ['买单， 谢谢', 'mǎidān, xièxie'] }
  };
  const PASSOS = [['Ouvir', 'Toque, ouça a frase e escolha o que ela quer dizer.'], ['Montar', 'As palavras vêm fora de ordem. Ponha cada uma no lugar.'], ['Falar', 'Aperte o microfone e fale. O site escreve o que entendeu.'], ['Corrigir', 'Cada palavra aparece como certa ou para treinar.'], ['Guardar', 'As frases voltam amanhã, para você lembrar.']];
  const SOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="M16 9q3 3 0 6M19 6q6 6 0 12"/></svg>';
  const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11q0 7 7 7t7-7M12 18v3"/></svg>';
  const PIPA = '<svg class="au-pipa" viewBox="0 0 240 150" aria-hidden="true"><path d="M158 92C120 128 104 84 72 104S30 128 4 108" fill="none" stroke="currentColor" stroke-width="2.5"/><g transform="translate(178 60) rotate(16) scale(.46)"><path d="M0-110 88-14 0 118-88-14Z" fill="#ff3f86"/><path d="M0-110 88-14H-88Z" fill="#ffd12e"/><path d="M0-110 88-14 0 118Z" fill="#121b45" opacity=".12"/><path d="M0-62 38-14 0 40-38-14Z" fill="#fff"/></g><g class="au-laco" transform="translate(138 105) rotate(-14) scale(.42)"><path d="M0 0C-12-22-40-24-38-2-38 20-12 20 0 0ZM0 0C12-22 40-24 38-2 38 20 12 20 0 0Z" fill="#ffd12e"/></g></svg>';
  const calmo = matchMedia('(prefers-reduced-motion:reduce)');
  /* c = idioma, p = passo, s = momento, r = resposta, pos = blocos postos, auto = roda sozinha, vendo = está na tela */
  const D = { c: 'en', p: 0, s: 0, r: null, pos: [], auto: false, vendo: false, comecou: false };
  let tm = 0;

  const frase = n => LG[D.c][n], junta = s => LG[D.c].junto ? s.replace(/ /g, '') : s, partes = n => frase(n)[0].split(' ');
  const blocos = () => partes(MONTA).map(w => w.replace(/[.,?!。、，？！¿¡]/g, ''));
  const banco = () => { const m = blocos().length, t = [...Array(m).keys()]; return [...t.map(i => (i * 2 + 1) % (m | 1)).filter(i => i < m), ...t].filter((x, i, a) => a.indexOf(x) === i); };
  const certaMonta = () => D.pos.every((x, i) => blocos()[x] === blocos()[i]), cheia = () => D.pos.length === blocos().length;
  /* cada tela devolve [céu, chão], como nas lições de verdade: em cima a frase, embaixo a resposta */
  const alvo = n => `<p class="au-alvo" lang="${D.c}">${junta(frase(n)[0])}</p>${frase(n)[1] ? `<p class="au-rom">${frase(n)[1]}</p>` : ''}`;
  const ouvir = (n, cl = '') => `<button type="button" class="au-bt ${cl}" data-au="som" data-v="${n}">${SOM}Ouvir</button>`;
  const fb = (ok, t, x) => `<div class="au-fb ${ok ? 'bem' : 'mal'}"><p><b>${t}</b>${x}</p><button type="button" class="au-bt vai" data-au="segue">Continuar</button></div>`;
  const marca = todas => `<p class="au-marca" lang="${D.c}">${partes(FALA).map((w, i) => { const ok = todas || i !== LG[D.c].t; return `<span class="${ok ? 's' : 't'}">${w}<span class="so-leitor" lang="pt-BR">${ok ? ' (certa)' : ' (treinar)'}</span></span>`; }).join(LG[D.c].junto ? '' : ' ')}</p>`;
  const nomeDo = () => IDIOMAS[D.c].nome.toLowerCase();

  const TELAS = [
    () => [`<p class="au-en">Ouça. O que quer dizer?</p>${ouvir(OUVE, 'grande' + (D.s === 1 ? ' toca' : ''))}`, `<div class="au-ops">${OPS.map(n => `<button type="button" class="au-op ${D.r == null ? '' : n === OUVE ? 'certo' : n === D.r ? 'erro' : ''}" data-au="op" data-v="${n}" ${D.r == null ? '' : 'disabled'}>${PT[n]}</button>`).join('')}</div>`
      + (D.r == null ? '' : D.r === OUVE ? fb(1, 'Você entendeu de ouvido.', `<span lang="${D.c}">${junta(frase(OUVE)[0])}</span>`) : fb(0, 'Ainda não. Já já ela volta, com mais ajuda.', `<span lang="${D.c}">${junta(frase(OUVE)[0])}</span> quer dizer “${PT[OUVE]}”`))],
    () => { const w = blocos(), r = (frase(MONTA)[1] || '').split(' '), bl = i => w[i] + (r.length === w.length ? `<small>${r[i]}</small>` : ''), foi = cheia() && certaMonta();
      return [`<p class="au-en">Monte a frase</p><p class="au-alvo">${PT[MONTA]}</p>`, `<div class="au-linha" role="group" aria-label="Sua frase" lang="${D.c}">${D.pos.map((b, i) => `<button type="button" class="au-bl" data-au="tira" data-v="${i}" ${foi ? 'disabled' : ''}>${bl(b)}</button>`).join('')}</div>`
        + (foi ? fb(1, 'Tudo no lugar.', `<span lang="${D.c}">${junta(frase(MONTA)[0])}</span>`) : `<div class="au-blocos" role="group" aria-label="Palavras para usar" lang="${D.c}">${banco().map(i => `<button type="button" class="au-bl" data-au="poe" data-v="${i}" ${D.pos.includes(i) ? 'disabled' : ''}>${bl(i)}</button>`).join('')}</div>${cheia() ? '<p class="au-nota" role="status">Quase. Toque numa palavra para tirar e tente outra ordem.</p>' : ''}`)]; },
    () => D.s ? ['', `<div class="au-ouve"><p class="au-en">Estou ouvindo. Fale agora</p><div>${alvo(FALA)}</div><span class="au-onda">${MIC}</span><p class="au-parcial" lang="${D.c}">${partes(FALA).slice(0, D.s - 1).join(LG[D.c].junto ? '' : ' ')}</p></div>`]
      : [`<p class="au-en">Ouça e fale em voz alta</p>${alvo(FALA)}<p class="au-pt">${PT[FALA]}</p><div class="au-som">${ouvir(FALA)}</div>`, `<button type="button" class="au-mic" data-au="mic"><i>${MIC}</i><span>Toque e fale</span></button><p class="au-nota">Aqui é demonstração, então o microfone não liga. No curso, ele só liga quando você toca.</p>`],
    () => [`<p class="au-en">Ouça e fale em voz alta</p>${alvo(FALA)}<p class="au-pt">${PT[FALA]}</p>`, D.s ? `${marca(1)}<p class="au-nota">Exemplo de resultado. Na segunda tentativa, a frase inteira saiu certa.</p>${fb(1, 'Deu para entender você.', PT[FALA])}`
      : `<p class="au-vd">Quase</p>${marca(0)}<p class="au-nota">Exemplo de resultado. ${partes(FALA).length > 2 ? `${partes(FALA).length - 1} palavras certas` : '1 palavra certa'}, 1 para treinar. Tentativa 1 de 3.</p><button type="button" class="au-mic" data-au="mic2"><i>${MIC}</i><span>Toque e fale de novo</span></button>`],
    () => [`${PIPA}<p class="au-alvo">Fita nova na sua pipa</p>`, `<ul class="au-lista">${[OUVE, MONTA, FALA].map(n => `<li><button type="button" data-au="som" data-v="${n}" aria-label="Ouvir: ${PT[n]}">${SOM}</button><span><b lang="${D.c}">${junta(frase(n)[0])}</b><small>${PT[n]}</small></span></li>`).join('')}</ul><p class="au-nota">Elas voltam amanhã.</p><a class="au-bt vai" href="#comecar" data-a="ini-lang" data-v="${D.c}">Fazer a primeira de ${nomeDo()}</a>`]
  ];

  const pinta = foco => {
    const at = document.activeElement, em = raiz.contains(at) && at.dataset.au ? [at.dataset.au, at.dataset.v] : null, mexeu = D.s || D.r != null || D.pos.length;
    const [ceu, chao] = TELAS[D.p]();
    q('.au-tela').innerHTML = `<div class="au-prog" aria-hidden="true"><i style="transform:scaleX(${Math.min(1, (D.p + (mexeu ? .6 : .15)) / 4.15)})"></i></div><div class="au-ceu">${ceu}</div><div class="au-chao">${chao}</div>`;
    raiz.querySelectorAll('.au-passos button').forEach((b, i) => { if (i === D.p) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); b.classList.toggle('foi', i <= D.p); });
    q('.au-diz').textContent = PASSOS[D.p][1];
    q('[data-au="roda"]').textContent = D.auto ? 'Pausar' : D.p === 4 ? 'Ver de novo' : 'Deixar rodar';
    /* leitor de tela só ouve o resultado quando é a pessoa que está mexendo */
    if (!D.auto) q('.au-diga').textContent = (q('.au-vd') || q('.au-fb b'))?.textContent || '';
    const f = foco ? q(foco) : em && !raiz.contains(at) ? q(`.au-tela [data-au="${em[0]}"][data-v="${em[1]}"]:not(:disabled)`) || q('.au-tela button:not(:disabled),.au-tela a') : null;
    f?.focus({ preventScroll: true });
  };

  /* o que acontece em seguida: [espera, ação]. Sem auto, só o microfone segue sozinho, porque a pessoa tocou nele */
  const vai = (p, s = 0) => { D.p = p; D.s = s; D.r = null; D.pos = []; };
  const proximo = () => {
    if (D.p === 2 && D.s) return D.s <= partes(FALA).length ? [D.s === 1 ? 900 : 480, () => D.s++] : [700, () => vai(3)];
    if (!D.auto) return null;
    if (D.p === 0) return D.r != null ? [2000, () => vai(1)] : D.s ? [1600, () => { D.r = OUVE; }] : [1100, () => { D.s = 1; }];
    if (D.p === 1) return cheia() ? certaMonta() ? [2000, () => vai(2)] : [900, () => { D.pos = []; }] : [D.pos.length ? 700 : 1300, () => { D.pos.push([...Array(blocos().length).keys()].find(i => !D.pos.includes(i))); }];
    if (D.p === 2) return [1900, () => { D.s = 1; }];
    if (D.p === 3) return D.s ? [2000, () => { vai(4); D.auto = false; }] : [2900, () => { D.s = 1; }];
    return null;
  };
  const agenda = () => { clearTimeout(tm); if (!D.vendo || document.hidden) return; const x = proximo(); if (x) tm = setTimeout(() => { x[1](); pinta(); agenda(); }, x[0]); };
  const F = {
    passo: v => { vai(+v); pinta(); },
    som: v => { window.somDaPagina(+v, D.c); q('[data-au="roda"]').textContent = D.p === 4 ? 'Ver de novo' : 'Deixar rodar'; },
    op: v => { D.r = +v; pinta('.au-fb .au-bt'); },
    poe: v => { D.pos.push(+v); pinta(cheia() && certaMonta() ? '.au-fb .au-bt' : '.au-blocos .au-bl:not(:disabled)'); },
    tira: v => { D.pos.splice(+v, 1); pinta('.au-blocos .au-bl:not(:disabled)'); },
    mic: () => { D.s = 1; pinta(); },
    mic2: () => { D.s = 1; pinta('.au-fb .au-bt'); },
    segue: () => { vai(Math.min(4, D.p + 1)); pinta('.au-tela button:not(:disabled),.au-tela a'); }
  };
  raiz.addEventListener('click', e => { const b = e.target.closest('[data-au]'); if (!b) return; const a = b.dataset.au;
    if (a === 'roda') { if (D.auto) D.auto = false; else { if (D.p === 4) vai(0); if (D.p === 1 && cheia() && !certaMonta()) D.pos = []; D.auto = true; } pinta(); }
    else { D.auto = false; F[a](b.dataset.v); }
    agenda(); });
  window.aulaIdioma = c => { D.c = c; vai(0); D.auto = !calmo.matches; pinta(); agenda(); };

  raiz.innerHTML = `<ol class="au-passos">${PASSOS.map(([t], i) => `<li><button type="button" data-au="passo" data-v="${i}">${t}<i></i></button></li>`).join('')}</ol><div class="au-tela" role="group" aria-label="Tela da lição, em demonstração"></div><div class="au-pe"><p class="au-diz"></p><button type="button" data-au="roda"></button><p class="so-leitor au-diga" role="status"></p></div>`;
  D.c = document.querySelector('[data-a="pag-lang"][aria-pressed="true"]')?.dataset.v || 'en';
  /* quem chega na tela pelo teclado não pode ter a tela trocada debaixo dos dedos */
  q('.au-tela').addEventListener('focusin', e => { if (D.auto && e.target.matches(':focus-visible')) { D.auto = false; pinta(); agenda(); } });
  pinta();
  new IntersectionObserver(([e]) => { D.vendo = e.isIntersecting; if (D.vendo && !D.comecou) { D.comecou = true; D.auto = !calmo.matches; pinta(); } agenda(); }, { threshold: .3 }).observe(q('.au-tela'));
  document.addEventListener('visibilitychange', agenda);
})();
