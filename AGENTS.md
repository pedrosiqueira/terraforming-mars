# AGENTS.md

Instruções para agentes de IA (Antigravity, Codex, OpenCode, Cursor, Claude Code etc.) que trabalham neste projeto. Para humanos, ver o [README.md](README.md).

## O projeto

Cartas personalizadas de Terraforming Mars. Os dados de cada carta ficam na planilha `cartas` do `terraforming-mars.ods` (editada pelo usuário no LibreOffice); um script Python converte a planilha em `dados.js` e uma página HTML/CSS/JS monta as cartas no navegador, em tamanho real, prontas para imprimir em A4 deitado (10 cartas por folha).

## Fonte da verdade

**A especificação completa do desenho das cartas está no [README.md](README.md), seção "Esquema das cartas".** Leia-a antes de mexer em `cartas.js`, `cartas.css` ou `gerar_cartas.py`.

- As regras do esquema valem mais do que qualquer suposição ou do que o comportamento atual do código. Se o código divergir do esquema, o esquema está certo.
- Em caso de dúvida ou ambiguidade, **pergunte ao usuário antes de decidir**.
- Quando o usuário pedir uma mudança de comportamento ou de medida, atualize também o esquema no README.md, para que ele continue descrevendo exatamente o que o código faz.

## Arquivos

| Arquivo | Papel | Editar? |
| --- | --- | --- |
| `terraforming-mars.ods` | Fonte única dos dados (planilha `cartas`, uma carta por linha). Binário. | Só o usuário, no LibreOffice. Não altere. |
| `imgs/` | Ícones (nome sem extensão = token da planilha, ex.: `tag-space`). | Só se pedido. |
| `imgs/banner/<id>.png` | Arte de cada carta (`001.png`, `P42.png`...). `id.png` é só o nome-modelo. | Só se pedido. |
| `gerar_cartas.py` | Lê o `.ods` e `imgs/`, escreve `dados.js` (`CARTAS`, `IMAGENS`, `BANNERS`) e avisa ícones faltando. | Sim. |
| `dados.js` | **Gerado.** | Nunca à mão: rode o script. |
| `cartas.html` | Página (barra com filtro, zoom e botão imprimir). | Sim. |
| `cartas.css` | Layout em mm (variável `--mm`), cores por tipo, regras de impressão (`@page`). | Sim. |
| `cartas.js` | Interpreta os tokens e monta/ajusta cada carta (redução de fonte para caber, texto que contorna as linhas etc.). | Sim. |

## Comandos

Ambiente Windows (PowerShell). Python via `py`.

```powershell
pip install odfpy        # dependência única do script
py gerar_cartas.py       # regenera dados.js (rodar após mudar o .ods, imgs/ ou o script)
py gerar_cartas.py outro.ods "outra planilha"   # opcional
```

Não há build, bundler nem testes automatizados: o HTML abre direto do disco (`cartas.html`), sem servidor. Para verificar uma mudança visual, regenere `dados.js` se necessário e confira as cartas no navegador (tela e visualização de impressão, escala 100%, sem cabeçalhos/rodapés).

## Convenções

- Idioma: português do Brasil em nomes de variáveis/funções, comentários, mensagens e documentação (o código já segue isso: `ler_cartas`, `mapear_imagens`, `CARTAS`, `IMAGENS`...). Os nomes das colunas da planilha ficam em inglês (`title`, `cost`, `div71`...), como estão.
- Medidas em milímetros, exatamente as do esquema; 1 mm do esquema = 1 mm no papel.
- Fundo transparente em tudo (pensando na impressão); só os elementos listados no esquema têm preenchimento.
- JavaScript puro no navegador, sem dependências externas nem frameworks. Python só com a biblioteca padrão + odfpy.
- Arquivos em UTF-8.
- Mantenha as mudanças pequenas e focadas no pedido; não reformate arquivos inteiros.
- Não faça commit nem push sem o usuário pedir.

## Direção de arte dos banners (projetos)

- **Estilo:** cel-shaded / quadrinhos sci-fi — traço de tinta escuro limpo e firme, blocos de cor vibrantes em tons planos/em degraus e brilhos especulares nítidos. Usar `imgs/banner/002.webp` como âncora visual de estilo.
- **Formato e proporção:** WebP otimizado (`quality=82`, `method=6`), proporção exata **7:4** (`630×360` px, ~313 DPI na área de `51,1 × 29,2 mm`), *full bleed* (sem bordas, molduras ou margens brancas). Ao salvar `<id>.webp`, remover eventual arquivo antigo do mesmo `<id>` com outra extensão (`.png`/`.svg`) para evitar aviso de duplicidade, e rodar `py gerar_cartas.py`.
- **Tema furry sci-fi (só quando faz sentido):** personagens antropomórficos originais (inspiração *Star Fox*), usados **apenas** quando a carta pede pessoas/equipes (treinamento, consórcios, laboratórios, postos de pesquisa etc.). Cartas de fenômenos cósmicos, paisagens, máquinas ou megaconstruções (ex.: `009 Asteroide`, `010 Cometa`) devem focar somente no próprio fenômeno/estrutura, sem forçar personagens.
- **Composição limpa e tom:** 1–2 elementos focais fortes, bom espaço negativo e pouca informação visual para leitura clara quando impresso pequeno (`51,1 × 29,2 mm`). Tom sci-fi sério, épico e charmoso — evitar caretas ou expressões exageradas/cômicas.
- **Proteção ambiental realista:** em ambiente **externo** (Marte, luas ou espaço), **todos** os personagens devem usar traje espacial completo e selado, com **capacete bolha/visor totalmente fechado** (orelhas, focinho e pelo 100% dentro do vidro; nunca sem capacete ou com visor aberto). Personagens sem capacete **somente** em interiores claramente pressurizados (ponte de nave, laboratório, estação fechada).
- **Zero texto:** não incluir texto, letras, números, códigos no casco, logotipos, marcas d'água, balões de fala, onomatopeias ou HUD nas ilustrações.
