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

/* Cartas com linha de ação (coluna "action"): a linha fica abaixo do title,
   antes da imagem, e ocupa o espaço de uma linha de efeito — por isso estas
   cartas usam só 2 linhas (sem a da tag4), deslocadas para baixo; a imagem
   principal completa o espaço até a primeira linha. `seloAlto` passa para a
   primeira linha, que passa a dividir espaço com o selo (Vênus/Turmoil). */
const LINHAS_ACAO = [
  { y: 62.65, largura: 51.1, campos: ["tag21", "tag22", "tag23", "tag24", "tag25", "tag26", "tag27"], seloAlto: true },
  { y: 69.95, largura: 36.5, campos: ["tag31", "tag32", "tag33", "tag34", "tag35", "tag36"] },
];

const Y_ACAO = 17.05;             /* topo da linha de ação (= topo da imagem) */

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
   Texto (coluna "text"): um único parágrafo que ocupa o espaço livre das
   linhas de efeito como água. Um contêiner cobre as três linhas e, dentro
   dele, blocos "float" invisíveis reservam as áreas ocupadas (células de
   efeito, selo de expansão, VP); o navegador faz o texto escorrer em volta,
   sem nunca sobrepor os ícones.
--------------------------------------------------------------------------- */
const X_FIM = 51.1 + 2.45;                 /* borda direita útil */
const LINHAS_POR_CELULA = 2;               /* linhas de texto por linha de efeito */
const PAD_TEXTO = 0.4;                     /* recuo lateral do texto */
const FOLGA_CONTEUDO = 0.2;                /* espaço depois do conteúdo ocupado */

/* Para cada linha de efeito: largura (mm) a reservar à esquerda e à direita,
   medidas a partir da borda útil do contêiner de texto. */
function calcularReservas(cfg, card, celDom, linhas) {
  /* escala real px/mm (zoom da tela não afeta a proporção) */
  const sonda = el("div", "sonda-mm", card);
  const pxmm = sonda.offsetWidth / 10 || MM_PX;
  sonda.remove();

  const exp = (cfg.expansion || "").trim();
  const larguraTexto = X_FIM - X_INICIO - 2 * PAD_TEXTO;
  return linhas.map(linha => {
    let direita = X_INICIO + linha.largura;
    if (linha.seloAlto && SELOS[exp] === Y_SELO_ALTO) direita = X_SELO;
    const dir = X_FIM - direita;

    let fimConteudo = X_INICIO;
    let temOcupado = false;
    for (const campo of linha.campos) {
      const info = celDom[campo];
      if (!info) continue;
      temOcupado = true;
      fimConteudo = Math.max(fimConteudo, info.x + info.el.offsetWidth / pxmm);
    }
    if (!temOcupado) return { esq: 0, dir };

    const x0 = fimConteudo + FOLGA_CONTEUDO;
    /* sobrou menos que uma célula: a linha inteira fica reservada */
    if (direita - x0 < MIN_CELULA) return { esq: larguraTexto, dir: 0 };
    return { esq: x0 - X_INICIO, dir };
  });
}

/* Bloco invisível de uma linha (7,3 mm de altura) que o texto contorna. */
function reservar(bloco, lado, largura) {
  const r = el("div", "txt-reserva txt-" + lado, bloco);
  r.style.width = largura + "mm";
  r.setAttribute("aria-hidden", "true");
}

/* Devolve o y (mm) onde termina a última linha de texto usada; sem texto,
   devolve o topo da área de texto. */
function renderTexto(cfg, card, celDom, linhas) {
  const yTexto = linhas[0].y;
  const alturaTexto = linhas.length * MIN_CELULA;
  const texto = (cfg.text || "").trim();
  if (!texto) return yTexto;

  const bloco = el("div", "card-texto", card);
  posicionar(bloco, X_INICIO, yTexto, X_FIM - X_INICIO);
  bloco.style.height = alturaTexto + "mm";

  for (const r of calcularReservas(cfg, card, celDom, linhas)) {
    reservar(bloco, "esq", r.esq);
    reservar(bloco, "dir", r.dir);
  }
  el("span", "", bloco).textContent = texto;
  const marca = el("span", "", bloco);          /* vazio: marca onde o texto termina */

  /* se não couber, tenta de novo com fonte menor */
  for (let tam = 3.2; tam >= 2.3; tam -= 0.3) {
    bloco.style.fontSize = tam + "mm";
    if (bloco.scrollHeight <= bloco.clientHeight + 0.5) break;
  }

  /* última linha usada (0..5), medida em proporção da altura do contêiner,
     o que a deixa independente de zoom e de conversão px/mm */
  const nLinhas = linhas.length * LINHAS_POR_CELULA;
  const centro = marca.offsetTop + marca.offsetHeight / 2;
  const idx = Math.min(nLinhas - 1, Math.floor(centro / (bloco.clientHeight / nLinhas)));
  return yTexto + (idx + 1) * (MIN_CELULA / LINHAS_POR_CELULA);
}

/* ---------------------------------------------------------------------------
   Partes da carta
--------------------------------------------------------------------------- */
function renderBordas(card) {
  el("div", "borda-externa", card);
  el("div", "borda-interna", card);
}

/* Imagem principal: sem banner em imgs/banner/ a área fica transparente.
   O topo varia: cartas com linha de ação têm a imagem começando mais abaixo
   (a linha de ação cresce sobre ela); a base termina sempre na 1ª linha. */
function renderBanner(cfg, card, topo, altura) {
  const caixa = el("div", "image", card);
  caixa.style.top = topo + "mm";
  caixa.style.height = altura + "mm";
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

/* ---------------------------------------------------------------------------
   Linha de ação (coluna "action"): logo abaixo do title, antes da imagem.
   Altura mínima de uma célula (7,3 mm); se o conteúdo precisar de mais, a
   linha desce e a imagem principal encolhe. Devolve a altura real em mm
   para posicionar a imagem.
--------------------------------------------------------------------------- */
function temAcao(cfg) {
  return !!(cfg.action || "").trim();
}

function renderAcao(cfg, card) {
  const sonda = el("div", "sonda-mm", card);
  const pxmm = sonda.offsetWidth / 10 || MM_PX;
  sonda.remove();

  const linha = el("div", "acao-linha", card);
  posicionar(linha, X_INICIO, Y_ACAO);
  renderTokens(linha, cfg.action, tokenEfeito);
  return Math.max(MIN_CELULA, linha.offsetHeight / pxmm);
}

/* Linhas de efeito: células de 7,3 mm mínimos, com o conteúdo crescendo para
   a direita (ex.: "- prod-megacredit prod-heat"). Devolve campo -> {el, x}
   para o texto medir o espaço ocupado. */
function renderLinhasEfeito(cfg, card, linhas) {
  const celDom = {};
  for (const linha of linhas) {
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

/* Contexto: ancorado na última linha (84,55 mm) e, se faltar espaço, cresce
   para cima sobre as linhas livres — sem células de efeito nem texto. A borda
   superior acompanha o topo. A fonte diminui até caber no espaço disponível. */
const Y_CONTEXTO_BASE = 77.25;             /* topo da última linha */
const Y_CONTEXTO_FIM = 84.55;
const ESC_CONTEXTO_MIN = 0.6;
const ESC_CONTEXTO_PASSO = 0.05;

/* Topo (mm) do espaço que o contexto pode ocupar: logo abaixo da última
   linha de efeito com células e da última linha de texto. */
function topoLivreContexto(celDom, fimTexto, linhas) {
  let topo = Math.max(linhas[0].y, fimTexto);
  for (const linha of linhas) {
    if (linha.campos.some(campo => celDom[campo])) {
      topo = Math.max(topo, linha.y + MIN_CELULA);
    }
  }
  return Math.min(topo, Y_CONTEXTO_BASE);
}

const LARGURA_CARTA = 56;
const LARGURA_CONTEXTO_COM_VP = 36.5;      /* termina onde começa o VP (38,95) */
const FOLGA_ID = 0.5;

/* Com VP, o contexto fica à esquerda dele. Sem VP, ocupa a largura útil toda,
   menos o que ainda estiver no canto direito: o selo de expansão e o id. */
function larguraContexto(cfg, card) {
  if ((cfg.vp || "").trim()) return LARGURA_CONTEXTO_COM_VP;

  let direita = X_FIM;
  if (Object.hasOwn(SELOS, (cfg.expansion || "").trim())) direita = X_SELO;

  const id = card.querySelector(".id");
  if (id) {
    const pxmm = card.offsetWidth / LARGURA_CARTA;
    direita = Math.min(direita, X_FIM - id.offsetWidth / pxmm - FOLGA_ID);
  }
  return direita - X_INICIO;
}

function renderContexto(cfg, card, celDom, fimTexto, linhas) {
  if (!(cfg.context || "").trim()) return;
  const ctx = el("div", "context", card);
  ctx.style.width = larguraContexto(cfg, card) + "mm";
  renderTokens(ctx, cfg.context);

  /* altura máxima = do topo livre até a base; a mínima (1 linha) vem do CSS */
  ctx.style.maxHeight = (Y_CONTEXTO_FIM - topoLivreContexto(celDom, fimTexto, linhas)) + "mm";
  for (let esc = 1; esc >= ESC_CONTEXTO_MIN - 1e-9; esc -= ESC_CONTEXTO_PASSO) {
    ctx.style.setProperty("--esc", esc.toFixed(2));
    if (ctx.scrollHeight <= ctx.clientHeight + 0.5) break;
  }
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

  const linhas = temAcao(cfg) ? LINHAS_ACAO : LINHAS;

  renderBordas(card);
  const topoImagem = temAcao(cfg) ? Y_ACAO + renderAcao(cfg, card) : Y_ACAO;
  renderBanner(cfg, card, topoImagem, linhas[0].y - topoImagem);
  renderRequisites(cfg, card);
  const titulo = renderTitulo(cfg, card);
  renderCusto(cfg, card);
  renderTagsTopo(cfg, card);
  const celDom = renderLinhasEfeito(cfg, card, linhas);
  const fimTexto = renderTexto(cfg, card, celDom, linhas);
  renderVP(cfg, card);
  renderSelo(cfg, card);
  renderId(cfg, card);                          /* antes do contexto: ele mede o id */
  renderContexto(cfg, card, celDom, fimTexto, linhas);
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
