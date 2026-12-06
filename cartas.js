// Monta as cartas seguindo o esquema do README.md (todas as medidas em milímetros).
// Depende de dados.js (CARTAS, IMAGENS e BANNERS), gerado por gerar_cartas.py.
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

  // Espaço inseparável (nbsp) em title, text e context: escreva ~ (ou &nbsp;) na planilha.
  // Ex.: "Gasta 5~M₡" nunca quebra a linha entre o 5 e o M₡.
  const TERMO_NBSP = /~|&nbsp;/g;
  const nb = (s) => s.replace(TERMO_NBSP, '\u00a0');
  // divide só nos espaços comuns: \s também pega o nbsp e desfaria o efeito
  const palavrasDe = (s) => s.split(/[ \t\r\n]+/).filter(Boolean).map(nb);
  // mantém quebras de linha explícitas (\n) como separador de parágrafo (Automa Bônus)
  function palavrasComQuebra(s) {
    const out = [];
    for (const ln of s.split(/\r?\n/)) {
      const ps = ln.split(/[ \t]+/).filter(Boolean).map(nb);
      if (!ps.length) continue;
      if (out.length) out.push('\n');
      out.push(...ps);
    }
    return out;
  }

  // ---------- medidas do esquema ----------
  const CEL = 7.3;
  const X0 = 2.45, Y0 = 2.45;
  // vertical (56 x 87 mm)
  const CARTA_L = 56, CARTA_A = 87;
  const LI = 51.1, AI = 82.1;
  const XF = X0 + LI, YF = Y0 + AI;
  const COLUNAS_DIV = { div12: 9.75, div13: 17.05, div14: 24.35, div15: 31.65, div16: 38.95, div17: 46.25 };
  const REQ = { x: 9.75, l: 21.9 };
  const LINHAS = ['div71', 'div81', 'div91', 'diva1', 'divb1'];
  const Y_ACAO = 9.75, Y_ACAO2 = 17.05;
  const Y_TITULO = 9.75, Y_ARTE = 17.05, A_ARTE = 29.2, Y_BASE = 46.25;
  const VP = { x: 38.95, y: 69.95, a: 14.6 };
  const EXP = { x: 49.9, y: 69.95, t: 3.65 };
  const ID_A = 2.7;

  // horizontal (87 x 56 mm, borda interna 82,1 x 51,1 mm = 7 faixas de 7,3 mm)
  const H_L = 87, H_A = 56;
  const H_LI = 82.1, H_AI = 51.1;
  const H_XF = X0 + H_LI, H_YF = Y0 + H_AI;
  const H_COL_E = 29.2;             // coluna esquerda (arte / preparação): 4 x 7,3 mm
  const H_DX = X0 + H_COL_E;        // 31,65 mm: início da coluna direita
  const H_DL = H_LI - H_COL_E;      // 52,9 mm: largura da coluna direita
  const H_DIVS = [
    ['div17', 77.25],
    ['div16', 69.95],
    ['div15', 62.65],
    ['div14', 55.35],
    ['div13', 48.05],
    ['div12', 40.75],
  ];
  const H_LINHAS = ['div71', 'div81', 'div91', 'diva1'];
  const H_VP = { x: 69.95, y: 38.95, a: 14.6 };
  const H_EXP = { x: 80.9, y: 38.95, t: 3.65 };

  const TIPOS = {
    'type-automated': 't-automatica',
    'type-activa': 't-ativa',
    'type-event': 't-evento',
    'type-prelude': 't-preludio',
    'type-corporation': 't-corporacao',
    'type-colony': 't-colonia',
    'type-global-event': 't-evento-global',
    'type-automa-corp': 't-automa-corp',
    'type-automa-bonus': 't-automa-bonus',
  };
  const SUFIXOS = { 'par-oxygen': '%', 'par-venus': '%', 'par-temperature': '°C' };
  const COLUNAS_TOKEN = [
    'requisites', 'div12', 'div13', 'div14', 'div15', 'div16', 'div17',
    'action', 'action2', 'div71', 'div81', 'div91', 'diva1', 'divb1',
    'vp', 'expansion',
    'build', 'colony', 'trade', 'track', 'party_top', 'party_bottom', 'draft',
  ];

  // ---------- tokens ----------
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
  const precisadas = new Set([IMAGENS['g-mars'], IMAGENS['rec-megacredit']]);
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

  function textoBusca(c) {
    const partes = [c.id, c.title || '', c.title_en || ''];
    return nb(partes.join(' ')).replace(/\u00a0/g, ' ').toLowerCase();
  }

  function ajustarSpanCaixa(span, container, fsIni, fsMin) {
    for (let fs = fsIni; fs >= fsMin - 1e-6; fs -= 0.1) {
      span.style.fontSize = u(fs);
      if (span.offsetHeight <= container.clientHeight * 0.94 && span.scrollWidth <= span.clientWidth + 1) break;
    }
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

  // cfg: fs (mm), ih (altura dos ícones, mm), colorir, mono, sufixos, minK
  function criarItens(str, cfg) {
    const el = document.createElement('span');
    el.className = 'itens' + (cfg.mono ? ' mono' : '');
    el.style.setProperty('--k', '1');
    el.style.fontSize = `calc(${cfg.fs} * var(--k) * var(--mm))`;
    const tokens = tokenizar(str);
    const suf = cfg.sufixos ? sufixosDe(tokens) : {};
    const mmk = (v) => `calc(${+v.toFixed(3)} * var(--k) * var(--mm))`;
    let anterior = null;
    tokens.forEach((t, i) => {
      const src = srcDe(t);
      if (src && t.startsWith('superscript-')) {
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
            env.style.marginRight = mmk(w / 2);
            el.insertBefore(env, anterior);
            env.append(anterior);
            anterior = env;
          }
          sup.className = 'ic-sup-img';
          sup.style.top = mmk(-(cfg.caixa ? SUP_SOBE_CAIXA : SUP_SOBE) * cfg.ih);
          sup.style.right = mmk(-w / 2);
          anterior.append(sup);
        } else {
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
  function caberLargura(el, max, pxmm, minK = 0.3) {
    let k = 1;
    el.style.setProperty('--k', k);
    while (k > minK && el.getBoundingClientRect().width / pxmm > max * 0.99) {
      k = +(k - 0.04).toFixed(3);
      el.style.setProperty('--k', k);
    }
  }

  function celula(carta, pxmm, classe, x, y, l, a, str, cfg) {
    const c = caixa(carta, classe, x, y, l, a);
    const itens = criarItens(str, cfg);
    if (cfg.caixa) itens.classList.add('caixa-acao');
    c.append(itens);
    if (!cfg.fixo) caberLargura(itens, l - 0.6, pxmm, cfg.minK ?? 0.3);
    return itens;
  }

  function desenharCusto(carta, cost, x, y) {
    const custo = caixa(carta, 'card-custo', x, y, CEL, CEL);
    const src = IMAGENS['rec-megacredit'];
    if (src && ASP[src]) {
      const im = document.createElement('img');
      im.src = src;
      im.alt = 'M₡';
      custo.append(im);
    }
    const n = document.createElement('span');
    n.textContent = cost;
    n.style.fontSize = u(cost.length > 1 ? 3.9 : 4.6);
    custo.append(n);
  }

  function desenharArte(carta, id, cx, y, maxL, maxA) {
    const srcArte = BANNERS[id];
    if (!srcArte || !ASP[srcArte] || maxA <= 0.5) return;
    let h = maxA, w = h * ASP[srcArte];
    if (w > maxL) { w = maxL; h = w / ASP[srcArte]; }
    const arte = caixa(carta, 'card-arte', cx - w / 2, y + (maxA - h) / 2, w, h);
    const im = document.createElement('img');
    im.src = srcArte;
    im.alt = '';
    im.style.cssText = 'width:100%;height:100%;display:block';
    arte.append(im);
  }

  function desenharId(carta, id, xf, yf) {
    const idL = id.length * 1.15 + 1.1;
    const idEl = caixa(carta, 'card-id', xf - idL, yf - ID_A, idL, ID_A);
    idEl.style.fontSize = u(1.9);
    idEl.textContent = id;
    return idL;
  }

  function desenharAcoes(carta, pxmm, c, x, y1, y2, largura) {
    if (c.action && c.action2) {
      const RECUO = 1 + 0.3;
      const cfgA = { fs: 3.8, ih: 5.6, colorir: true };
      const i1 = celula(carta, pxmm, 'cel', x + RECUO, y1, largura - 2 * RECUO, CEL, c.action, cfgA);
      const i2 = celula(carta, pxmm, 'cel', x + RECUO, y2, largura - 2 * RECUO, CEL, c.action2, cfgA);
      const lc = Math.max(i1.getBoundingClientRect().width, i2.getBoundingClientRect().width) / pxmm;
      const lcx = Math.min(largura, lc + 2 * RECUO);
      caixa(carta, 'caixa-acao-dupla', x + (largura - lcx) / 2, y1 + 0.25, lcx, 2 * CEL - 0.5);
    } else {
      if (c.action) celula(carta, pxmm, 'cel', x, y1, largura, CEL, c.action, { fs: 3.8, ih: 5.6, colorir: true, caixa: true });
      if (c.action2) celula(carta, pxmm, 'cel', x, y2, largura, CEL, c.action2, { fs: 3.8, ih: 5.6, colorir: true, caixa: true });
    }
  }

  // ---------- quebra de texto ----------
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
  // aceita '\n' como marcador explícito de quebra de parágrafo
  function fluir(palavras, fs, W, H, rects, excesso) {
    const lh = fs * 1.16;
    const linhas = [];
    let y = 0, i = 0, guarda = 0;
    while (i < palavras.length) {
      if (++guarda > 4000) return excesso ? { linhas, lh } : null;
      if (palavras[i] === '\n') {
        y += lh * 0.22;
        i++;
        continue;
      }
      if (y + lh > H + 0.01 && !excesso) return null;
      let esq = 0, dir = W;
      for (const r of rects) {
        if (r.b <= y + 0.01 || r.t >= y + lh - 0.01) continue;
        if ((r.l + r.r) / 2 < W / 2) esq = Math.max(esq, r.r);
        else dir = Math.min(dir, r.l);
      }
      const livre = dir - esq;
      const inteira = esq === 0 && dir === W;
      if (!inteira && livre < MIN_LIVRE) { y += lh * 0.25; continue; }
      let linha = palavras[i];
      if (livre <= 0 || larg(linha, fs) > livre * FOLGA) {
        if (inteira && !excesso) return null;
        if (inteira) { linhas.push({ x: esq, y, t: linha }); y += lh; i++; continue; }
        y += lh * 0.25;
        continue;
      }
      let j = i + 1;
      while (j < palavras.length && palavras[j] !== '\n' && larg(linha + ' ' + palavras[j], fs) <= livre * FOLGA) {
        linha += ' ' + palavras[j];
        j++;
      }
      linhas.push({ x: esq, y, t: linha });
      y += lh;
      i = j;
    }
    return { linhas, lh };
  }

  function preencherParagrafos(el, texto, fsIni, fsMin, idAviso, rotuloAviso) {
    el.textContent = '';
    for (const ln of texto.split(/\r?\n/)) {
      const limpo = ln.trim();
      if (!limpo) continue;
      const p = document.createElement('p');
      p.textContent = nb(limpo);
      el.append(p);
    }
    let coube = false;
    for (let fs = fsIni; fs >= fsMin - 1e-6; fs -= 0.06) {
      el.style.fontSize = u(fs);
      if (el.scrollHeight <= el.clientHeight + 0.8 && el.scrollWidth <= el.clientWidth + 0.8) {
        coube = true;
        break;
      }
    }
    if (!coube && idAviso) {
      console.warn(`Carta ${idAviso}: caixa ${rotuloAviso} não coube no menor tamanho.`);
    }
  }

  function renderizarFluxo(carta, id, areaX, areaL, yBase, yf, rects, limiteInferior, c, ctxX, ctxL, usarQuebras, fsTIni = 2.6, fsCIni = 2.2) {
    const Ht = yf - yBase;
    const palavrasT = c.text ? (usarQuebras ? palavrasComQuebra(c.text) : palavrasDe(c.text)) : [];
    const palavrasC = c.context ? palavrasDe(c.context) : [];
    const MIN_K = 0.45;
    let melhor = null;

    for (let k = 1; k >= MIN_K - 1e-9; k -= 0.025) {
      const fsT = fsTIni * k, fsC = fsCIni * k;
      const fixos = rects.map((r) => ({ l: r.l - areaX - TEXT_PAD, t: r.t - yBase, r: r.r - areaX - TEXT_PAD, b: r.b - yBase }));
      let ctx = null;
      if (palavrasC.length) {
        const linhas = quebrar(palavrasC, fsC, ctxL - CTX_PAD_E - 0.25, true);
        if (!linhas) continue;
        const lhC = fsC * 1.16;
        const h = 0.2 + 0.45 + linhas.length * lhC + 0.45;
        if (yf - h < limiteInferior - 0.001) continue;
        ctx = { linhas, lh: lhC, h, fs: fsC };
        // bloqueia a faixa inferior do contexto dentro da área do texto
        const bL = Math.max(ctxX, areaX) - areaX - TEXT_PAD;
        const bR = Math.min(ctxX + ctxL, areaX + areaL) - areaX - TEXT_PAD;
        if (bR > bL) fixos.push({ l: bL, t: yf - h - yBase, r: bR, b: yf - yBase });
      }
      let fl = { linhas: [], lh: fsT * 1.16 };
      if (palavrasT.length) {
        fl = fluir(palavrasT, fsT, areaL - 2 * TEXT_PAD, Ht, fixos, false);
        if (!fl) continue;
      }
      melhor = { k, fsT, fl, ctx };
      break;
    }
    if (!melhor) {
      const k = MIN_K, fsT = fsTIni * k, fsC = fsCIni * k;
      const fixos = rects.map((r) => ({ l: r.l - areaX - TEXT_PAD, t: r.t - yBase, r: r.r - areaX - TEXT_PAD, b: r.b - yBase }));
      let ctx = null;
      if (palavrasC.length) {
        const linhas = quebrar(palavrasC, fsC, ctxL - CTX_PAD_E - 0.25, true) || [nb(c.context)];
        const lhC = fsC * 1.16;
        const h = 0.2 + 0.45 + linhas.length * lhC + 0.45;
        ctx = { linhas, lh: lhC, h, fs: fsC };
        const bL = Math.max(ctxX, areaX) - areaX - TEXT_PAD;
        const bR = Math.min(ctxX + ctxL, areaX + areaL) - areaX - TEXT_PAD;
        if (bR > bL) fixos.push({ l: bL, t: yf - h - yBase, r: bR, b: yf - yBase });
      }
      const fl = palavrasT.length ? fluir(palavrasT, fsT, areaL - 2 * TEXT_PAD, Ht, fixos, true) : { linhas: [], lh: fsT * 1.16 };
      melhor = { k, fsT, fl, ctx };
      console.warn(`Carta ${id}: texto/contexto não coube no menor tamanho.`);
    }

    if (melhor.fl.linhas.length) {
      const t = caixa(carta, 'card-texto', areaX, yBase, areaL, Ht);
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
      const el = caixa(carta, 'card-context', ctxX, yf - h, ctxL, h);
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
    return melhor.ctx ? melhor.ctx.h : 0;
  }

  // ---------- montagem: vertical (projetos, eventos globais, automa bônus) ----------
  function montarVertical(c, grade) {
    const clsTipo = TIPOS[c.type] || 't-outro';
    const carta = document.createElement('article');
    carta.className = 'card ' + clsTipo.replace('t-', 'tipo-');
    carta.dataset.id = c.id;
    carta.dataset.busca = textoBusca(c);
    grade.append(carta);
    const pxmm = carta.getBoundingClientRect().width / CARTA_L;

    caixa(carta, 'borda-externa', 0, 0, CARTA_L, CARTA_A);
    caixa(carta, 'borda-interna', X0, Y0, LI, AI);

    const cat = c.categoria || 'projetos';
    let yBase = Y_BASE;

    if (cat === 'eventos_globais') {
      // Faixa 1: partido distante (esq) + subtítulo (dir)
      if (c.party_top) {
        celula(carta, pxmm, 'cel ge-partido', X0, Y0, CEL, CEL, c.party_top,
          { fs: 2.2, ih: 6.2, minK: 0.14 });
      }
      const sub = caixa(carta, 'ge-sub', X0 + CEL, Y0, LI - CEL, CEL);
      const subSpan = document.createElement('span');
      subSpan.textContent = nb(c.subtitle || '');
      sub.append(subSpan);
      ajustarSpanCaixa(subSpan, sub, 3.2, 1.3);

      // Faixa 2: título (esq) + partido atual (dir)
      const tit = caixa(carta, 'card-titulo ' + clsTipo, X0, Y_TITULO, LI - CEL, CEL);
      const span = document.createElement('span');
      span.textContent = nb(c.title || '');
      tit.append(span);
      ajustarSpanCaixa(span, tit, 4.1, 1.4);

      if (c.party_bottom) {
        celula(carta, pxmm, 'cel ge-partido', XF - CEL, Y_TITULO, CEL, CEL, c.party_bottom,
          { fs: 2.2, ih: 6.2, minK: 0.14 });
      }

      desenharArte(carta, c.id, CARTA_L / 2, Y_ARTE, LI, A_ARTE);
      yBase = Y_BASE;
    } else if (cat === 'automa_bonus') {
      // Faixa 1: título (+ selo de tabuleiro/expansão em div17, se houver)
      const temSelo = Boolean(c.div17);
      const tit = caixa(carta, 'card-titulo ' + clsTipo, X0, Y0, temSelo ? LI - CEL : LI, CEL);
      const span = document.createElement('span');
      span.textContent = nb(c.title || '');
      tit.append(span);
      ajustarSpanCaixa(span, tit, 4.1, 1.5);

      if (temSelo) {
        if (srcDe(c.div17)) {
          celula(carta, pxmm, 'cel', XF - CEL, Y0, CEL, CEL, c.div17, { fs: 3.4, ih: 6.2 });
        } else {
          const slot = caixa(carta, 'cel', XF - CEL, Y0, CEL, CEL);
          const b = document.createElement('span');
          b.className = 'selo-ab-badge';
          b.textContent = c.div17;
          b.style.fontSize = u(c.div17.length > 1 ? 2.5 : 3.4);
          slot.append(b);
        }
      }

      // Faixas 2-5: arte (29,2 mm); corpo começa em y = 38,95 (faixas 6-11)
      desenharArte(carta, c.id, CARTA_L / 2, Y0 + CEL, LI, A_ARTE);
      yBase = Y0 + CEL + A_ARTE; // 38,95 mm
    } else {
      // Projetos (inalterado em relação ao esquema original)
      if (c.cost !== undefined) desenharCusto(carta, c.cost, X0, Y0);
      if (c.requisites) {
        celula(carta, pxmm, 'cel requisitos', REQ.x, Y0, REQ.l, CEL, c.requisites,
          { fs: 3.7, ih: 5.6, sufixos: true });
      }
      for (const [col, x] of Object.entries(COLUNAS_DIV)) {
        if (c[col]) celula(carta, pxmm, 'cel', x, Y0, CEL, CEL, c[col], { fs: 4, ih: CEL, fixo: true });
      }

      const D = ((c.action ? 1 : 0) + (c.action2 ? 1 : 0)) * CEL;
      desenharAcoes(carta, pxmm, c, X0, Y_ACAO, Y_ACAO2, LI);

      const tit = caixa(carta, 'card-titulo ' + clsTipo, X0, Y_TITULO + D, LI, CEL);
      const span = document.createElement('span');
      span.textContent = nb(c.title || '');
      tit.append(span);
      ajustarSpanCaixa(span, tit, 4.4, 1.6);

      // arte alinhada ao topo de Y_ARTE + D (mesma regra original)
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
      yBase = Y_BASE + D;
    }

    // linhas de efeitos (div71…)
    const rects = [];
    let limiteInferior = yBase;
    LINHAS.forEach((col, i) => {
      if (!c[col]) return;
      const y = yBase + i * CEL;
      const itens = celula(carta, pxmm, 'cel esq', X0, y, LI, CEL, c[col], { fs: 4.2, ih: 6.6, colorir: true, mono: true });
      const usada = itens.getBoundingClientRect().width / pxmm;
      rects.push({ l: X0, t: y, r: Math.min(XF, X0 + TEXT_PAD + usada + FOLGA_LINHA), b: y + CEL });
      limiteInferior = Math.max(limiteInferior, y + CEL);
    });

    // pontos de vitória
    if (c.vp) {
      const g = IMAGENS['g-mars'];
      const vpL = g && ASP[g] ? VP.a * ASP[g] : VP.a;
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

    // expansões: empilhadas para cima, 3,65 x 3,65 cada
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

    const idL = desenharId(carta, c.id, XF, YF);
    rects.push({ l: XF - idL, t: YF - ID_A, r: XF, b: YF });

    const ctxL = c.vp ? VP.x - X0 : LI - idL - 0.5;
    renderizarFluxo(carta, c.id, X0, LI, yBase, YF, rects, limiteInferior, c, X0, ctxL, cat === 'automa_bonus');
  }

  // ---------- montagem: horizontal (prelúdios e corporações) ----------
  function montarHorizontal(c, grade) {
    const clsTipo = TIPOS[c.type] || 't-outro';
    const carta = document.createElement('article');
    carta.className = 'card horizontal ' + clsTipo.replace('t-', 'tipo-');
    carta.dataset.id = c.id;
    carta.dataset.busca = textoBusca(c);
    grade.append(carta);
    const pxmm = carta.getBoundingClientRect().width / H_L;

    caixa(carta, 'borda-externa', 0, 0, H_L, H_A);
    caixa(carta, 'borda-interna', X0, Y0, H_LI, H_AI);

    // Faixa 1: M₡ inicial (corporações) + título + tags (div17..div12)
    let titX = X0;
    if (c.cost !== undefined) {
      desenharCusto(carta, c.cost, X0, Y0);
      titX = X0 + CEL;
    }
    let tagMinX = H_XF;
    for (const [col, x] of H_DIVS) {
      if (!c[col]) continue;
      celula(carta, pxmm, 'cel', x, Y0, CEL, CEL, c[col], { fs: 4, ih: CEL, fixo: true });
      tagMinX = Math.min(tagMinX, x);
    }
    const tit = caixa(carta, 'card-titulo ' + clsTipo, titX, Y0, tagMinX - titX, CEL);
    const span = document.createElement('span');
    span.textContent = nb(c.title || '');
    tit.append(span);
    ajustarSpanCaixa(span, tit, 4.4, 1.6);

    // Faixas 2-7 — coluna direita (x = 31,65, l = 52,9)
    const D = ((c.action ? 1 : 0) + (c.action2 ? 1 : 0)) * CEL;
    desenharAcoes(carta, pxmm, c, H_DX, Y_ACAO, Y_ACAO2, H_DL);
    const yBase = Y0 + CEL + D; // 9,75 + D

    // pontos de vitória (canto inferior direito)
    const rects = [];
    let vpX = H_VP.x;
    if (c.vp) {
      const g = IMAGENS['g-mars'];
      const vpL = g && ASP[g] ? H_VP.a * ASP[g] : H_VP.a;
      vpX = Math.min(H_VP.x, H_XF - vpL);
      const vp = caixa(carta, 'card-vp', vpX, H_VP.y, vpL, H_VP.a);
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
      rects.push({ l: vpX, t: H_VP.y, r: vpX + vpL, b: H_YF });
    }

    // expansões empilhadas para cima no canto direito
    const exps = tokenizar(c.expansion || '').filter((t) => srcDe(t));
    exps.forEach((t, i) => {
      const y = H_EXP.y - i * H_EXP.t;
      const el = caixa(carta, 'card-exp', H_EXP.x, y, H_EXP.t, H_EXP.t);
      const im = document.createElement('img');
      im.src = srcDe(t);
      im.alt = t;
      im.style.cssText = 'width:100%;height:100%;display:block';
      el.append(im);
      rects.push({ l: H_EXP.x, t: y, r: H_EXP.x + H_EXP.t, b: y + H_EXP.t });
    });

    // linhas de efeitos (div71..diva1) na coluna direita
    let limiteInferior = yBase;
    H_LINHAS.forEach((col, i) => {
      if (!c[col]) return;
      const y = yBase + i * CEL;
      let maxL = H_DL;
      if (c.vp && y + CEL > H_VP.y + 0.01) maxL = Math.min(maxL, vpX - H_DX - 0.3);
      else if (exps.length && y < H_EXP.y + H_EXP.t && y + CEL > H_EXP.y - (exps.length - 1) * H_EXP.t) {
        maxL = Math.min(maxL, H_EXP.x - H_DX - 0.3);
      }
      const itens = celula(carta, pxmm, 'cel esq', H_DX, y, maxL, CEL, c[col],
        { fs: 4.1, ih: 6.4, colorir: true, mono: true });
      const usada = itens.getBoundingClientRect().width / pxmm;
      rects.push({ l: H_DX, t: y, r: Math.min(H_XF, H_DX + TEXT_PAD + usada + FOLGA_LINHA), b: y + CEL });
      limiteInferior = Math.max(limiteInferior, y + CEL);
    });

    const idL = desenharId(carta, c.id, H_XF, H_YF);
    rects.push({ l: H_XF - idL, t: H_YF - ID_A, r: H_XF, b: H_YF });

    const ctxL = c.vp ? vpX - X0 : H_LI - idL - 0.5;
    const ctxH = renderizarFluxo(carta, c.id, H_DX, H_DL, yBase, H_YF, rects, limiteInferior, c, X0, ctxL, false);

    // arte na coluna esquerda, limitada acima do contexto
    const arteMaxA = (H_YF - ctxH) - (Y0 + CEL);
    desenharArte(carta, c.id, X0 + H_COL_E / 2, Y0 + CEL, H_COL_E, arteMaxA);
  }

  // ---------- montagem: horizontal — tile de colônia ----------
  function montarColonia(c, grade) {
    const clsTipo = TIPOS[c.type] || 't-colonia';
    const carta = document.createElement('article');
    carta.className = 'card horizontal ' + clsTipo.replace('t-', 'tipo-');
    carta.dataset.id = c.id;
    carta.dataset.busca = textoBusca(c);
    grade.append(carta);
    const pxmm = carta.getBoundingClientRect().width / H_L;

    caixa(carta, 'borda-externa', 0, 0, H_L, H_A);
    caixa(carta, 'borda-interna', X0, Y0, H_LI, H_AI);

    // Faixa 1: título
    const tit = caixa(carta, 'card-titulo ' + clsTipo, X0, Y0, H_LI, CEL);
    const span = document.createElement('span');
    span.textContent = nb(c.title || '');
    tit.append(span);
    ajustarSpanCaixa(span, tit, 4.4, 1.6);

    // Faixas 2-4: arte (esq, 29,2 x 21,9 mm) + COLÔNIA / BÔNUS / RENDA (dir, 52,9 mm)
    desenharArte(carta, c.id, X0 + H_COL_E / 2, Y0 + CEL, H_COL_E, 3 * CEL);
    const infos = [
      ['Colônia', c.build || ''],
      ['Bônus', c.colony || ''],
      ['Renda', c.trade || ''],
    ];
    infos.forEach(([rot, val], i) => {
      const row = caixa(carta, 'col-linha', H_DX, Y0 + (1 + i) * CEL, H_DL, CEL);
      const lb = document.createElement('span');
      lb.className = 'col-rotulo';
      lb.textContent = rot;
      const ct = document.createElement('span');
      ct.className = 'col-conteudo';
      row.append(lb, ct);
      if (val) {
        const it = criarItens(val, { fs: 3.3, ih: 5.2, colorir: true, mono: true });
        ct.append(it);
        caberLargura(it, H_DL - 15.2, pxmm, 0.25);
      }
    });

    // Faixas 5-6: trilha de 7 passos (y = 31,65..46,25)
    const trilhaL = 80.1;
    const casaL = trilhaL / 7;
    const trilha = caixa(carta, 'col-trilha', X0 + 1, Y0 + 4 * CEL + 0.4, trilhaL, 2 * CEL - 0.8);
    for (let i = 0; i < 7; i++) {
      const casa = document.createElement('div');
      casa.className = 'col-casa' + (i < 3 ? ' slot-colonia' : '');
      trilha.append(casa);
      if (i < 3 && c.build) {
        const it = criarItens(c.build, { fs: 2.3, ih: 4.1 });
        casa.append(it);
        caberLargura(it, casaL - 2.0, pxmm, 0.25);
      }
    }
    const passos = (c.track || '').split('|').map((s) => s.trim());
    for (let i = 0; i < 7; i++) {
      const val = document.createElement('div');
      val.className = 'col-val';
      trilha.append(val);
      if (passos[i]) {
        const it = criarItens(passos[i], { fs: 3.4, ih: 4.8, mono: true });
        val.append(it);
        caberLargura(it, casaL - 1.2, pxmm, 0.25);
      }
    }

    // Faixa 7: id + expansões lado a lado no canto inferior direito + contexto à esquerda
    const idL = desenharId(carta, c.id, H_XF, H_YF);
    const exps = tokenizar(c.expansion || '').filter((t) => srcDe(t));
    exps.forEach((t, i) => {
      const ex = H_XF - idL - 0.6 - (i + 1) * H_EXP.t;
      const el = caixa(carta, 'card-exp', ex, H_YF - H_EXP.t, H_EXP.t, H_EXP.t);
      const im = document.createElement('img');
      im.src = srcDe(t);
      im.alt = t;
      im.style.cssText = 'width:100%;height:100%;display:block';
      el.append(im);
    });
    const dirOcupado = idL + (exps.length ? 0.6 + exps.length * H_EXP.t : 0) + 0.6;
    const ctxL = H_LI - dirOcupado;
    renderizarFluxo(carta, c.id, X0, ctxL, Y0 + 6 * CEL, H_YF, [], Y0 + 6 * CEL,
      { context: c.context }, X0, ctxL, false, 2.2, 2.1);
  }

  // ---------- montagem: horizontal — corporação Automa (MarsBot) ----------
  function montarAutomaCorp(c, grade) {
    const clsTipo = TIPOS[c.type] || 't-automa-corp';
    const carta = document.createElement('article');
    carta.className = 'card horizontal ' + clsTipo.replace('t-', 'tipo-');
    carta.dataset.id = c.id;
    carta.dataset.busca = textoBusca(c);
    grade.append(carta);
    const pxmm = carta.getBoundingClientRect().width / H_L;

    caixa(carta, 'borda-externa', 0, 0, H_L, H_A);
    caixa(carta, 'borda-interna', X0, Y0, H_LI, H_AI);

    // Faixa 1: título + tags iniciais (div17..div12, até 6 tags em AC32 Polyphemos)
    let tagMinX = H_XF;
    for (const [col, x] of H_DIVS) {
      if (!c[col]) continue;
      celula(carta, pxmm, 'cel', x, Y0, CEL, CEL, c[col], { fs: 4, ih: CEL, fixo: true });
      tagMinX = Math.min(tagMinX, x);
    }
    const tit = caixa(carta, 'card-titulo ' + clsTipo, X0, Y0, tagMinX - X0, CEL);
    const span = document.createElement('span');
    span.textContent = nb(c.title || '');
    tit.append(span);
    ajustarSpanCaixa(span, tit, 4.3, 1.5);

    const topoY = Y0 + CEL + 0.55; // 10,3 mm
    const temArte = Boolean(BANNERS[c.id] && ASP[BANNERS[c.id]]);

    // Coluna esquerda (x = 2,95, l = 28,2): arte opcional + caixa PREPARAÇÃO
    const esqX = X0 + 0.5, esqL = H_COL_E - 1.0;
    let setupY = topoY;
    if (temArte) {
      const arteA = c.setup ? 2 * CEL - 0.6 : H_YF - topoY - 0.6;
      desenharArte(carta, c.id, X0 + H_COL_E / 2, topoY, esqL, arteA);
      setupY = topoY + arteA + 0.6;
    }
    if (c.setup) {
      const cx = caixa(carta, 'ac-caixa ac-setup', esqX, setupY, esqL, H_YF - 0.6 - setupY);
      const cab = document.createElement('div');
      cab.className = 'ac-cab';
      cab.textContent = 'Preparação';
      const corpo = document.createElement('div');
      corpo.className = 'ac-corpo';
      cx.append(cab, corpo);
      preencherParagrafos(corpo, c.setup, 2.5, 1.15, c.id, 'PREPARAÇÃO');
    }

    // id + expansões lado a lado no canto inferior direito
    const idL = desenharId(carta, c.id, H_XF, H_YF);
    const exps = tokenizar(c.expansion || '').filter((t) => srcDe(t));
    exps.forEach((t, i) => {
      const ex = H_XF - idL - 0.6 - (i + 1) * H_EXP.t;
      const el = caixa(carta, 'card-exp', ex, H_YF - H_EXP.t, H_EXP.t, H_EXP.t);
      const im = document.createElement('img');
      im.src = srcDe(t);
      im.alt = t;
      im.style.cssText = 'width:100%;height:100%;display:block';
      el.append(im);
    });

    // Coluna direita (x = 32,15, l = 51,9): DRAFT + EFEITO + FASE
    const dirX = H_DX + 0.5, dirL = H_DL - 1.0;
    let curY = topoY;
    if (c.draft) {
      const draftA = CEL - 0.8; // 6,5 mm dentro da faixa 2
      const dCx = caixa(carta, 'ac-caixa ac-draft', dirX, curY, dirL, draftA);
      const rot = document.createElement('span');
      rot.className = 'ac-draft-rot';
      rot.textContent = 'Prioridade de draft';
      const val = document.createElement('span');
      val.className = 'ac-draft-val';
      dCx.append(rot, val);
      const it = criarItens(c.draft, { fs: 2.9, ih: 5.0 });
      val.append(it);
      caberLargura(it, dirL - 22, pxmm, 0.25);
      curY += draftA + 0.7;
    }

    const baseDirY = H_YF - (exps.length ? H_EXP.t + 0.45 : ID_A + 0.55);
    const dispA = baseDirY - curY;
    const temTexto = Boolean(c.text);
    const temFase = Boolean(c.phase);

    let faseCab = 'Antes da fase de ação';
    let faseCorpo = c.phase || '';
    if (temFase) {
      const m = c.phase.match(/^([^:]{4,35}):\s*(.+)$/s);
      if (m && m[1] === m[1].toUpperCase()) {
        faseCab = m[1];
        faseCorpo = m[2];
      }
    }

    if (temTexto && temFase) {
      const gap = 0.75;
      const pesoT = Math.max(40, c.text.length);
      const pesoF = Math.max(40, faseCorpo.length);
      const frac = Math.min(0.68, Math.max(0.32, pesoT / (pesoT + pesoF)));
      const aT = (dispA - gap) * frac;
      const aF = (dispA - gap) - aT;

      const cxT = caixa(carta, 'ac-caixa ac-efeito', dirX, curY, dirL, aT);
      cxT.innerHTML = '<div class="ac-cab">Efeito</div><div class="ac-corpo"></div>';
      preencherParagrafos(cxT.lastChild, c.text, 2.55, 1.15, c.id, 'EFEITO');

      const cxF = caixa(carta, 'ac-caixa ac-fase', dirX, curY + aT + gap, dirL, aF);
      const cabF = document.createElement('div');
      cabF.className = 'ac-cab';
      cabF.textContent = faseCab;
      const corpoF = document.createElement('div');
      corpoF.className = 'ac-corpo';
      cxF.append(cabF, corpoF);
      preencherParagrafos(corpoF, faseCorpo, 2.55, 1.15, c.id, faseCab);
    } else if (temTexto) {
      const cxT = caixa(carta, 'ac-caixa ac-efeito', dirX, curY, dirL, dispA);
      cxT.innerHTML = '<div class="ac-cab">Efeito</div><div class="ac-corpo"></div>';
      preencherParagrafos(cxT.lastChild, c.text, 2.7, 1.15, c.id, 'EFEITO');
    } else if (temFase) {
      const cxF = caixa(carta, 'ac-caixa ac-fase', dirX, curY, dirL, dispA);
      const cabF = document.createElement('div');
      cabF.className = 'ac-cab';
      cabF.textContent = faseCab;
      const corpoF = document.createElement('div');
      corpoF.className = 'ac-corpo';
      cxF.append(cabF, corpoF);
      preencherParagrafos(corpoF, faseCorpo, 2.7, 1.15, c.id, faseCab);
    }
  }

  function montar(c, grade) {
    const cat = c.categoria || 'projetos';
    if (cat === 'colonias') return montarColonia(c, grade);
    if (cat === 'automa_corps') return montarAutomaCorp(c, grade);
    if (c.orientacao === 'horizontal' || cat === 'preludios' || cat === 'corporacoes') {
      return montarHorizontal(c, grade);
    }
    return montarVertical(c, grade);
  }

  // ---------- página, categorias e impressão ----------
  const grade = document.getElementById('cartas');
  const formFiltros = document.getElementById('filtros');
  const selCat = document.getElementById('categoria');
  const busca = document.getElementById('busca');
  const infoImp = document.getElementById('info-impressao');
  const estiloPag = document.getElementById('estilo-pagina');
  const zoom = document.getElementById('zoom');

  const orientacaoDe = (c) => c.orientacao || (
    ['preludios', 'corporacoes', 'colonias', 'automa_corps'].includes(c.categoria) ? 'horizontal' : 'vertical'
  );
  function filtrarCategoria(chave) {
    if (chave === 'verticais') return CARTAS.filter((c) => orientacaoDe(c) === 'vertical');
    if (chave === 'horizontais') return CARTAS.filter((c) => orientacaoDe(c) === 'horizontal');
    return CARTAS.filter((c) => (c.categoria || 'projetos') === chave);
  }
  const ehHorizontal = (chave) => ['preludios', 'corporacoes', 'colonias', 'automa_corps', 'horizontais'].includes(chave);

  const paramsIniciais = new URLSearchParams(location.search);

  // preenche contagens nas opções do seletor
  if (selCat) {
    for (const opt of selCat.options) {
      const n = filtrarCategoria(opt.value).length;
      opt.textContent = `${opt.textContent} (${n})`;
      if (!n) opt.hidden = true;
    }
    const paramCat = paramsIniciais.get('cat');
    if (paramCat && [...selCat.options].some((o) => o.value === paramCat && !o.hidden)) {
      selCat.value = paramCat;
    } else if (filtrarCategoria(selCat.value).length === 0) {
      const primeira = [...selCat.options].find((o) => !o.hidden);
      if (primeira) selCat.value = primeira.value;
    }
  }

  const paramQ = paramsIniciais.get('q');
  if (paramQ !== null) busca.value = paramQ;
  else if (document.activeElement !== busca) busca.value = '';

  // Sincroniza os filtros (?cat=...&q=...) com a URL.
  // Em file:// no Chrome/Edge, replaceState lança SecurityError; quando
  // permitirNavegacao é true (troca de categoria, Enter ou limpar busca),
  // aplica a query string navegando com location.replace.
  function atualizarUrl(permitirNavegacao) {
    const atual = new URLSearchParams(location.search);
    const params = new URLSearchParams(location.search);
    if (selCat) params.set('cat', selCat.value);
    const q = busca.value.trim();
    if (q) params.set('q', q);
    else params.delete('q');
    if (atual.get('cat') === params.get('cat') && atual.get('q') === params.get('q')) return false;

    const url = new URL(location.href);
    const qs = params.toString();
    url.search = qs ? '?' + qs : '';
    try {
      history.replaceState(null, '', url.href);
      return false;
    } catch {
      if (permitirNavegacao) {
        location.replace(url.href);
        return true;
      }
      return false;
    }
  }

  function aplicarBusca() {
    const q = busca.value.trim().toLowerCase();
    let visiveis = 0;
    for (const el of grade.children) {
      const ok = !q || el.dataset.busca.includes(q);
      el.style.display = ok ? '' : 'none';
      if (ok) visiveis++;
    }
    if (infoImp) {
      const total = grade.children.length;
      const horiz = selCat ? ehHorizontal(selCat.value) : false;
      const modo = horiz ? 'A4 em pé · 2×5 (10/folha)' : 'A4 deitado · 5×2 (10/folha)';
      infoImp.textContent = q ? `${visiveis}/${total} cartas · ${modo}` : `${total} cartas · ${modo}`;
    }
  }

  function renderizarCategoria() {
    document.body.dataset.pronto = '0';
    const chave = selCat ? selCat.value : 'projetos';
    const horiz = ehHorizontal(chave);
    grade.classList.toggle('print-h', horiz);
    if (estiloPag) {
      estiloPag.textContent = horiz
        ? '@page { size: A4 portrait; margin: 8.5mm 18mm; }'
        : '@page { size: A4 landscape; margin: 18mm 8.5mm; }';
    }
    grade.textContent = '';
    for (const c of filtrarCategoria(chave)) montar(c, grade);
    aplicarBusca();
    document.body.dataset.pronto = '1';
  }

  zoom.addEventListener('input', () => document.documentElement.style.setProperty('--mm', zoom.value + 'mm'));
  document.documentElement.style.setProperty('--mm', zoom.value + 'mm');

  if (selCat) {
    selCat.addEventListener('change', () => {
      if (atualizarUrl(true)) return;
      renderizarCategoria();
    });
  }
  busca.addEventListener('input', () => {
    aplicarBusca();
    atualizarUrl(false);
  });
  busca.addEventListener('search', () => {
    if (!busca.value.trim() && new URLSearchParams(location.search).has('q')) {
      atualizarUrl(true);
    }
  });
  if (formFiltros) {
    formFiltros.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (!atualizarUrl(true)) aplicarBusca();
    });
  }
  document.getElementById('imprimir').addEventListener('click', () => window.print());

  renderizarCategoria();
  if (semImagem.size) console.warn('Ícones sem imagem (viram texto):', [...semImagem].sort().join(', '));
})();
