# Terraforming Mars

Cartas personalizadas de Terraforming Mars: os dados ficam na planilha `terraforming-mars.ods` e as cartas são montadas em HTML, prontas para imprimir.

```powershell
pip install odfpy        # uma vez só
py gerar_cartas.py       # sempre que o .ods ou as imagens mudarem
start cartas.html        # abre as cartas no navegador
```

## Esquema das cartas

> Versão de 05/12/2026. As regras daqui valem mais do que qualquer suposição. Em caso de dúvida, perguntar antes de decidir.

### 1. Entradas e saídas

**`terraforming-mars.ods`** (fonte única dos dados, editada no LibreOffice)

- Planilha `cartas`, uma carta por linha. A primeira linha é o cabeçalho com os nomes das colunas.
- A ordem das colunas não importa. Colunas com outros nomes são copiadas para `CARTAS`, mas ignoradas no desenho. Linhas sem `id` são ignoradas.
- Vale o texto exibido na célula, mesmo com formatação parcial (negrito em parte do texto etc.). Quebra de linha dentro da célula vira `\n`. Espaços nas pontas são removidos.
- Não existe mais `cartas.csv` nem `ods_to_csv.py`: o `gerar_cartas.py` lê o `.ods` direto (precisa do odfpy: `pip install odfpy`).
- Colunas: `id`, `title`, `cost`, `vp`, `type`, `expansion`, `requisites`, `div17`, `div16`, `div15`, `div12`, `div13`, `div14`, `action`, `div71`, `div81`, `div91`, `text`, `context`. Também devem ser aceitas as colunas opcionais `action2`, `diva1` e `divb1`.
- Coluna vazia = o elemento não existe na carta.
- O `id` é texto (ex.: `001`, `P42`).

**`imgs/`** (ícones e artes)

- O nome do arquivo sem extensão é o nome usado na planilha (`tag-space` → `imgs/tag-space.png`).
- Extensões aceitas: png, svg, jpg, jpeg, webp, gif.
- `imgs/g-mars` é o fundo do vp e `imgs/rec-megacredit` é a moeda do custo.
- `imgs/banner/`: a arte de cada carta. O nome `imgs/banner/id.png` é um **modelo** (placeholder): `id` deve ser trocado pelo id de cada carta, ou seja, a carta 001 usa `imgs/banner/001.png`, a 002 usa `imgs/banner/002.png`, a P42 usa `imgs/banner/P42.png` etc.
  - O arquivo `imgs/banner/id.png` em si, se existir, é ignorado.
  - Se a arte de uma carta não existir, nada é desenhado no lugar dela.
  - Os arquivos de `imgs/banner/` não entram no mapa de ícones.

**Arquivos gerados** (uma pasta só, ao lado do `terraforming-mars.ods` e de `imgs/`)

| Arquivo | Função |
| --- | --- |
| `gerar_cartas.py` | Lê a planilha `cartas` do `terraforming-mars.ods` e `imgs/` e escreve `dados.js` com as constantes `CARTAS`, `IMAGENS` e `BANNERS` (`BANNERS` liga o id da carta ao arquivo de `imgs/banner/`). |
| `dados.js` | Gerado pelo script. Não editar à mão. |
| `cartas.html`, `cartas.css`, `cartas.js` | Montam as cartas no navegador. |

Sempre que o `.ods` ou as imagens mudarem, rodar `py gerar_cartas.py` (opcional: `py gerar_cartas.py outro.ods "outra planilha"`; o padrão é `terraforming-mars.ods` e a planilha `cartas`).

### 2. Regras gerais

- **a)** Todas as medidas estão em milímetros. Origem no canto superior esquerdo da carta, exceto `context` e `id` (ver tabela). Na tabela: x e y = posição, l = largura, a = altura (decimais com vírgula).
- **b)** Se não tem x, o elemento é centralizado horizontalmente na carta.
- **c)** Se tem altura mas não tem largura, mantém a altura e escala a largura proporcionalmente à imagem; e o inverso também vale.
- **d)** Alinhamento do conteúdo (sempre com um recuo de 0,5 mm na esquerda em `div71` a `divb1` e no `text`, para não encostar na borda interna): centralizado na horizontal e na vertical em `title`, `vp`, `cost`, `requisites`, tags (`div12` a `div17`), `action` e `action2`. **Exceção (corrigida):** em `div71`, `div81`, `div91`, `diva1` e `divb1` o conteúdo começa no canto esquerdo (x = 2,45) e é centralizado só na vertical dentro da linha de 7,3.
- **e)** Se o conteúdo de `title`, `text`, `context` ou de uma linha div não couber, a fonte (e os ícones, nas linhas) vai diminuindo até caber. O `title` pode ter até duas linhas.
- **f)** Texto de `div71`, `div81`, `div91`, `diva1` e `divb1`: monoespaçado e em negrito; número com `+` (e o sinal `+` sozinho) em verde; número com `-` (e o sinal `-` sozinho) em vermelho. A mesma coloração vale em `action` e `action2`. Nas demais células e em `requisites` os sinais não são coloridos.
- **g)** Sem `vp`: não desenhar a imagem g-mars nem o texto do vp. Sem `requisites`: não desenhar o retângulo.
- **h)** **Fundo transparente:** a página e as cartas não têm cor de fundo (pensando na impressão). Só têm preenchimento: gradientes de `title` e de `requisites`, cinza do `id`, a imagem g-mars e as imagens dos ícones. As bordas outer border e inner border são apenas linhas, com cantos arredondados.
- **i)** **Impressão:** A4 **deitado** (paisagem), 10 cartas por página (5 colunas × 2 linhas), cada carta com 56 × 87 mm reais (1 mm do esquema = 1 mm no papel).
  - As cartas ficam **coladas** umas nas outras, sem espaço entre elas, para recortar menos com tesoura.
  - O conjunto de 5 × 2 cartas (280 × 174 mm) fica **centralizado** na horizontal e na vertical da página, dando a maior margem possível de cada lado: (297−280)/2 = 8,5 mm nas laterais e (210−174)/2 = 18 mm em cima e embaixo (`@page margin: 18mm 8.5mm`).
  - Na janela de impressão do navegador: escala 100% e sem cabeçalhos e rodapés.
  - Na tela, a página tem um zoom e um filtro por id ou título.
- **j)** **Espaço inseparável (nbsp):** em qualquer coluna de texto (`title`, `text`, `context`, `requisites`, `div*`, `action*`, `vp`), o termo `~` (til) é trocado por um espaço inseparável (U+00A0), que nunca quebra a linha. Também vale o termo `&nbsp;`. O til e o `&nbsp;` não aparecem na carta. Dois usos:
  1. Em `text`, `context` e `title`, juntar palavras, ex.: `Gasta 5~M₡` nunca separa o 5 do M₡.
  2. Nas linhas `div71` a `divb1` (fonte monoespaçada), alinhar ícones entre linhas: o `~` vale exatamente 1 caractere de largura, então `+3 prod-megacredit` na linha de cima e `~- prod-power` na de baixo deixam os dois ícones alinhados.

  O `~` deve ficar **colado** ao token (`~-` ou `~~-`), nunca separado por espaço: `~ -` são dois tokens e entra o espaço entre tokens (0,5 mm), que desalinha. O `~` no começo do token não impede a coloração do sinal (`~-` continua vermelho, `~+` continua verde).

### 3. Medidas e elementos

Medidas em mm (decimais com vírgula). Célula vazia = sem valor (ver regras b e c).

| Elemento | x | y | l | a | Observações |
| --- | --- | --- | --- | --- | --- |
| outer border | 0 | 0 | 56 | 87 | Transparente, apenas borda preta de 0,25 mm de espessura, com cantos arredondados (raio 3 mm). A própria carta é recortada nesse arredondamento. |
| inner border | 2,45 | 2,45 | 51,1 | 82,1 | Transparente, apenas borda de 0,3 mm de espessura, com cantos arredondados (raio 1,5 mm) e **na cor do tipo** da carta: type-automated = verde `#2b7c2f`, type-activa = azul `#1b5ea8`, type-event = vermelho `#a52020` (a mesma cor do fim do gradiente do title). |
| cost | 2,45 | 2,45 | | 7,3 | Imagem rec-megacredit com o valor de cost centralizado por cima (custo 0 também aparece). |
| requisites | 9,75 | 2,45 | 21,9 | 7,3 | Retângulo com gradiente amarelo, em profundidade **abaixo** das divs. O conteúdo da coluna requisites (imagens e textos) fica centralizado nele. Ocupa o mesmo lugar de div12, div13 e div14. Nos requisitos, depois do número que acompanha par-oxygen ou par-venus escrever `%`, e depois do número de par-temperature escrever `°C` (ex.: `par-oxygen ≤ 5` vira `≤ 5%`). |
| div12 | 9,75 | 2,45 | | 7,3 | Célula de 7,3 × 7,3, conteúdo centralizado. Coincide com o retângulo de requisites; não é usada pelos dados atuais. |
| div13 | 17,05 | 2,45 | | 7,3 | Idem div12. |
| div14 | 24,35 | 2,45 | | 7,3 | Idem div12 (usada hoje em `C09`, que tem 4 tags e não tem `requisites`). |
| div15 | 31,65 | 2,45 | | 7,3 | Célula de 7,3 × 7,3, conteúdo centralizado. As tags (`tag-*`) são preenchidas da direita para a esquerda na ordem das colunas: div17, depois div16, depois div15. O ícone da tag tem **sempre** 7,3 de altura (largura proporcional); nunca diminui para caber. |
| div16 | 38,95 | 2,45 | | 7,3 | Idem div15. |
| div17 | 46,25 | 2,45 | | 7,3 | Idem div15. |
| action | | 9,75 | | 7,3 | Sem x = centralizado. O conteúdo fica dentro de uma **caixa de borda azul** (ver "Caixa da ação/efeito" abaixo). Se existir, empurra tudo o que está abaixo 7,3 mm para baixo (title, image, div71 a divb1 e text). **Não** empurra o que é ancorado embaixo: vp, expansion, context e id. |
| action2 | | 17,05 | | 7,3 | Junto com action forma **uma caixa de borda azul só** em volta das duas linhas (ver "Caixa da ação/efeito"). Só existe junto com action. Se existir, empurra mais 7,3 mm para baixo tudo o que está abaixo dele (title passa a y = 24,35). |
| Caixa da ação/efeito | | | | | Caixa em volta do conteúdo de action. Quando também existe action2, é **uma caixa só** em volta das duas linhas (sem linha divisória entre elas), com a largura da linha mais larga (mais os recuos) e altura de 14,1 mm (2 × 7,3 − 0,5), e o conteúdo de cada linha fica centralizado na sua faixa de 7,3 mm. Borda azul `#1b5ea8` (a mesma cor das cartas do tipo ativo, var `--azul`) de 0,3 mm de espessura, cantos arredondados (raio 1,6 mm), sem preenchimento (transparente). Centralizada na horizontal; largura = a do conteúdo + 1 mm de recuo de cada lado (no máximo 50,5 mm; se passar, o conteúdo diminui). Com só action: altura 6,8 mm, centralizada na faixa de 7,3 mm (sobram 0,25 mm acima e abaixo). O ícone superscript- dentro dessa caixa não passa da borda azul. |
| div71 | 2,45 | 46,25 | | 7,3 | Largura = a do conteúdo (no máximo 51,1; se passar, diminui). Começa no canto esquerdo. Empurrada por action/action2. |
| div81 | 2,45 | 53,55 | | 7,3 | Idem div71. |
| div91 | 2,45 | 60,85 | | 7,3 | Idem div71. |
| diva1 | 2,45 | 68,15 | | 7,3 | Idem div71. |
| divb1 | 2,45 | 75,45 | | 7,3 | Idem div71. Coluna ainda não existe na planilha. |
| title | 2,45 | 9,75 | 51,1 | 7,3 | Retângulo com gradiente conforme o type da carta: type-automated = verde, type-activa = azul, type-event = vermelho. Texto branco, negrito, até duas linhas. Empurrado por action/action2. |
| image | | 17,05 | | 29,2 | Arte da carta: `imgs/banner/<id>.png`, com `<id>` = id da carta (ver entradas; `imgs/banner/id.png` é só o nome-modelo). Altura 29,2, largura proporcional, centralizada. Empurrada por action/action2 (termina onde começa div71). |
| text | 2,45 | 46,25 | | | Um único elemento de texto (classe `.card-texto`) que ocupa o espaço livre até o fim da borda interna (y 84,55) e escorre como água: fica **ao lado** do conteúdo de div71 a divb1 (à direita do que cada linha realmente ocupa, não abaixo da linha inteira) e contorna vp, expansion, id e context sem sobrepor. Começa em y 46,25 (mais os empurrões de action/action2). Alinhado à esquerda. A fonte diminui até caber. O text tem prioridade sobre o context: quando falta espaço, os dois diminuem juntos. |
| vp | 38,95 | 69,95 | | 14,6 | Imagem g-mars com o conteúdo da coluna vp centralizado por cima (número, ou ícones e frações como `1/rec-animal`). Texto preto em negrito com contorno dourado (cor `#d9a21b`), não branco. Largura proporcional à imagem. |
| expansion | 49,9 | 69,95 | 3,65 | 3,65 | Em profundidade **acima** do vp. É o local da primeira imagem; se houver mais de uma, empilha para cima (cada uma 3,65 × 3,65). `exp-standard` não tem imagem e não desenha nada. |
| context | 2,45 | 84,55 | | | x,y = canto inferior **esquerdo**. Texto em itálico, alinhado à esquerda (recuo de 0,5 mm para não encostar no canto arredondado), com borda superior. Ancorado na última linha e cresce para cima nas linhas livres (nunca sobe acima da parte de baixo da última linha div ocupada). Largura: até o vp (x 38,95) quando há vp; quando não há, até o fim da borda interna, descontada a largura do id. A fonte diminui até caber. |
| id | 53,55 | 84,55 | | | x,y = canto inferior **direito**. Em profundidade **acima** do vp. Fonte pequena, monoespaçada, fundo cinza; o canto inferior direito do fundo é arredondado (raio 1,5 mm) para acompanhar a inner border. |

### 4. Gramática dos tokens

Vale para as colunas `requisites`, `div*`, `action*`, `vp` e `expansion`.

- Os tokens são separados por espaço. Exceção: `/` e `*` funcionam como separadores mesmo sem espaço (`1/rec-animal` = `1`, `/`, `rec-animal`; `*1/tile-ocean` = `*`, `1`, `/`, `tile-ocean`).
- **Nome de ícone** = prefixo + nome, vira a imagem de mesmo nome em `imgs/`. Prefixos:

  | Prefixo | Significado |
  | --- | --- |
  | `rec-` | recursos |
  | `prod-` | produções |
  | `tag-` | tags |
  | `tile-` | peças do tabuleiro |
  | `par-` | parâmetros globais: `par-oxygen`, `par-temperature`, `par-venus` |
  | `g-` | genéricos: `g-tr`, `g-mars`... |
  | `exp-` | expansões |

- **Prefixo `any-`** antes do nome (`any-prod-titanium`, `any-rec-plant`) = vale para qualquer jogador: o mesmo ícone, com uma circunferência (anel) de gradiente vermelho-amarelo desenhada por cima dele.
- **Prefixo `superscript-`** antes do nome (`superscript-tag-venus`) = o ícone desenhado **pequeno**, no canto superior direito do ícone que vem imediatamente antes dele (altura = metade da do ícone de baixo, sobrando um pouco acima da borda de cima e metade da sua largura à direita da borda direita, sem invadir o item seguinte).
  - Ex.: `rec-microbe superscript-tag-venus` = um micróbio com uma tag de Vênus no cantinho; `+2 ( rec-microbe superscript-tag-venus | rec-animal superscript-tag-venus ) *`.
  - O `superscript-` vem sempre separado por espaço, logo depois do ícone que ele acompanha, e não ocupa um lugar próprio na linha.
  - Se não houver ícone imediatamente antes, é desenhado pequeno e solto, no alto da linha.
- **Números e sinais** (`+2`, `-2`, `3`, `12`, `+`, `-`) são texto. Símbolos como `→` `:` `*` `(` `)` `≤` `½` `⅓` `¼` são texto e aparecem como estão.
- O símbolo `|` significa *ou* e é desenhado como a palavra *ou* em itálico.
- Qualquer outra palavra (`olha`, `compra`, `discarta`, `ROUBA`, `city`) também é texto.
- Se um nome com prefixo de ícone não tiver imagem, vira texto e o `gerar_cartas.py` avisa.
- O termo `~` (ou `&nbsp;`) dentro de um token de texto vira um espaço inseparável de 1 caractere (ver regra j): `~-` é **um** token de dois caracteres, a largura de `+3`.

### 5. Tamanhos iniciais adotados

Reduzem sozinhos para caber, exceto o custo e as tags, que ficam sempre com 7,3 de altura.

| Elemento | Tamanho inicial |
| --- | --- |
| title | fonte 4,4 mm |
| text | fonte 2,6 mm |
| context | fonte 2,2 mm (itálico) |
| cost | fonte 4,6 mm (3,9 com dois dígitos) |
| linhas div71 a divb1 | fonte 4,2 mm e ícones de 6,6 mm de altura |
| action / action2 | fonte 3,8 mm e ícones de 5,6 mm de altura (cabem dentro da caixa azul) |
| tags | ícones de 7,3 mm |
| ícone superscript- | metade da altura do ícone que ele acompanha |
| requisites | fonte 3,7 mm e ícones de 5,6 mm |
| vp | número em 7 mm (4,8 mm quando há ícones) |
| id | fonte 1,9 mm |

## #todo

- verificar se a descrição bate com os elementos.
- pedir para todas as cartas que possuem vênus ter também o ícone de expansão de vênus
- imagens que faltam ser geradas:

| Nome em `imgs/` (sem extensão) | Significado | Cartas que usam |
| --- | --- | --- |
| `g-trade` | Ação de negociar com colônia (Trade) | `C07`, `C35`, `C44`, `C46`, `C47`, `P78`, `P90` |
| `g-fleet` | Frota comercial (Trade Fleet) | `C36`, `C39`, `C40` |
| `tag-none` | Símbolo de carta sem tag | `C04` |
| `g-delegate` | Delegado (também usado com `any-`) | `T02`, `T03`, `T07`, `T11`, `T16`, `P70`, `P72`, `P77`, `P83` |
| `g-chairman` | Presidente (Chairman, também com `any-`) | `T02`, `T10`, `T16`, `P91` |
| `g-leader` | Líder de partido (Party Leader) | `T16`, `X09` |
| `g-influence` | Influência | `T05`, `P71` |
| `g-party-mars-first` | Partido Marte Primeiro (Mars First) | `T07`, `T08`, `P74` |
| `g-party-scientists` | Partido Cientistas (Scientists) | `T05`, `T14`, `P85` |
| `g-party-unity` | Partido Unidade (Unity) | `T03`, `T09`, `P70` |
| `g-party-greens` | Partido Verdes (Greens) | `T06`, `T15`, `P82` |
| `g-party-reds` | Partido Vermelhos (Reds) | `T04`, `T12`, `P80` |
| `g-party-kelvinists` | Partido Kelvinistas (Kelvinists) | `T01`, `T13`, `P75` |
| `tile-empty` | Área vazia do tabuleiro | `T12`, `X56` |
| `rec-graphene` | Recurso de Grafeno | `X52` |
| `rec-disease` | Recurso de Doença (Disease) | `X69` |
| `g-nomads` | Cubo dourado dos Nômades | `X59` |