// Monta as cartas seguindo esquema.csv (todas as medidas em milímetros).
// Depende de dados.js (CARTAS e IMAGENS), gerado por gerar_cartas.py.
(async function () {
  'use strict';

  const FAMILIA = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
  const MMPX = 96 / 25.4; // só para medir texto no canvas; a escala real vem de --mm
  const FOLGA = 0.985;    // margem de segurança nas medidas de largura
  const FOLGA_LINHA = 1.2; // respiro (mm) entre o conteúdo de div71… e o texto ao lado
  const MIN_LIVRE = 9;     // largura mínima (mm) para o texto usar uma faixa ao lado de algo
  const CTX_PAD_E = 0.5;   // recuo à esquerda do contexto (afasta do canto arredondado)
  const TEXT_PAD = 0.5;    // recuo lateral do text e das linhas div71… (não encostar na borda interna)
  const SUP_ESCALA = 0.5;  // superscript-: altura do ícone pequeno = metade da altura do ícone de baixo
  const SUP_SOBE = 0.08;   // quanto o ícone pequeno passa da borda de cima do ícone (fração da altura do ícone)
  const SUP_SOBE_CAIXA = 0.04; // idem dentro da caixa azul de action/action2 (não pode passar da borda da caixa)

  // Espaço inseparável (nbsp) em title, text e context: escreva ~ (ou &nbsp;) no cartas.csv.
  // Ex.: "Gasta 5~M₡" nunca quebra a linha entre o 5 e o M₡.
  const TERMO_NBSP = /~|&nbsp;/g;
  const nb = (s) => s.replace(TERMO_NBSP, ' ');
  // divide só nos espaços comuns: \s também pega o nbsp e desfaria o efeito
  const palavrasDe = (s) => s.split(/[ \t\r\n]+/).filter(Boolean).map(nb);

  // ---------- medidas do esquema ----------
  const CEL = 7.3;
  const X0 = 2.45, Y0 = 2.45, LI = 51.1, AI = 82.1;
  const XF = X0 + LI, YF = Y0 + AI;           // canto inferior direito da borda interna
  const CARTA_L = 56, CARTA_A = 87;
  const COLUNAS_DIV = { div12: 9.75, div13: 17.05, div14: 24.35, div15: 31.65, div16: 38.95, div17: 46.25 };
  const REQ = { x: 9.75, l: 21.9 };
  const LINHAS = ['div71', 'div81', 'div91', 'diva1', 'divb1'];
  const Y_ACAO = 9.75, Y_ACAO2 = 17.05;
  const Y_TITULO = 9.75, Y_ARTE = 17.05, A_ARTE = 29.2, Y_BASE = 46.25;
  const VP = { x: 38.95, y: 69.95, a: 14.6 };
  const EXP = { x: 49.9, y: 69.95, t: 3.65 };
  const ID_A = 2.7;

  const TIPOS = { 'type-automated': 't-automatica', 'type-activa': 't-ativa', 'type-event': 't-evento' };
  const SUFIXOS = { 'par-oxygen': '%', 'par-venus': '%', 'par-temperature': '°C' };
  const COLUNAS_TOKEN = ['requisites', 'div12', 'div13', 'div14', 'div15', 'div16', 'div17', 'action', 'action2',
    'div71', 'div81', 'div91', 'diva1', 'divb1', 'vp', 'expansion'];

  // ---------- tokens ----------
  // nome do arquivo de imagem de um token: tira os prefixos superscript- e any-
  const nomeBase = (t) => t.replace(/^(?:superscript-)?(?:any-)?/, '');
  const pareceIcone = (t) => /^(rec|prod|tag|tile|par|g|exp)-[a-z0-9-]+$/.test(nomeBase(t));

  function tokenizar(s) {
    const saida = [];
    for (const p of s.trim().split(/\s+/)) {
      if (!p) continue;
      for (const q of p.split(/(\/|\*)/)) if (q) saida.push(q);
    }
    return saida;
  }

  // ---------- pré-carga das imagens (precisamos das proporções) ----------
  const ASP = {}; // caminho -> largura/altura
  function carregar(src) {
    return new Promise((ok) => {
      const im = new Image();
      im.onload = () => { ASP[src] = im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : 1; ok(); };
      im.onerror = () => ok();
      im.src = src;
    });
  }
  const precisadas = new Set([IMAGENS['g-mars']]);
  for (const c of CARTAS) {
    for (const col of COLUNAS_TOKEN) {
      if (!c[col]) continue;
      for (const t of tokenizar(c[col])) if (pareceIcone(t) && IMAGENS[nomeBase(t)]) precisadas.add(IMAGENS[nomeBase(t)]);
    }
    if (BANNERS[c.id]) precisadas.add(BANNERS[c.id]);
  }
  await Promise.all([...precisadas].filter(Boolean).map(carregar));
  if (document.fonts && document.fonts.ready) await document.fonts.ready;

  const semImagem = new Set();
  const srcDe = (t) => {
    if (!pareceIcone(t)) return null;
    const src = IMAGENS[nomeBase(t)];
    if (src && ASP[src]) return src;
    if (!nomeBase(t).startsWith('exp-standard')) semImagem.add(nomeBase(t));
    return null;
  };

  // ---------- medição de texto ----------
  const canvas = document.createElement('canvas').getContext('2d');
  function larg(txt, fs, italico) {
    canvas.font = `${italico ? 'italic ' : ''}${fs * MMPX}px ${FAMILIA}`;
    return canvas.measureText(txt).width / MMPX;
  }

  // ---------- helpers de DOM ----------
  const u = (v) => `calc(${+v.toFixed(3)} * var(--mm))`;
  function caixa(carta, classe, x, y, l, a) {
    const el = document.createElement('div');
    el.className = classe;
    if (x != null) el.style.left = u(x);
    if (y != null) el.style.top = u(y);
    if (l != null) el.style.width = u(l);
    if (a != null) el.style.height = u(a);
    carta.append(el);
    return el;
  }

  function sufixosDe(tokens) {
    const eNum = (t) => t !== undefined && /^[-+−]?\d+$/.test(t);
    const r = {};
    tokens.forEach((t, j) => {
      const s = SUFIXOS[nomeBase(t)];
      if (!s) return;
      if (eNum(tokens[j - 1])) r[j - 1] = s;
      else if (tokens[j + 1] === '≤' && eNum(tokens[j + 2])) r[j + 2] = s;
    });
    return r;
  }

  // cfg: fs (mm), ih (altura dos ícones, mm), colorir, mono, sufixos
  function criarItens(str, cfg) {
    const el = document.createElement('span');
    el.className = 'itens' + (cfg.mono ? ' mono' : '');
    el.style.setProperty('--k', '1');
    el.style.fontSize = `calc(${cfg.fs} * var(--k) * var(--mm))`;
    const tokens = tokenizar(str);
    const suf = cfg.sufixos ? sufixosDe(tokens) : {};
    const mmk = (v) => `calc(${+v.toFixed(3)} * var(--k) * var(--mm))`;
    let anterior = null; // último ícone desenhado, se o token imediatamente antes era um ícone
    tokens.forEach((t, i) => {
      const src = srcDe(t);
      if (src && t.startsWith('superscript-')) {
        // superscript-tag-venus: o mesmo tipo de ícone, pequeno, no canto superior direito do ícone anterior
        const h = cfg.ih * SUP_ESCALA, w = h * ASP[src];
        const sup = document.createElement('img');
        sup.src = src;
        sup.alt = nomeBase(t);
        sup.draggable = false;
        sup.style.height = mmk(h);
        sup.style.width = mmk(w);
        if (anterior) {
          if (!anterior.classList.contains('ic-sup')) {
            const env = document.createElement('span');
            env.className = 'ic-sup';
            env.style.width = anterior.style.width;
            env.style.height = anterior.style.height;
            env.style.marginRight = mmk(w / 2); // a metade que sobra à direita não invade o próximo item
            el.insertBefore(env, anterior);
            env.append(anterior);
            anterior = env;
          }
          sup.className = 'ic-sup-img';
          sup.style.top = mmk(-(cfg.caixa ? SUP_SOBE_CAIXA : SUP_SOBE) * cfg.ih);
          sup.style.right = mmk(-w / 2);
          anterior.append(sup);
        } else {
          // sem ícone antes: desenha o ícone pequeno solto, no alto da linha
          sup.className = 'ic ic-sup-solo';
          el.append(sup);
          anterior = sup;
        }
        return;
      }
      if (src) {
        const im = document.createElement('img');
        im.src = src;
        im.alt = nomeBase(t);
        im.draggable = false;
        const altura = `calc(${cfg.ih} * var(--k) * var(--mm))`;
        const largura = `calc(${+(cfg.ih * ASP[src]).toFixed(3)} * var(--k) * var(--mm))`;
        if (t.startsWith('any-')) {
          // any-: circunferência de gradiente vermelho-amarelo por cima do ícone
          const env = document.createElement('span');
          env.className = 'ic-any';
          env.style.height = altura;
          env.style.width = largura;
          const anel = document.createElement('span');
          anel.className = 'anel';
          env.append(im, anel);
          el.append(env);
          anterior = env;
        } else {
          im.className = 'ic';
          im.style.height = altura;
          im.style.width = largura;
          el.append(im);
          anterior = im;
        }
        return;
      }
      anterior = null;
      const s = document.createElement('span');
      if (t === '|') {
        s.className = 'ou';
        s.textContent = 'ou';
      } else {
        s.className = 'tx';
        // ~ vira nbsp: nas linhas monoespaçadas (div71…) ocupa a largura de 1 caractere,
        // então "~-" (colado) alinha com "+3" na linha de cima. Os ~ do começo não atrapalham a cor.
        s.textContent = nb(t) + (suf[i] || '');
        if (cfg.colorir) {
          const sinal = t.replace(/^(~|&nbsp;)+/, '');
          if (/^\+/.test(sinal)) s.classList.add('mais');
          else if (/^[-−]/.test(sinal)) s.classList.add('menos');
        }
      }
      el.append(s);
    });
    return el;
  }

  // diminui o conteúdo (--k) até caber na largura máxima
  function caberLargura(el, max, pxmm) {
    let k = 1;
    el.style.setProperty('--k', k);
    while (k > 0.3 && el.getBoundingClientRect().width / pxmm > max * 0.99) {
      k = +(k - 0.04).toFixed(3);
      el.style.setProperty('--k', k);
    }
  }

  function celula(carta, pxmm, classe, x, y, l, a, str, cfg) {
    const c = caixa(carta, classe, x, y, l, a);
    const itens = criarItens(str, cfg);
    if (cfg.caixa) itens.classList.add('caixa-acao'); // borda azul em volta do conteúdo (action, action2)
    c.append(itens);
    // cfg.fixo: o ícone mantém exatamente a altura pedida (tags: 7,3 mm), sem encolher
    if (!cfg.fixo) caberLargura(itens, l - 0.6, pxmm);
    return itens;
  }

  // ---------- quebra de texto ----------
  // linhas simples (contexto): null se alguma palavra sozinha não couber
  function quebrar(palavras, fs, L, italico) {
    const linhas = [];
    let atual = '';
    for (const p of palavras) {
      const tenta = atual ? atual + ' ' + p : p;
      if (larg(tenta, fs, italico) <= L * FOLGA) { atual = tenta; continue; }
      if (!atual) return null;
      linhas.push(atual);
      atual = p;
      if (larg(atual, fs, italico) > L * FOLGA) return null;
    }
    if (atual) linhas.push(atual);
    return linhas;
  }

  // texto que escorre pelas áreas livres, contornando retângulos ocupados
  // rects em coordenadas locais (mm), origem no canto superior esquerdo da área do texto
  function fluir(palavras, fs, W, H, rects, excesso) {
    const lh = fs * 1.16;
    const linhas = [];
    let y = 0, i = 0, guarda = 0;
    while (i < palavras.length) {
      if (++guarda > 3000) return excesso ? { linhas, lh } : null;
      if (y + lh > H + 0.01 && !excesso) return null;
      let esq = 0, dir = W;
      for (const r of rects) {
        if (r.b <= y + 0.01 || r.t >= y + lh - 0.01) continue;
        if ((r.l + r.r) / 2 < W / 2) esq = Math.max(esq, r.r);
        else dir = Math.min(dir, r.l);
      }
      const livre = dir - esq;
      const inteira = esq === 0 && dir === W;
      if (!inteira && livre < MIN_LIVRE) { y += lh * 0.25; continue; } // faixa estreita demais: desce
      let linha = palavras[i];
      if (livre <= 0 || larg(linha, fs) > livre * FOLGA) {
        if (inteira && !excesso) return null;
        if (inteira) { linhas.push({ x: esq, y, t: linha }); y += lh; i++; continue; }
        y += lh * 0.25;
        continue;
      }
      let j = i + 1;
      while (j < palavras.length && larg(linha + ' ' + palavras[j], fs) <= livre * FOLGA) {
        linha += ' ' + palavras[j];
        j++;
      }
      linhas.push({ x: esq, y, t: linha });
      y += lh;
      i = j;
    }
    return { linhas, lh };
  }

  // ---------- montagem de uma carta ----------
  function montar(c, grade) {
    const carta = document.createElement('article');
    carta.className = 'card ' + (TIPOS[c.type] || 't-outro').replace('t-', 'tipo-');
    carta.dataset.id = c.id;
    carta.dataset.busca = (c.id + ' ' + nb(c.title || '').replace(/ /g, ' ')).toLowerCase();
    grade.append(carta);
    const pxmm = carta.getBoundingClientRect().width / CARTA_L;

    caixa(carta, 'borda-externa', 0, 0, CARTA_L, CARTA_A);
    caixa(carta, 'borda-interna', X0, Y0, LI, AI);

    // custo
    if (c.cost !== undefined) {
      const custo = caixa(carta, 'card-custo', X0, Y0, CEL, CEL);
      const src = IMAGENS['rec-megacredit'];
      if (src && ASP[src]) {
        const im = document.createElement('img');
        im.src = src;
        im.alt = 'M₡';
        custo.append(im);
      }
      const n = document.createElement('span');
      n.textContent = c.cost;
      n.style.fontSize = u(c.cost.length > 1 ? 3.9 : 4.6);
      custo.append(n);
    }

    // requisitos (retângulo sob as células div12–div14)
    if (c.requisites) {
      celula(carta, pxmm, 'cel requisitos', REQ.x, Y0, REQ.l, CEL, c.requisites,
        { fs: 3.7, ih: 5.6, sufixos: true });
    }

    // tags e demais células do cabeçalho
    for (const [col, x] of Object.entries(COLUNAS_DIV)) {
      if (c[col]) celula(carta, pxmm, 'cel', x, Y0, CEL, CEL, c[col], { fs: 4, ih: CEL, fixo: true });
    }

    // ação / ação 2 empurram tudo que está abaixo
    const D = ((c.action ? 1 : 0) + (c.action2 ? 1 : 0)) * CEL;
    // caixa de borda azul (ícones um pouco menores para caberem dentro dela)
    if (c.action && c.action2) {
      // action + action2: UMA caixa só em volta das duas linhas, com a largura da mais larga
      const RECUO = 1 + 0.3; // recuo lateral + espessura da borda
      const cfgA = { fs: 3.8, ih: 5.6, colorir: true };
      const i1 = celula(carta, pxmm, 'cel', X0 + RECUO, Y_ACAO, LI - 2 * RECUO, CEL, c.action, cfgA);
      const i2 = celula(carta, pxmm, 'cel', X0 + RECUO, Y_ACAO2, LI - 2 * RECUO, CEL, c.action2, cfgA);
      const lc = Math.max(i1.getBoundingClientRect().width, i2.getBoundingClientRect().width) / pxmm;
      const lcx = Math.min(LI, lc + 2 * RECUO);
      caixa(carta, 'caixa-acao-dupla', X0 + (LI - lcx) / 2, Y_ACAO + 0.25, lcx, 2 * CEL - 0.5);
    } else {
      if (c.action) celula(carta, pxmm, 'cel', X0, Y_ACAO, LI, CEL, c.action, { fs: 3.8, ih: 5.6, colorir: true, caixa: true });
      if (c.action2) celula(carta, pxmm, 'cel', X0, Y_ACAO2, LI, CEL, c.action2, { fs: 3.8, ih: 5.6, colorir: true, caixa: true });
    }

    // título
    const tit = caixa(carta, 'card-titulo ' + (TIPOS[c.type] || 't-outro'), X0, Y_TITULO + D, LI, CEL);
    const span = document.createElement('span');
    span.textContent = nb(c.title || '');
    tit.append(span);
    let fsT = 4.4;
    for (; fsT > 1.6; fsT -= 0.1) {
      span.style.fontSize = u(fsT);
      if (span.offsetHeight <= tit.clientHeight * 0.94 && span.scrollWidth <= span.clientWidth + 1) break;
    }

    // arte: imgs/banner/<id>.png (001.png, 002.png, ...)
    const srcArte = BANNERS[c.id];
    if (srcArte && ASP[srcArte]) {
      let h = A_ARTE, w = h * ASP[srcArte];
      if (w > LI) { w = LI; h = w / ASP[srcArte]; }
      const arte = caixa(carta, 'card-arte', (CARTA_L - w) / 2, Y_ARTE + D, w, h);
      const im = document.createElement('img');
      im.src = srcArte;
      im.alt = '';
      im.style.cssText = 'width:100%;height:100%;display:block';
      arte.append(im);
    }

    const yBase = Y_BASE + D;

    // linhas de efeitos (div71…)
    const rects = [];
    let limiteInferior = yBase;
    LINHAS.forEach((col, i) => {
      if (!c[col]) return;
      const y = yBase + i * CEL;
      const itens = celula(carta, pxmm, 'cel esq', X0, y, LI, CEL, c[col], { fs: 4.2, ih: 6.6, colorir: true, mono: true });
      // ocupa só a largura do conteúdo: o texto escorre ao lado, não abaixo
      const usada = itens.getBoundingClientRect().width / pxmm;
      rects.push({ l: X0, t: y, r: Math.min(XF, X0 + TEXT_PAD + usada + FOLGA_LINHA), b: y + CEL });
      limiteInferior = Math.max(limiteInferior, y + CEL);
    });

    // pontos de vitória
    let vpL = 0;
    if (c.vp) {
      const g = IMAGENS['g-mars'];
      vpL = g && ASP[g] ? VP.a * ASP[g] : VP.a;
      const vp = caixa(carta, 'card-vp', VP.x, VP.y, vpL, VP.a);
      if (g && ASP[g]) {
        const im = document.createElement('img');
        im.src = g;
        im.alt = 'VP';
        vp.append(im);
      }
      const centro = document.createElement('div');
      centro.className = 'vp-txt';
      vp.append(centro);
      const simples = /^[-+−]?\d+$/.test(c.vp);
      const itens = criarItens(c.vp, { fs: simples ? 7 : 4.8, ih: simples ? 6 : 4.6 });
      centro.append(itens);
      caberLargura(itens, vpL * 0.82, pxmm);
      rects.push({ l: VP.x, t: VP.y, r: VP.x + vpL, b: YF });
    }

    // expansões: empilhadas para cima, 3,65 × 3,65 cada
    const exps = tokenizar(c.expansion || '').filter((t) => srcDe(t));
    exps.forEach((t, i) => {
      const y = EXP.y - i * EXP.t;
      const el = caixa(carta, 'card-exp', EXP.x, y, EXP.t, EXP.t);
      const im = document.createElement('img');
      im.src = srcDe(t);
      im.alt = t;
      im.style.cssText = 'width:100%;height:100%;display:block';
      el.append(im);
      rects.push({ l: EXP.x, t: y, r: EXP.x + EXP.t, b: y + EXP.t });
    });

    // id (canto inferior direito, acima do vp)
    const idL = c.id.length * 1.15 + 1.1;
    const idEl = caixa(carta, 'card-id', XF - idL, YF - ID_A, idL, ID_A);
    idEl.style.fontSize = u(1.9);
    idEl.textContent = c.id;
    rects.push({ l: XF - idL, t: YF - ID_A, r: XF, b: YF });

    // ---------- texto + contexto ----------
    const Ht = YF - yBase;
    const palavrasT = c.text ? palavrasDe(c.text) : [];
    const palavrasC = c.context ? palavrasDe(c.context) : [];
    const ctxL = c.vp ? VP.x - X0 : LI - idL - 0.5;
    const MIN_K = 0.45;
    let melhor = null;

    for (let k = 1; k >= MIN_K - 1e-9; k -= 0.025) {
      const fsT = 2.6 * k, fsC = 2.2 * k;
      const fixos = rects.map((r) => ({ l: r.l - X0 - TEXT_PAD, t: r.t - yBase, r: r.r - X0 - TEXT_PAD, b: r.b - yBase }));
      let ctx = null;
      if (palavrasC.length) {
        const linhas = quebrar(palavrasC, fsC, ctxL - CTX_PAD_E - 0.25, true);
        if (!linhas) continue;
        const lhC = fsC * 1.16;
        const h = 0.2 + 0.45 + linhas.length * lhC + 0.45;
        if (YF - h < limiteInferior - 0.001) continue;
        ctx = { linhas, lh: lhC, h, fs: fsC };
        fixos.push({ l: -TEXT_PAD, t: YF - h - yBase, r: ctxL - TEXT_PAD, b: YF - yBase });
      }
      let fl = { linhas: [], lh: fsT * 1.16 };
      if (palavrasT.length) {
        fl = fluir(palavrasT, fsT, LI - 2 * TEXT_PAD, Ht, fixos, false);
        if (!fl) continue;
      }
      melhor = { k, fsT, fl, ctx };
      break;
    }
    if (!melhor) {
      // não coube nem no menor tamanho: renderiza assim mesmo e avisa
      const k = MIN_K, fsT = 2.6 * k, fsC = 2.2 * k;
      const fixos = rects.map((r) => ({ l: r.l - X0 - TEXT_PAD, t: r.t - yBase, r: r.r - X0 - TEXT_PAD, b: r.b - yBase }));
      let ctx = null;
      if (palavrasC.length) {
        const linhas = quebrar(palavrasC, fsC, ctxL - CTX_PAD_E - 0.25, true) || [c.context];
        const lhC = fsC * 1.16;
        const h = 0.2 + 0.45 + linhas.length * lhC + 0.45;
        ctx = { linhas, lh: lhC, h, fs: fsC };
        fixos.push({ l: -TEXT_PAD, t: YF - h - yBase, r: ctxL - TEXT_PAD, b: YF - yBase });
      }
      const fl = palavrasT.length ? fluir(palavrasT, fsT, LI - 2 * TEXT_PAD, Ht, fixos, true) : { linhas: [], lh: fsT * 1.16 };
      melhor = { k, fsT, fl, ctx };
      console.warn(`Carta ${c.id}: texto/contexto não coube no menor tamanho.`);
    }

    if (melhor.fl.linhas.length) {
      const t = caixa(carta, 'card-texto', X0, yBase, LI, Ht);
      t.style.fontSize = u(melhor.fsT);
      for (const l of melhor.fl.linhas) {
        const d = document.createElement('div');
        d.className = 'lt';
        d.style.left = u(l.x + TEXT_PAD);
        d.style.top = u(l.y);
        d.style.lineHeight = u(melhor.fl.lh);
        d.textContent = l.t;
        t.append(d);
      }
    }
    if (melhor.ctx) {
      const { linhas, lh, h, fs } = melhor.ctx;
      const el = caixa(carta, 'card-context', X0, YF - h, ctxL, h);
      el.style.fontSize = u(fs);
      linhas.forEach((txt, i) => {
        const d = document.createElement('div');
        d.className = 'lt';
        d.style.left = u(CTX_PAD_E);
        d.style.top = u(0.45 + i * lh);
        d.style.lineHeight = u(lh);
        d.textContent = txt;
        el.append(d);
      });
    }
  }

  // ---------- página ----------
  const grade = document.getElementById('cartas');
  for (const c of CARTAS) montar(c, grade);
  if (semImagem.size) console.warn('Ícones sem imagem (viram texto):', [...semImagem].sort().join(', '));

  const zoom = document.getElementById('zoom');
  zoom.addEventListener('input', () => document.documentElement.style.setProperty('--mm', zoom.value + 'mm'));
  document.documentElement.style.setProperty('--mm', zoom.value + 'mm');

  document.getElementById('busca').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    for (const el of grade.children) el.style.display = !q || el.dataset.busca.includes(q) ? '' : 'none';
  });
  document.getElementById('imprimir').addEventListener('click', () => window.print());
  document.body.dataset.pronto = '1';
})();
