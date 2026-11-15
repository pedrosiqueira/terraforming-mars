"use strict";

/* ===========================================================================
   Cartas de Terraforming Mars — renderização.

   Depende de dados.js (gerado por gerar_cartas.py), que define:
     IMGS   nome -> caminho relativo da imagem em imgs/
     CARTAS lista de cartas (uma linha do cartas.csv cada)

   Filtro opcional pela URL:  cartas.html?only=008,035,P36
   =========================================================================== */

window.onerror = function (msg, src, l, c) {
  document.title = "ERRO JS: " + msg + " @" + l + ":" + c;
};

/* ---------------------------------------------------------------------------
   Geometria (em mm) — espelha a tabela de divisões no topo de cartas.css
--------------------------------------------------------------------------- */
const COLS7 = [2.45, 9.75, 17.05, 24.35, 31.65, 38.95, 46.25];
const MIN_CELULA = 7.3;           /* lado mínimo de uma célula de efeito */
const X_INICIO = 2.45;            /* borda esquerda útil */

/* Linhas de efeito abaixo da imagem principal. `seloAlto`: a linha divide
   espaço com o selo de expansão posicionado mais acima (Vênus/Turmoil). */
const LINHAS = [
  { y: 55.35, largura: 51.1, campos: ["tag21", "tag22", "tag23", "tag24", "tag25", "tag26", "tag27"] },
  { y: 62.65, largura: 51.1, campos: ["tag31", "tag32", "tag33", "tag34", "tag35", "tag36"], seloAlto: true },
  { y: 69.95, largura: 36.5, campos: ["tag41", "tag42", "tag43", "tag44", "tag45"] },
];

/* Tags da faixa superior: campo -> x (y fixo em 2.45) */
const TAGS_TOPO = { tag15: 31.65, tag16: 38.95, tag17: 46.25 };
const Y_TAGS_TOPO = 2.45;

/* Selos de expansão: expansão -> y (x é sempre X_SELO) */
const X_SELO = 49.9;
const Y_SELO_BAIXO = 69.95;
const Y_SELO_ALTO = 66.3;
const SELOS = {
  "exp-corporate": Y_SELO_BAIXO,
  "exp-promo": Y_SELO_BAIXO,
  "exp-prelude": Y_SELO_BAIXO,
  "exp-colonies": Y_SELO_BAIXO,
  "exp-venus": Y_SELO_ALTO,
  "exp-turmoil": Y_SELO_ALTO,
};

const FONTE_TITULO = 3.2;
const FONTE_TITULO_MIN = 2.2;
const MM_PX = 96 / 25.4;          /* conversão de reserva px -> mm */

/* ---------------------------------------------------------------------------
   Utilitários de DOM
--------------------------------------------------------------------------- */
const board = document.getElementById("board");

function el(tag, cls, pai) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (pai) pai.appendChild(n);
  return n;
}

function posicionar(elemento, x, y, largura) {
  elemento.style.left = x + "mm";
  elemento.style.top = y + "mm";
  if (largura !== undefined) elemento.style.width = largura + "mm";
}

function caminhoImagem(nome) {
  return IMGS[nome] || null;
}

function imgEm(pai, nome, cls) {
  const src = caminhoImagem(nome);
  if (!src) return null;
  const img = document.createElement("img");
  img.src = src;
  if (cls) img.className = cls;
  img.title = nome;
  pai.appendChild(img);
  return img;
}

/* Célula 7,3 x 7,3 mm só com imagem (tags da faixa superior). */
function slotImg(pai, x, y, nome) {
  const d = el("div", "slot-img", pai);
  posicionar(d, x, y);
  const img = document.createElement("img");
  img.src = caminhoImagem(nome) || ("imgs/" + nome + ".png");
  img.title = nome;
  d.appendChild(img);
  return d;
}

function tokensDe(texto) {
  return (texto || "").trim().split(/\s+/).filter(Boolean);
}

/* ---------------------------------------------------------------------------
   Tokens: texto ou imagem, conforme existir em imgs/
--------------------------------------------------------------------------- */

/* Marcador "any-": ícone com círculo translúcido por cima.
   Ex.: "any-prod-titanium" -> ícone prod-titanium com o círculo. */
function tokenAny(pai, t) {
  if (!t.startsWith("any-")) return false;
  const base = t.slice(4);
  if (!caminhoImagem(base)) return false;
  const caixa = el("span", "any-caixa", pai);
  imgEm(caixa, base);
  el("span", "any-circ", caixa);
  return true;
}

/* Token de requisites/contexto/VP: imagem se existir, senão texto. */
function tokenRq(pai, t, clsTxt) {
  if (tokenAny(pai, t)) return;
  if (imgEm(pai, t)) return;
  el("span", clsTxt || "rq-txt", pai).textContent = t;
}

/* Token de linha de efeito: sinal colorido, número ou ícone grande.
   Tokens compostos ("+2", "-3", "+5") também ficam coloridos. */
function tokenEfeito(pai, t) {
  if (tokenAny(pai, t)) return;
  if (imgEm(pai, t)) return;
  let cls = "ef-txt";
  if (t === "+" || /^\+\d/.test(t))     cls += " ef-mais";
  else if (t === "-" || /^-\d/.test(t)) cls += " ef-menos";
  el("span", cls, pai).textContent = t;
}

function renderTokens(pai, texto, renderToken = tokenRq) {
  const tokens = tokensDe(texto);
  for (const t of tokens) renderToken(pai, t);
  return tokens.length > 0;
}

/* Reduz fontes e ícones do requisites/contexto até caber na caixa.
   A escala é aplicada pela variável CSS --esc. */
function ajustarEscala(caixa, minimo) {
  caixa.style.setProperty("--esc", 1);
  const n = caixa.children.length;
  if (!n) return;
  const distancia = caixa.clientWidth - 1.2;   /* folga p/ arredondamento */
  let largura = 0;
  for (const filho of caixa.children) largura += filho.offsetWidth;
  if (n > 1) {
    const gapPx = parseFloat(getComputedStyle(caixa).columnGap) || 0;
    largura += gapPx * (n - 1);
  }
  if (largura > distancia) {
    const esc = Math.max(minimo, distancia / largura);
    caixa.style.setProperty("--esc", esc.toFixed(3));
  }
}

/* ---------------------------------------------------------------------------
   VP: "2" | "1/tile-city" | "½ rec-microbe" | "⅓ tile-city" | "*1/tile-ocean" | "-2"
   Número (dígitos ou frações unicode) no globo de Marte; o que sobrar à
   esquerda ou vier depois de "/" é listado ao lado como ícones/texto.
--------------------------------------------------------------------------- */
const NUM_VP = /^[-*.]?[0-9½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]+$/;

function renderVP(cfg, pai) {
  const valor = (cfg.vp || "").trim();
  if (!valor) return;

  const partes = valor.split("/");
  const esquerda = tokensDe(partes[0]);
  const direita = tokensDe(partes[1]);

  /* número do lado esquerdo (aceita *, -, . e frações unicode) */
  let numero = "";
  const extras = [];
  for (const t of esquerda) {
    if (!numero && NUM_VP.test(t)) numero = t.replace(/\*/g, "");
    else extras.push(t);
  }

  const caixa = el("div", "vp", pai);

  const marcador = document.createElement("img");
  marcador.className = "vp-marcador";
  marcador.src = caminhoImagem("g-mars") || "imgs/g-mars.png";
  caixa.appendChild(marcador);

  /* número e ícones lado a lado, centrados sobre o globo */
  const composto = extras.length || direita.length;
  const linha = el("div", "vp-linha" + (composto ? " multi" : ""), caixa);

  el("span", "vp-num", linha).textContent = numero || valor;   /* fallback: valor inteiro */

  for (const t of extras) tokenRq(linha, t, "txt");
  if (direita.length) {
    if (extras.length || numero) el("span", "sep", linha).textContent = "/";
    for (const t of direita) tokenRq(linha, t, "txt");
  }
}

/* ---------------------------------------------------------------------------
   Texto (coluna "text"): parágrafo as-is que ocupa o espaço livre das linhas
   de efeito como água — começa logo depois do conteúdo ocupado de cada linha
   e escorre para as linhas de baixo, sem nunca sobrepor ícones.
--------------------------------------------------------------------------- */

/* Uma fatia por linha de efeito: do fim do conteúdo ocupado até a borda
   direita útil. Só entram fatias com pelo menos uma célula de largura. */
function calcularFatias(cfg, card, celDom) {
  /* escala real px/mm (zoom da tela não afeta a proporção) */
  const sonda = el("div", "sonda-mm", card);
  const pxmm = sonda.offsetWidth / 10 || MM_PX;
  sonda.remove();

  const exp = (cfg.expansion || "").trim();
  const fatias = [];
  for (const linha of LINHAS) {
    let direita = X_INICIO + linha.largura;
    if (linha.seloAlto && SELOS[exp] === Y_SELO_ALTO) direita = X_SELO;

    let fimConteudo = X_INICIO;
    let temOcupado = false;
    for (const campo of linha.campos) {
      const info = celDom[campo];
      if (!info) continue;
      temOcupado = true;
      fimConteudo = Math.max(fimConteudo, info.x + info.el.offsetWidth / pxmm);
    }

    if (!temOcupado) {
      fatias.push({ x: X_INICIO, y: linha.y, w: direita - X_INICIO });
      continue;
    }
    const x0 = fimConteudo + 0.2;                /* folga depois do conteúdo */
    if (direita - x0 >= MIN_CELULA) fatias.push({ x: x0, y: linha.y, w: direita - x0 });
  }
  return fatias;
}

/* Distribui as palavras pelas fatias; devolve o que não coube. */
function distribuirTexto(texto, fatias, card, tamFonte) {
  let restante = texto;
  for (const f of fatias) {
    if (!restante) break;

    const bloco = el("div", "card-texto", card);
    posicionar(bloco, f.x, f.y, f.w);
    bloco.style.fontSize = tamFonte + "mm";

    const palavras = restante.split(/\s+/);
    let cabem = palavras.length;
    while (cabem > 0) {
      bloco.textContent = palavras.slice(0, cabem).join(" ");
      if (bloco.scrollHeight <= bloco.clientHeight + 0.5) break;
      cabem--;
    }
    if (cabem <= 0) { bloco.textContent = ""; break; }
    restante = palavras.slice(cabem).join(" ");
  }
  return restante;
}

function renderTexto(cfg, card, celDom) {
  const texto = (cfg.text || "").trim();
  if (!texto) return;

  const fatias = calcularFatias(cfg, card, celDom);

  /* se não couber, tenta de novo com fonte menor */
  for (let tam = 3.2; tam >= 2.3; tam -= 0.3) {
    for (const b of card.querySelectorAll(".card-texto")) b.remove();
    if (!distribuirTexto(texto, fatias, card, tam)) break;
  }
}

/* ---------------------------------------------------------------------------
   Partes da carta
--------------------------------------------------------------------------- */
function renderBordas(card) {
  el("div", "borda-externa", card);
  el("div", "borda-interna", card);
}

/* Imagem principal: sem banner em imgs/banner/ a área fica transparente. */
function renderBanner(cfg, card) {
  const caixa = el("div", "image", card);
  const img = document.createElement("img");
  img.src = "imgs/banner/" + cfg.id + ".png";
  img.alt = cfg.title;
  img.onerror = () => img.remove();
  caixa.appendChild(img);
}

/* Faixa amarela: coluna requisites e/ou tag12/tag13/tag14. */
function renderRequisites(cfg, card) {
  const tokens = [cfg.requisites, cfg.tag12, cfg.tag13, cfg.tag14]
    .map(v => (v || "").trim())
    .filter(Boolean)
    .join(" ")
    .trim();
  if (!tokens) return;
  const rq = el("div", "requisites", card);
  renderTokens(rq, tokens);
  ajustarEscala(rq, 0.55);
}

function gradienteTitulo(tipo) {
  tipo = (tipo || "").toLowerCase();
  if (tipo.includes("event")) return "grad-red";
  if (tipo.includes("activa") || tipo.includes("active")) return "grad-blue";
  return "grad-green";
}

function renderTitulo(cfg, card) {
  const titulo = el("div", "title " + gradienteTitulo(cfg.type), card);
  titulo.textContent = cfg.title;
  return titulo;
}

/* Custo (slot tag11): ícone de M₡ com o número por cima. */
function renderCusto(cfg, card) {
  if (!(cfg.cost || "").trim()) return;
  const custo = el("div", "slot-custo", card);
  const img = document.createElement("img");
  img.src = caminhoImagem("rec-megacredit") || "imgs/rec-megacredit.png";
  custo.appendChild(img);
  el("span", "custo-num", custo).textContent = cfg.cost;
}

function renderTagsTopo(cfg, card) {
  for (const [campo, x] of Object.entries(TAGS_TOPO)) {
    if (cfg[campo]) slotImg(card, x, Y_TAGS_TOPO, cfg[campo]);
  }
}

/* Linhas de efeito: células de 7,3 mm mínimos, com o conteúdo crescendo para
   a direita (ex.: "- prod-megacredit prod-heat"). Devolve campo -> {el, x}
   para o texto medir o espaço ocupado. */
function renderLinhasEfeito(cfg, card) {
  const celDom = {};
  for (const linha of LINHAS) {
    const fileira = el("div", "efeito-linha", card);
    fileira.style.top = linha.y + "mm";
    fileira.style.width = linha.largura + "mm";
    linha.campos.forEach((campo, i) => {
      const valor = (cfg[campo] || "").trim();
      if (!valor) {
        el("div", "efeito-vazio", fileira);
        return;
      }
      const cel = el("div", "efeito-cel", fileira);
      renderTokens(cel, valor, tokenEfeito);
      if (!cel.querySelector("img")) cel.classList.add("so-txt");
      celDom[campo] = { el: cel, x: COLS7[i] };
    });
  }
  return celDom;
}

function renderSelo(cfg, card) {
  const exp = (cfg.expansion || "").trim();
  if (!Object.hasOwn(SELOS, exp)) return;
  const d = el("div", "expansi", card);
  posicionar(d, X_SELO, SELOS[exp]);
  const img = document.createElement("img");
  img.src = "imgs/" + exp + ".svg";
  d.appendChild(img);
}

function renderContexto(cfg, card) {
  if (!(cfg.context || "").trim()) return;
  const ctx = el("div", "context", card);
  renderTokens(ctx, cfg.context);
  ajustarEscala(ctx, 0.6);
}

function renderId(cfg, card) {
  el("div", "id", card).textContent = cfg.id;
}

/* Reduz a fonte do título até caber na caixa. */
function ajustarTitulo(titulo) {
  let tam = FONTE_TITULO;
  while (tam > FONTE_TITULO_MIN && titulo.scrollHeight > titulo.clientHeight + 0.5) {
    tam -= 0.15;
    titulo.style.fontSize = tam + "mm";
  }
}

/* ---------------------------------------------------------------------------
   Carta
--------------------------------------------------------------------------- */
function renderCarta(cfg) {
  const card = el("div", "card", board);
  card.dataset.id = cfg.id;

  renderBordas(card);
  renderBanner(cfg, card);
  renderRequisites(cfg, card);
  const titulo = renderTitulo(cfg, card);
  renderCusto(cfg, card);
  renderTagsTopo(cfg, card);
  const celDom = renderLinhasEfeito(cfg, card);
  renderTexto(cfg, card, celDom);
  renderVP(cfg, card);
  renderSelo(cfg, card);
  renderContexto(cfg, card);
  renderId(cfg, card);
  ajustarTitulo(titulo);
}

/* ---------------------------------------------------------------------------
   Início
--------------------------------------------------------------------------- */
function main() {
  const so = new URLSearchParams(location.search).get("only");
  const filtro = so ? new Set(so.split(",").map(s => s.trim())) : null;

  for (const c of CARTAS) {
    if (!c.id || !c.title) continue;                       /* linhas incompletas da planilha */
    if (filtro && !filtro.has(String(c.id))) continue;
    renderCarta(c);
  }
}

main();
