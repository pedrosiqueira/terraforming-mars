# Prompts detalhados para banners de prelúdio — Todas as 71 cartas (`P01`–`X80`)

Prompts independentes e prontos para copiar e colar no **Gemini Nano Banana**, cobrindo **todas as 71 cartas horizontais de prelúdio** da aba `preludios` (29 com personagens furry originais — 26 em interiores e 3 em ambiente externo com capacete bolha · 41 cenas puras sem personagem · 1 com micróbios).

- **Por que o banner é VERTICAL (`3:4`) em uma carta horizontal (`87 × 56 mm`)?**
  Na montagem horizontal de `preludios` ([cartas.js](cartas.js) e [README.md](README.md)), a arte fica confinada na **coluna esquerda** (`x = 2,45 mm`, largura fixa `29,2 mm`), acima do texto de `context`:
  - Cartas com `context` de **1 linha** (53 prelúdios, incluindo `P01`, `P03`, `P05`): caixa disponível de **`29,2 × 40,15 mm`** (`W/H = 0,727`).
  - Cartas com `context` de **2 linhas** (18 prelúdios, incluindo `P02`, `P04`): caixa disponível de **`29,2 × 37,60 mm`** (`W/H = 0,777`).
  - A proporção nativa **`3:4` (`W/H = 0,750`, retrato)** do Gemini Nano Banana preenche ~97% da área útil nos dois casos (`29,2 × 38,93 mm` e `28,2 × 37,60 mm`) e converte para **`360×480` px** em WebP (`~313 DPI`, mesma densidade de impressão dos `630×360` px usados nos projetos).
- **Estilo âncora:** quadrinhos sci-fi modernos *cel-shaded* — traço de tinta escuro limpo e firme, blocos de cor vibrantes com 2 a 3 degraus duros de sombra e brilhos especulares brancos nítidos, tomando [imgs/banner/002.webp](imgs/banner/002.webp) como referência visual.
- **Prompts 100% independentes:** não é necessário enviar nenhum prompt-base antes; cada seção traz todas as regras de formato, estilo, câmera, posição, iluminação e limpeza visual para funcionar em um chat isolado.

## Atalhos por seção

- [Como usar no Gemini Nano Banana](#como-usar-no-gemini-nano-banana)
- [Índice completo das 71 cartas](#índice-completo-das-71-cartas)
- **Seção 1:** Prelúdio (`P01`–`P35`) — 35 cartas
- **Seção 2:** Prelúdio 2 (`P43`–`P67`) — 25 cartas
- **Seção 3:** Promo Prelúdio (`X39`–`X80`) — 11 cartas
- [Conversão rápida para WebP `3:4` (`360×480`)](#conversão-rápida-para-webp-34-360480)

---

## Como usar no Gemini Nano Banana

1. **Selecione ou exija o formato vertical `3:4`:**
   Se a interface do Gemini oferecer seletor de proporção, escolha **`3:4` (retrato)** antes de gerar. Todos os prompts abaixo já reforçam explicitamente que a imagem final deve ser vertical (altura maior que a largura).
2. **Cuidado ao anexar `imgs/banner/002.webp` (armadilha de proporção):**
   O Gemini Nano Banana tende a herdar a proporção da imagem de referência anexada, e `002.webp` é horizontal (`7:4`). Por isso:
   - **Cartas COM personagem furry (29 cartas):** anexar `imgs/banner/002.webp` é **recomendado** apenas como referência de traço e pintura *cel-shaded*. Confira se o resultado saiu mesmo vertical `3:4`; se sair horizontal ou quadrado, use a correção rápida abaixo.
   - **Cartas SEM personagem (42 cartas):** **NÃO anexe `002.webp`**. Assim você evita tanto a herança de formato horizontal quanto o risco de a IA copiar o lobo ou o console da ponte.
3. **Abra um chat novo para cada carta:**
   Evite gerar várias cartas no mesmo histórico para o modelo não misturar paletas, roupas ou elementos da carta anterior.
4. **Frases prontas de ajuste conversacional (se algo escapar):**
   - **Saiu horizontal ou quadrado:** `"Mantenha exatamente a mesma cena e estilo, mas regenere em formato VERTICAL (retrato 3:4, altura maior que a largura), preenchendo todo o quadro sem bordas."`
   - **Orelha furando o capacete (`P16`, `P48`, `X43`):** `"Refaça aumentando o diâmetro da bolha de vidro do capacete em 40%, deixando espaço vazio de sobra acima das orelhas, sem nada atravessando o vidro."`
   - **Assunto muito distante/pequeno para 3 × 4 cm:** `"Aproxime bem a câmera para o foco principal ocupar a maior parte da altura e da largura do quadro, com formas maiores e menos detalhes minúsculos."`
   - **Apareceu texto, cifrão, fórmula ou placa:** `"Remova todas as letras, números, cifrões, fórmulas e símbolos da imagem, deixando todas as superfícies, painéis e cubos totalmente lisos."`
   - **Pintura ficou 3D/borrada em vez de cel-shaded:** `"Reforce o estilo 2D de quadrinhos cel-shaded com contornos de tinta escura bem grossos e sombras chapadas em degraus duros, sem degradê suave ou aspecto 3D."`
5. **Atenção na conversão final (NÃO usar `converter_banners.py` diretamente):**
   O script [converter_banners.py](converter_banners.py) atual recorta todas as imagens em `7:4` (`630×360` px, formato dos projetos) — se você rodá-lo sobre os prelúdios, ele cortará o topo e a base dos retratos `3:4`. Salve as imagens geradas em `tmp_banners_preludios/` (ex.: `P06.png`, `P07.jpg`, ...) e use o snippet **`3:4` (`360×480` px)** no fim deste arquivo.

---

## Índice completo das 71 cartas

| ID | Carta | Expansão | Furry? | Área na carta | Enquadramento | Foco principal | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `P01` | Banco Aliado | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical (cintura p/ cima) | Diretora caracal + cubo dourado + Terra pela janela | **Pronta** (`P01.webp`) |
| `P02` | Turbinas Aquíferas | Prelúdio | Não | `29,2 × 37,60 mm` | Contra-plongée vertical fechado | Torre-turbina + jato de aquífero + bobinas elétricas | **Pronta** (`P02.webp`) |
| `P03` | Biocombustíveis | Prelúdio | Não | `29,2 × 40,15 mm` | Plano médio-fechado vertical interno | Torre fotobiorreatora verde + visores âmbar + plantas | **Pronta** (`P03.webp`) |
| `P04` | Biolaboratório | Prelúdio | Sim (1) | `29,2 × 37,60 mm` | Plano médio-curto vertical interno (cintura p/ cima) | Cientista lebre + cápsula iluminada com muda marciana | **Pronta** (`P04.webp`) |
| `P05` | Suporte à Biosfera | Prelúdio | Não | `29,2 × 40,15 mm` | Câmera baixa vertical em Marte | Muda frondosa + solo verdejando + torre de névoa | **Pronta** (`P05.webp`) |
| `P06` | Império Empresarial | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical interno (cintura p/ cima) | Urso executivo + maquete orbital + torres terrestres | **Pronta** (`P06.webp`) |
| `P07` | Agricultura em Domos | Prelúdio | Não | `29,2 × 40,15 mm` | Plano médio-baixo vertical dentro da cúpula | Canteiros com batatas + teto geodésico + céu laranja | **Pronta** (`P07.webp`) |
| `P08` | Doação | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical interno (cintura p/ cima) | Gato-siamês aristocrata + maleta com brilho dourado | **Pronta** (`P08.webp`) |
| `P09` | Assentamento Inicial | Prelúdio | Não | `29,2 × 37,60 mm` | Plano médio-baixo vertical em Marte | Dois módulos pioneiros + domo-estufa verde + Fobos | **Pronta** (`P09.webp`) |
| `P10` | Especialistas em Ecologia | Prelúdio | Sim (2) | `29,2 × 40,15 mm` | Plano médio vertical interno em estufa | Raposa e texugo + planta marciana bioluminescente | **Pronta** (`P10.webp`) |
| `P11` | Patrocinador Excêntrico | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Contra-plongée vertical em átrio monumental | Tigre-dourado extravagante + holograma de foguete | **Pronta** (`P11.webp`) |
| `P12` | Floresta Experimental | Prelúdio | Não | `29,2 × 37,60 mm` | Contra-plongée vertical sob cúpula | Corredor de árvores marcianas + torre-sensor ciano | **Pronta** (`P12.webp`) |
| `P13` | Mineração Galileana | Prelúdio | Não | `29,2 × 40,15 mm` | Contra-plongée vertical em lua joviana | Torre mineradora com laser + veios + Júpiter gigante | **Pronta** (`P13.webp`) |
| `P14` | Grande Aquífero | Prelúdio | Não | `29,2 × 40,15 mm` | Plano vertical fechado em caverna | Cascata colossal + mar subterrâneo turquesa em Marte | **Pronta** (`P14.webp`) |
| `P15` | Asteroide Gigante | Prelúdio | Não | `29,2 × 40,15 mm` | Queda vertical dramática em órbita baixa | Asteroide em chamas mergulhando sobre curva de Marte | **Pronta** (`P15.webp`) |
| `P16` | Posto de Pesquisa de Io | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical externo (capacete bolha) | Lince de capacete + posto + vulcão de Io + Júpiter | **Pronta** (`P16.webp`) |
| `P17` | Empréstimo | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical em escritório | Doberman austero + cilindros dourados + ampulheta | **Pronta** (`P17.webp`) |
| `P18` | Indústrias Marcianas | Prelúdio | Não | `29,2 × 40,15 mm` | Contra-plongée vertical em polo fabril | Torres industriais + guindaste erguendo viga + solda | **Pronta** (`P18.webp`) |
| `P19` | Asteroide Rico em Metais | Prelúdio | Não | `29,2 × 40,15 mm` | Reentrada quase vertical sobre Marte | Asteroide metálico de titânio/ferro em chamas | **Pronta** (`P19.webp`) |
| `P20` | Companhia de Metais | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical em ponte industrial | Executiva pantera-negra + barra bimetálica + siderurgia | **Pronta** (`P20.webp`) |
| `P21` | Operações de Mineração | Prelúdio | Não | `29,2 × 40,15 mm` | Plano médio-fechado em ângulo baixo | Roda-cortadora gigante escavando veio metálico | **Pronta** (`P21.webp`) |
| `P22` | Mohole | Prelúdio | Não | `29,2 × 40,15 mm` | Plongée vertical vertiginoso | Anéis do poço profundo descendo até magma brilhante | **Pronta** (`P22.webp`) |
| `P23` | Escavação Mohole | Prelúdio | Não | `29,2 × 40,15 mm` | Contra-plongée vertical na borda do poço | Torre de extração + caçamba com minério + clarão | **Pronta** (`P23.webp`) |
| `P24` | Remessa de Nitrogênio | Prelúdio | Não | `29,2 × 40,15 mm` | Plano médio vertical em descida atmosférica | Cargueiro com 3 tanques liberando gás azul-branco | **Pronta** (`P24.webp`) |
| `P25` | Estaleiro Orbital | Prelúdio | Não | `29,2 × 37,60 mm` | Plano médio vertical em órbita terrestre | Esqueleto de nave em montagem + braços + Terra | **Pronta** (`P25.webp`) |
| `P26` | Indústrias Polares | Prelúdio | Não | `29,2 × 37,60 mm` | Plano médio-fechado vertical no polo | Usina térmica derretendo calota polar em canais | **Pronta** (`P26.webp`) |
| `P27` | Geração de Energia | Prelúdio | Não | `29,2 × 40,15 mm` | Contra-plongée vertical monumental | Três reatores em degraus com núcleos violeta-ciano | **Pronta** (`P27.webp`) |
| `P28` | Rede de Pesquisa | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical interno | Raposa-do-ártico + rede 3D holográfica ascendente | **Pronta** (`P28.webp`) |
| `P29` | Assentamento Autossuficiente | Prelúdio | Não | `29,2 × 40,15 mm` | Aéreo oblíquo vertical fechado | Cidade-domo luminosa + parques + anel solar | **Pronta** (`P29.webp`) |
| `P30` | Usina de Fundição | Prelúdio | Não | `29,2 × 40,15 mm` | Plano médio vertical interno em usina | Aço fundido embaixo + bolhas de oxigênio subindo | **Pronta** (`P30.webp`) |
| `P31` | Apoio da Sociedade | Prelúdio | Sim (2) | `29,2 × 40,15 mm` | Plano médio-curto vertical em praça de domo | Lontra e castor cooperando sob cúpula verde | **Pronta** (`P31.webp`) |
| `P32` | Fornecedor | Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical em hangar | Texugo gerente + vigas de aço + cilindros de energia | **Pronta** (`P32.webp`) |
| `P33` | Entrega de Suprimentos | Prelúdio | Não | `29,2 × 40,15 mm` | Plano médio vertical em descida final | Cápsula de carga com paraquedas e retrofoguetes | **Pronta** (`P33.webp`) |
| `P34` | Empreiteiro da UNMI | Prelúdio | Sim (1) | `29,2 × 37,60 mm` | Plano médio-curto vertical interno | Coordenadora águia + holo-Marte + Terra pela janela | **Pronta** (`P34.webp`) |
| `P35` | Agência Espacial Adquirida | Prelúdio | Não | `29,2 × 37,60 mm` | Contra-plongée vertical épico na base | Grande foguete na torre de lançamento ao amanhecer | **Pronta** (`P35.webp`) |
| `P43` | Ciência Aplicada | Prelúdio 2 | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical em oficina | Guaxinim conectando núcleo brilhante a 4 prismas | **Pronta** (`P43.webp`) |
| `P44` | Aprimoradores Atmosféricos | Prelúdio 2 + Vênus | Não | `29,2 × 37,60 mm` | Plano médio vertical nas nuvens de Vênus | Dirigível processador lançando feixe de vapor azul | **Pronta** (`P44.webp`) |
| `P45` | Conselho de Diretores | Prelúdio 2 | Sim (2) | `29,2 × 37,60 mm` | Plano médio vertical em sala de diretoria | Lobo-guará e coruja-real + holo-Marte vertical | **Pronta** (`P45.webp`) |
| `P46` | Polo Comercial de Colônias | Prelúdio 2 + Colônias | Não | `29,2 × 40,15 mm` | Plano médio vertical em órbita profunda | Torre-estação de anéis + 2 cargueiros atracando | **Pronta** (`P46.webp`) |
| `P47` | Corredores do Poder | Prelúdio 2 + Reviravolta | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical em corredor alto | Corvo-imperial estrategista entre colunas e luz âmbar | **Pronta** (`P47.webp`) |
| `P48` | Colonização Precoce | Prelúdio 2 + Colônias | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical externo (capacete bolha) | Raposa de capacete fincando baliza + módulo + anéis | **Pronta** (`P48.webp`) |
| `P49` | Polo Comercial Flutuante | Prelúdio 2 | Não | `29,2 × 40,15 mm` | Plano médio vertical sobre mar de nuvens | Plataforma suspensa por cúpula-balão + aerobarco | **Pronta** (`P49.webp`) |
| `P50` | Organização Focada | Prelúdio 2 | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical interno limpo | Gata-tigrada trocando cubo apagado por cubo ciano | **Pronta** (`P50.webp`) |
| `P51` | Altos Círculos | Prelúdio 2 + Reviravolta | Sim (2) | `29,2 × 40,15 mm` | Plano médio vertical em mezanino orbital | Leoa e cervo aristocratas sob cúpula estelar | **Pronta** (`P51.webp`) |
| `P52` | Complexo Industrial | Prelúdio 2 | Não | `29,2 × 40,15 mm` | Contra-plongée vertical de fachada modular | Silos na base + usina no meio + estufa no topo | **Pronta** (`P52.webp`) |
| `P53` | Asteroides do Cinturão Principal | Prelúdio 2 | Não | `29,2 × 40,15 mm` | Cascata diagonal vertical no cinturão | 3 asteroides metálicos + mineradora + Júpiter/Marte | **Pronta** (`P53.webp`) |
| `P54` | Prêmio Nobel | Prelúdio 2 | Não | `29,2 × 37,60 mm` | Close-up cerimonial vertical em pedestal | Medalha monumental de ouro sob feixe em salão nobre | **Pronta** (`P54.webp`) |
| `P55` | Antiga Colônia de Mineração | Prelúdio 2 + Colônias | Não | `29,2 × 37,60 mm` | Plano médio vertical em borda de cratera | Antiga torre/domo desgastados iluminando titânio | **Pronta** (`P55.webp`) |
| `P56` | Aliança Planetária | Prelúdio 2 + Vênus | Não | `29,2 × 37,60 mm` | Composição cósmica vertical emblemática | Vênus, Terra e Júpiter ligados por arcos sobre Marte | **Pronta** (`P56.webp`) |
| `P57` | Programa de Preservação | Prelúdio 2 | Não | `29,2 × 40,15 mm` | Plano médio vertical em cânion intocado | Arco natural de rocha vermelha + baliza discreta | **Pronta** (`P57.webp`) |
| `P58` | Projeto Éden | Prelúdio 2 | Não | `29,2 × 40,15 mm` | Plano vertical em 3 camadas paisagísticas | Oceano na base + floresta no meio + cidade no topo | **Pronta** (`P58.webp`) |
| `P59` | Recessão | Prelúdio 2 | Sim (1) | `29,2 × 37,60 mm` | Plano médio-curto vertical financeiro | Raposo-cinzento com barra de ouro + painéis vermelhos | **Pronta** (`P59.webp`) |
| `P60` | Ascensão ao Poder | Prelúdio 2 + Reviravolta | Sim (1) | `29,2 × 40,15 mm` | Contra-plongée heroico em plenário | Puma líder discursando em púlpito sob holofotes | **Pronta** (`P60.webp`) |
| `P61` | Bactérias do Solo | Prelúdio 2 | Não (micróbios) | `29,2 × 40,15 mm` | Corte transversal macro-vertical do solo | Bactérias luminosas nas raízes + brotos rompendo solo | **Pronta** (`P61.webp`) |
| `P62` | Rotas Espaciais | Prelúdio 2 | Não | `29,2 × 40,15 mm` | Plano médio vertical em pórtico orbital | Arco de salto luminoso + cargueiro com rastros | **Pronta** (`P62.webp`) |
| `P63` | Infraestrutura Adequada | Prelúdio 2 | Não | `29,2 × 40,15 mm` | Plano médio vertical elevado em Marte | Viaduto com trem maglev + dutos + avenida tubular | **Pronta** (`P63.webp`) |
| `P64` | Acordo de Terraformação | Prelúdio 2 | Sim (2) | `29,2 × 40,15 mm` | Plano médio vertical diplomático | Águia e raposa em aperto de mãos + holo-Marte | **Pronta** (`P64.webp`) |
| `P65` | Contrato de Vênus | Prelúdio 2 + Vênus | Sim (1) | `29,2 × 37,60 mm` | Plano médio-curto vertical sobre Vênus | Guepardo chefe do conselho + selo dourado + Vênus | **Pronta** (`P65.webp`) |
| `P66` | Sombra Solar L1 de Vênus | Prelúdio 2 + Vênus | Não | `29,2 × 37,60 mm` | Alinhamento vertical cósmico | Sol no topo + megavela hexagonal + Vênus sombreado | **Pronta** (`P66.webp`) |
| `P67` | Conselheiro do Governo Mundial | Prelúdio 2 | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical em câmara | Coruja-das-torres + 3 anéis holográficos limpos | **Pronta** (`P67.webp`) |
| `X39` | Arquivos Corporativos | Promo + Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical em cofre | Panda-vermelho arquivista + estantes luminosas | **Pronta** (`X39.webp`) |
| `X40` | Dobrar a Aposta | Promo + Prelúdio | Não | `29,2 × 40,15 mm` | Contra-plongée vertical simétrico | Dois foguetes gêmeos decolando lado a lado | **Pronta** (`X40.webp`) |
| `X41` | Fusão | Promo + Prelúdio | Sim (2) | `29,2 × 40,15 mm` | Plano médio-curto vertical em átrio | Husky e raposa CEOs + dois anéis entrelaçados | **Pronta** (`X41.webp`) |
| `X42` | Novo Parceiro | Promo + Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical em oficina | Lontra fundadora exibindo motor prismático ciano | **Pronta** (`X42.webp`) |
| `X43` | Largada na Frente | Promo + Prelúdio | Sim (1) | `29,2 × 40,15 mm` | Plano médio-curto vertical externo (capacete bolha) | Shiba de capacete bolha travado avançando na frente | **Pronta** (`X43.webp`) |
| `X49` | Técnicas Antidesertificação | Promo + Prelúdio | Não | `29,2 × 37,60 mm` | Plano médio-baixo vertical no deserto | Raízes fixando duna + blocos bio-cristalizados | **Pronta** (`X49.webp`) |
| `X54` | Métodos Estabelecidos | Promo + Prelúdio | Não | `29,2 × 40,15 mm` | Plano médio vertical em canteiro de obras | Guindaste amarelo erguendo módulo + painel solar | **Pronta** (`X54.webp`) |
| `X55` | Coletor Solar Gigante | Promo + Prelúdio + Vênus | Não | `29,2 × 40,15 mm` | Close-up vertical em órbita de Vênus | Matriz solar hexagonal disparando feixe p/ Vênus | **Pronta** (`X55.webp`) |
| `X65` | Planejamento Estratégico de Base | Promo + Prelúdio + Colônias | Sim (1) | `29,2 × 37,60 mm` | Plano médio-curto vertical em sala técnica | Castor planejador + holo-cidade ligada a colônia | **Pronta** (`X65.webp`) |
| `X78` | Plantas Albedo | Promo + Prelúdio | Não | `29,2 × 40,15 mm` | Close-up botânico vertical na geada | Plantas escuras com veios âmbar derretendo gelo | **Pronta** (`X78.webp`) |
| `X80` | Cidade em Expansão | Promo + Prelúdio | Não | `29,2 × 40,15 mm` | Plano vertical dividido mina + cidade | Mina de titânio embaixo + cidade crescendo na crista | **Pronta** (`X80.webp`) |

---

## Seção 1 — Prelúdio (`P01`–`P35`)

### `P01` — Banco Aliado (*Allied Bank*) *(já pronta — `imgs/banner/P01.webp`)*
*Furry: Sim (1) · Tag: Terra (`tag-earth`) · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P01.webp`*

> **Efeito:** `+4 prod-megacredit` / `+3 rec-megacredit` (*Aumenta tua produção de M₡ em 4. Ganha 3 M₡.*) · **Contexto:** *Dando bom uso às poupanças das pessoas.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha os elementos focais fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0d1526) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros e bem recortados de sombra (cel-shading nítido); brilhos especulares brancos nítidos. Formas grandes, limpas e de leitura instantânea em tamanho pequeno. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada ou textura de pincel.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, câmera na altura do peito) em composição empilhada de três planos bem definidos. A personagem ocupa a metade inferior e central (~68% da altura, cortada na cintura pela borda inferior), enquanto o aro de um cofre orbital e o planeta Terra acima completam o terço superior sem deixar vazios mortos.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO CENTRAL-INFERIOR (x = 18% a 82%, y = 26% a 100%): uma única diretora executiva gata-caracal antropomórfica, vista em leve três-quartos para a esquerda. Pelagem caramelo-areia quente (#cc8f52), focinho curto, queixo e peito creme-claro (#f5ead8), orelhas altas pontudas com tufos pretos característicos nas pontas, olhos verde-esmeralda calmos e confiantes, boca fechada em meio-sorriso sereno e seguro. Veste blazer executivo estruturado azul-marinho profundo (#162844) com lapelas geométricas e frisos dourados (#ebba40) sobre camisa de gola alta branco-gelo (#f2f5f8). Com a mão direita erguida à frente do peito (x = 24% a 46%, y = 58% a 78%), segura um cubo-reserva prismático dourado translúcido e facetado (#ffcf48 com centro luminoso #fff5bd e arestas brilhantes), puramente geométrico e liso. Cortada na cintura pela borda inferior.
- PLANO MÉDIO ATRÁS DA PERSONAGEM (x = 12% a 88%, y = 20% a 85%): interior pressurizado e sofisticado de banco espacial — o aro circular monumental de uma porta de cofre futurista aberta ao fundo, em aço azulado escovado (#47586e) com travas e anéis dourados (#d99e26) grossos e limpos.
- TERÇO SUPERIOR (x = 18% a 82%, y = 6% a 36%): atrás do arco do cofre, uma alta janela panorâmica vertical envidraçada mostra o espaço azul-índigo escuro (#0b152b) com poucas estrelas pontuais e a curvatura brilhante do planeta Terra em azul-turquesa vivo (#267fd4) e massas suaves de nuvens brancas (#eef7ff).

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de sede financeira espacial — a personagem NÃO usa capacete. Postura ereta e elegante, cortada na cintura pela borda inferior, sem pernas e sem cauda visível.

ILUMINAÇÃO E PALETA:
Contraste nítido entre o brilho frio azul-ciano vindo da Terra pela janela superior (recortando o contorno das orelhas e ombros) e a luz quente dourada irradiada pelo cubo prismático sobre o rosto, o focinho creme e as lapelas do blazer. Sombras cel-shaded duras em azul-marinho quase preto (#0d1424).

ACABAMENTO LIMPO (EVITAR):
Superfícies metálicas, vidro e cubo totalmente lisos e limpos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, pernas, múltiplos personagens, moedas espalhadas ou papéis voando. ZERO texto, letras, números, cifrões, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P02` — Turbinas Aquíferas (*Aquifer Turbines*) *(já pronta — `imgs/banner/P02.webp`)*
*Furry: Não · Tag: Energia (`tag-power`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P02.webp`*

> **Efeito:** `~~ tile-ocean` / `+2 prod-power` / `-3 rec-megacredit` (*Coloca 1 Oceano. Aumenta tua produção de Energia em 2. Paga 3 M₡.*) · **Contexto:** *A alta pressão de um aquífero subterrâneo pode ser usada para produção de energia quando a água é liberada.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a estrutura principal e as bobinas fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c1218) grossos, uniformes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas grandes, blocos geométricos simples e alto contraste pensados para leitura imediata em impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio fechado em leve contra-plongée vertical (câmera baixa perto da borda da fenda rochosa, lente 35 mm). A torre-turbina vertical preenche quase toda a altura do quadro (de y = 8% a 88%), com o jato de água explodindo para o alto e o lago agitado preenchendo a base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 72% a 100%): borda escarpada de fenda rochosa marciana vermelho-ferrugem escura (#5c2319 e #943a24) emoldurando um reservatório recém-formado de água agitada azul-turquesa intenso (#1283a8) com ondas em degraus nítidos e espuma branca recortada (#e8fbff).
- EIXO CENTRAL (x = 24% a 76%, y = 20% a 84%): uma imponente torre-turbina hidroelétrica vertical em aço azul-grafite (#2c384a) ancorada diretamente sobre a fenda do aquífero, com grandes anéis estruturais metálicos, contrafortes laterais e faixas industriais amarelo-âmbar lisas (#ebb32a). Uma abertura vertical larga na frente da torre revela grandes pás de turbina prateadas girando sob uma coluna poderosa e contínua de água azul-ciano sob altíssima pressão (#29c5eb com núcleo branco-ciano #e0fcff) que jorra do subsolo e atravessa a máquina.
- TOPO DA TORRE E JATO (x = 26% a 74%, y = 6% a 28%): pelo bocal superior da torre, a água pressurizada explode em um arco espesso de jato e nuvens estilizadas de spray branco-turquesa (#d9fbff) subindo contra o céu.
- LATERAIS MÉDIAS (x = 8% a 28% e x = 72% a 92%, y = 46% a 74%): duas grandes bobinas cilíndricas geradoras acopladas à base da torre, com carcaça escura e anéis luminosos em violeta-elétrico (#9254ff) e ciano (#54f2ff), disparando 2 a 3 arcos elétricos nítidos em zigue-zague ligando os geradores à torre.
- FUNDO: paredões simples e angulares de cânion marciano vermelho-terracota (#8a3620) nos cantos médios sob um céu crepuscular limpo em degradê de âmbar-laranja (#e88b48) perto do horizonte para índigo profundo (#1f2847) no topo.

PERSONAGENS E AMBIENTE:
Cena puramente industrial e ambiental, estritamente sem personagens, sem animais, sem astronautas e sem veículos. Apenas a torre-turbina, o jato do aquífero, a água acumulada e o cânion de Marte.

ILUMINAÇÃO E PALETA:
Dupla iluminação dramática: luz quente crepuscular vindo do horizonte à esquerda batendo nas arestas da rocha e do aço, contrastada pelo brilho frio branco-ciano da água pressurizada e pelos lampejos violeta/ciano das bobinas geradoras. Sombras cel-shaded duras em roxo-ardósia escuro (#211b33).

ACABAMENTO LIMPO (EVITAR):
Superfícies metálicas e faixas amarelas totalmente lisas. Não gerar em formato horizontal ou quadrado. Não afastar a câmera a ponto de a torre ficar minúscula. Não poluir o céu com fumaça granulada ou dezenas de gotículas miúdas. ZERO texto, letras, números, placas de aviso, logotipos, HUD ou bordas.
```

---

### `P03` — Biocombustíveis (*Biofuels*) *(já pronta — `imgs/banner/P03.webp`)*
*Furry: Não · Tag: Micróbio (`tag-microbe`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P03.webp`*

> **Efeito:** `+1 prod-power prod-plant` / `+2 rec-plant` (*Aumenta tuas produções de Energia e Planta em 1 cada. Ganha 2 Plantas.*) · **Contexto:** *Produção orgânica de combustíveis e fertilizantes.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os elementos focais fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta escura (#101c1a) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no vidro e nos metais. Formas grandes e silhueta limpa pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-fechado vertical em leve contra-plongée (lente 40 mm), enquadrando de perto uma grande coluna fotobiorreatora dentro de uma usina-estufa fechada. O equipamento vertical preenche ~80% da altura e ~68% da largura no centro do quadro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- CENTRO DOMINANTE (x = 20% a 80%, y = 10% a 82%): uma grande torre fotobiorreatora vertical cilíndrica de vidro espesso transparente (#b5ffe1 com reflexos verticais brancos recortados), fechada no topo e na base por tampas pesadas e anéis de reforço em aço grafite escuro (#2d3a45) e tubulações de cobre polido (#c46d2e). Dentro do cilindro brilha um líquido denso orgânico em verde-esmeralda vibrante (#24d966) e verde-limão luminoso (#a6ff4d), atravessado por grandes bolhas claras subindo em espiral e formas estilizadas largas de microalgas em suspensão.
- BASE E VISORES DE COMBUSTÍVEL (x = 10% a 90%, y = 62% a 94%): saindo da base do reator verde, dois tubos grossos e curvos com seções de vidro transparente mostram a transformação em biocombustível líquido âmbar-dourado brilhante (#ffae24 com núcleo #fff0a8) seguindo para um coletor metálico inferior. Em primeiro plano nas bordas esquerda e direita da base (y = 70% a 100%), um canteiro hidropônico bem recortado com grandes folhas largas de plantas verde-vivas (#229e44 e #58db66).
- FUNDO INTERNO (x = 0% a 100%, y = 0% a 78%): interior limpo e espaçoso de estufa industrial pressurizada, com vigas arqueadas em azul-petróleo escuro (#1b2d38) e um amplo painel envidraçado superior deixando entrever um céu marciano crepuscular suave e simples (#a84b36 para #2d203b), sem detalhes miúdos lá fora.

PERSONAGENS E AMBIENTE:
Cena puramente tecnológica e orgânica, estritamente sem personagens, sem animais, sem cientistas e sem insetos. Apenas o fotobiorreator iluminado, os dutos de biocombustível dourado e a folhagem vigorosa na base.

ILUMINAÇÃO E PALETA:
Dupla fonte luminosa interna muito vibrante: brilho intenso verde-limão irradiando da coluna central de algas sobre as vigas escuras e as folhas, somado ao brilho quente âmbar-dourado dos visores na parte inferior. Sombras cel-shaded duras em verde-petróleo quase preto (#0b1a1c).

ACABAMENTO LIMPO (EVITAR):
Vidro, cobre e coletor metálico completamente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar mostradores com números, gráficos, fórmulas químicas, rótulos nos tanques ou dezenas de tubos fininhos confusos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P04` — Biolaboratório (*Biolab*) *(já pronta — `imgs/banner/P04.webp`)*
*Furry: Sim (1) · Tag: Ciência (`tag-science`) · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P04.webp`*

> **Efeito:** `+1 prod-plant` / `+3 rec-card` (*Aumenta tua produção de Planta em 1. Ganha 3 cartas.*) · **Contexto:** *A bioengenharia é da máxima importância em Marte, e você acabou de ganhar uma dianteira.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e a cápsula fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta escura (#121d2b) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos nítidos. Formas grandes e traços fortes pensados para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, altura do peito) dentro de um laboratório fechado de bioengenharia. A cientista ocupa ~80% da altura (do topo das orelhas erguidas em y = 8% até o corte na cintura na borda inferior), segurando a grande cápsula iluminada no centro-baixo do quadro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 16% a 84%, y = 8% a 100%): uma única cientista lebre antropomórfica, em leve três-quartos olhando atentamente para a cápsula em suas mãos. Pelagem castanho-canela quente (#a86e44) com focinho, bochechas e interior das orelhas compridas e eretas em creme-claro (#f4e6d2), aproveitando bem a altura vertical do quadro; olhos verde-âmbar focados e serenos, boca fechada em expressão concentrada de descoberta. Veste jaleco de laboratório branco-pérola (#eef4f8) com gola e punhos verde-esmeralda (#1c9665) sobre camisa interna azul-petróleo escuro (#1b3c4d) e luvas finas cinza-claro. Cortada na cintura pela borda inferior.
- CÁPSULA EM PRIMEIRO PLANO (x = 28% a 72%, y = 56% a 90%): erguida à frente do peito pelas duas mãos enluvadas da cientista, uma cápsula cilíndrica grande de vidro transparente com tampas metálicas prateadas lisas (#8fa3b8). Dentro da cápsula, suspensa em gel nutritivo azul-turquesa brilhante (#45e8ff), cresce uma muda marciana vigorosa com duas folhas largas bioluminescentes verde-esmeralda (#34eb7a) e três raízes limpas brilhantes.
- FUNDO DO LABORATÓRIO (y = 0% a 82%): parede limpa e curva de estação pressurizada em branco-acinzentado (#cedae6) com uma alta janela vertical à esquerda-centro (x = 10% a 42%, y = 10% a 58%) mostrando deserto rochoso simples vermelho-terracota de Marte (#b84d2a) sob céu pêssego claro (#f09b5e), e à direita apenas a silhueta simplificada de uma coluna vertical de cultivo iluminada em verde-água suave.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de laboratório em Marte — a cientista NÃO usa capacete. Expressão séria, focada e encantada (sem caretas). Cortada na cintura pela borda inferior, sem mostrar pernas nem cauda.

ILUMINAÇÃO E PALETA:
Brilho frio verde-turquesa intenso subindo da cápsula iluminada para iluminar o rosto da lebre, as orelhas, as luvas e a frente do jaleco branco; luz quente âmbar suave entrando pela janela de Marte à esquerda, criando um contorno quente na lateral da cabeça e do ombro. Sombras cel-shaded duras em azul-acinzentado escuro (#2a3c52).

ACABAMENTO LIMPO (EVITAR):
Paredes, jaleco e tampas da cápsula totalmente lisos. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, capacete, óculos protetores gigantes cobrindo os olhos, pilhas de papéis ou dezenas de frascos minúsculos no fundo. ZERO texto, letras, números, fórmulas, telas escritas, logotipos, HUD ou bordas.
```

---

### `P05` — Suporte à Biosfera (*Biosphere Support*) *(já pronta — `imgs/banner/P05.webp`)*
*Furry: Não · Tag: Planta (`tag-plant`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P05.webp`*

> **Efeito:** `+2 prod-plant` / `-1 prod-megacredit` (*Aumenta tua produção de Planta em 2. Diminui tua produção de M₡ em 1.*) · **Contexto:** *O esverdeamento do planeta vermelho começou.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a planta principal e a torre fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#241510) grossos, firmes e limpos; blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas grandes, orgânicas e bem definidas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-baixo vertical em leve contra-plongée (câmera próxima ao solo, lente 35 mm), destacando o encontro entre o solo vermelho de Marte e a nova vegetação verde que toma conta do centro-baixo, enquanto a torre atmosférica e o céu em transformação se erguem na metade superior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO INFERIOR (x = 0% a 100%, y = 66% a 100%): solo rochoso marciano em blocos angulares vermelho-ferrugem (#a64224 e #6e2719) sendo recoberto por um tapete espesso e sinuoso de musgo e samambaias grandes verde-esmeralda (#27b84b e #61e36a) que avança pelas fendas da pedra em direção à borda inferior.
- FOCO PRINCIPAL CENTRAL (x = 22% a 78%, y = 38% a 88%): brotando vigorosa no centro-baixo sobre a rocha coberta de musgo, uma única árvore jovem robusta e simbólica com tronco firme marrom-quente (#734427) e copa cheia formada por grupos grandes e bem recortados de folhas verde-vivo iluminadas pelo sol (#3be05e e #9eff75).
- PLANO MÉDIO ATRÁS (x = 24% a 78%, y = 18% a 66%): logo atrás da muda, uma torre esguia e elegante de suporte atmosférico e irrigação em branco-fosco (#eef3f7) com aletas e faixas verde-turquesa (#1fa688), liberando dois arcos suaves e limpos de névoa hidratante azul-celeste (#a6f2ff) que descem sobre a vegetação. À direita no plano médio (x = 64% a 88%, y = 56% a 70%), uma pequena cúpula geodésica baixa branca e turquesa.
- FUNDO E CÉU (y = 0% a 56%): horizonte simples com duas mesas rochosas marcianas planas (#b8502e). Céu vertical em transição luminosa — âmbar-pêssego quente (#f09b5e) perto das rochas, abrindo-se em azul-celeste límpido e esperançoso (#368bd4) na metade superior com duas nuvens brancas arredondadas e simples em estilo de quadrinhos.

PERSONAGENS E AMBIENTE:
Paisagem pura de terraformação em Marte, estritamente sem personagens, sem animais, sem aves e sem veículos. Foco total na muda frondosa, no musgo tomando a rocha vermelha e na torre de névoa.

ILUMINAÇÃO E PALETA:
Luz solar alta e brilhante vinda da esquerda-alto, fazendo o verde das folhas e do musgo vibrar fortemente contra o vermelho-ferrugem da rocha marciana e o azul-celeste do novo céu. Sombras cel-shaded duras em terracota-escuro (#4a1d14) e verde-floresta (#125c2b).

ACABAMENTO LIMPO (EVITAR):
Torre e rochas com superfícies limpas, sem detalhes minúsculos que virem ruído ao imprimir em 3 × 4 cm. Não gerar em formato horizontal ou quadrado. Não desenhar floresta densa com dezenas de árvores pequenas nem tratores/rovers. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---


### `P06` — Império Empresarial (*Business Empire*) *(já pronta — `imgs/banner/P06.webp`)*
*Furry: Sim (1) · Tag: Terra (`tag-earth`) · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P06.webp`*

> **Efeito:** `+6 prod-megacredit` / `-6 rec-megacredit` (*Aumenta tua produção de M₡ em 6. Paga 6 M₡.*) · **Contexto:** *Numerosos ativos na Terra que apoiam seus esforços em Marte.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha os elementos focais fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-marinho escura (#0e1626) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas grandes e silhueta forte pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical em leve contra-plongée (lente 50 mm, altura do peito) dentro da cobertura executiva envidraçada de um arranha-céu corporativo na Terra. O diretor urso domina o centro-esquerdo (~72% da altura, cortado na cintura), com maquete holográfica na mesa à frente e torres e foguete subindo pela janela alta ao fundo.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 14% a 74%, y = 22% a 100%): um único urso-pardo antropomórfico executivo, visto em três-quartos para a direita. Pelagem castanho-quente (#8c5230) com focinho largo e orelhas arredondadas em bege-dourado (#d9b589), óculos finos de armação dourada apoiados com sobriedade no focinho, olhos âmbar decididos e boca fechada em expressão serena de comando. Veste terno corporativo grafite-escuro (#27303d) com colete bordô-vinho (#7a1f32), gravata lisa dourada (#e6b33c) e camisa branco-gelo (#f2f6fa). Uma mão apoiada perto da mesa, a outra erguida em gesto contido sobre a projeção. Cortado na cintura pela borda inferior.
- PRIMEIRO PLANO INFERIOR-DIREITO (x = 44% a 90%, y = 66% a 96%): canto polido de mesa executiva escura (#161e2b) sustentando uma maquete holográfica luminosa em azul-ciano (#3de8ff) e ouro (#ffd24d) de um complexo marciano com domos e torres orbitais (apenas geometria limpa).
- JANELA VERTICAL E TERÇO SUPERIOR (x = 8% a 92%, y = 6% a 68%): alta vidraça panorâmica de teto elevado revelando arranha-céus futuristas de vidro e aço (#3a5575) na Terra sob céu azul-celeste e âmbar de fim de tarde, com um foguete cargueiro branco distante subindo em rastro limpo dourado rumo ao espaço.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de escritório executivo na Terra — o personagem NÃO usa capacete. Expressão calma, segura e séria. Cortado na cintura pela borda inferior, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Luz solar quente dourada entrando de lado pela janela elevada, iluminando o contorno dos ombros e da cabeça do urso; brilho frio ciano-dourado vindo de baixo do holograma iluminando seu focinho e o colete bordô. Sombras cel-shaded duras em azul-índigo escuro (#111929).

ACABAMENTO LIMPO (EVITAR):
Superfícies de vidro, mesa e terno totalmente lisas. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, papéis impressos, gráficos numéricos, telas com texto, cifrões ou múltiplas pessoas. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P07` — Agricultura em Domos (*Dome Farming*) *(já pronta — `imgs/banner/P07.webp`)*
*Furry: Não · Tag: Construção (`tag-building`), Planta (`tag-plant`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P07.webp`*

> **Efeito:** `+2 prod-megacredit` / `+1 prod-plant` (*Aumenta tua produção de M₡ em 2 e tua produção de Planta em 1.*) · **Contexto:** *Cultivando flores, arbustos e árvores... mas principalmente batatas...*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os elementos focais fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#21150f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no vidro e nos metais. Formas grandes e silhueta limpa pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-baixo vertical em leve contra-plongée (lente 35 mm) dentro de uma estufa-domo agrícola em Marte. O primeiro plano inferior destaca uma colheita generosa de batatas entre folhagens verdes vibrantes, enquanto o corredor de canteiros guia o olhar para cima até a alta abóbada geodésica transparente.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO INFERIOR (x = 12% a 88%, y = 60% a 96%): canteiro elevado limpo em metal branco (#dde6ed) e terra escura fértil (#3d261a), com grandes ramos frondosos verde-vivos (#27b349 e #6de368) e algumas flores brancas e violeta simples. Em destaque à esquerda-centro (x = 20% a 62%, y = 68% a 94%), uma caixa agrícola aberta em alumínio liso transbordando de grandes batatas dourado-terrosas (#c98f49 e #e8b873) de formas bem arredondadas e limpas.
- PLANO MÉDIO (x = 10% a 90%, y = 38% a 70%): corredor central curto ladeado por fileiras ordenadas de arbustos agrícolas e duas árvores jovens compactas sob arcos de irrigação brancos.
- METADE SUPERIOR (x = 0% a 100%, y = 0% a 46%): alta cúpula geodésica em treliças hexagonais branco-cinza (#cbd6e0) com luminárias de cultivo emitindo feixes suaves branco-rosados (#ffd9f0), revelando através dos painéis transparentes as falésias vermelho-terracota de Marte (#b84a28) sob um céu âmbar-pêssego (#f29b5e).

PERSONAGENS E AMBIENTE:
Interior de cúpula agrícola fechada, estritamente sem personagens, sem fazendeiros, sem animais e sem insetos. Apenas os canteiros, a caixa cheia de batatas, a estrutura geodésica e Marte ao fundo.

ILUMINAÇÃO E PALETA:
Luz solar quente marciana atravessando a cúpula de vidro de cima para baixo, realçando o verde saturado das folhas e o tom dourado quente das batatas contra as vigas claras e o solo escuro. Sombras cel-shaded duras em verde-escuro (#134724) e marrom-terra (#2e1911).

ACABAMENTO LIMPO (EVITAR):
Caixa metálica e vigas totalmente lisas. Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de folhinhas minúsculas nem tratores/drones agrícolas. ZERO texto, letras, números, códigos, etiquetas nos caixotes, logotipos, placas, HUD ou bordas.
```

---

### `P08` — Doação (*Donation*) *(já pronta — `imgs/banner/P08.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P08.webp`*

> **Efeito:** `+21 rec-megacredit` (*Ganha 21 M₡.*) · **Contexto:** *De um benfeitor rico com absolutamente nenhuma agenda oculta.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o personagem e a maleta fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta preta-arroxeada (#140d1c) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas grandes e contraste teatral pensados para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical levemente contrapicado (lente 50 mm) em um saguão privado luxuoso e sombrio. O benfeitor ocupa ~76% da altura (da ponta das orelhas até o corte na cintura pela borda inferior), inclinando para a frente uma maleta escura aberta que banha seu rosto com um intenso clarão dourado.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 18% a 84%, y = 14% a 100%): um único gato-siamês antropomórfico aristocrata, em leve três-quartos para a esquerda. Pelagem creme-marfim suave (#f2e4ce) com máscara facial, orelhas altas pontudas e mãos em marrom-chocolate escuro (#3b251c); olhos azul-safira estreitados em expressão polida, enigmática e controlada, boca fechada em leve sorriso discreto e seguro. Veste sobretudo estruturado bordô-veludo escuro (#5c172a) com gola alta rígida adornada por frisos dourados (#ebc046) sobre camisa preta lisa (#151821). Cortado na cintura pela borda inferior.
- PRIMEIRO PLANO INFERIOR-ESQUERDO (x = 14% a 66%, y = 62% a 94%): segurada e aberta em ângulo voltado para o observador pelas mãos do gato, uma maleta executiva elegante em grafite-preto (#1f2430) com fechos dourados, de cujo interior vazio de detalhes emana uma forte luz dourado-âmbar pura (#ffcf4a e centro #fff8cc) sem mostrar notas ou símbolos.
- FUNDO ARQUITETÔNICO (x = 0% a 100%, y = 0% a 82%): saguão privado altíssimo de mansão orbital em mármore azul-ardósia escuro (#1a2130) com dois altos arcos verticais dourados sutis (#8a6424) e uma janela estreita escura ao alto revelando apenas o espaço estrelado negro.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de salão privado — o personagem NÃO usa capacete. Expressão elegante, discreta e misteriosa (sem careta nem riso exagerado). Cortado na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Iluminação dramática em baixo-para-cima vinda da maleta dourada aberta, projetando brilhos quentes intensos no queixo, olhos, gola bordô e mãos do siamês, enquanto uma luz fria azulada muito sutil recorta os ombros escuros contra o fundo escuro. Sombras cel-shaded duras em roxo-quase-preto (#110b1a).

ACABAMENTO LIMPO (EVITAR):
Superfícies da maleta, paredes e traje totalmente lisas. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, notas de dinheiro com números, cifrões, moedas escritas ou outros personagens. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P09` — Assentamento Inicial (*Early Settlement*) *(já pronta — `imgs/banner/P09.webp`)*
*Furry: Não · Tag: Cidade (`tag-city`), Construção (`tag-building`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P09.webp`*

> **Efeito:** `~~ tile-city` / `+1 prod-plant` (*Aumenta tua produção de Planta em 1. Coloca 1 Cidade.*) · **Contexto:** *Os primeiros marcianos escreveram sua História da civilização pouco depois do anúncio da terraformação.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os módulos e o domo fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#241312) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas grandes, geométricas e limpas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-baixo vertical em ângulo três-quartos (lente 35 mm), mostrando um pequeno assentamento pioneiro aconchegado na planície vermelha ao entardecer. Os módulos e o domo ocupam a faixa média-inferior (~55% da altura), enquanto a antena esguia e o céu marciano crepuscular preenchem a metade superior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 74% a 100%): solo plano e rochoso de Marte em terracota-avermelhado (#a84425 e #6b2416) com poucas rochas grandes angulares em primeiro plano e uma trilha simples de poeira compactada até o módulo.
- PLANO MÉDIO CENTRAL (x = 12% a 88%, y = 44% a 82%): dois módulos habitacionais pioneiros cilíndricos horizontais de paredes lisas branco-gelo (#eef3f7) e faixas laranja-sinalização (#e86e25) apoiados sobre sapatas metálicas escuras, ligados por um túnel curto a um pequeno domo-estufa geodésico transparente brilhando com luz acolhedora verde-esmeralda (#4ce87a) e âmbar (#ffbe42) de plantas internas visíveis em silhueta simples.
- EIXO VERTICAL MÉDIO-ALTO (x = 58% a 74%, y = 14% a 54%): erguendo-se acima do módulo traseiro, uma antena de comunicações branca e elegante com um pequeno disco parabólico e luz de sinalização ciano no topo.
- FUNDO E CÉU (y = 0% a 58%): duas mesas rochosas marcianas simples em roxo-ferrugem (#732e26) no horizonte baixo. Céu vertical em degradê limpo de pêssego-dourado (#f29b5a) para roxo-índigo (#262247) no topo, com a lua irregular Fobos pequena e clara à esquerda-alto (x = 24%, y = 18%).

PERSONAGENS E AMBIENTE:
Paisagem pioneira pura de Marte, estritamente sem personagens, sem astronautas, sem animais e sem rovers. Foco exclusivo nos primeiros módulos iluminados, no domo verdejante e no céu vasto de Marte.

ILUMINAÇÃO E PALETA:
Luz rasante dourado-alaranjada do pôr do sol marciano vinda da esquerda iluminando os flancos brancos dos módulos, contrastada pelo brilho aconchegante verde e âmbar emanando do domo-estufa. Sombras cel-shaded duras em vinho-ardósia escuro (#2b1829).

ACABAMENTO LIMPO (EVITAR):
Cascos dos módulos totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de prédios altos (é apenas um assentamento inicial pequeno). Não colocar bandeiras nem símbolos na fuselagem. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P10` — Especialistas em Ecologia (*Ecology Experts*) *(já pronta — `imgs/banner/P10.webp`)*
*Furry: Sim (2) · Tag: Micróbio (`tag-microbe`), Planta (`tag-plant`) · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P10.webp`*

> **Efeito:** `+1 prod-plant` / `JOGA CARTA*` (*Aumenta tua produção de Planta em 1. JOGA UMA CARTA DA MÃO, IGNORANDO REQUISITOS GLOBAIS.*) · **Contexto:** *Eu não fazia ideia de que vocês realmente podiam fazer isso.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha os dois personagens e o recipiente fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta verde-escura (#0e1d16) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas grandes e expressivas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical escalonado (lente 45 mm) dentro de uma bioestufa experimental de teto alto. Os dois especialistas ocupam juntos o centro e a base do quadro (cortados na cintura), posicionados em níveis ligeiramente diferentes para caberem com folga no retrato 3:4.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO DIREITO-CENTRO (x = 42% a 90%, y = 24% a 100%): uma cientista raposa-vermelha antropomórfica (pelagem laranja-viva #d95f26, focinho e bochechas branco-creme #f7efe2, olhos verdes brilhantes, meio-sorriso confiante e boca fechada), vestindo jaleco branco (#eef4f8) com detalhes verde-musgo (#2d7a47) sobre camisa grafite. Com as duas mãos à frente do corpo (x = 34% a 66%, y = 54% a 84%), ergue um grande domo-frasco de vidro transparente contendo uma planta marciana híbrida extraordinária brotando direto de um torrão de terra vermelha seca, com folhas grandes verde-esmeralda (#2be873) e flor central luminosa roxo-ciano (#b45cff e #61fff0).
- PLANO MÉDIO ESQUERDO (x = 10% a 54%, y = 12% a 94%): ligeiramente atrás e um pouco mais alto à esquerda, um colega texugo-dourado antropomórfico (pelagem ocre-dourada #cf913c com listras faciais marrom-escuras #382418 e focinho creme), em jaleco azul-petróleo escuro (#1d5768), observando a planta com sobrancelhas erguidas em admiração genuína (boca fechada), segurando em uma mão uma prancha luminosa verde-ciano totalmente lisa (sem texto).
- FUNDO DA ESTUFA (y = 0% a 78%): arcos brancos limpos da cúpula interna com folhagens grandes desfocadas nas laterais e o céu laranja de Marte visível no terço superior através do vidro alto.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de bioestufa — ambos os personagens NÃO usam capacete. Cortados na cintura pela borda inferior, sem mostrar pernas nem caudas. Expressões atentas e admiradas, sem caretas cômicas nem bocas escancaradas.

ILUMINAÇÃO E PALETA:
Brilho mágico roxo-esmeralda e ciano emanando do frasco com a planta no centro, iluminando o rosto da raposa, as mãos e a lateral do texugo; luz solar quente de Marte descendo pelo teto envidraçado sobre as orelhas e ombros. Sombras cel-shaded duras em verde-petróleo escuro (#0f2422).

ACABAMENTO LIMPO (EVITAR):
Prancha luminosa, jalecos e vidros totalmente lisos. NÃO copiar o lobo nem a cabine da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar caudas, telas com gráficos ou letras, potinhos minúsculos ou insetos. ZERO texto, letras, números, fórmulas, logotipos, placas, HUD ou bordas.
```

---

### `P11` — Patrocinador Excêntrico (*Eccentric Sponsor*) *(já pronta — `imgs/banner/P11.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P11.webp`*

> **Efeito:** `JOGA CARTA: -25 rec-megacredit` (*Joga uma carta da mão, reduzindo o custo em 25 M₡.*) · **Contexto:** *Ele vai apoiar você, mas quer algo grande com o nome dele.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha os elementos principais fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#140f26) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas grandes e teatrais pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée vertical dramático (lente 40 mm, câmera baixa na altura da cintura) dentro de um átrio monumental futurista de teto altíssimo. O patrocinador ocupa a metade inferior e média (~66% da altura, cortado na cintura), apontando com gesto amplo para um holograma colossal de foguete que sobe atrás dele até o topo do quadro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 18% a 78%, y = 30% a 100%): um único tigre-dourado antropomórfico carismático e extravagante, visto em três-quartos olhando confiante para a frente. Pelagem laranja-dourada intensa (#e38b2b) com poucas listras grossas preto-azuladas (#1a1d2b), bochechas e queixo brancos (#f5f2eb), olhos âmbar brilhantes e meio-sorriso seguro (boca fechada). Veste jaqueta cerimonial roxo-real (#542480) com ombreiras ornamentadas douradas (#f5c442), gola alta branca e capa curta turquesa presa ao ombro esquerdo. Com a mão esquerda erguida em gesto grandioso (x = 64% a 84%, y = 42% a 62%), aponta para a projeção monumental atrás de si. Cortado na cintura pela borda inferior.
- PLANO MÉDIO-ALTO ATRÁS (x = 34% a 88%, y = 6% a 74%): pairando verticalmente sobre um pedestal geométrico escuro no átrio, uma projeção holográfica gigante em ouro brilhante (#ffd54f) e ciano (#4eeeff) de um foguete-monumento estilizado de linhas limpas apontando para o céu (superfície totalmente lisa, sem nome nem emblema escrito).
- FUNDO ARQUITETÔNICO (x = 0% a 100%, y = 0% a 86%): colunas altíssimas em mármore branco-azulado (#dce4f0) e cúpula envidraçada ao topo mostrando céu azul-escuro espacial.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de átrio monumental — o personagem NÃO usa capacete. Expressão carismática, orgulhosa e refinada (sem careta caricata). Cortado na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Brilho intenso dourado e ciano vindo do holograma monumental atrás do tigre, criando um contorno luminoso espetacular na capa, nas ombreiras e no topo da cabeça; luz suave fria de cima iluminando seu rosto e a camisa branca. Sombras cel-shaded duras em roxo-índigo escuro (#1c1238).

ACABAMENTO LIMPO (EVITAR):
Holograma do foguete, pedestal e roupas totalmente lisos. NÃO copiar o lobo nem a cabine da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, placas comemorativas com letras, nomes gravados, símbolos monetários ou plateia ao fundo. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P12` — Floresta Experimental (*Experimental Forest*) *(já pronta — `imgs/banner/P12.webp`)*
*Furry: Não · Tag: Planta (`tag-plant`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P12.webp`*

> **Efeito:** `~~ tile-greenery` / `+2 rec-card superscript-tag-plant` (*Coloca 1 Vegetação e aumenta Oxigênio em 1. Revela cartas até revelar 2 com tag de Planta, pega-as e descarta o resto.*) · **Contexto:** *Nada estimula novos avanços ecológicos como ter um campo de testes biológico.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os troncos principais e a torre fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta verde-escura (#0f1c14) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas grandes, orgânicas e fáceis de ler em impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée vertical acentuado (câmera próxima ao solo olhando para o alto, lente 28 mm) dentro de um bosque experimental sob cúpula geodésica em Marte. Os troncos altos nas laterais emolduram a torre de monitoramento no eixo central e as copas exuberantes contra o teto de vidro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 74% a 100%): solo misto de terra marciana vermelha escura (#6e2a1b) tomada por samambaias espessas, musgo verde-esmeralda (#26ad4b) e raízes largas serpenteando entre pedras.
- LATERAIS EMOLDURANTES (x = 6% a 34% e x = 66% a 94%, y = 10% a 92%): quatro troncos robustos de árvores bioengenheiradas marrom-arroxeadas (#5e3a2e) subindo em leve convergência para o alto, sustentando grandes massas recortadas de copas verde-vivas (#2fc754), verde-limão (#82f25c) e folhas exóticas azul-petróleo (#1f9c8c).
- EIXO CENTRAL (x = 40% a 60%, y = 26% a 82%): erguendo-se limpa no meio da clareira, uma torre-sensor biológica esguia em branco-pérola (#eef3f7) com três anéis luminosos azul-ciano (#4ff5ff) medindo o oxigênio do ar, sem telas com texto.
- TERÇO SUPERIOR (x = 10% a 90%, y = 0% a 34%): entre as copas verdes, o teto hexagonal transparente da cúpula geodésica deixa ver o céu alaranjado-pêssego de Marte (#ed8f54) com feixes retos de luz solar descendo em diagonal por entre as árvores.

PERSONAGENS E AMBIENTE:
Reserva botânica fechada pura, estritamente sem personagens, sem animais, sem aves e sem insetos. Apenas as árvores monumentais, as samambaias, a torre-sensor limpa e o teto geodésico.

ILUMINAÇÃO E PALETA:
Raios solares diagonais atravessando o teto transparente da cúpula, iluminando o alto das copas em verde-limão vibrante e criando sombras cel-shaded duras verde-floresta (#10361d) nos troncos e no solo. Brilho ciano discreto vindo dos anéis da torre-sensor.

ACABAMENTO LIMPO (EVITAR):
Torre-sensor totalmente lisa. Não gerar em formato horizontal ou quadrado. Não encher as copas com centenas de folhinhas minúsculas pontilhadas — use massas largas de folhagem estilo quadrinhos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P13` — Mineração Galileana (*Galilean Mining*) *(já pronta — `imgs/banner/P13.webp`)*
*Furry: Não · Tag: Joviana (`tag-jovian`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P13.webp`*

> **Efeito:** `+2 prod-titanium` / `-5 rec-megacredit` (*Aumenta tua produção de Titânio em 2. Paga 5 M₡.*) · **Contexto:** *As grandes luas de Júpiter são ótimas para mineração.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a torre mineradora e os cristais fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0c1324) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas grandes, angulares e de altíssimo contraste pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée vertical dramático (lente 28 mm) na superfície gelada e escura de uma lua galileana. A torre de perfuração a laser domina a metade inferior e o centro-esquerdo (~62% da altura), enquanto o disco colossal de Júpiter preenche o céu espacial negro na metade superior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 66% a 100%): terreno escarpado de rocha escura e gelo azul-cinzento (#2a394d e #6c8aa6) partido por uma fenda profunda expondo grandes veios e cristais facetados de titânio azul-prateado luminoso (#78d8ff e #e0f8ff).
- PLANO MÉDIO CENTRAL (x = 18% a 74%, y = 30% a 82%): uma robusta torre mineradora espacial vertical em aço grafite (#313d4f) com blindagem amarelo-industrial (#f0b329) ancorada sobre quatro sapatas pesadas na rocha. De seu emissor inferior desce um feixe contínuo e reto de laser azul-elétrico (#4ef2ff com núcleo branco puro) cortando diretamente os veios de titânio e levantando faíscas angulares nítidas.
- METADE SUPERIOR (x = 8% a 96%, y = 0% a 54%): no espaço negro azulado (#070c1a) com poucas estrelas pontuais nítidas, ergue-se o enorme disco listrado de Júpiter em faixas creme, ocre e terracota suave (#e8cfa3, #c98654 e #8c4b34), banhando a cena de cima.

PERSONAGENS E AMBIENTE:
Cenário espacial e industrial puro, estritamente sem personagens, sem astronautas, sem animais e sem drones extras. Apenas a torre mineradora, os veios de titânio e Júpiter imponente no céu.

ILUMINAÇÃO E PALETA:
Contraste extremo entre a luz fria branco-azulada do laser e dos cristais na base e a luz quente ocre refletida por Júpiter no alto da torre metálica. Sombras cel-shaded duras em azul-índigo quase preto (#0b1021).

ACABAMENTO LIMPO (EVITAR):
Casco da torre e faixas amarelas totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar centenas de pedrinhas ou poeira borrada ao redor do laser. ZERO texto, letras, números, códigos no casco, logotipos, placas, HUD ou bordas.
```

---

### `P14` — Grande Aquífero (*Great Aquifer*) *(já pronta — `imgs/banner/P14.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P14.webp`*

> **Efeito:** `+2 tile-ocean` (*Coloca 2 Oceanos.*) · **Contexto:** *Você encontrou um grande!*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a cascata e os paredões centrais bem legíveis fora dos 6% extremos laterais.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-arroxeada escura (#1a1019) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados na água. Formas monumentais e simples pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano vertical fechado dentro de uma caverna subterrânea colossal recém-descoberta abaixo da crosta de Marte (lente 28 mm). A abertura iluminada no teto fica no topo, uma catarata imensa desce por todo o eixo central e o vasto reservatório azul-turquesa preenche o terço inferior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- TERÇO SUPERIOR (x = 18% a 82%, y = 4% a 36%): alta fenda natural no teto da caverna em rocha vermelha escura (#5c221b) deixando entrar feixes largos e limpos de luz solar âmbar-dourada (#ffd480) que iluminam a borda superior da rocha.
- EIXO CENTRAL (x = 28% a 72%, y = 20% a 78%): irrompendo de uma larga falha geológica na parede de fundo, uma catarata colossal de água subterrânea despenca em queda vertical poderosa, desenhada em faixas nítidas azul-turquesa (#24bae0), ciano claro (#8ff3ff) e espuma branca recortada (#ffffff).
- PAREDÕES LATERAIS (x = 0% a 28% e x = 72% a 100%, y = 0% a 90%): penhascos marcianos angulares em degraus de sombra vermelho-ferrugem (#8c3721 e #421818) emoldurando o abismo vertical com algumas formações minerais grossas e simples.
- TERÇO INFERIOR (x = 0% a 100%, y = 68% a 100%): mar subterrâneo vasto e profundo em azul-petróleo e turquesa brilhante (#0d5b7a e #1da5c9), com ondas concêntricas simples e nuvem arredondada de névoa luminosa na base da cachoeira.

PERSONAGENS E AMBIENTE:
Maravilha geológica natural pura de Marte, estritamente sem máquinas, sem tubulações, sem luzes artificiais, sem personagens e sem animais. Apenas a rocha vermelha, a luz natural do topo e a imensidão de água subterrânea.

ILUMINAÇÃO E PALETA:
Contraste épico entre o calor dourado entrando pela fenda do teto sobre as rochas vermelhas e a luminescência azul-turquesa fria da cascata e das águas profundas abaixo. Sombras cel-shaded duras em bordô-escuro (#291017).

ACABAMENTO LIMPO (EVITAR):
Paredões com planos grandes de rocha limpa. Não gerar em formato horizontal ou quadrado. Não desenhar pontes, escadas, exploradores, barcos, peixes ou brilho mágico artificial. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P15` — Asteroide Gigante (*Huge Asteroid*) *(já pronta — `imgs/banner/P15.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P15.webp`*

> **Efeito:** `+3 par-temperature` / `-5 rec-megacredit` (*Aumenta Temperatura em 3. Paga 5 M₡.*) · **Contexto:** *Impacto profundo em Marte antes que muitos se mudem para lá.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o corpo principal do asteroide e a zona de impacto fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-preta (#1a0d0a) grossos, firmes e limpos; blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares recortados. Formas colossais e impacto visual imediato para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano orbital inclinado e fechado (lente 35 mm) capturando a queda quase vertical de um asteroide massivo contra a superfície deserta de Marte. O asteroide e seu rastro de plasma preenchem os dois terços superiores, convergindo para o horizonte curvo do planeta na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- CORPO PRINCIPAL (x = 18% a 78%, y = 12% a 64%): um asteroide gigante e irregular descendo em diagonal íngreme de cima-esquerda para baixo-centro. Rocha espacial escura quase grafite (#3a3038) com grandes fraturas incandescentes rachadas em laranja-brasa (#ff5e1a) e amarelo-branco (#fff2a6) na face frontal em atrito com a atmosfera.
- RASTRO ATMOSFÉRICO (x = 10% a 72%, y = 0% a 54%): um cone largo e furioso de plasma e fogo em camadas limpas de quadrinhos — núcleo branco-amarelo (#fff7bd), manto laranja-vivo (#ff841f) e borda vermelho-carmesim (#c92a1d) rasgando o céu espacial superior (#121226) que transiciona para o céu laranja marciano.
- BASE INFERIOR (x = 0% a 100%, y = 66% a 100%): curva próxima da superfície árida de Marte em vermelho-ferrugem (#a84222 e #632215) totalmente desabitada (apenas crateras antigas simples), com uma primeira onda brilhante circular de calor laranja-dourado (#ffaa33) e poeira na crista do impacto embaixo do asteroide.

PERSONAGENS E AMBIENTE:
Evento cósmico puro em um Marte ainda desabitado, estritamente sem personagens, sem naves, sem cidades, sem cúpulas e sem animais. Apenas o asteroide colossal, o fogo da entrada atmosférica e a superfície deserta de Marte.

ILUMINAÇÃO E PALETA:
Luz incandescente fortíssima laranja-amarela vinda da frente do asteroide banhando a atmosfera superior e as crateras abaixo, contra o contraste frio azul-escuro do espaço no topo. Sombras cel-shaded duras em roxo-carvão (#1c121e).

ACABAMENTO LIMPO (EVITAR):
Chamas e rochas em formas grandes e nítidas, sem fumaça granulada ou centenas de fragmentos miúdos. Não gerar em formato horizontal ou quadrado. Não desenhar cidades ou domos em Marte. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P16` — Posto de Pesquisa de Io (*Io Research Outpost*) *(já pronta — `imgs/banner/P16.webp`)*
*Furry: Sim (1) · Tag: Ciência (`tag-science`), Joviana (`tag-jovian`) · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P16.webp`*

> **Efeito:** `+1 prod-titanium` / `+1 rec-card` (*Aumenta tua produção de Titânio em 1. Ganha 1 carta.*) · **Contexto:** *Explorando o lugar mais vulcânico do sistema solar.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e o posto fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta escura (#14111f) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas grandes e traços fortes pensados para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 45 mm, câmera na altura do peito) na superfície vulcânica de Io. A cientista lince ocupa o primeiro plano esquerdo-central (~64% da altura, cortada na cintura pela borda inferior), enquanto o posto modular sobre palafitas, uma pluma vulcânica vertical e o disco gigante de Júpiter preenchem a metade superior direita.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO ESQUERDO-CENTRO (x = 12% a 62%, y = 30% a 100%): uma única cientista lince-cinza antropomórfica, vista em três-quartos para a direita. Pelagem cinza-prateada (#9ba4b2) com bochechas brancas (#f2f5f7), orelhas pontudas com tufos pretos nas pontas, olhos azul-turquesa focados e boca fechada em expressão serena de análise. Veste traje espacial térmico rígido branco-prata (#eef2f6) com faixas e ombreiras amarelo-enxofre (#eba823) e luvas grafite (#39424f). Com a mão direita enluvada erguida à altura do peito, segura um coletor geológico portátil compacto emitindo feixe fino azul-ciano para uma pedra sulfurosa brilhante. Cortada na cintura — sem mostrar pernas nem cauda.
- PLANO MÉDIO DIREITO (x = 56% a 90%, y = 48% a 84%): posto de pesquisa modular branco e amarelo-ocre ancorado em rochas escuras por quatro sapatas sobre palafitas metálicas, com janela vertical iluminada em ciano quente, sobre terreno vulcânico amarelo-enxofre (#c48f29) e fendas escuras (#38231d) com leve brilho laranja de lava.
- TERÇO SUPERIOR (x = 10% a 92%, y = 6% a 48%): ao fundo à direita, uma coluna alta e limpa de erupção vulcânica laranja-dourada (#ff7d24 e #ffd966) subindo em guarda-chuva no vácuo negro (#080c1c), ao lado do enorme disco listrado de Júpiter em creme e terracota (#e8cda0 e #b8683a) dominando o alto do céu.

PERSONAGENS E AMBIENTE:
Superfície externa vulcânica de Io no vácuo espacial — sem ar respirável.

REGRA CRÍTICA DE CAPACETE (OBRIGATÓRIA):
A cientista lince usa um capacete bolha esférico de vidro transparente MUITO GRANDE (diâmetro ~40% maior que a cabeça), 100% FECHADO e selado por um anel metálico cinza-escuro grosso no pescoço. AMBAS as orelhas pontudas e os tufos pretos do lince ficam 100% DENTRO da bolha de vidro, com espaço vazio claramente visível acima das pontas e do contorno do vidro. Reflexo curvo branco-azulado nítido no vidro. Nenhuma cauda visível fora do traje.

ILUMINAÇÃO E PALETA:
Contraste alto entre o clarão quente laranja-enxofre vindo da erupção vulcânica e das fendas à direita e a luz fria ciano do coletor portátil no rosto do lince dentro do capacete. Sombras cel-shaded duras em roxo-carvão (#1a1226).

ACABAMENTO LIMPO (EVITAR):
Traje, posto modular e visor totalmente lisos. NÃO copiar o lobo nem a cabine da imagem de referência. Não gerar em formato horizontal ou quadrado. Nenhum visor aberto, nenhuma orelha encostando ou furando o vidro, nenhuma cauda. ZERO texto, letras, números, códigos no posto, logotipos, placas, HUD ou bordas.
```

---

### `P17` — Empréstimo (*Loan*) *(já pronta — `imgs/banner/P17.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P17.webp`*

> **Efeito:** `+30 rec-megacredit` / `~-2 prod-megacredit` (*Ganha 30 M₡. Diminui tua produção de M₡ em 2.*) · **Contexto:** *Se seus gastos excedem sua renda, sua manutenção será sua ruína.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o personagem e os objetos da mesa fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0e1321) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas grandes e clima sério de suspense corporativo pensados para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical frontal levemente assimétrico (lente 50 mm, câmera na altura da mesa) dentro de uma sala financeira alta e austera. O banqueiro doberman ocupa os dois terços superiores do centro (cortado pela escrivaninha na cintura), enquanto os cilindros dourados e a ampulheta holográfica dominam o primeiro plano inferior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PLANO MÉDIO CENTRAL (x = 20% a 80%, y = 14% a 84%): um único doberman antropomórfico executivo e austero, sentado ou de pé atrás de uma escrivaninha escura, inclinado levemente à frente com dedos cruzados ou mão apoiada sobre a mesa. Pelagem preto-azulado acetinada (#1e2636) com marcações caramelo-ferrugem (#b86930) no focinho e acima dos olhos âmbar severos; orelhas erguidas, boca fechada em expressão séria e implacável. Veste terno corporativo risca-de-giz grafite escuro (#252c38) com colete cinza-chumbo e gravata vermelha escura lisa (#8f242c).
- PRIMEIRO PLANO INFERIOR (x = 12% a 88%, y = 66% a 98%): sobre o tampo polido de obsidiana da escrivaninha (#121824): à esquerda (x = 14% a 54%), uma pilha arrumada e reluzente de cilindros/lingotes dourados puros (#f2be38 e #fff0a3, totalmente lisos sem símbolos); à direita (x = 58% a 86%, y = 58% a 92%), uma ampulheta holográfica geométrica flutuante em linhas vermelho-rubi e âmbar (#ff4538 e #ffaa33) marcando a urgência do prazo.
- FUNDO VERTICAL (x = 8% a 92%, y = 0% a 64%): altas janelas verticais estreitas de arranha-céu corporativo emolduradas por colunas cinza-frias (#2a3548), mostrando céu noturno azul-índigo e silhuetas escuras distantes da cidade.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de escritório financeiro — o personagem NÃO usa capacete. Expressão fria, séria e calculadora (sem careta). Cortado na cintura pela escrivaninha, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Luz fria cinza-azulada descendo pelas janelas altas atrás do banqueiro, recortando o topo das orelhas e ombros; luz dupla vinda da mesa — brilho quente dourado dos lingotes à esquerda e brilho vermelho-âmbar da ampulheta à direita iluminando o focinho e o rosto por baixo. Sombras cel-shaded duras quase pretas (#0b0f1a).

ACABAMENTO LIMPO (EVITAR):
Lingotes, ampulheta, gravata e vidro totalmente lisos. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, contratos escritos, carimbos, cifrões ou números na ampulheta. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P18` — Indústrias Marcianas (*Martian Industries*) *(já pronta — `imgs/banner/P18.webp`)*
*Furry: Não · Tag: Construção (`tag-building`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P18.webp`*

> **Efeito:** `+1 prod-power prod-steel` / `+6 rec-megacredit` (*Aumenta tuas produções de Energia e Aço em 1 cada. Ganha 6 M₡.*) · **Contexto:** *Permitindo um crescimento constante da sociedade marciana.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha as duas torres e o guindaste fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1d1216) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas industriais grandes e fortes pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée vertical fechado (lente 35 mm, câmera baixa próxima ao pátio de aço) em um complexo industrial pesado de Marte ao entardecer. As duas torres altas ocupam as laterais subindo além do meio do quadro, emoldurando o pórtico-guindaste que iça grandes vigas metálicas no centro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 74% a 100%): pátio industrial de aço escuro e solo vermelho marciano (#6e271c) com pilhas grandes e limpas de vigas em I de aço prateado (#8ba1b8) e dois geradores auxiliares com anéis brilhando em azul-ciano (#3deeff).
- LATERAIS E TORRES (x = 8% a 36% e x = 64% a 92%, y = 14% a 84%): duas altas torres de manufatura e fundição em concreto terracota-acinzentado (#7a4a42) e chapas de aço grafite (#2c3645), com dutos verticais grossos em laranja-industrial (#e37b24) e pequenas janelas iluminadas em amarelo quente.
- CENTRO MÉDIO-ALTO (x = 24% a 76%, y = 10% a 66%): ligando as duas torres no alto, uma ponte-guindaste robusta em treliça amarelo-âmbar (#ebb32a) baixando por cabos grossos um grande feixe de aço reluzente, com dois brilhos intensos de solda automática azul-elétrica (#80f7ff) soltando poucas faíscas nítidas.
- FUNDO E CÉU (y = 0% a 74%): silhueta baixa de escarpa marciana e um céu crepuscular limpo em degradê vertical de âmbar-laranja (#eb8244) no horizonte para roxo-índigo (#262247) no topo, com duas colunas leves e estilizadas de vapor branco-rosado subindo da torre esquerda.

PERSONAGENS E AMBIENTE:
Polo industrial automatizado em Marte, estritamente sem personagens, sem trabalhadores, sem animais e sem caminhões pequenos demais. Foco exclusivo nas torres monumentais, no guindaste e no aço em montagem.

ILUMINAÇÃO E PALETA:
Luz quente rasante do pôr do sol marciano vinda da esquerda iluminando as arestas do aço e do concreto, contrastada pelos clarões frios azul-elétricos das soldas e anéis de energia. Sombras cel-shaded duras em roxo-ardósia escuro (#21172b).

ACABAMENTO LIMPO (EVITAR):
Torres, vigas e guindaste totalmente lisos. Não gerar em formato horizontal ou quadrado. Não poluir o céu com nuvens de fumaça preta nem dezenas de tubinhos finos. ZERO texto, letras, números, códigos nas torres, logotipos, placas, HUD ou bordas.
```

---

### `P19` — Asteroide Rico em Metais (*Metal-Rich Asteroid*) *(já pronta — `imgs/banner/P19.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P19.webp`*

> **Efeito:** `+1 par-temperature` / `+4 rec-titanium +4 rec-steel` (*Aumenta Temperatura em 1. Ganha 4 Titânio e 4 Aço.*) · **Contexto:** *Entrega de metal. Sem freios.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o asteroide metálico fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0c1324) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos planos metálicos. Formas grandes, facetadas e dinâmicas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Close-up dinâmico vertical em ângulo inclinado (lente 35 mm), capturando um bloco massivo de asteroide metálico em reentrada atmosférica quase vertical sobre o deserto de Marte. O asteroide sozinho preenche grande parte do centro (~58% da largura e ~50% da altura), com o rastro flamejante subindo até o topo e as colinas marcianas na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- CORPO PRINCIPAL CENTRAL (x = 20% a 80%, y = 26% a 74%): um grande asteroide maciço e angular composto de ferro-níquel polido azul-prateado (#8ba8c4 e #41556e) cortado por espessos veios naturais de titânio reluzente azul-turquesa (#5be8ff) e reflexos brancos nítidos, com a ponta inferior aquecida ao rubro em laranja-dourado (#ff8c26 e #fff2a6) pelo atrito atmosférico.
- RASTRO DE REENTRADA (x = 22% a 76%, y = 0% a 46%): saindo da traseira superior do asteroide em direção ao canto superior esquerdo, um cone largo e limpo de plasma em camadas cel-shaded — branco-ciano intenso no núcleo (#d9fcff), azul-elétrico no meio (#38b6ff) e chamas externas laranja-ouro (#ff9933) soltando poucos estilhaços brilhantes de metal derretido.
- BASE INFERIOR (x = 0% a 100%, y = 76% a 100%): cristas baixas e simples de desfiladeiro marciano em vermelho-ferrugem (#a64224 e #591e14) banhadas pelo clarão da passagem rasante.
- CÉU DE FUNDO (y = 0% a 80%): céu alto marciano em transição limpa do azul-índigo escuro no topo (#15203d) para âmbar-avermelhado quente (#d96638) próximo às montanhas.

PERSONAGENS E AMBIENTE:
Fenômeno espacial puro sobre paisagem deserta de Marte, estritamente sem personagens, sem naves rebocadoras, sem animais e sem construções. Apenas o asteroide de metal e titânio rasgando a atmosfera.

ILUMINAÇÃO E PALETA:
Brilho azul-branco intenso no centro do rastro e nas faces metálicas de ferro e titânio, combinado com incandescência quente laranja-ouro na ponta inferior do asteroide e nas rochas marcianas abaixo. Sombras cel-shaded duras em azul-aço escuro (#151f33).

ACABAMENTO LIMPO (EVITAR):
Facetas metálicas limpas com poucos planos bem definidos. Não gerar em formato horizontal ou quadrado. Não desenhar motores, foguetes ou garra no asteroide (é uma entrega balística sem freios). ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P20` — Companhia de Metais (*Metals Company*) *(já pronta — `imgs/banner/P20.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P20.webp`*

> **Efeito:** `prod-megacredit prod-steel prod-titanium` (*Aumenta tuas produções de M₡, Aço e Titânio em 1 cada.*) · **Contexto:** *Sua aquisição desta empresa conecta você a todo o mercado de metais.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0c1321) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados nos metais. Formas grandes e elegantes pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, altura do peito) dentro da galeria de comando envidraçada de uma central metalúrgica orbital. A executiva pantera ocupa o primeiro plano inferior-direito (~72% da altura, cortada na cintura), enquanto pela alta janela vertical atrás dela um pórtico industrial ergue grandes lingotes de aço e titânio.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 26% a 88%, y = 22% a 100%): uma única executiva pantera-negra antropomórfica, vista em três-quartos para a esquerda. Pelagem preto-azulado acetinada (#1b2230) com reflexos cinza-aço suaves (#3a4961) nas orelhas curtas arredondadas e no focinho elegante; olhos âmbar-dourados penetrantes e calmos, boca fechada em expressão serena de domínio corporativo. Veste blazer corporativo estruturado branco-prata (#e8eff5) com gola e punhos em azul-aço (#27629e) sobre camisa interna grafite. Com uma mão erguida à frente do peito (x = 18% a 46%, y = 52% a 74%), segura um lingote prismático bimetálico polido — metade aço escovado prateado (#b4c5d6) e metade titânio azul-celeste brilhante (#59c8ff) com brilho branco em estrela na quina. Cortada na cintura pela borda inferior.
- FUNDO ATRAVÉS DA JANELA VERTICAL (x = 8% a 92%, y = 6% a 78%): alta janela panorâmica com duas vigas metálicas verticais cinza-escuras enquadrando uma grande nave-fundição interna e um pórtico magnético amarelo-dourado (#e8ac2c) erguendo blocos cilíndricos metálicos sobre um forno incandescente distante no terço médio-esquerdo, sob teto de hangar iluminado em luz fria.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de passarela corporativa — a personagem NÃO usa capacete. Expressão calma, sofisticada e decidida (sem careta). Cortada na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Luz fria azul-prateada vinda de cima e do lingote bimetálico iluminando o rosto escuro da pantera e a frente do blazer branco; contra-luz quente laranja-dourada discreta vindo da fundição pela janela atrás à esquerda, criando contorno dourado brilhante nos ombros e nas orelhas. Sombras cel-shaded duras em azul-preto (#0b101c).

ACABAMENTO LIMPO (EVITAR):
Lingote, blazer e vidro totalmente lisos. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, gráficos de bolsa, telas com números ou múltiplos trabalhadores. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P21` — Operações de Mineração (*Mining Operations*) *(já pronta — `imgs/banner/P21.webp`)*
*Furry: Não · Tag: Construção (`tag-building`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P21.webp`*

> **Efeito:** `+2 prod-steel` / `+4 rec-steel` (*Aumenta tua produção de Aço em 2. Ganha 4 Aço.*) · **Contexto:** *Seu valor está no seu metal.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a roda-cortadora e a escavadeira fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c1012) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos dentes de aço. Formas pesadas, mecânicas e imediatas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-fechado em ângulo baixo vertical (lente 35 mm, câmera quase rente ao chão da mina). A escavadeira-perfuratriz gigante preenche grande parte do quadro de baixo para cima, com seu braço articulado e imensa roda-cortadora dentada mordendo o paredão rochoso em primeiro plano.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PAREDÃO DE MINÉRIO (x = 50% a 100%, y = 12% a 96%): paredão escarpado de rocha marciana vermelho-ferrugem escura (#6e271b e #9e3d24) rasgado por espessos veios reluzentes de ferro e minério metálico cinza-prateado (#a3b8cc e #e6f2ff).
- MÁQUINA PRINCIPAL (x = 8% a 78%, y = 26% a 94%): frente robusta de uma escavadeira industrial pesada sobre esteiras maciças de aço grafite (#2b3440), com chassi em amarelo-catarpillar vibrante (#f0ae24) e faixas de alerta limpas (sem letras), estendendo um grande braço hidráulico para o alto-centro. Na ponta (x = 28% a 76%, y = 22% a 62%), uma colossal roda-cortadora circular dentada de aço prateado (#7a8fa6) cravada no paredão rochoso, lançando jatos nítidos de faíscas laranja-amarelas (#ff9b26 e #fff2a6) e lascas grandes de rocha.
- TERÇO SUPERIOR (x = 0% a 64%, y = 0% a 34%): topo recortado da escarpa da mina contra uma faixa limpa de céu marciano quente laranja-pêssego (#eb8b4b) para violeta-escuro (#332445) no alto.

PERSONAGENS E AMBIENTE:
Operação de mineração pesada automatizada em Marte, estritamente sem personagens, sem operadores visíveis na cabine (vidro escuro opaco/refletivo), sem animais e sem caminhões extras. Apenas a escavadeira gigante e o paredão rico em minério.

ILUMINAÇÃO E PALETA:
Luz solar quente vinda de cima à esquerda batendo no chassi amarelo e no aço da roda; clarão intenso laranja-dourado das faíscas no ponto de corte iluminando os veios metálicos e a lateral da máquina. Sombras cel-shaded duras em marrom-ardósia escuro (#24141c).

ACABAMENTO LIMPO (EVITAR):
Chassi amarelo e cabine totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar poeira granulada ou borrada cobrindo a máquina — use poucas faíscas e fragmentos grandes de quadrinhos. ZERO texto, letras, números, códigos na máquina, logotipos, placas, HUD ou bordas.
```

---

### `P22` — Mohole (*Mohole*) *(já pronta — `imgs/banner/P22.webp`)*
*Furry: Não · Tag: Construção (`tag-building`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P22.webp`*

> **Efeito:** `+3 prod-heat` / `+3 rec-heat` (*Aumenta tua produção de Calor em 3. Ganha 3 Calor.*) · **Contexto:** *Descendo até o calor do manto.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os anéis estruturais e o núcleo luminoso bem centralizados dentro da margem segura de 6%.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-preta (#170b0d) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares recortados. Perspectiva dramática e formas simples pensadas para leitura imediata em impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plongée vertical vertiginoso (câmera inclinada fortemente para baixo olhando direto para dentro de um poço geotérmico colossal, lente 24 mm grande-angular). A boca do poço ocupa toda a composição em profundidade decrescente, conduzindo o olho do topo escuro até o brilho cegante do manto na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PAREDES E ANÉIS EM FUNIL (x = 0% a 100%, y = 10% a 88%): quatro grandes anéis concêntricos de contenção em aço grafite reforçado (#2e3745) e dutos espessos de cobre (#b85f28) descendo pelas paredes cilíndricas de rocha vulcânica escura (#421a18) em perspectiva de abismo vertical. No eixo central, dois feixes finos de elevadores de serviço ou cabos tensos descem em direção às profundezas.
- TERÇO INFERIOR / NÚCLEO DO MANTO (x = 18% a 82%, y = 62% a 96%): no fundo do poço Mohole, uma caldeira circular de magma incandescente brilhando em degraus cel-shaded extremos — branco-amarelo ofuscante (#fff9c4) no centro, amarelo-ouro (#ffb829) e vermelho-brasa (#e84614) refletindo nas paredes inferiores do poço.
- COLUNA DE CALOR E TOPO (x = 26% a 74%, y = 0% a 72%): subindo do centro incandescente para o alto do quadro, duas colunas limpas e ondulantes de vapor superaquecido iluminadas por baixo em pêssego-dourado (#ffc773) contra uma faixa estreita de céu crepuscular índigo (#1d1a38) na borda superior.

PERSONAGENS E AMBIENTE:
Infraestrutura geotérmica monumental sem personagens, estritamente sem trabalhadores, sem astronautas e sem animais. Foco total na sensação de profundidade abissal e no calor extremo subindo do manto de Marte.

ILUMINAÇÃO E PALETA:
Iluminação fortíssima de baixo para cima vinda do manto incandescente, pintando a face inferior de todos os anéis de aço em laranja-dourado vibrante, enquanto o topo de cada anel permanece em azul-grafite sombreado quase preto (#121521).

ACABAMENTO LIMPO (EVITAR):
Anéis metálicos e paredes totalmente lisos e limpos. Não gerar em formato horizontal ou quadrado. Não desenhar fumaça suja cobrindo o poço. ZERO texto, letras, números, placas de profundidade, logotipos, HUD ou bordas.
```

---

### `P23` — Escavação Mohole (*Mohole Excavation*) *(já pronta — `imgs/banner/P23.webp`)*
*Furry: Não · Tag: Construção (`tag-building`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P23.webp`*

> **Efeito:** `+1 prod-steel +2 prod-heat` / `+2 rec-heat` (*Aumenta tua produção de Aço em 1 e de Calor em 2. Ganha 2 Calor.*) · **Contexto:** *Aproveitando todos os minerais que você escava.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a torre, a caçamba e a borda do poço fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c1014) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas grandes e contraste extremo entre calor e aço pensados para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée lateral vertical (lente 35 mm, câmera baixa na borda rochosa da cratera) destacando uma enorme torre de içamento ao lado do poço profundo em brasa. O pórtico ergue-se até o topo, a caçamba cheia de minério sobe pelo centro e o brilho quente do poço ilumina toda a base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 72% a 100%): borda rochosa recortada do poço Mohole em terracota escura (#54201b) à esquerda e uma abertura brilhante do poço à direita-centro de onde jorram luz intensa laranja-brasa (#ff6a1a), amarelo-ouro (#ffca3a) e jatos limpos de vapor quente subindo pela lateral.
- TORRE DE IÇAMENTO (x = 12% a 84%, y = 8% a 82%): grande torre de extração inclinada sobre o abismo em aço azul-grafite (#2c3645) com vigas em X robustas, roldanas superiores largas e duas faixas amarelo-industriais lisas (#e8ad25).
- FOCO CENTRAL SUSPENSO (x = 34% a 74%, y = 36% a 66%): pendurada por grossos cabos de aço tensos no meio do eixo vertical, uma enorme caçamba mineradora metálica transbordando de grandes blocos brutos de minério metálico cinza-prateado (#a2b8cc) com arestas ainda incandescentes em laranja-dourado (#ff9d3b) vindas das profundezas.
- FUNDO E CÉU (y = 0% a 74%): céu marciano crepuscular limpo em degradê de vermelho-laranja (#c44d2d) perto do chão para roxo-índigo escuro (#1d1a3b) no topo.

PERSONAGENS E AMBIENTE:
Escavação pesada automatizada em Marte, estritamente sem personagens, sem operários, sem capacetes e sem animais. Foco total na torre, na caçamba pesada de minério e no clarão térmico do poço.

ILUMINAÇÃO E PALETA:
Luz quente fortíssima vinda de baixo à direita (do interior do poço) banhando o fundo da caçamba, os cabos e as vigas da torre em amarelo e laranja intensos; sombras cel-shaded duras em azul-petróleo escuro (#141b29) nas faces voltadas para cima e para a esquerda.

ACABAMENTO LIMPO (EVITAR):
Torre, vigas e caçamba totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar fumaça escura caótica nem dezenas de pedrinhas caindo. ZERO texto, letras, números, placas de alerta, logotipos, HUD ou bordas.
```

---

### `P24` — Remessa de Nitrogênio (*Nitrogen Shipment*) *(já pronta — `imgs/banner/P24.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P24.webp`*

> **Efeito:** `+1 prod-plant g-tr` / `+5 rec-megacredit` (*Aumenta tua produção de Planta em 1. Aumenta teu TR em 1. Ganha 5 M₡.*) · **Contexto:** *Marte precisa dele para elevar a pressão do ar.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a nave e os tanques fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0e1b2e) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas aerodinâmicas grandes e limpas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em leve contra-plongée (lente 35 mm) capturando uma grande nave-tanque atmosférica pairando em baixa altitude sobre Marte enquanto libera sua carga de nitrogênio para engrossar o ar. A nave ocupa o terço médio-superior, as enormes plumas gasosas dominam o centro-baixo e o horizonte vermelho fecha a base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- TERÇO SUPERIOR-MÉDIO (x = 12% a 88%, y = 12% a 54%): vista de três-quartos de baixo de uma elegante nave cargueira atmosférica em branco-pérola (#eef4fa) e azul-petróleo escuro (#1a4c6b), com asas curtas inclinadas e cabine opaca escura refletiva (sem piloto visível). Acoplados sob a barriga da nave estão três enormes tanques cilíndricos criogênicos azul-celeste claro (#7dd8ff) com cintas metálicas prateadas.
- PLUMAS DE NITROGÊNIO (x = 14% a 86%, y = 42% a 86%): saindo de três grandes válvulas na base dos tanques, três jatos largos e luminosos de gás nitrogênio vaporizado em azul-gelo (#b8f2ff) e branco puro (#ffffff) se expandem em nuvens estilizadas limpas e arredondadas pela atmosfera.
- BASE E FUNDO (y = 0% a 100%): na faixa inferior (y = 78% a 100%), planície simples de mesas rochosas vermelhas de Marte (#a84224 e #6b2416). Céu marciano em transição luminosa — âmbar-pêssego suave perto do horizonte (#f09b63) subindo para azul-cobalto limpo (#246bb2) atrás da nave no topo.

PERSONAGENS E AMBIENTE:
Operação aérea não tripulada ou fechada sobre Marte, estritamente sem personagens, sem pilotos visíveis no vidro, sem astronautas e sem animais. Foco exclusivo na nave-tanque criogênica e nas grandes plumas azuis de nitrogênio.

ILUMINAÇÃO E PALETA:
Luz solar nítida vinda de cima à esquerda desenhando reflexos brancos limpos sobre a fuselagem e os tanques criogênicos; brilho azul-gelo suave vindo das plumas gasosas iluminando a parte inferior da nave. Sombras cel-shaded duras em azul-marinho acinzentado (#1e3552).

ACABAMENTO LIMPO (EVITAR):
Fuselagem e tanques totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar fórmulas químicas, tanques pequenos demais ou nuvens borradas/granuladas. ZERO texto, letras, números, códigos na fuselagem, logotipos, placas, HUD ou bordas.
```

---

### `P25` — Estaleiro Orbital (*Orbital Construction Yard*) *(já pronta — `imgs/banner/P25.webp`)*
*Furry: Não · Tag: Espaço (`tag-space`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P25.webp`*

> **Efeito:** `+1 prod-titanium` / `+4 rec-titanium` (*Aumenta tua produção de Titânio em 1. Ganha 4 Titânio.*) · **Contexto:** *Materiais chegam à órbita da Terra de todo o sistema solar, para serem montados em naves interplanetárias.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a nave em construção e o pórtico orbital fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-marinho escura (#0a1224) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos metais. Formas espaciais grandes e estruturadas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em órbita alta da Terra (lente 35 mm), mostrando uma grande nave interplanetária sendo montada na vertical dentro de um estaleiro espacial de treliças. O pórtico e a nave preenchem os dois terços centrais em altura, com a curvatura luminosa da Terra ao fundo inferior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- EIXO CENTRAL (x = 28% a 72%, y = 10% a 80%): esqueleto imponente e elegante de uma nave interplanetária de pé apontando para cima — seção frontal já revestida em placas branco-pérola (#edf3f8) e titânio azul-prateado (#86b2d4), enquanto o trecho inferior expõe vigas estruturais internas limpas e grandes propulsores em montagem.
- PÓRTICO E BRAÇOS ROBÓTICOS (x = 10% a 90%, y = 16% a 84%): duas torres laterais espessas de estaleiro orbital em treliças cinza-grafite (#2c394d) conectadas por um aro superior luminoso ciano. Dois grandes braços robóticos articulados amarelo-dourado (#ebae28) estendem-se das torres até a nave, com dois pontos brilhantes de solda azul-elétrica (#6cf6ff) soltando poucas faíscas nítidas.
- FUNDO ESPACIAL E TERRA (y = 0% a 100%): espaço negro-índigo (#080f24) com poucas estrelas pontuais limpas no alto; no terço inferior e canto direito (y = 66% a 100%), a curva imensa e brilhante da Terra azul-cerúleo (#247bd4) com faixas limpas de nuvens brancas (#eff8ff) e halo atmosférico ciano.

PERSONAGENS E AMBIENTE:
Estaleiro espacial automatizado em órbita da Terra, estritamente sem personagens, sem astronautas flutuando e sem animais. Foco total na nave em construção, nos braços mecânicos dourados e na Terra abaixo.

ILUMINAÇÃO E PALETA:
Reflexo frio azul-celeste subindo da Terra iluminando a barriga das treliças e da nave; luz solar nítida vinda de cima à esquerda brilhando nas placas de titânio e nos braços dourados; pontos intensos ciano-branco das soldas. Sombras cel-shaded duras quase pretas (#091021).

ACABAMENTO LIMPO (EVITAR):
Placas da nave, treliças e braços totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de naves minúsculas ou peças espalhadas soltas no espaço. ZERO texto, letras, números, códigos no casco, bandeiras, logotipos, HUD ou bordas.
```

---

### `P26` — Indústrias Polares (*Polar Industries*) *(já pronta — `imgs/banner/P26.webp`)*
*Furry: Não · Tag: Construção (`tag-building`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P26.webp`*

> **Efeito:** `~~ tile-ocean` / `+2 prod-heat` (*Aumenta tua produção de Calor em 2. Coloca 1 Oceano.*) · **Contexto:** *Os polos de Marte têm abundância de água e dióxido de carbono, prontos para a coleta.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a usina térmica e as bordas de gelo fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0e192b) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no gelo e na água. Formas grandes e contraste térmico imediato para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-fechado vertical em leve contra-plongée (lente 35 mm) na calota polar de Marte. Canais de gelo derretido cruzam a base, a usina térmica vertical domina o centro com painéis incandescentes e uma pluma limpa de vapor sobe contra o céu polar noturno-azulado.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 66% a 100%): camadas espessas e angulares de calota polar branco-azulada (#d8f2ff e #7bb5d9) partidas no centro por um canal aberto de água recém-derretida em azul-turquesa intenso (#128cb5) com reflexos dourados do calor da usina.
- CENTRO DOMINANTE (x = 18% a 82%, y = 26% a 78%): grande usina térmica polar vertical ancorada em plataforma reforçada sobre o gelo, construída em aço grafite escuro (#2a3442) com grandes aletas radiadoras laranja-incandescentes (#ff771c e #ffc94a) e dutos grossos em cobre descendo até a geleira para derreter e coletar água e gás.
- TERÇO SUPERIOR (x = 22% a 78%, y = 6% a 38%): do alto das chaminés limpas da usina sobe uma coluna densa e estilizada de vapor branco-rosado (#ffd6cf) contra um céu polar índigo profundo (#162040) cortado por uma faixa elegante e suave de aurora azul-turquesa (#4ef2e0).

PERSONAGENS E AMBIENTE:
Complexo térmico polar automatizado em Marte, estritamente sem personagens, sem exploradores, sem animais e sem veículos. Foco total no contraste entre a usina incandescente laranja-aço e o gelo azul-turquesa derretendo.

ILUMINAÇÃO E PALETA:
Brilho quente laranja-ouro irradiando das aletas térmicas da usina sobre a neve branca e a água na base; luz fria polar azul-ciano vindo da aurora e das sombras do gelo. Sombras cel-shaded duras em azul-marinho escuro (#13223b).

ACABAMENTO LIMPO (EVITAR):
Paredes da usina e painéis radiadores totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de pinguins, ursos ou tubinhos miúdos. ZERO texto, letras, números, fórmulas químicas, códigos no casco, logotipos, placas, HUD ou bordas.
```

---

### `P27` — Geração de Energia (*Power Generation*) *(já pronta — `imgs/banner/P27.webp`)*
*Furry: Não · Tag: Energia (`tag-power`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P27.webp`*

> **Efeito:** `+3 prod-power` (*Aumenta tua produção de Energia em 3.*) · **Contexto:** *Uma base sólida para suas necessidades de energia.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os três reatores e o anel transmissor fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0c1021) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas monumentais simétricas pensadas para leitura imediata em impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée vertical monumental (lente 28 mm, câmera baixa próxima à entrada da central). Três grandes torres de reator energético erguem-se em pirâmide vertical até quase o topo do quadro, unidas por arcos elétricos limpos em um céu escuro dramático.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 76% a 100%): plataforma sólida de fundação em concreto escuro e aço grafite (#283242) assentada no solo rochoso vermelho-ferrugem de Marte (#7a2c1c), com três cabos de força grossos saindo em direção à borda inferior.
- TRÊS REATORES EM DEGRAUS (x = 10% a 90%, y = 14% a 84%): três reatores cilíndricos verticais em aço azul-ardósia (#313e54) com nervuras escuras — um reator central muito alto (y = 14% a 80%) ladeado por dois reatores ligeiramente menores e próximos na frente à esquerda e à direita (y = 38% a 84%). Cada reator possui uma longa janela vertical central brilhando intensamente em violeta-elétrico (#9152ff), ciano (#4cf2ff) e núcleo branco puro (#ffffff).
- TOPO E TRANSMISSOR (x = 28% a 72%, y = 8% a 28%): coroando o reator central, um anel coletor metálico horizontal dispara dois ou três arcos elétricos nítidos em ciano conectando as cabeças dos três reatores.
- FUNDO E CÉU (y = 0% a 78%): céu crepuscular escuro de Marte em degradê limpo de terracota-escuro (#8a3328) rente ao chão para azul-índigo noturno (#121633) no alto, destacando ao máximo o brilho elétrico dos reatores.

PERSONAGENS E AMBIENTE:
Central energética automatizada pura em Marte, estritamente sem personagens, sem engenheiros, sem animais e sem veículos. Foco total nos três reatores verticais e na energia vibrante.

ILUMINAÇÃO E PALETA:
Iluminação elétrica dramática emanando de dentro dos três reatores em violeta e ciano, pintando as bordas internas das colunas de aço e a base de concreto com reflexos brilhantes nítidos. Sombras cel-shaded duras em azul-índigo quase preto (#0d1024).

ACABAMENTO LIMPO (EVITAR):
Carcaças e bases totalmente lisas. Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de fios soltos nem tempestade de raios poluindo o céu. ZERO texto, letras, números, símbolos de voltagem, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P28` — Rede de Pesquisa (*Research Network*) *(já pronta — `imgs/banner/P28.webp`)*
*Furry: Sim (1) · Tag: Curinga (`tag-wild`) · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P28.webp`*

> **Efeito:** `+1 prod-megacredit` / `+3 rec-card` (*Aumenta tua produção de M₡ em 1. Ganha 3 cartas. Ao realizares uma ação, esta tag Curinga conta como qualquer tag à tua escolha.*) · **Contexto:** *Ter os contatos certos para cada problema científico.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e os nós holográficos fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-marinho (#0b1326) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas limpas e luminosas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 45 mm, altura do peito) dentro de uma câmara escura de projeção científica. A pesquisadora ocupa a metade inferior esquerda-centro (~68% da altura, cortada na cintura), enquanto uma elegante rede 3D holográfica de nós luminosos sobe acima de suas mãos ocupando o terço superior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 14% a 74%, y = 26% a 100%): uma única cientista raposa-do-ártico antropomórfica, vista em três-quartos para a direita. Pelagem branco-neve (#f2f6fa) com sombras suaves azul-acinzentadas (#b8c9db), orelhas pontudas médias, olhos âmbar-dourados vivos e inteligentes, boca fechada em leve sorriso confiante. Veste jaqueta científica estruturada azul-royal (#1c56a8) com gola alta branco-prata (#e6edf5) e luvas cinza-escuras leves. Com uma mão erguida à frente do peito (x = 52% a 72%, y = 56% a 74%), aponta ou toca um nó luminoso central da rede holográfica. Cortada na cintura pela borda inferior.
- REDE HOLOGRÁFICA ASCENDENTE (x = 18% a 88%, y = 8% a 68%): flutuando no ar acima de um console baixo escuro e expandindo-se para o terço superior, uma rede limpa de 7 a 9 esferas holográficas luminosas em quatro cores vibrantes (azul-ciano #42f2ff, verde-esmeralda #3de878, dourado #ffd042 e violeta #b469ff) conectadas por linhas retas brilhantes de luz branca-azulada, totalmente geométricas e vazias (sem ícones nem letras dentro das esferas).
- FUNDO INTERNO (x = 0% a 100%, y = 0% a 90%): câmara tecnológica circular escura em azul-ardósia profundo (#121c2e) com painéis verticais sutis sem informações escritas.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de laboratório de dados — a personagem NÃO usa capacete. Expressão atenta, conectada e serena. Cortada na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Iluminação multicolorida limpa vinda das esferas holográficas iluminando o pelo branco do rosto, as orelhas e a frente da jaqueta azul-royal com reflexos ciano, dourados e verdes; sombras cel-shaded duras em azul-marinho escuro (#0f1a33).

ACABAMENTO LIMPO (EVITAR):
Esferas holográficas e painéis totalmente lisos (sem ícones, retratos ou texto dentro das bolhas). NÃO copiar o lobo nem a cabine da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, dezenas de fios finos bagunçados ou telas escritas. ZERO texto, letras, números, fórmulas, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P29` — Assentamento Autossuficiente (*Self-Sufficient Settlement*) *(já pronta — `imgs/banner/P29.webp`)*
*Furry: Não · Tag: Cidade (`tag-city`), Construção (`tag-building`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P29.webp`*

> **Efeito:** `~~ tile-city` / `+2 prod-megacredit` (*Aumenta tua produção de M₡ em 2. Coloca 1 Cidade.*) · **Contexto:** *O investimento foi alto, mas está compensando agora.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a cúpula principal e o anel solar fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#14182b) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no vidro e nos painéis. Formas arquitetônicas limpas e legíveis pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano aéreo oblíquo vertical fechado (lente 35 mm, ângulo elevado de 35° olhando para baixo sobre a cidade-domo). A grande cúpula cristalina com suas torres e anel de energia preenche o centro e a base (~65% do quadro), enquanto o horizonte alaranjado-azul de Marte fecha o terço superior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- CÚPULA CENTRAL (x = 12% a 88%, y = 26% a 74%): grande cúpula geodésica hemisférica de vidro azulado transparente (#b5f0ff com arcos limpos branco-prata #eef4fa e reflexo branco curvo no topo). Dentro da cúpula destacam-se 3 torres residenciais elegantes brancas e douradas (#f2ede0 e #ebba42) cercadas por grandes áreas verde-vivas de parques e árvores (#27b84e).
- ANEL INFERIOR AUTOSSUFICIENTE (x = 8% a 92%, y = 60% a 96%): abraçando a base da cúpula sobre o solo vermelho marciano (#9c3d22), um anel limpo de infraestrutura própria — 4 grandes módulos de painéis solares azul-safira (#1b5eb8) com molduras metálicas à esquerda/frente e duas estufas cilíndricas verdejantes acopladas à direita, além de um pequeno reservatório circular de água turquesa (#24b8d9).
- FUNDO E CÉU (y = 0% a 36%): planície vermelha distante com duas mesas rochosas simples e céu limpo da manhã em degradê de pêssego-dourado (#f5b16e) para azul-celeste claro (#418bd6) no alto.

PERSONAGENS E AMBIENTE:
Vista aérea de cidade fechada e próspera em Marte, estritamente sem personagens, sem pessoas minúsculas nas ruas e sem animais. Foco claro na arquitetura limpa da cúpula e em seus próprios sistemas solares e agrícolas.

ILUMINAÇÃO E PALETA:
Luz dourada brilhante da manhã vinda de cima à esquerda realçando as torres marfim-ouro dentro do domo e o brilho azul-safira dos painéis solares; contraste vivo entre o verde dos parques, o turquesa da água e a terra vermelha ao redor. Sombras cel-shaded duras em roxo-terracota (#3d1e2b).

ACABAMENTO LIMPO (EVITAR):
Torres, painéis e cúpula com formas grandes e limpas. Não gerar em formato horizontal ou quadrado. Não desenhar centenas de predinhos ou janelinhas minúsculas que virem ruído impresso em 3 × 4 cm. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P30` — Usina de Fundição (*Smelting Plant*) *(já pronta — `imgs/banner/P30.webp`)*
*Furry: Não · Tag: Construção (`tag-building`) · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P30.webp`*

> **Efeito:** `+2 par-oxygen` / `+5 rec-steel` (*Aumenta Oxigênio em 2. Ganha 5 Aço.*) · **Contexto:** *Uma instalação protótipo para eletrólise do regolito em oxigênio e ferro.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o cadinho e os coletores superiores fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-preta (#14111a) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no metal e no vidro. Altíssimo contraste quente/frio pensado para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical fechado dentro de uma câmara industrial de eletrólise (lente 35 mm). A composição divide-se claramente em dois polos verticais: na metade inferior o ferro fundido incandescente derramado do cadinho, e na metade superior o oxigênio puro azul-celeste subindo pelos coletores transparentes.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- METADE INFERIOR — AÇO FUNDIDO (x = 12% a 88%, y = 46% a 96%): grande cadinho basculante cilíndrico em aço grafite escuro (#2a323d) inclinado no centro, despejando um jato espesso e brilhante de metal líquido incandescente — centro branco-amarelo (#fff7bf) e bordas laranja-brasa (#ff6a1a) — dentro de dois moldes retangulares prateados (#7d91a6) apoiados na base escura, lançando poucas faíscas nítidas.
- METADE SUPERIOR — ELETRÓLISE DE OXIGÊNIO (x = 16% a 84%, y = 8% a 54%): acima do forno principal, uma fileira de três grandes eletrodos verticais cinza-cobre (#3e4c5e e #b86832) mergulha em uma câmara horizontal de vidro reforçado, de onde sobem dois largos tubos transparentes cheios de bolhas luminosas e fluxo ascendente azul-celeste (#52ebff e #d9fcff) representando o oxigênio purificado sendo capturado para o teto da usina.
- FUNDO INTERNO (x = 0% a 100%, y = 0% a 100%): paredes industriais escuras azul-ardósia (#171f2b) mantendo todo o foco no contraste entre o fogo metálico abaixo e o gás azul-celeste acima.

PERSONAGENS E AMBIENTE:
Usina protótipo automatizada de eletrólise, estritamente sem personagens, sem operários, sem capacetes e sem animais. Apenas o cadinho de ferro líquido, os eletrodos e o oxigênio subindo.

ILUMINAÇÃO E PALETA:
Bipartição luminosa espetacular: luz quente fortíssima laranja-amarela irradiando do metal derretido na metade inferior contra brilho frio azul-ciano luminoso nos tubos de oxigênio na metade superior. Sombras cel-shaded duras quase pretas (#0c1017).

ACABAMENTO LIMPO (EVITAR):
Moldes, tubos e cadinho totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar fórmulas químicas, manômetros com números ou fumaça granulada cobrindo a cena. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P31` — Apoio da Sociedade (*Society Support*) *(já pronta — `imgs/banner/P31.webp`)*
*Furry: Sim (2) · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P31.webp`*

> **Efeito:** `+1 prod-plant prod-power prod-heat` / `-1 prod-megacredit` (*Aumenta tuas produções de Planta, Energia e Calor em 1 cada. Diminui tua produção de M₡ em 1.*) · **Contexto:** *Atender às necessidades da sociedade é bom, porque é a sua sociedade.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha ambos os personagens fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#121c29) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas acolhedoras, grandes e limpas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 45 mm, altura do peito) em uma praça comunitária iluminada dentro de um domo habitacional em Marte. Dois moradores colaboradores ocupam os dois terços inferiores (cortados na cintura), enquanto varandas claras, árvores e a alta cúpula luminosa sobem no fundo.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- ESQUERDA-CENTRO (x = 10% a 54%, y = 32% a 100%): uma lontra-marrom antropomórfica engenheira (pelagem castanha #855233, focinho bege-claro #e6ceb5, orelhas pequenas redondas, sorriso calmo e amigável de boca fechada), vestindo macacão utilitário laranja-dourado (#e88325) sobre camiseta branca. Com uma chave ajustável simples, aperta a trava de um módulo compacto e limpo de energia/aquecimento branco com luz indicadora ciano e barra âmbar ao lado (sem letras). Cortada na cintura.
- DIREITA-CENTRO (x = 48% a 90%, y = 26% a 100%): um castor antropomórfico jardineiro comunitário (pelagem marrom-chocolate #6e4229, bochechas claras, dentes curtos discretos em expressão serena e contente), vestindo colete verde-oliva (#478c38) sobre camisa creme, segurando junto ao peito uma cesta limpa transbordando de folhas verdes vibrantes e tomates/frutas vermelhas grandes (#e64632). Cortado na cintura.
- FUNDO DO DOMO (x = 0% a 100%, y = 0% a 78%): arquitetura comunitária branca e calorosa — duas passarelas curvas com guarda-corpos claros, copas de árvores verdes (#2eb84e) e no terço superior os arcos geodésicos transparentes da cúpula deixando entrar luz solar quente contra céu azul-pêssego marciano.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de cidade-domo — nenhum dos dois personagens usa capacete. Expressões simpáticas, cooperativas e naturais (sem caretas cômicas). Cortados na cintura, sem pernas e sem caudas.

ILUMINAÇÃO E PALETA:
Luz solar quente descendo pelo teto da cúpula iluminando os rostos, as verduras na cesta e o macacão laranja; brilho frio ciano sutil do módulo de energia à esquerda. Sombras cel-shaded duras em azul-acinzentado médio (#283a4d).

ACABAMENTO LIMPO (EVITAR):
Módulo de energia, roupas e varandas totalmente lisos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar caudas, multidão ao fundo, placas de loja ou letreiros. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P32` — Fornecedor (*Supplier*) *(já pronta — `imgs/banner/P32.webp`)*
*Furry: Sim (1) · Tag: Energia (`tag-power`) · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P32.webp`*

> **Efeito:** `+2 prod-power` / `+4 rec-steel` (*Aumenta tua produção de Energia em 2. Ganha 4 Aço.*) · **Contexto:** *Um subcontratado fornecendo energia e material para seus projetos.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o personagem e os equipamentos fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0e1624) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados no aço e nos cilindros. Formas grandes e profissionais pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 45 mm, altura do peito) dentro de um hangar logístico fechado e pressurizado. O fornecedor texugo ocupa o primeiro plano inferior esquerdo (~68% da altura, cortado na cintura), enquanto o guindaste ao fundo desce um grande feixe de vigas de aço entre cilindros de energia iluminados.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO ESQUERDO-CENTRO (x = 12% a 68%, y = 26% a 100%): um único texugo-europeu antropomórfico gerente de suprimentos, visto em três-quartos para a direita. Pelagem cinza-aço no corpo e cabeça branca com duas listras pretas largas características descendo pelos olhos (#1b212c e #f2f5f7), olhos castanho-âmbar confiáveis e boca fechada em leve sorriso profissional. Veste colete industrial amarelo-âmbar (#ebb126) com bolsos lisos sobre camisa azul-grafite (#334357) e luvas cinza-escuras. Com uma mão aciona um console de carga baixo liso (sem letras), enquanto o outro braço repousa firme. Cortado na cintura pela borda inferior.
- FUNDO DIREITO E ALTO (x = 46% a 92%, y = 10% a 84%): interior alto de hangar fechado cinza-azulado (#273342). No terço superior-direito, um gancho amarelo de guindaste suspende por cabos grossos um grande feixe amarrado de vigas em I de aço prateado brilhante (#9cb2c9). Abaixo à direita (x = 58% a 90%, y = 50% a 84%), dois grandes cilindros portáteis geradores de energia em metal escuro com anéis verticais brilhando em violeta-elétrico (#9b5cff) e ciano (#4ef2ff).

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de hangar de carga — o personagem NÃO usa capacete. Expressão séria, prática e confiável. Cortado na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Luz fria branca de teto industrial iluminando o rosto listrado do texugo e o aço prateado das vigas suspensas; brilho secundário violeta-ciano vindo dos cilindros geradores à direita iluminando a lateral do colete amarelo. Sombras cel-shaded duras em azul-ardósia escuro (#111a29).

ACABAMENTO LIMPO (EVITAR):
Vigas, cilindros, colete e console totalmente lisos. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, código de barras, etiquetas nos cilindros, prancheta escrita ou outros operários. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P33` — Entrega de Suprimentos (*Supply Drop*) *(já pronta — `imgs/banner/P33.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P33.webp`*

> **Efeito:** `+3 rec-titanium +8 rec-steel +3 rec-plant` (*Ganha 3 Titânio, 8 Aço e 3 Plantas.*) · **Contexto:** *Permitindo acelerar sua colonização.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o paraquedas e a cápsula fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1d131a) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Composição vertical icônica e super legível para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical levemente inclinado (lente 35 mm) capturando os segundos finais de pouso de uma grande cápsula de suprimentos descendo em Marte. O paraquedas aberto preenche o terço superior, o módulo de carga domina o centro e os retrofoguetes iluminam o solo vermelho na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- TERÇO SUPERIOR (x = 12% a 88%, y = 6% a 40%): enorme paraquedas supersônico em cúpula inflada, com gomos alternados em branco-gelo (#f2f6fa) e laranja-sinalização (#eb6e24), conectado por quatro ou seis cabos retos nítidos até o topo da cápsula abaixo.
- CENTRO PRINCIPAL (x = 26% a 74%, y = 40% a 76%): grande cápsula cilíndrica-hexagonal de carga pesada em branco-fosco (#e9eff5) com estrutura azul-cobalto (#1e5ea8), tampa reforçada verde-esmeralda na janela lateral simbolizando carga orgânica e faixas laranja limpas ao redor da base (superfície totalmente lisa, sem códigos).
- PROPULSÃO E SOLO (x = 10% a 90%, y = 68% a 100%): dos bicos laterais na base da cápsula saem línguas curtas e limpas de chama branco-dourada (#fff6bd e #ff9824) dos retrofoguetes de freio, levantando duas ondas estilizadas e arredondadas de poeira alaranjada sobre as rochas vermelhas do solo de Marte (#a64224 e #632216).
- CÉU DE FUNDO (y = 0% a 82%): céu marciano limpo em degradê vertical suave de azul-acinzentado claro (#6288ab) no topo para pêssego-âmbar (#f09b5e) perto de duas mesas rochosas simples no horizonte baixo.

PERSONAGENS E AMBIENTE:
Operação de pouso automatizada pura em Marte, estritamente sem personagens, sem astronautas esperando no chão e sem animais. Foco total na silhueta clássica do paraquedas descendo a cápsula de carga.

ILUMINAÇÃO E PALETA:
Luz solar quente vinda de cima à esquerda desenhando sombras azuis limpas no lado direito da cápsula e sob os gomos do paraquedas; brilho quente amarelo-laranja dos retrofoguetes iluminando a base metálica e a poeira. Sombras cel-shaded duras em roxo-ferrugem escuro (#361b26).

ACABAMENTO LIMPO (EVITAR):
Casco da cápsula e gomos do paraquedas totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar bandeiras, numeração de série ou nuvem de poeira granulada tampando a cápsula. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P34` — Empreiteiro da UNMI (*UNMI Contractor*) *(já pronta — `imgs/banner/P34.webp`)*
*Furry: Sim (1) · Tag: Terra (`tag-earth`) · Expansão: Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P34.webp`*

> **Efeito:** `+3 g-tr` / `+1 rec-card` (*Aumenta teu TR em 3. Ganha 1 carta.*) · **Contexto:** *Seu trabalho inicial de terraformação para a UNMI é levado em conta pelo Comitê de Terraformação.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e o globo holográfico fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-marinho escura (#0d1629) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas limpas, nobres e espaciais pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, altura do peito) dentro de um observatório diplomático orbital. A coordenadora águia ocupa o centro-esquerdo (~70% da altura, cortada na cintura), erguendo um globo holográfico de Marte em transição à frente, enquanto a Terra e uma estação em anel aparecem pela alta janela vertical atrás.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 14% a 74%, y = 20% a 100%): uma única coordenadora águia-dourada antropomórfica, vista em três-quartos para a direita. Penas castanho-douradas ricas (#a66a2e) na cabeça e pescoço, rosto creme-claro (#f5ebd6) com penas bem definidas ao redor dos olhos âmbar calmos e decididos, e bico curto curvado amarelo-ouro (#ebb32d) fechado em postura digna e confiante. Veste uniforme técnico-diplomático impecável em azul-celeste profundo (#1e68b5) e branco-pérola (#eef4fa) com gola alta e um pequeno broche geométrico hexagonal prateado totalmente liso no peito (sem letras ou brasões). Com uma mão erguida à frente (x = 48% a 78%, y = 52% a 76%), sustenta e analisa um globo holográfico luminoso de Marte em plena terraformação — metade ainda laranja-ferrugem (#e86b35) e metade já coberta por oceanos turquesa (#2ed9f0) e manchas verdes (#42eb7a). Cortada na cintura pela borda inferior.
- FUNDO PELA JANELA VERTICAL (x = 8% a 92%, y = 6% a 76%): alta janela panorâmica com moldura curva branco-cinza, revelando o espaço azul-escuro (#091229) com o grande arco azul e branco da Terra ao alto à direita e a silhueta elegante de uma estação orbital em anel branco-prateado.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de estação diplomática orbital — a personagem NÃO usa capacete. Postura ereta, expressão firme e respeitável. Cortada na cintura, sem pernas e sem penas de cauda.

ILUMINAÇÃO E PALETA:
Brilho duplo frio: luz azul-celeste vinda do globo holográfico de Marte iluminando a face clara da águia e o uniforme branco, combinada com luz fria espacial entrando pela janela atrás para destacar as penas da cabeça e dos ombros. Sombras cel-shaded duras em azul-índigo escuro (#101b36).

ACABAMENTO LIMPO (EVITAR):
Broche, uniforme, estação orbital e holograma totalmente lisos. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar bandeiras terrestres com desenhos complexos, siglas escritas no peito ou telas com textos. ZERO texto, letras, siglas, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P35` — Agência Espacial Adquirida (*Acquired Space Agency*) *(já pronta — `imgs/banner/P35.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P35.webp`*

> **Efeito:** `+6 rec-titanium` / `+2 rec-card superscript-tag-space` (*Ganha 6 Titânio. Revela cartas até revelar 2 com tag de Espaço, pega-as e descarta o resto.*) · **Contexto:** *A Agência Espacial da Aliança Ocidental tem muito poder de barganha, agora à sua disposição.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o foguete e a torre de lançamento fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0c1324) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no metal do foguete. Silhueta monumental e vertical pensada para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée vertical épico (lente 28 mm, câmera baixa próxima à plataforma de lançamento) olhando para cima ao longo de um gigantesco foguete interplanetário pronto para decolar na Terra ao amanhecer. O foguete e sua torre metálica dominam todo o eixo vertical do quadro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- EIXO CENTRAL (x = 34% a 66%, y = 6% a 84%): um foguete espacial colossal, esguio e de linhas modernas e limpas em branco-pérola (#f0f5fa), anéis cinza-titânio (#7b91a8) e faixa azul-real (#1d5bb8) sem nenhuma letra ou bandeira, apontando firme para o topo do quadro.
- TORRE DE LANÇAMENTO (x = 14% a 52%, y = 14% a 88%): ao lado esquerdo do foguete, uma alta torre de serviço em treliças de aço grafite (#2c3747) com dois braços umbilicais laranja-vivo (#e87324) recolhendo-se do casco.
- BASE E VAPOR CRIOGÊNICO (x = 0% a 100%, y = 68% a 100%): plataforma de lançamento sólida de concreto cinza (#434f5e) banhada por nuvens grossas e limpas de vapor criogênico branco-dourado (#fff1cf) e branco-azulado (#d9f2ff) saindo da base do foguete, iluminadas por dois poderosos holofotes apontados para cima.
- CÉU DE FUNDO (y = 0% a 78%): céu limpo de alvorada na Terra — faixa quente âmbar-rosada (#f2a06b) bem baixa no horizonte costeiro distante, subindo em degradê suave para azul-cobalto profundo (#1b4482) no topo com duas estrelas ou a Lua discreta.

PERSONAGENS E AMBIENTE:
Espaçoporto de lançamento puro na Terra, estritamente sem personagens, sem engenheiros, sem veículos pequenos na pista e sem animais. Foco total na grandiosidade vertical do foguete e da torre ao amanhecer.

ILUMINAÇÃO E PALETA:
Luz dourada baixa do amanhecer vinda da direita iluminando metade do corpo branco do foguete e as bordas do vapor; holofotes frios branco-azulados de baixo criando reflexos recortados na torre de aço. Sombras cel-shaded duras em azul-marinho escuro (#101b33).

ACABAMENTO LIMPO (EVITAR):
Casco do foguete, torre e base totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar bandeiras, siglas espaciais, números no foguete ou multidão de espectadores. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

## Seção 2 — Prelúdio 2 (`P43`–`P67`)

### `P43` — Ciência Aplicada (*Applied Science*) *(já pronta — `imgs/banner/P43.webp`)*
*Furry: Sim (1) · Tag: Curinga (`tag-wild`) · Expansão: Prelúdio 2 · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P43.webp`*

> **Efeito:** `rec-science → rec-wild superscript-g-asterisk | rec-wild` / `+6 rec-science` (*Ação: Remove 1 Ciência daqui para adicionar 1 recurso em QUALQUER CARTA COM RECURSO ou ganhar 1 recurso padrão. Adiciona 6 Ciências aqui.*) · **Contexto:** *Como fita adesiva, a ciência pode ser aplicada a quase tudo.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o personagem e os prismas fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0e1726) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas criativas, grandes e nítidas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 45 mm, altura do peito) dentro de uma oficina-laboratório moderna e organizada. O inventor guaxinim ocupa os dois terços inferiores-centrais (~68% da altura, cortado na cintura), enquanto o núcleo energético em suas mãos conecta quatro prismas brilhantes suspensos na metade superior.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 16% a 84%, y = 26% a 100%): um único guaxinim antropomórfico inventor e engenheiro, visto de frente em leve três-quartos olhando focado para o núcleo luminoso. Pelagem cinza-prateada (#8c96a6) com máscara facial escura (#1f242e) e focinho branco-creme (#f2f5f7), olhos âmbar atentos e boca fechada em concentração serena. Usa grandes óculos de oficina redondos com aro de latão apoiados na testa acima dos olhos, avental utilitário resistente azul-petróleo (#1e6a7a) com bolsos limpos sobre camisa creme (#efe8d8) e luvas de trabalho cinza-claro. Com ambas as mãos à frente do peito (x = 34% a 66%, y = 52% a 74%), conecta um núcleo esférico portátil branco-ciano (#a6fcff). Cortado na cintura pela borda inferior.
- PRISMAS FLUTUANTES ACIMA (x = 14% a 86%, y = 10% a 54%): pairando em arco elegante no terço superior e ligados por quatro feixes finos de luz ciano-branca ao núcleo central, quatro prismas geométricos grandes e translúcidos (totalmente lisos, sem ícones ou letras dentro) em quatro cores distintas: verde-esmeralda (#32e875), dourado-âmbar (#ffd03b), azul-prata (#82d8ff) e laranja-calor (#ff7326).
- FUNDO DA OFICINA (x = 0% a 100%, y = 0% a 86%): parede limpa cinza-ardósia clara (#354354) com duas prateleiras simples laterais guardando poucos módulos geométricos coloridos e uma faixa de luz fria no teto.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de oficina científica — o personagem NÃO usa capacete. Expressão concentrada e confiante (sem careta). Cortado na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Brilho forte branco-ciano subindo do núcleo nas mãos do guaxinim iluminando seu focinho, os óculos na testa e o avental azul-petróleo; reflexos sutis coloridos dos prismas nas orelhas e no topo da cabeça. Sombras cel-shaded duras em azul-índigo escuro (#121d2e).

ACABAMENTO LIMPO (EVITAR):
Prismas, núcleo e avental totalmente lisos. NÃO copiar o lobo nem a cabine da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, fórmulas escritas, bagunça de dezenas de parafusos ou insetos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P44` — Aprimoradores Atmosféricos (*Atmospheric Enhancers*) *(já pronta — `imgs/banner/P44.webp`)*
*Furry: Não · Tag: Vênus (`tag-venus`) · Expansão: Prelúdio 2 + Vênus · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P44.webp`*

> **Efeito:** `+2 par-temperature | +2 par-oxygen | +2 par-venus` / `+2 rec-card superscript-rec-floater` (*Aumenta Temperatura em 2, ou Oxigênio em 2, ou Vênus em 2. Ganha 2 cartas com ícone de Flutuador.*) · **Contexto:** *Manipular a atmosfera é central para a terraformação. Mudança climática feita pelo homem em sua melhor forma.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o dirigível flutuador e o feixe atmosférico fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#24130f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas aéreas limpas e contrastantes pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em ângulo levemente elevado (lente 35 mm) sobre as camadas altas de nuvens de Vênus. Um grande dirigível-processador atmosférico domina a metade superior e central, lançando uma coluna brilhante de vapor purificador que abre uma clareira turquesa nas nuvens alaranjadas na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- DIRIGÍVEL SUPERIOR (x = 16% a 84%, y = 8% a 46%): visto em três-quartos inclinado, um grande aeróstato-balão flutuador alongado em marfim-dourado (#f2d79b) e faixas cobre-laranja (#c96a28) sustentando abaixo uma gôndola industrial robusta branco-prata (#e8eef5) e aço escuro (#2e3b4a) com duas turbinas laterais e anel ionizador azul-ciano na barriga.
- COLUNA DE PROCESSAMENTO (x = 30% a 70%, y = 40% a 84%): disparado do anel ionizador para baixo, um feixe largo e limpo de partículas e vapor azul-celeste (#52e8ff) com centro branco luminoso desce em cone reto até romper as nuvens abaixo.
- MAR DE NUVENS NA BASE (x = 0% a 100%, y = 66% a 100%): bancos espessos e ondulantes de nuvens densas venusianas em laranja-queimado (#c95d1e) e damasco (#f2a754) partindo-se exatamente no centro ao redor do impacto do feixe, formando um redemoinho limpo que revela ar azul-turquesa fresco (#24b8d9).
- CÉU DE FUNDO (y = 0% a 74%): céu alto venusiano em degradê suave de azul-ardósia arroxeado (#363f66) no topo para âmbar-dourado luminoso (#f2bd6b) atrás do dirigível.

PERSONAGENS E AMBIENTE:
Aeronave atmosférica automatizada sobre Vênus, estritamente sem personagens, sem pilotos visíveis, sem pássaros e sem animais. Foco total no grande dirigível flutuador e na transformação climática do feixe azul nas nuvens douradas.

ILUMINAÇÃO E PALETA:
Luz solar quente vinda de cima à direita iluminando o topo dourado do balão e os contornos das nuvens; brilho frio azul-ciano intenso saindo do feixe vertical e iluminando a barriga da gôndola e a clareira nas nuvens. Sombras cel-shaded duras em roxo-cobre escuro (#381d26).

ACABAMENTO LIMPO (EVITAR):
Casco do balão e gôndola totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de balõezinhos distantes nem neblina borrada. ZERO texto, letras, números, códigos no casco, logotipos, placas, HUD ou bordas.
```

---

### `P45` — Conselho de Diretores (*Board of Directors*) *(já pronta — `imgs/banner/P45.webp`)*
*Furry: Sim (2) · Tag: Terra (`tag-earth`) · Expansão: Prelúdio 2 · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P45.webp`*

> **Efeito:** `12 rec-megacredit rec-director → rec-card superscript-exp-prelude *` / `+4 rec-director` (*Ação: COMPRA 1 PRELÚDIO: DESCARTA-O, OU PAGA 12 M₡ E REMOVE 1 DIRETOR DAQUI PARA JOGÁ-LO. Adiciona 4 Diretores aqui.*) · **Contexto:** *Vozes fortes na sala do conselho defendendo ideias ambiciosas e às vezes irrealistas.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha os dois diretores fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0e1626) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas expressivas e elegantes pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em ângulo três-quartos dentro de uma sala de diretoria envidraçada de teto alto. Dois diretores executivos posicionam-se em níveis diagonais ao redor de um grande holograma vertical de Marte que divide o centro sobre uma mesa escura na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO ESQUERDO (x = 10% a 54%, y = 30% a 100%): um lobo-guará antropomórfico diretor executivo, visto em três-quartos para a direita, inclinado com firmeza sobre a mesa. Pelagem ruivo-alaranjada (#cc6129) com focinho longo e crina pretos (#1b1e29) e garganta clara, olhos âmbar intensos e boca fechada em expressão decidida, gesticulando com uma mão firme na direção do holograma. Veste terno corporativo azul-petróleo escuro (#1a3142) com lapela dourada discreta. Cortado na cintura pela borda inferior.
- PLANO MÉDIO DIREITO (x = 50% a 90%, y = 16% a 94%): ligeiramente atrás e mais alto à direita, uma coruja-real antropomórfica diretora executiva (penas creme-marfim e castanho-dourado #b88b52 com tufos auriculares distintos, olhos dourados atentos e bico fechado firme), vestindo blazer branco-marfim elegante (#f0ece1) com gola bordô (#6e1f33), com a mão apoiada na mesa defendendo seu ponto com postura calma.
- CENTRO INFERIOR-MÉDIO (x = 32% a 68%, y = 42% a 96%): sobre a ponta da mesa de reunião escura polida (#141a24), flutua uma projeção holográfica vertical em linhas ciano e laranja (#48e8ff e #ff8f42) mostrando uma esfera de Marte com anéis orbitais limpos (apenas geometria, sem números).
- FUNDO (y = 0% a 74%): alta vidraça de sala executiva na Terra mostrando céu azul-crepuscular limpo e silhueta suave de torres corporativas ao longe.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de sala de conselho — nenhum dos dois personagens usa capacete. Expressões fortes, inteligentes e argumentativas, porém sérias e dignas (sem caretas). Cortados na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Brilho duplo frio ciano e quente laranja subindo do holograma central para iluminar os rostos e as mãos dos dois diretores; luz fria alta entrando pela janela atrás para recortar as cabeças e ombros. Sombras cel-shaded duras em azul-marinho escuro (#0f1729).

ACABAMENTO LIMPO (EVITAR):
Holograma, mesa e trajes totalmente lisos. NÃO copiar o lobo cinza nem a ponte de nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, dezenas de cadeiras vazias, papéis escritos ou gráficos com letras. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P46` — Polo Comercial de Colônias (*Colony Trade Hub*) *(já pronta — `imgs/banner/P46.webp`)*
*Furry: Não · Tag: Espaço (`tag-space`) · Expansão: Prelúdio 2 + Colônias · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P46.webp`*

> **Efeito:** `any-g-colony : +2 rec-megacredit` / `+1 prod-power` / `+2 rec-titanium` (*Efeito: Quando qualquer colônia é colocada, ganha 2 M₡. Aumenta tua produção de Energia em 1. Ganha 2 Titânio.*) · **Contexto:** *Um lugar para comércio e logística.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a estação-torre e as naves acopladas fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#080f1f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no metal. Formas espaciais modulares e super legíveis pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em órbita profunda (lente 35 mm) enquadrando uma grande estação espacial de comércio em formato de torre vertical com múltiplos anéis de atracação. A estação atravessa o eixo central do alto até quase a base, ladeada por duas naves cargueiras e uma lua gelada ao fundo.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- EIXO CENTRAL (x = 26% a 74%, y = 8% a 90%): estação orbital comercial vertical em branco-gelo (#e8eff5) e aço grafite escuro (#2d394a), composta por um núcleo central cilíndrico atravessado por três grandes anéis horizontais de docas com luzes de guia brilhando em azul-ciano (#4af2ff) e amarelo-âmbar (#ffbd38), além de uma grande torre emissora de energia azul-violeta no topo.
- NAVES ATRACANDO (x = 8% a 36% e x = 64% a 92%, y = 30% a 68%): à esquerda, um cargueiro robusto amarelo-ocre e cinza (#ebaa28 e #455266) com contêineres lisos acoplado ao anel médio; à direita, uma nave mercante branca e azul-turquesa aproximando-se do anel inferior com pequenos propulsores de manobra acesos.
- FUNDO ESPACIAL (y = 0% a 100%): espaço azul-índigo escuro (#070c1c) com estrelas pontuais limpas e, atrás do canto inferior esquerdo/centro-baixo (x = 8% a 68%, y = 62% a 98%), a superfície curva luminosa de uma lua gelada azul-clara (#88c6eb) e um disco distante de planeta gasoso no alto direito.

PERSONAGENS E AMBIENTE:
Complexo espacial de logística orbital puro, estritamente sem personagens, sem astronautas flutuando e sem animais. Foco total na arquitetura vertical da estação comercial e nos cargueiros atracados.

ILUMINAÇÃO E PALETA:
Luz solar espacial nítida vinda de cima à esquerda desenhando brilhos brancos recortados nos anéis brancos da estação e nos cascos dos cargueiros; pontos luminosos quentes âmbar das docas e brilho frio ciano dos reatores e refletores. Sombras cel-shaded duras quase pretas (#070b17).

ACABAMENTO LIMPO (EVITAR):
Cascos das naves, contêineres e anéis totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar enxame de dezenas de naves minúsculas nem anteninhas finas que sumam na impressão. ZERO texto, letras, números, códigos nas naves, logotipos, placas, HUD ou bordas.
```

---

### `P47` — Corredores do Poder (*Corridors of Power*) *(já pronta — `imgs/banner/P47.webp`)*
*Furry: Sim (1) · Tag: Terra (`tag-earth`) · Expansão: Prelúdio 2 + Reviravolta · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P47.webp`*

> **Efeito:** `g-leader : rec-card` / `+1 g-tr` / `+4 rec-megacredit` (*Efeito: Cada vez que te tornares Líder de Partido, ganha 1 carta. Aumenta teu TR em 1 e ganha 4 M₡.*) · **Contexto:** *Controlando o fluxo de informação e de fundos.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o personagem fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0a0f1c) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Composição simétrica imponente pensada para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical em leve contra-plongée (lente 40 mm, câmera na altura da cintura) dentro de um corredor governamental altíssimo em perspectiva central forte. O estrategista corvo avança pelo centro ocupando ~68% da altura (cortado na cintura), emoldurado por colunas monumentais escuras e faixas verticais de luz dourada subindo até o teto alto.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 20% a 80%, y = 24% a 100%): um único corvo-imperial antropomórfico estrategista político, caminhando com calma em direção ao observador em leve três-quartos. Penas preto-azuladas brilhantes (#1a2233 com brilho azul-ardósia #3c4e6e), olhos âmbar estreitados em olhar calculista e sereno, e bico preto forte fechado. Veste sobretudo longo estruturado azul-marinho escuro (#12203b) de gola alta com abotoamento limpo e um pequeno broche geométrico dourado liso na lapela, sobre camisa grafite escura. Com uma mão erguida discretamente à frente do peito, segura um fino tablete translúcido azul-dourado liso sem nenhum caractere escrito. Cortado na cintura pela borda inferior.
- CORREDOR MONUMENTAL (x = 0% a 100%, y = 0% a 96%): corredor palaciano futurista altíssimo em mármore azul-chumbo (#1b2538) com duas fileiras de pilares verticais altos convergindo para o fundo, intercalados por estreitas fendas verticais de iluminação âmbar-dourada quente (#f5ba42) que acentuam a altura dramática do teto abobadado.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de sede governamental — o personagem NÃO usa capacete. Expressão astuta, calma e reservada (sem careta nem riso maléfico caricato). Cortado na cintura, sem pernas e sem penas de cauda.

ILUMINAÇÃO E PALETA:
Luz quente âmbar-dourada vindo das fendas laterais do corredor atrás do corvo criando um halo recortado nas asas dos ombros e na cabeça escura; brilho frio azul-ciano suave do tablete liso iluminando o peito e o bico. Sombras cel-shaded duras quase pretas (#080c17).

ACABAMENTO LIMPO (EVITAR):
Tablete, broche, sobretudo e colunas totalmente lisos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, multidão de assessores atrás, bandeiras com símbolos ou gráficos escritos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P48` — Colonização Precoce (*Early Colonization*) *(já pronta — `imgs/banner/P48.webp`)*
*Furry: Sim (1) · Tag: Espaço (`tag-space`) · Expansão: Prelúdio 2 + Colônias · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P48.webp`*

> **Efeito:** `~~ g-colony` / `+3 rec-power` / `TRILHAS +2` (*Coloca 1 colônia. Ganha 3 Energia. AUMENTA TODAS AS TRILHAS DE COLÔNIA EM 2.*) · **Contexto:** *Juntando-se à primeira leva de colonos das luas distantes.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e a baliza fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0a1224) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas grandes e épicas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 40 mm, altura do peito) na superfície gelada de uma lua distante. A colona raposa avança no primeiro plano esquerdo-centro (~66% da altura, cortada na cintura), fincando uma baliza luminosa enquanto um módulo colonial desce atrás sob um grande planeta anelado no céu negro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO ESQUERDO-CENTRO (x = 12% a 66%, y = 26% a 100%): uma única colona raposa-vermelha antropomórfica, vista em três-quartos para a direita. Pelagem laranja-viva (#d96226) com bochechas e focinho creme (#f7efe2), olhos castanhos corajosos e determinados, boca fechada em expressão serena de pioneirismo. Veste traje espacial completo branco-fosco (#eef2f6) com faixas azul-cobalto (#1e5ea8), mochila compacta nas costas e luvas cinza-escuras. Com a mão esquerda estendida para a direita-centro (x = 58% a 78%, y = 44% a 96%), segura firme a haste de uma baliza colonial esguia com farol cilíndrico brilhando forte em azul-ciano elétrico (#4cf5ff) fincada no solo gelado. Cortada na cintura — sem mostrar pernas nem cauda.
- PLANO MÉDIO DIREITO (x = 64% a 90%, y = 42% a 74%): pousando verticalmente ao fundo sobre uma planície azul-acinzentada de gelo e rocha (#4d6a85 e #9bd0f2), um módulo colonial compacto branco e laranja soltando duas chamas curtas douradas dos retrofoguetes.
- TERÇO SUPERIOR (x = 10% a 92%, y = 4% a 42%): no espaço negro estrelado (#070c1c), um grande planeta gasoso de cor pêssego-creme (#e8c499) cruzado por anéis luminosos inclinados domina o alto do céu.

PERSONAGENS E AMBIENTE:
Superfície externa gelada de lua distante no vácuo espacial — sem ar respirável.

REGRA CRÍTICA DE CAPACETE (OBRIGATÓRIA):
A colona raposa usa um capacete bolha esférico de vidro transparente MUITO GRANDE (diâmetro ~40% maior que a cabeça), 100% FECHADO e selado por um anel metálico cinza-escuro grosso no pescoço. AMBAS as orelhas grandes e pontudas da raposa ficam 100% DENTRO da bolha de vidro, com espaço vazio visível entre as pontas das orelhas e o contorno do vidro. Reflexo curvo branco-azulado nítido no vidro. Nenhuma cauda visível fora do traje.

ILUMINAÇÃO E PALETA:
Brilho frio azul-ciano intenso da baliza colonial iluminando a mão enluvada, a frente do traje branco e o rosto dentro da bolha; luz espacial suave creme vinda do planeta anelado no alto recortando os contornos do vidro e dos ombros. Sombras cel-shaded duras em azul-índigo escuro (#0f1a33).

ACABAMENTO LIMPO (EVITAR):
Traje, baliza e módulo totalmente lisos. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Nenhum visor aberto, nenhuma orelha encostando ou furando o vidro, nenhuma cauda. ZERO texto, letras, números, bandeiras com símbolos, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P49` — Polo Comercial Flutuante (*Floating Trade Hub*) *(já pronta — `imgs/banner/P49.webp`)*
*Furry: Não · Tag: Espaço (`tag-space`) · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P49.webp`*

> **Efeito:** `→ 2 rec-floater superscript-g-asterisk | X rec-floater → X rec-wild` (*Ação: Adiciona 2 Flutuadores em QUALQUER carta, ou remove qualquer número de Flutuadores daqui para ganhar a mesma quantidade de um recurso padrão.*) · **Contexto:** *Uma estrutura central para as comunidades flutuantes.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o balão principal, o convés e o aerobarco fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c1424) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no vidro e nos metais. Formas aerostáticas claras e elegantes pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical levemente elevado em três-quartos (lente 35 mm), enquadrando uma grande estação-plataforma comercial flutuando alto sobre um mar de nuvens douradas. A cúpula-balão preenche a metade superior, o convés de atracação ocupa o centro-baixo e as nuvens cobrem a base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- METADE SUPERIOR (x = 16% a 84%, y = 8% a 54%): uma imensa esfera-balão aerostática elegante em branco-marfim (#f2ede2) com faixas verticais verde-turquesa (#1fa39c) e anel equatorial metálico cinza-escuro (#344354), sustentando por cabos estruturais grossos a estação abaixo.
- CENTRO-BAIXO (x = 14% a 86%, y = 44% a 78%): plataforma comercial circular de dois níveis em aço branco-prata (#dfe7f0) com guindaste compacto limpo, dois contêineres fechados lisos (um laranja #eb7428 e um turquesa #22b8c9) e passarela iluminada por luzes azul-ciano (#4ff5ff). Aproximando-se pela borda direita (x = 68% a 92%, y = 56% a 72%), um pequeno aerobarco cargueiro branco e cobre com janela opaca escura.
- BASE E CÉU (y = 0% a 100%): na faixa inferior (y = 74% a 100%), mar contínuo e fofo de nuvens dourado-rosadas (#f2a75c e #c76b3b) de formas arredondadas limpas; ao alto (y = 0% a 54%), céu limpo em degradê de amarelo-pêssego claro (#ffe3a8) para azul-lavanda (#526699) no topo.

PERSONAGENS E AMBIENTE:
Comunidade comercial flutuante pura sem personagens visíveis, estritamente sem pessoas no convés, sem pilotos visíveis e sem animais. Foco total na arquitetura vertical do grande balão comercial e do convés sobre as nuvens.

ILUMINAÇÃO E PALETA:
Luz dourada quente de fim de tarde vinda da esquerda iluminando a curva marfim da esfera e o topo das nuvens; luzes ciano de sinalização da doca criando brilho frio sob o convés. Sombras cel-shaded duras em roxo-ardósia (#362747).

ACABAMENTO LIMPO (EVITAR):
Esfera, contêineres e aerobarco totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de balõezinhos minúsculos nem cidade gigantesca cheia de janelas. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P50` — Organização Focada (*Focused Organization*) *(já pronta — `imgs/banner/P50.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Prelúdio 2 · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P50.webp`*

> **Efeito:** `rec-card rec-wild → rec-card rec-wild` / `rec-card rec-wild` (*Ação: Descarta 1 carta e gasta 1 recurso padrão para ganhar 1 carta e 1 recurso padrão. Ganha 1 carta e 1 recurso padrão.*) · **Contexto:** *Cortando investimentos fracos para encontrar novos.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e os cubos fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0d1524) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas minimalistas, nítidas e geométricas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, altura do peito) em uma sala de estratégia corporativa limpa e minimalista. A diretora gata ocupa o centro-alto e a base (~72% da altura, cortada na cintura), realizando com clareza o gesto de descartar um bloco fraco à esquerda enquanto traz um novo bloco brilhante para o centro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 18% a 82%, y = 18% a 100%): uma única diretora gata-tigrada cinza-prata antropomórfica, em leve três-quartos olhando com foco calmo para o cubo luminoso à frente. Pelagem cinza-prateada (#9aa6b5) com listras sutis cinza-grafite (#434e5e) e focinho branco-gelo (#f2f5f8), olhos âmbar nítidos e determinados, boca fechada em expressão concentrada e resoluta. Veste jaqueta executiva minimalista branco-fosco (#edf2f7) e grafite (#283342) com frisos finos verde-turquesa (#24bfa8). Cortada na cintura pela borda inferior.
- GESTOS E CUBOS HOLOGRÁFICOS (x = 10% a 90%, y = 52% a 84%):
  1. Com a mão direita estendida para a esquerda (x = 10% a 34%, y = 58% a 80%), empurra para fora um cubo holográfico opaco e rachado em vermelho-escuro apagado (#9c3535) que se dissolve em poucos fragmentos simples.
  2. Com a mão esquerda elevada no centro-direita (x = 46% a 80%, y = 50% a 78%), segura e traz para perto um cubo holográfico perfeito, íntegro e radiante em azul-ciano (#45f0ff) e dourado (#ffd24a), totalmente geométrico e liso.
- FUNDO MINIMALISTA (x = 0% a 100%, y = 0% a 86%): sala de controle arquitetônica limpa em branco-cinzento (#cfd9e3) e painéis verticais azul-ardósia (#29374a), sem telas escritas nem distrações visuais.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de sala estratégica — a personagem NÃO usa capacete. Expressão serena, focada e incisiva (sem careta). Cortada na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Luz fria limpa vinda do teto arquitetônico iluminando a sala; brilho intenso ciano-dourado vindo do cubo novo à direita iluminando o rosto e a jaqueta branca da gata, contrastando com o tom vermelho apagado à esquerda. Sombras cel-shaded duras em azul-grafite (#162030).

ACABAMENTO LIMPO (EVITAR):
Cubos, paredes e jaqueta totalmente lisos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, gráficos de barras com números, tabelas ou outros executivos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P51` — Altos Círculos (*High Circles*) *(já pronta — `imgs/banner/P51.webp`)*
*Furry: Sim (2) · Tag: Terra (`tag-earth`) · Expansão: Prelúdio 2 + Reviravolta · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P51.webp`*

> **Efeito:** `: +1 g-influence` / `+1 g-tr +2 g-delegate` / `+1 rec-card superscript-g-asterisk` (*Efeito: Tens influência +1. Aumenta teu TR em 1 e ganha 2 cartas com REQUISITO DE PARTIDO. Coloca 2 delegados em 1 partido.*) · **Contexto:** *Bem conectado tanto a políticos quanto a burocratas não eleitos.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha ambos os personagens fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#101224) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas aristocráticas e elegantes pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical (lente 50 mm, altura do peito) em um mezanino exclusivo acima de um parlamento orbital. Dois personagens de alta influência ocupam os dois terços inferiores (cortados na cintura), sob arcos dourados altos e uma cúpula envidraçada revelando o espaço estrelado.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- ESQUERDA (x = 10% a 54%, y = 32% a 100%): uma leoa antropomórfica elegante e diplomática (pelagem dourado-creme #dba858, focinho claro #f7ebd4, olhos verdes serenos e perspicazes, meio-sorriso discreto e boca fechada), vestindo traje formal marfim (#f2efe6) com colarinho alto e adornos geométricos dourados (#ebb63b), segurando com elegância uma pequena pasta-selo escura lisa na altura da cintura. Cortada na cintura.
- DIREITA (x = 46% a 90%, y = 18% a 100%): um cervo antropomórfico aristocrata (pelagem castanho-mogno #854d30, garganta creme, galhada curta simétrica e bem estilizada em marfim-escuro cabendo com folga abaixo do topo, olhos âmbar calmos e expressão polida), vestindo paletó longo bordô-escuro (#54192a) sobre camisa azul-marinho e broche circular prateado liso, inclinando ligeiramente a cabeça em conversa discreta com a leoa. Cortado na cintura.
- TERÇO SUPERIOR E FUNDO (x = 0% a 100%, y = 0% a 74%): mezanino exclusivo em mármore azul-escuro com balaustrada metálica dourada ao fundo, colunas altas e um lustre geométrico de anéis luminosos dourados (#ffd966) pendendo do teto envidraçado abobadado sob céu noturno estrelado (#0b1024).

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de mezanino parlamentar — nenhum dos dois personagens usa capacete. Postura refinada, discreta e influente (sem caretas). Cortados na cintura, sem pernas e sem caudas.

ILUMINAÇÃO E PALETA:
Luz quente dourada descendo do lustre geométrico superior iluminando o topo da galhada, o rosto da leoa e os frisos dos trajes; luz fria azulada suave vindo da cúpula estrelada recortando os ombros. Sombras cel-shaded duras em roxo-índigo escuro (#141129).

ACABAMENTO LIMPO (EVITAR):
Trajes, broche e pasta totalmente lisos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar caudas, taças com bebidas, multidão embaixo ou brasões escritos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P52` — Complexo Industrial (*Industrial Complex*) *(já pronta — `imgs/banner/P52.webp`)*
*Furry: Não · Tag: Construção (`tag-building`) · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P52.webp`*

> **Efeito:** `-18 rec-megacredit` / `PROD. < 1 → 1` (*Paga 18 M₡. AUMENTA TODAS AS TUAS PRODUÇÕES MENORES QUE 1 PARA 1.*) · **Contexto:** *Investindo pesado na produção de materiais básicos.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o complexo empilhado fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#19131f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Formas modulares empilhadas e bem coloridas pensadas para leitura imediata em impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée vertical fechado (lente 35 mm) enquadrando a fachada vertical de um megacomplexo autossuficiente em andares integrados na superfície de Marte. Cada setor empilhado simboliza um recurso básico — calor e metais na base, aço e energia no meio, e uma cúpula-estufa verde coroando o topo.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR — CALOR E SILOS (x = 8% a 92%, y = 66% a 100%): plataforma pesada sobre solo vermelho marciano (#8c331e), com dois grandes silos cilíndricos prateados (#8da3b8) à esquerda e dutos geotérmicos espessos brilhando em laranja-brasa (#ff7a24) entrando na base à direita.
- ANDAR MÉDIO — USINA E ENERGIA (x = 12% a 88%, y = 36% a 68%): corpo principal robusto em aço azul-grafite (#2c394a) com guindaste embutido erguendo bloco de aço e duas bobinas laterais com anéis brilhantes em azul-ciano (#4af2ff) e violeta (#9e5cff), além de uma faixa horizontal amarela lisa.
- TOPO — ESTUFA INTEGRADA (x = 22% a 78%, y = 12% a 40%): coroando o edifício, uma cúpula envidraçada luminosa brilhando por dentro em verde-esmeralda vibrante (#32e36d) com silhuetas limpas de árvores e plantas de cultivo.
- CÉU DE FUNDO (y = 0% a 72%): céu marciano crepuscular limpo em degradê vertical de âmbar-laranja (#eb8846) no horizonte para azul-índigo (#1a2447) no topo.

PERSONAGENS E AMBIENTE:
Megacomplexo industrial automatizado em Marte, estritamente sem personagens, sem operários, sem animais e sem caminhões pequenos. Foco claro na torre integrada com silos, calor, energia elétrica e estufa no alto.

ILUMINAÇÃO E PALETA:
Contraste rico de três luzes temáticas: brilho quente laranja-ouro nos dutos da base, luz elétrica ciano-violeta nos anéis do andar médio e brilho verde-vivo emanando da cúpula no topo, sobre estrutura metálica escura. Sombras cel-shaded duras em roxo-ardósia (#171329).

ACABAMENTO LIMPO (EVITAR):
Silos, paredes e cúpula totalmente lisos. Não gerar em formato horizontal ou quadrado. Não encher a fachada de dezenas de janelinhas minúsculas nem tubulação miúda ilegível em 3 × 4 cm. ZERO texto, letras, números, códigos no prédio, logotipos, placas, HUD ou bordas.
```

---

### `P53` — Asteroides do Cinturão Principal (*Main Belt Asteroids*) *(já pronta — `imgs/banner/P53.webp`)*
*Furry: Não · Tag: Espaço (`tag-space`) · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P53.webp`*

> **Efeito:** `→ rec-asteroid superscript-g-asterisk` / `rec-asteroid : rec-titanium` / `-5 rec-megacredit` (*Ação: Adiciona 1 Asteroide em QUALQUER CARTA. Efeito: Ao ganhar 1 Asteroide AQUI, ganha 1 Titânio. Paga 5 M₡.*) · **VP:** `½ rec-asteroid` · **Contexto:** *Há muitos asteroides ricos em metal entre Marte e Júpiter.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os asteroides principais e a nave mineradora fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-marinho escura (#080e1f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos cristais metálicos. Formas espaciais nítidas e bem escalonadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio espacial em diagonal vertical (lente 35 mm) no cinturão de asteroides entre Marte e Júpiter. Três grandes asteroides ricos em metal cruzam o quadro em cascata vertical da esquerda superior até a direita inferior, situando visualmente o cinturão entre Júpiter ao alto e Marte na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- CASCATA DE ASTEROIDES (x = 10% a 88%, y = 16% a 78%): três grandes asteroides irregulares e bem definidos em rocha metálica azul-acinzentada (#4c5f78) e bronze-ferroso (#6e4f3d), fendidos por espessos veios luminosos de titânio azul-ciano (#5be8ff) e prata polida (#d8f2ff) com reflexos em estrela.
- NAVE MINERADORA CENTRAL (x = 42% a 70%, y = 40% a 56%): entre os dois asteroides maiores no centro, uma única nave mineradora compacta amarelo-âmbar e grafite (#ebb126 e #2c384a) de linhas angulares dispara um fino feixe dourado sobre um veio de titânio.
- CONTEXTO PLANETÁRIO (y = 0% a 100%): no espaço azul-índigo muito escuro (#060a17) com poucas estrelas pontuais, vê-se o disco listrado ocre-creme de Júpiter no canto superior direito (x = 64% a 94%, y = 6% a 30%) e a borda curva avermelhada de Marte no canto inferior esquerdo (x = 0% a 48%, y = 76% a 100%).

PERSONAGENS E AMBIENTE:
Cenário orbital puro do cinturão de asteroides, estritamente sem personagens, sem astronautas e sem animais. Foco claro nos três grandes asteroides metálicos entre Marte e Júpiter.

ILUMINAÇÃO E PALETA:
Luz solar espacial dura iluminando as arestas metálicas e o titânio azul-ciano em alto contraste contra o vácuo escuro; brilho quente alaranjado subindo discretamente de Marte na base esquerda e luz creme suave de Júpiter no topo direito. Sombras cel-shaded duras quase pretas (#060914).

ACABAMENTO LIMPO (EVITAR):
Casco da nave e facetas dos asteroides totalmente lisos. Não gerar em formato horizontal ou quadrado. Não encher o quadro com centenas de pedrinhas minúsculas parecendo poeira suja. ZERO texto, letras, números, códigos na nave, logotipos, placas, HUD ou bordas.
```

---

### `P54` — Prêmio Nobel (*Nobel Prize*) *(já pronta — `imgs/banner/P54.webp`)*
*Furry: Não · Tag: Curinga (`tag-wild`) · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P54.webp`*

> **Efeito:** `+5 rec-megacredit` / `+2 rec-card superscript-g-asterisk` (*Ganha 5 M₡. Ganha 2 cartas com requisitos.*) · **VP:** `2` · **Contexto:** *Alfred Nobel inventou a dinamite e usou sua riqueza para promover a ciência.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a medalha monumental e seu pedestal fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c120b) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no ouro polido. Formas solenes, icônicas e de leitura imediata pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Close-up cerimonial vertical em leve contra-plongée (lente 50 mm) dentro de um grande salão acadêmico escuro e nobre. Uma medalha circular monumental de ouro puro domina o centro sobre um pedestal escuro de exibição, banhada por um feixe de luz vertical vindo do teto.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- FOCO PRINCIPAL CENTRAL (x = 18% a 82%, y = 16% a 74%): uma grande medalha circular espessa de ouro puro reluzente (#ffd242, #e89e1a e reflexos #fff8c7) apoiada verticalmente em suporte minimalista. A face da medalha exibe apenas um alto-relevo estilizado puramente geométrico e abstrato: uma coroa de folhas de louro emoldurando um átomo orbital simples de três elipses em torno de uma estrela brilhante central — totalmente livre de rostos humanos, datas ou inscrições escritas.
- BASE INFERIOR (x = 22% a 78%, y = 70% a 100%): pedestal cilíndrico polido em mármore azul-ardósia escuro (#1a2230) e veludo bordô profundo (#691828) com friso metálico dourado liso, além de dois pequenos frascos de vidro científico limpos em luz ciano sugerindo o legado da pesquisa.
- FUNDO ARQUITETÔNICO (x = 0% a 100%, y = 0% a 90%): salão clássico futurista de tetos altíssimos com colunas verticais sombreadas em azul-marinho quase preto (#121929) e um grande facho diagonal/vertical de luz dourada quente descendo de cima sobre a medalha.

PERSONAGENS E AMBIENTE:
Objeto cerimonial em salão nobre vazio, estritamente sem personagens, sem plateia, sem mãos segurando a medalha e sem retrato de rosto gravado no metal. Foco absoluto no disco dourado brilhante.

ILUMINAÇÃO E PALETA:
Feixe de holofote dourado descendo do alto para fazer a medalha explodir em brilhos brancos e ouro vibrante contra o fundo escuro azul-bordô do salão. Sombras cel-shaded duras em marrom-preto (#140c0a).

ACABAMENTO LIMPO (EVITAR):
Superfície da medalha, pedestal e colunas totalmente limpos e sem inscrições. Não gerar em formato horizontal ou quadrado. Não desenhar letras gravadas em volta da moeda, datas, rosto realista ou dinamite. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P55` — Antiga Colônia de Mineração (*Old Mining Colony*) *(já pronta — `imgs/banner/P55.webp`)*
*Furry: Não · Tag: Espaço (`tag-space`) · Expansão: Prelúdio 2 + Colônias · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P55.webp`*

> **Efeito:** `~~ g-colony` / `+1 prod-titanium` / `-1 rec-card` (*Aumenta tua produção de Titânio em 1. Coloca 1 colônia. Descarta 1 carta.*) · **Contexto:** *As primeiras colônias foram construídas em torno de empreitadas de mineração. Muitas ainda operam.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a torre antiga, o domo e a cratera fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0c111f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Visual retrô-industrial gasto e cheio de personalidade pensado para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em leve contra-plongée (lente 35 mm) na borda escarpada de um grande asteroide ou lua rochosa escura. Um domo habitacional antigo e uma velha torre de perfuração erguem-se na metade média-superior, enquanto seus refletores iluminam uma escavação de titânio na cratera abaixo.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 0% a 100%, y = 64% a 100%): parede interna íngreme de cratera rochosa cinza-carvão (#2e3642 e #1a202b) cortada por uma vala aberta onde brilham veios metálicos prateados e azul-claros de titânio (#73cfff e #daf4ff) iluminados por dois grandes refletores da colônia acima.
- PLANO MÉDIO CENTRAL (x = 12% a 88%, y = 20% a 74%): ancorados juntos na crista da rocha com placas de reforço remendadas em aço envelhecido (#5a6a7d) e cobre oxidado (#9e5a34): à esquerda, um pequeno domo habitacional robusto com janelas pequenas acesas em âmbar quente (#ffba42) mostrando que ainda opera; à direita-centro, uma torre perfuratriz antiga mais alta de vigas treliçadas e dutos grossos descendo direto para a mina abaixo, com luz de sinalização laranja no topo.
- TERÇO SUPERIOR (x = 0% a 100%, y = 0% a 42%): vácuo espacial índigo-negro (#070b18) com estrelas pontuais limpas e uma lua distante discreta.

PERSONAGENS E AMBIENTE:
Posto colonial minerador espacial puro, estritamente sem personagens, sem astronautas e sem animais. Foco total no contraste entre a arquitetura industrial antiga ainda acesa e a rocha escura com titânio brilhante.

ILUMINAÇÃO E PALETA:
Contraste nostálgico entre o brilho quente âmbar das janelas antigas e dos holofotes amarelados e a luz fria azul-prateada dos veios de titânio na base contra o espaço negro. Sombras cel-shaded duras quase pretas (#090d17).

ACABAMENTO LIMPO (EVITAR):
Placas metálicas, domo e rochas com formas grandes e limpas (marcas de desgaste só em degraus planos simples, sem sujeira borrada). Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de fios soltos ou entulho minúsculo. ZERO texto, letras, números, códigos no casco, logotipos, placas, HUD ou bordas.
```

---

### `P56` — Aliança Planetária (*Planetary Alliance*) *(já pronta — `imgs/banner/P56.webp`)*
*Furry: Não · Tag: Vênus (`tag-venus`), Joviana (`tag-jovian`), Terra (`tag-earth`) · Expansão: Prelúdio 2 + Vênus · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P56.webp`*

> **Efeito:** `+2 g-tr` / `~~ rec-card superscript-tag-jovian rec-card superscript-tag-venus` (*Aumenta teu TR em 2. Ganha 1 carta Joviana e 1 carta de Vênus.*) · **Contexto:** *Agradando ao Governo Mundial ao apoiar a civilização humana onde quer que ela se espalhe.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os quatro corpos planetários fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-marinho escura (#070d1f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Composição cósmica simbólica, limpa e imediatamente legível em impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Vista espacial vertical emblemática (lente 35 mm) reunindo os quatro mundos da aliança em equilíbrio perfeito no formato retrato 3:4 — Vênus no topo, Terra ao meio-esquerdo, Júpiter na base-direita e Marte brilhando no ponto de encontro central, interligados por arcos luminosos limpos de cooperação.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- TOPO CENTRAL-DIREITO (x = 34% a 74%, y = 8% a 34%): planeta Vênus luminoso envolto em faixas suaves de nuvens dourado-âmbar e creme (#f2b857 e #ffe4a3).
- MEIO-ESQUERDO (x = 10% a 48%, y = 36% a 64%): planeta Terra vibrante em azul-oceano (#1e74d4), continentes verde-esmeralda (#2eb85c) e nuvens brancas limpas.
- BASE-DIREITA (x = 46% a 90%, y = 60% a 92%): grande planeta Júpiter em faixas nítidas creme, ocre e terracota (#e8cda0, #cc824b e #8f472c).
- EIXO CENTRAL E ARCOS DE CONEXÃO (x = 38% a 64%, y = 44% a 62%): no coração da composição, um Marte menor em transição laranja-azul-verde (#e36b32 e #3ec7d4) conectado a Vênus, Terra e Júpiter por três arcos luminosos finos e elegantes em ouro (#ffd454) e azul-ciano (#54f2ff) formando uma rede triangular limpa com três silhuetas diminutas e nítidas de naves espaciais brancas seguindo os arcos.
- FUNDO ESPACIAL (x = 0% a 100%, y = 0% a 100%): espaço profundo azul-índigo escuro (#070c1c) com poucas estrelas pontuais nítidas e um halo sutil ligando o centro.

PERSONAGENS E AMBIENTE:
Visão cósmica estilizada pura, estritamente sem personagens, sem mãos gigantes segurando os planetas, sem rostos e sem animais. Apenas os quatro mundos e os arcos luminosos de conexão no espaço.

ILUMINAÇÃO E PALETA:
Cada planeta recebe luz solar coerente vinda da esquerda-alto com crescente iluminado brilhante e sombra cel-shaded dura no lado direito; arcos ouro-ciano vibrando sobre o fundo azul-índigo escuro.

ACABAMENTO LIMPO (EVITAR):
Planetas com faixas e continentes simples e limpos. Não gerar em formato horizontal ou quadrado. Não desenhar órbitas confusas demais, siglas, bandeiras ou legendas nomeando os planetas. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P57` — Programa de Preservação (*Preservation Program*) *(já pronta — `imgs/banner/P57.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P57.webp`*

> **Efeito:** `: PULA 1º g-tr / GERAÇÃO` / `+5 g-tr` (*Efeito: PULA O PRIMEIRO TR QUE GANHARES NA FASE DE AÇÃO DE CADA GERAÇÃO. Aumenta teu TR em 5.*) · **Contexto:** *Uma missão para preservar áreas de ambiente original em Marte.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o arco natural de rocha e a baliza discreta fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#2b130f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Composição paisagística monumental e serena pensada para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em leve contra-plongée (lente 35 mm) diante de uma formação geológica intocada em Marte. Um majestoso arco natural de arenito vermelho emoldura um cânion preservado ao fundo, com apenas um pequeno marcador tecnológico discreto no chão em primeiro plano indicando área protegida.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- ARCO NATURAL PRINCIPAL (x = 8% a 92%, y = 16% a 96%): erguendo-se imponente da esquerda e da direita até se fechar no alto-centro, um grande arco natural esculpido pelo vento em rocha marciana vermelho-terracota (#c44f2b) e ocre-ferrugem (#e07943), com estratos rochosos simples e sombras em marrom-vinho (#59201b).
- PAISAGEM ATRAVÉS DO ARCO (x = 24% a 76%, y = 32% a 84%): emoldurado pelo vão do arco, um vale desértico completamente intacto e silencioso com dunas onduladas suaves e mesas distantes em laranja-rosado (#e88b5a) sob um céu calmo pêssego-dourado (#ffd29e) no horizonte subindo para salmão-violeta (#8c4959) no topo.
- MARCADOR DISCRETO NA BASE (x = 38% a 62%, y = 72% a 92%): fincado sozinho em uma pedra na entrada do vale (bem menor que o arco, sem poluir a paisagem), um pequeno poste-baliza minimalista branco-fosco (#eef3f7) emitindo um anel fino e luminoso de luz azul-turquesa (#4af2e6) delimitando a reserva intocada, sem nada escrito.

PERSONAGENS E AMBIENTE:
Paisagem natural virgem de Marte, estritamente sem personagens, sem construções grandes, sem domos, sem árvores, sem animais e sem veículos. Foco absoluto na beleza original da rocha vermelha intocada.

ILUMINAÇÃO E PALETA:
Luz dourada quente de fim de tarde atravessando por trás do arco e banhando as dunas e o contorno das pedras; contraste sutil e elegante com o único anel frio turquesa da baliza na base. Sombras cel-shaded duras em roxo-terracota escuro (#471a1c).

ACABAMENTO LIMPO (EVITAR):
Baliza totalmente lisa sem placas nem letras. Não gerar em formato horizontal ou quadrado. Não desenhar florestas, lagos, cercas de arame ou rovers destruindo o ar selvagem da reserva. ZERO texto, letras, números, placas de proibição, códigos, logotipos, HUD ou bordas.
```

---

### `P58` — Projeto Éden (*Project Eden*) *(já pronta — `imgs/banner/P58.webp`)*
*Furry: Não · Tag: Planta (`tag-plant`), Cidade (`tag-city`) · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P58.webp`*

> **Efeito:** `~~ tile-ocean tile-city tile-greenery` / `-3 rec-card` (*Coloca 1 Oceano, 1 Cidade e 1 Vegetação. Descarta 3 cartas.*) · **Contexto:** *Muitas ideias entram na arrancada do novo lar da humanidade.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a cidade, a floresta e a costa fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#131c2e) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados na água e nas cúpulas. Composição paradisíaca e super legível em três camadas verticais para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-elevado vertical em três-quartos (lente 35 mm) capturando o nascimento simultâneo de oceano, vegetação e cidade em um promontório marciano ensolarado — água turquesa na base, floresta exuberante no meio e cidade-domo reluzente coroando o alto da falésia.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- TERÇO INFERIOR — OCEANO (x = 0% a 100%, y = 68% a 100%): baía curva de águas cristalinas em azul-turquesa vibrante (#1599c4 e #4be0f5) com linha fina de espuma branca recortada (#ffffff) batendo contra a praia de areia e rocha avermelhada (#b54f2d).
- PLANO MÉDIO ESQUERDO-CENTRO — VEGETAÇÃO (x = 8% a 66%, y = 42% a 78%): subindo da beira da praia pela encosta suave, uma massa densa e vibrante de floresta verde-esmeralda (#26b54b e #6ce868) formada por copas largas arredondadas de árvores saudáveis.
- TERÇO MÉDIO-SUPERIOR DIREITO — CIDADE (x = 34% a 90%, y = 18% a 54%): erguida sobre um platô de rocha vermelha dominante acima da floresta e do mar, uma cidade-domo luminosa em estilo de utopia futurista com cúpula cristalina translúcida e três torres elegantes branco-marfim (#f5f2eb) e dourado (#ebba42).
- FUNDO E CÉU (y = 0% a 46%): céu marciano luminoso e respirável em degradê suave de âmbar-claro (#f7c288) no horizonte para azul-celeste vivo (#2e80d6) no topo com duas nuvens brancas arredondadas e simples.

PERSONAGENS E AMBIENTE:
Paisagem de terraformação utópica pura, estritamente sem personagens, sem pessoas na praia, sem barcos minúsculos e sem animais. Foco claro na tríade oceano + floresta + cidade empilhada em 3:4.

ILUMINAÇÃO E PALETA:
Luz solar quente e radiante vinda de cima à esquerda fazendo cintilar os reflexos brancos no mar turquesa, as folhas verde-vivas da floresta e as torres douradas da cidade no topo. Sombras cel-shaded duras em azul-petróleo escuro (#14384f).

ACABAMENTO LIMPO (EVITAR):
Torres, cúpula e ondas com traços limpos e formas amplas. Não gerar em formato horizontal ou quadrado. Não desenhar centenas de predinhos miúdos ou folhas pontilhadas demais. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P59` — Recessão (*Recession*) *(já pronta — `imgs/banner/P59.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Prelúdio 2 · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P59.webp`*

> **Efeito:** `+10 rec-megacredit` / `~-5 any-rec-megacredit -1 any-prod-megacredit` (*CADA ADVERSÁRIO perde 5 M₡ e diminui a produção de M₡ em 1. Ganhas 10 M₡.*) · **Contexto:** *Por sorte, você vendeu seus ativos pouco antes da crise. Outros não tiveram a mesma sorte.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o personagem e o lingote fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0e111f) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Clima dramático de crise financeira pensado para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, altura do peito) dentro de uma alta bolsa de valores futurista em alerta vermelho. O investidor raposo-cinzento ocupa o primeiro plano central-direito (~70% da altura, cortado na cintura), segurando um lingote sólido de ouro enquanto grandes painéis luminosos atrás despencam em linhas vermelhas abstratas.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO CENTRAL-DIREITO (x = 24% a 88%, y = 22% a 100%): um único investidor raposo-cinzento antropomórfico, visto em três-quartos olhando para o lado com expressão fria, imperturbável e calculista. Pelagem cinza-prateada (#8792a1) com orelhas e focinho preto-carvão (#1e232e) e bochechas brancas (#edf1f5), olhos âmbar calmos e boca fechada em leve sorriso contido de quem escapou a tempo. Veste terno corporativo preto-ardósia (#1e2430) com gola vinho-escura (#6b1a29) e camisa grafite. Com a mão direita erguida à frente do peito (x = 18% a 46%, y = 54% a 74%), segura com firmeza uma única barra trapezoidal de ouro puro polido (#f5c542 com brilho branco na quina, totalmente lisa). Cortado na cintura pela borda inferior.
- FUNDO DE PAINÉIS EM QUEDA (x = 0% a 100%, y = 0% a 88%): parede altíssima e sombria de central financeira em aço escuro (#141926) coberta por três grandes painéis verticais luminosos vermelhos (#c92626) mostrando exclusivamente linhas em zigue-zague geométricas grossas caindo bruscamente para baixo-direita em vermelho-neon (#ff574d) — sem absolutamente nenhum número, letra, seta escrita ou legenda.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de central financeira — o personagem NÃO usa capacete. Expressão fria e segura (sem careta nem gargalhada exagerada). Cortado na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Luz dramática vermelha intensa vindo dos painéis em crise atrás, banhando as bordas das orelhas, do ombro e da parede em rubi vibrante; brilho quente dourado sólido da barra de ouro iluminando a mão e o lado esquerdo do rosto do raposo. Sombras cel-shaded duras quase pretas (#0b0c17).

ACABAMENTO LIMPO (EVITAR):
Barra de ouro, painéis vermelhos e terno totalmente lisos. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, números de cotações, letras, cifrões, porcentagens ou multidão em pânico. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P60` — Ascensão ao Poder (*Rise to Power*) *(já pronta — `imgs/banner/P60.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Prelúdio 2 + Reviravolta · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P60.webp`*

> **Efeito:** `+3 prod-megacredit` / `+3 g-delegate superscript-g-asterisk` (*Aumenta tua produção de M₡ em 3 e coloca 3 delegados. PODES COLOCÁ-LOS EM PARTIDOS SEPARADOS.*) · **Contexto:** *Dominando a política marciana inicial.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e o púlpito fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0e1224) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Composição heroica e vertical pensada para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée heroico vertical (lente 35 mm, câmera baixa olhando para o alto do púlpito) dentro de um plenário marciano monumental sob alta cúpula. A oradora puma domina o centro-baixo em postura imponente (cortada na cintura pelo púlpito), enquanto feixes de luz convergem acima sob as galerias curvas do parlamento.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 20% a 80%, y = 24% a 84%): uma única líder política puma antropomórfica, vista de baixo em três-quartos olhando com convicção sobre a câmara. Pelagem dourado-acobreada quente (#cc864b) com focinho creme (#f5e8d3), orelhas curtas arredondadas, olhos âmbar ardentes de determinação e boca fechada em postura firme e inspiradora. Veste jaqueta política estruturada azul-petróleo escuro (#16394d) com gola alta, faixa diagonal rubi (#b82839) e frisos dourados (#f2c249). Com a mão direita erguida em gesto firme à altura do ombro (sem punho caricato nem careta), comanda a tribuna.
- PÚLPITO NA BASE (x = 14% a 86%, y = 66% a 100%): tribuna geométrica elevada em metal grafite (#283342) com painel frontal luminoso azul-ciano liso e filete dourado (totalmente sem emblemas ou letras). Cortada na cintura pelo púlpito.
- TERÇO SUPERIOR E PLENÁRIO (x = 0% a 100%, y = 0% a 74%): grande cúpula abobadada marciana com arcos estruturais limpos e anéis concêntricos de galerias ao fundo escuro (#171e30), cortados por dois feixes retos e luminosos de holofote branco-dourado (#ffe8a6) descendo do alto da cúpula direto sobre a puma.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de plenário parlamentar — a personagem NÃO usa capacete. Expressão carismática, séria e poderosa (sem careta nem boca escancarada). Cortada na cintura pelo púlpito, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Holofotes branco-dourados descendo do alto da cúpula iluminando o topo da cabeça, o rosto e o gesto da mão da puma; brilho frio azul-ciano subindo discretamente da borda do púlpito na parte inferior. Sombras cel-shaded duras em azul-marinho quase preto (#0b1021).

ACABAMENTO LIMPO (EVITAR):
Púlpito, faixa rubi e paredes totalmente lisos. NÃO copiar o lobo nem a cabine da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, plateia detalhada demais com dezenas de rostinhos, microfones com logos ou faixas escritas. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P61` — Bactérias do Solo (*Soil Bacteria*) *(já pronta — `imgs/banner/P61.webp`)*
*Furry: Não (micróbios) · Tag: Micróbio (`tag-microbe`) · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P61.webp`*

> **Efeito:** `tag-plant | tag-microbe : rec-plant` / `+3 rec-plant` / `+2 rec-card superscript-tag-microbe` (*Efeito: Quando jogares tag de Planta ou Micróbio, incluindo esta, ganha 1 Planta. Ganha 2 cartas de Micróbio e 3 Plantas.*) · **Contexto:** *Usando seus truquezinhos sujos para ganhar terreno.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os micróbios e os brotos principais fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c1210) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos micróbios translúcidos. Macro estilizado e limpo pensado para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Corte transversal macro-vertical estilizado no nível do solo de Marte (lente macro 60 mm). A metade inferior mostra o subsolo em transformação com bactérias luminosas junto às raízes, enquanto a metade superior mostra jovens brotos verdes rompendo a superfície rumo ao céu claro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- METADE INFERIOR — SUBSOLO E BACTÉRIAS (x = 0% a 100%, y = 44% a 100%): corte limpo de terra marciana em transição — camadas superiores ainda vermelho-ferrugem (#a64224) tornando-se húmus marrom-escuro fértil (#3d261a) ao redor de grossas raízes branco-creme (#f2ebd9). Abraçando as raízes, de 5 a 7 bactérias estilizadas GRANDES e bem visíveis em formato de bacilos e cápsulas translúcidas brilhando em verde-limão (#9eff4d) e azul-ciano (#4ff5e6) com núcleos simples luminosos.
- METADE SUPERIOR — SUPERFÍCIE E BROTOS (x = 12% a 88%, y = 12% a 54%): acima da linha ondulada do solo (y = 44%), erguem-se dois vigorosos brotos jovens de plantas verde-esmeralda (#24cf5a e #7df56c) com folhas grandes largas recém-abertas contra a luz.
- CÉU DE FUNDO (y = 0% a 48%): céu marciano luminoso e limpo em degradê suave de pêssego-dourado (#f5b076) para azul-celeste claro (#589ee0) no topo, com um brilho solar suave acima dos brotos.

PERSONAGENS E AMBIENTE:
Cena macro botânica e microbiológica pura, estritamente sem personagens, sem furries, sem minhocas/insetos e sem mãos. Apenas o corte do solo, as bactérias estilizadas brilhando nas raízes e os brotos na superfície.

ILUMINAÇÃO E PALETA:
Luz solar quente de cima iluminando as folhas verdes dos brotos; luminescência biológica fria verde-limão e ciano emanando das bactérias subterrâneas iluminando os torrões escuros e as raízes. Sombras cel-shaded duras em marrom-café (#21120e).

ACABAMENTO LIMPO (EVITAR):
Camadas de terra, raízes e bactérias desenhadas em formas grandes e limpas (nada de grãos de areia miúdos demais). Não gerar em formato horizontal ou quadrado. Não desenhar dezenas de pontinhos ilegíveis ou lupa com texto. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P62` — Rotas Espaciais (*Space Lanes*) *(já pronta — `imgs/banner/P62.webp`)*
*Furry: Não · Tag: Espaço (`tag-space`) · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P62.webp`*

> **Efeito:** `tag-jovian | tag-earth | tag-venus : -2 rec-megacredit` / `+3 rec-titanium` (*Efeito: Quando jogares tag Joviana, de Terra ou de Vênus, paga 2 M₡ a menos. Ganha 3 Titânio.*) · **Contexto:** *Estabelecendo rotas de entrega eficientes.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o pórtico orbital e a nave cargueira fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#070e1f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no casco da nave. Linhas velozes e composição vertical dinâmica pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio orbital em ângulo vertical inclinado (lente 35 mm) no espaço profundo. Um imenso anel-pórtico de rota espacial inclina-se através do centro do quadro, enquanto uma nave cargueira acelera por dentro dele deixando uma longa rodovia luminosa ligando planetas distantes.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- ANEL-PÓRTICO ORBITAL (x = 12% a 88%, y = 26% a 74%): um grande pórtico circular/octogonal de aceleração espacial em aço azul-grafite (#2c384d) e placas branco-prata (#dfe8f2), revestido internamente por três trilhos luminosos azul-ciano (#4af2ff) e dourado-âmbar (#ffc947) que formam um túnel de passagem nítido.
- NAVE CARGUEIRA EM TRÂNSITO (x = 24% a 78%, y = 24% a 56%): atravessando o centro do anel em diagonal ascendente rumo ao alto-direita, uma nave cargueira elegante em branco-pérola (#f0f5fa) e laranja-sinalização (#eb7424) com contêineres acoplados lisos e propulsores azul-brancos acesos.
- RASTRO E ROTA LUMINOSA (x = 10% a 88%, y = 16% a 92%): uma larga faixa dupla de luz ciano e dourada limpa rasga o espaço em curva suave desde um ponto distante na base esquerda, passa por dentro do pórtico e segue rumo ao alto direito em direção a dois planetas pequenos ao longe (um dourado e um azul-terra).
- FUNDO ESPACIAL (x = 0% a 100%, y = 0% a 100%): espaço azul-índigo escuro (#070c1c) com poucas estrelas pontuais limpas.

PERSONAGENS E AMBIENTE:
Infraestrutura de trânsito espacial não tripulada visivelmente, estritamente sem personagens, sem pilotos visíveis e sem animais. Foco total no anel-pórtico brilhante, no cargueiro veloz e na faixa luminosa da rota espacial.

ILUMINAÇÃO E PALETA:
Brilho frio azul-ciano intenso emanando do interior do anel e dos rastros da rota espacial, iluminando a barriga da nave e o aço do pórtico; luz solar espacial nítida no dorso branco do cargueiro. Sombras cel-shaded duras quase pretas (#060a17).

ACABAMENTO LIMPO (EVITAR):
Pórtico, contêineres e nave totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar placas de trânsito espaciais, setas escritas ou dezenas de navinhas minúsculas. ZERO texto, letras, números, códigos na nave, logotipos, placas, HUD ou bordas.
```

---

### `P63` — Infraestrutura Adequada (*Suitable Infrastructure*) *(já pronta — `imgs/banner/P63.webp`)*
*Furry: Não · Tag: Construção (`tag-building`) · Expansão: Prelúdio 2 · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P63.webp`*

> **Efeito:** `+PROD. : +2 rec-megacredit` / `+5 rec-steel` (*Efeito: Uma vez por ação que fizeres, ganha 2 M₡ se aumentares qualquer produção. Ganha 5 Aço.*) · **Contexto:** *Permitindo uma integração econômica eficiente.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o viaduto, o trem e os dutos fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#121926) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos trilhos e no vidro. Formas arquitetônicas limpas em perspectiva vertical pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical elevado em ângulo de três-quartos (lente 35 mm) sobre um entroncamento logístico moderno em Marte. Dutos e energia cruzam a base, um viaduto curvo com trem maglev atravessa o plano médio e torres brancas conectadas por passarelas tubulares se erguem até o topo.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR — REDE DE DUTOS (x = 0% a 100%, y = 66% a 100%): sobre solo marciano rochoso terracota (#993c21), um corredor organizado e limpo de três grandes dutos paralelos correndo da frente para o fundo — um tubo grosso de água em azul-turquesa (#1fa8c9), um conduíte de energia com anéis em amarelo-âmbar (#f0b329) e uma via tubular iluminada para cargas.
- PLANO MÉDIO — VIADUTO E TREM MAGLEV (x = 8% a 92%, y = 40% a 74%): cruzando por cima dos dutos em curva elegante, um viaduto esguio de concreto branco-cinza (#dfe7f0) sustentado por pilares robustos. Sobre ele desliza a frente aerodinâmica de um trem maglev rápido branco-pérola (#f4f8fc) e azul-royal (#1e60b5) com farol claro e vidro escuro opaco.
- TERÇO SUPERIOR — TORRES E CÉU (x = 14% a 88%, y = 12% a 48%): conectadas no alto por passarelas de vidro elevadas, três torres modulares limpas brancas e grafite ligam-se a uma cúpula distante, sob céu claro marciano em degradê suave de âmbar-claro (#f2ac72) para azul-celeste (#3c82cc).

PERSONAGENS E AMBIENTE:
Infraestrutura urbana e logística limpa em Marte, estritamente sem personagens, sem transeuntes, sem motoristas visíveis e sem animais. Foco total na integração fluida entre dutos, trilhos e passarelas.

ILUMINAÇÃO E PALETA:
Luz solar diurna limpa vinda de cima à esquerda destacando os planos brancos do viaduto e do trem maglev; luzes sutis de sinalização ciano e âmbar nos dutos e nas torres. Sombras cel-shaded duras em azul-ardósia (#243347).

ACABAMENTO LIMPO (EVITAR):
Trem, viaduto e dutos totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar engarrafamento de dezenas de carrinhos minúsculos nem placas de trânsito escritas. ZERO texto, letras, números, códigos no trem, logotipos, placas, HUD ou bordas.
```

---

### `P64` — Acordo de Terraformação (*Terraforming Deal*) *(já pronta — `imgs/banner/P64.webp`)*
*Furry: Sim (2) · Tag: Terra (`tag-earth`) · Expansão: Prelúdio 2 · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P64.webp`*

> **Efeito:** `g-tr : +2 rec-megacredit` (*Efeito: Para cada nível que teu TR subir, ganha 2 M₡.*) · **Contexto:** *Garantindo financiamento adicional para seus esforços de terraformação.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha os dois representantes e o holograma fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-marinho (#0d1629) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas diplomáticas claras e simbólicas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical (lente 50 mm, altura do peito) dentro de uma câmara diplomática envidraçada de teto alto. Os dois representantes estão frente a frente nas laterais selando um aperto de mãos firme no centro-baixo, enquanto acima das mãos flutua um grande globo holográfico luminoso de Marte sendo terraformado.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- ESQUERDA (x = 8% a 48%, y = 26% a 100%): uma representante águia-real antropomórfica da Terra (penas castanho-douradas #9e6530, cabeça branca #f4f6f8, olhos âmbar confiantes e bico dourado fechado em expressão séria e amigável), vestindo traje executivo azul-marinho profundo (#162a4d) com gola dourada (#ebb83b), estendendo o braço direito para o centro. Cortada na cintura.
- DIREITA (x = 52% a 92%, y = 28% a 100%): um representante raposo-vermelho antropomórfico de Marte (pelagem laranja-cobre #d96429, bochechas e focinho creme #f7efe2, orelhas erguidas, olhos verdes confiantes e boca fechada em meio-sorriso firme), vestindo jaqueta técnica-diplomática branco-pérola (#edf2f7) com detalhes laranja-ferrugem (#d96626), estendendo a mão para o aperto firme no centro (x = 38% a 62%, y = 66% a 82%) sobre uma mesa escura baixa. Cortado na cintura.
- CENTRO-ALTO ACIMA DAS MÃOS (x = 30% a 70%, y = 12% a 48%): flutuando no espaço vertical entre os dois rostos, um globo holográfico luminoso de Marte em transformação — metade inferior vermelho-laranja (#f06c35) virando oceanos azul-turquesa (#38e8ff) e continentes verde-vivos (#3ee878) na metade superior.
- FUNDO (y = 0% a 76%): alta janela vertical atrás mostrando espaço azul-escuro (#0a1329) e a borda luminosa azul da Terra no alto.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de salão diplomático — nenhum dos dois personagens usa capacete. Expressões sérias, cordiais e decididas (sem caretas). Cortados na cintura, sem pernas e sem caudas.

ILUMINAÇÃO E PALETA:
Brilho luminoso turquesa-dourado emanando do globo holográfico central entre os dois rostos, iluminando os perfis claros da águia e da raposa e o aperto de mãos abaixo; luz fria espacial vinda da janela alta recortando as cabeças. Sombras cel-shaded duras em azul-índigo escuro (#101a33).

ACABAMENTO LIMPO (EVITAR):
Trajes, mesa e globo totalmente lisos. NÃO copiar o lobo nem a cabine da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, contratos em papel com letras, canetas, bandeiras escritas ou assinaturas. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P65` — Contrato de Vênus (*Venus Contract*) *(já pronta — `imgs/banner/P65.webp`)*
*Furry: Sim (1) · Tag: Vênus (`tag-venus`) · Expansão: Prelúdio 2 + Vênus · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P65.webp`*

> **Efeito:** `par-venus : +3 rec-megacredit` / `+1 g-tr` / `+1 rec-card superscript-tag-venus` (*Efeito: Para cada nível que aumentares Vênus, ganha 3 M₡. Ganha 1 carta de Vênus. Aumenta teu TR em 1.*) · **Contexto:** *Como chefe do Conselho de Desenvolvimento de Vênus, você é responsável por garantir o progresso.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e o holograma fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta marrom-escura (#211412) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas elegantes e executivas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, altura do peito) dentro de uma cúpula administrativa flutuante sobre Vênus. A chefe do conselho guepardo ocupa os dois terços superiores do centro-esquerdo (~70% da altura, cortada na cintura), examinando um selo luminoso acima de uma esfera holográfica de Vênus na base direita.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 14% a 78%, y = 18% a 100%): uma única chefe do conselho guepardo antropomórfica, vista em três-quartos para a direita. Pelagem ocre-dourada elegante (#de9e43) com pequenas pintas escuras bem desenhadas e discretas, marcas faciais escuras características escorrendo dos olhos até o focinho creme-claro (#f7ebd4), orelhas curtas arredondadas, olhos âmbar-verdes firmes e confiantes, boca fechada em expressão sábia e autoritária. Veste traje oficial branco-pérola (#f2f4f7) de gola alta com ombreiras e frisos em cobre-dourado (#cf7a32). Com a mão esquerda erguida sobre o console (x = 50% a 78%, y = 52% a 72%), projeta um selo geométrico hexagonal dourado liso e brilhante (sem letras) diretamente acima de uma pequena esfera holográfica dourada-turquesa de Vênus flutuando na base direita (x = 56% a 88%, y = 68% a 96%). Cortada na cintura pela borda inferior.
- FUNDO PELA JANELA VERTICAL (x = 8% a 92%, y = 6% a 76%): alta vidraça arqueada de estação aerostática mostrando grandes bancos luminosos de nuvens douradas e damasco de Vênus (#f2a74b e #ffd685) contra céu alto azul-ardósia (#3d4a6e), com um único posto flutuante distante ao longe.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de câmara administrativa — a personagem NÃO usa capacete. Postura nobre, focada e responsável (sem careta). Cortada na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Luz solar quente dourada entrando pelas nuvens de Vênus atrás para iluminar a silhueta elegante e o cobre do uniforme; brilho luminoso dourado-âmbar do holograma e do selo subindo pelo focinho claro e pelas mãos da guepardo. Sombras cel-shaded duras em marrom-vinho escuro (#2b161b).

ACABAMENTO LIMPO (EVITAR):
Selo hexagonal, esfera holográfica, uniforme e janelas totalmente lisos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, documentos escritos, assinaturas ou carimbos com letras. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P66` — Sombra Solar L1 de Vênus (*Venus L1 Shade*) *(já pronta — `imgs/banner/P66.webp`)*
*Furry: Não · Tag: Espaço (`tag-space`) · Expansão: Prelúdio 2 + Vênus · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/P66.webp`*

> **Efeito:** `+3 par-venus` (*Aumenta Vênus em 3.*) · **Contexto:** *Uma grande sombra solar no espaço, colocada no ponto de Lagrange entre o Sol e Vênus, reduzindo a radiação solar.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o disco solar, a megavela de sombra e Vênus fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0a0f1f) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no metal dourado. Alinhamento cósmico claro e imediato pensado para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Alinhamento vertical cósmico no ponto de Lagrange (lente 35 mm) mostrando exatamente a função da megavela: o Sol ofuscante no topo, a gigantesca sombra solar hexagonal inclinada exatamente no centro bloqueando a radiação, e Vênus embaixo recebendo um grande cone de sombra refrescante.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- TERÇO SUPERIOR — SOL (x = 24% a 76%, y = 4% a 30%): disco solar intenso e brilhante no alto do quadro em branco puro no centro (#ffffff), amarelo-ouro (#ffdf59) e halo laranja-quente (#ff8c24), lançando raios retos largos para baixo que param ao atingir a megavela.
- CENTRO — MEGAVELA DE SOMBRA SOLAR (x = 12% a 88%, y = 30% a 62%): colossal escudo solar espacial hexagonal modular em perspectiva inclinada, formado por grandes painéis refletores dourados (#f2c042) na face voltada ao Sol e estrutura traseira escura em aço grafite (#283345) com treliça central esbelta voltada para a sombra abaixo.
- CONE DE SOMBRA E VÊNUS NA BASE (x = 0% a 100%, y = 56% a 100%): projetando-se abaixo da megavela, um cone translúcido nítido de sombra azul-violeta fria (#1b2447) recai diretamente sobre a grande curva superior de Vênus na base (y = 70% a 100%), esfriando suas nuvens de dourado-alaranjado (#e89b48) nas bordas externas para azul-acinzentado fresco (#4f6b8f) na zona sombreada do centro.
- FUNDO ESPACIAL (y = 0% a 76%): espaço negro-índigo (#070b1a) com poucas estrelas pontuais nítidas nas laterais.

PERSONAGENS E AMBIENTE:
Megaestrutura orbital espacial pura, estritamente sem personagens, sem naves extras, sem astronautas e sem animais. Foco total no alinhamento Sol → megavela hexagonal → sombra sobre Vênus.

ILUMINAÇÃO E PALETA:
Contraste extremo entre o topo dourado-incandescente do Sol e das bordas da megavela e o cone frio azul-violeta da sombra protetora descendo até Vênus abaixo. Sombras cel-shaded duras quase pretas (#060917).

ACABAMENTO LIMPO (EVITAR):
Painéis hexagonais e nuvens de Vênus com formas grandes e limpas. Não gerar em formato horizontal ou quadrado. Não desenhar centenas de espelhinhos minúsculos ilegíveis nem explosões solares caóticas. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `P67` — Conselheiro do Governo Mundial (*World Government Advisor*) *(já pronta — `imgs/banner/P67.webp`)*
*Furry: Sim (1) · Tag: Terra (`tag-earth`) · Expansão: Prelúdio 2 · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/P67.webp`*

> **Efeito:** `→ PAR. GLOBAL ( SEM g-tr )` / `+2 g-tr` / `+1 rec-card` (*Ação: AUMENTA 1 PARÂMETRO GLOBAL SEM RECEBER TR NEM OUTROS BÔNUS. Aumenta teu TR em 2. Ganha 1 carta.*) · **Contexto:** *A melhor linha de ação, por acaso, coincide com seus interesses.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e os anéis holográficos fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-marinho (#0b1224) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas limpas, estratégicas e enigmáticas pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, altura do peito) dentro de uma câmara privada de aconselhamento do parlamento planetário. A conselheira coruja ocupa o centro-esquerdo (~70% da altura, cortada na cintura), movendo com a ponta dos dedos três grandes anéis holográficos coloridos empilhados sobre um pedestal escuro à direita-centro.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 12% a 72%, y = 20% a 100%): uma única conselheira coruja-das-torres antropomórfica, vista em três-quartos olhando com calma inteligente para os anéis luminosos. Disco facial branco em formato de coração (#f5f2eb), penas superiores castanho-douradas (#a37243) com pequenas pintas sutis, óculos redondos finos sem aro diante de olhos âmbar-escuros serenos e astutos, bico curto cinza-escuro fechado em leve expressão calculada. Veste paletó-capa solene azul-safira escuro (#163366) com gola alta estruturada e frisos prateados (#c7d6e6) sobre túnica cinza-escura. Com a mão esquerda erguida com leveza (x = 46% a 68%, y = 56% a 74%), ajusta os anéis do pedestal. Cortada na cintura pela borda inferior.
- ANÉIS HOLOGRÁFICOS (x = 46% a 90%, y = 34% a 94%): acima de um pedestal cilíndrico escuro polido na base direita, flutuam três anéis holográficos verticais limpos e concêntricos em cores distintas — azul-celeste (#52d8ff), laranja-calor (#ff8a38) e verde-turquesa (#38eb9e) — rodeando uma esfera mínima central de Marte laranja (sem absolutamente nenhuma letra, número ou escala marcada nos anéis).
- FUNDO DA CÂMARA (x = 0% a 100%, y = 0% a 84%): câmara abobadada sombria em azul-ardósia (#172136) com altas janelas estreitas ao fundo mostrando estrelas pontuais e a curva discreta da Terra azul.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de câmara governamental — a personagem NÃO usa capacete. Expressão astuta, calma e discreta (sem careta cômica). Cortada na cintura, sem pernas e sem penas de cauda.

ILUMINAÇÃO E PALETA:
Brilho colorido suave (azul, laranja e turquesa) subindo dos anéis holográficos para iluminar o rosto em coração, os óculos e os dedos da coruja; luz fria espacial vinda da janela estreita atrás recortando a cabeça e a capa azul-safira. Sombras cel-shaded duras em azul-índigo quase preto (#0b1121).

ACABAMENTO LIMPO (EVITAR):
Anéis holográficos, pedestal e capa totalmente lisos (sem marcações numéricas ou escalas). NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, mapas escritos ou outros políticos. ZERO texto, letras, números, siglas, códigos, logotipos, placas, HUD ou bordas.
```

---

## Seção 3 — Promo Prelúdio (`X39`–`X80`)

### `X39` — Arquivos Corporativos (*Corporate Archives*) *(já pronta — `imgs/banner/X39.webp`)*
*Furry: Sim (1) · Tag: Ciência (`tag-science`) · Expansão: Promo + Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/X39.webp`*

> **Efeito:** `+13 rec-megacredit` / `OLHA 7 rec-card (PEGA 2)` (*Ganha 13 M₡. Olha 7 cartas do baralho, escolhe 2 para a mão e descarta as outras 5.*) · **Contexto:** *O que parecia ficção tornou-se ciência.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o personagem e o projeto luminoso fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0c1526) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas limpas de arquivo futurista pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical em leve contra-plongée (lente 45 mm, altura do peito) dentro de uma biblioteca-cofre científica altíssima. O arquivista panda-vermelho ocupa os dois terços inferiores-centrais (~68% da altura, cortado na cintura), segurando um módulo de dados luminoso diante de altas torres de arquivos holográficos subindo até o topo.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 16% a 78%, y = 26% a 100%): um único arquivista panda-vermelho antropomórfico, visto em três-quartos olhando com admiração calma para o projeto em suas mãos. Pelagem ruivo-ferrugem (#c95328) com bochechas, sobrancelhas e focinho branco-creme (#f7efe2), orelhas curtas arredondadas, óculos redondos pequenos de armação prateada diante de olhos castanhos atentos, boca fechada em meio-sorriso satisfeito. Veste colete estruturado azul-ardósia (#294361) com detalhes prateados sobre camisa creme (#edf2f7). Com ambas as mãos erguidas à frente do peito (x = 34% a 68%, y = 56% a 78%), segura um bloco-arquivo translúcido dourado (#ffd24a) que projeta acima dele uma forma wireframe 3D limpa de uma nave ou torre futurista em linhas ciano brilhantes (#5cf2ff) sem nenhum texto. Cortado na cintura pela borda inferior.
- FUNDO DO ARQUIVO-COFRE (x = 0% a 100%, y = 0% a 88%): corredor alto e estreito de arquivos futuristas — de ambos os lados sobem até o teto alto estantes verticais em aço escuro (#1d283b) preenchidas por fileiras organizadas de cápsulas de dados brilhando suavemente em azul-ciano (#3de0ff) e âmbar (#f2b349), com apenas figuras geométricas puras sem letras.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de biblioteca-cofre científica — o personagem NÃO usa capacete. Expressão curiosa, sábia e admirada (sem careta). Cortado na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Brilho quente dourado e frio ciano emanando do bloco-arquivo e da projeção wireframe iluminando o rosto creme do panda-vermelho e os óculos; luz fria azulada descendo das altas colunas de dados ao fundo. Sombras cel-shaded duras em azul-marinho escuro (#0d1629).

ACABAMENTO LIMPO (EVITAR):
Cápsulas de dados, wireframe e colete totalmente lisos. NÃO copiar o lobo nem a nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, livros com lombadas escritas, pergaminhos, códigos binários ou texto nas telas. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `X40` — Dobrar a Aposta (*Double Down*) *(já pronta — `imgs/banner/X40.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Promo + Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/X40.webp`*

> **Efeito:** `COPIA rec-card superscript-exp-prelude *` (*Copia o efeito direto do teu outro Prelúdio.*) · **Contexto:** *Por que parar quando você tem um conceito vencedor?*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os dois foguetes gêmeos fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-escura (#0d1526) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados. Composição simétrica dupla de impacto imediato para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Contra-plongée vertical simétrico e épico (lente 28 mm, câmera baixa próxima à plataforma de lançamento dupla em Marte). Dois foguetes idênticos decolam lado a lado em perfeita sincronia no centro do quadro, subindo quase até o topo com colunas gêmeas de fogo e vapor.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- DOIS FOGUETES GÊMEOS (x = 18% a 46% e x = 54% a 82%, y = 10% a 62%): dois foguetes pesados absolutamente idênticos de linhas modernas e limpas em branco-pérola (#f0f5fa), anéis cinza-grafite (#354254) e listras verticais laranja-vivo (#eb6b23) — totalmente lisos sem números ou letras — disparando juntos para o céu em formação fechada paralela.
- PROPULSÃO E VAPOR NA BASE (x = 10% a 90%, y = 54% a 100%): saindo das duas bases, duas colunas gêmeas poderosas e limpas de chama branca-amarela (#fff7bd) e laranja-brasa (#ff7a1c) atingem uma plataforma de aço escura (#26303d) sobre solo vermelho de Marte, expandindo duas grandes massas arredondadas e simétricas de vapor branco-dourado (#ffe6b8) nas laterais inferiores.
- FUNDO E CÉU (y = 0% a 78%): céu alto dramático em degradê vertical de âmbar-alaranjado (#eb864b) perto do horizonte para azul-índigo profundo (#17244d) no alto, realçando ao máximo a silhueta branca dos dois foguetes.

PERSONAGENS E AMBIENTE:
Lançamento espacial duplo automatizado em Marte, estritamente sem personagens, sem espectadores, sem técnicos na pista e sem animais. Foco absoluto na simetria poderosa dos dois lançamentos idênticos.

ILUMINAÇÃO E PALETA:
Clarão intenso branco-amarelo vindo de baixo das duas chamas iluminando as barrigas das duas fuselagens, o vapor simétrico e o solo da base; luz fria azulada do céu alto nas pontas superiores dos foguetes. Sombras cel-shaded duras em azul-marinho escuro (#111a33).

ACABAMENTO LIMPO (EVITAR):
Cascos idênticos dos foguetes e plataformas totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar um terceiro foguete nem números "1" e "2" pintados nos cascos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `X41` — Fusão (*Merger*) *(já pronta — `imgs/banner/X41.webp`)*
*Furry: Sim (2) · Tag: sem tag · Expansão: Promo + Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/X41.webp`*

> **Efeito:** `+4 CORP. (JOGA 1)` / `-42 rec-megacredit` (*Compra 4 cartas de Corporação, joga 1 delas e descarta as outras 3. Depois paga 42 M₡.*) · **Contexto:** *Trabalhando lado a lado para realizar nossos sonhos.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha ambos os CEOs e os anéis holográficos fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-marinho (#0d1629) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas corporativas confiantes e inspiradoras pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 50 mm, altura do peito) em um átrio panorâmico envidraçado sobre uma cidade em Marte ao entardecer. Dois CEOs posicionam-se lado a lado olhando para o mesmo horizonte, enquanto entre eles flutuam dois grandes anéis holográficos dourado e ciano entrelaçados.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- ESQUERDA (x = 10% a 54%, y = 26% a 100%): um CEO husky siberiano antropomórfico (pelagem cinza-ardósia #6a788c e branco #f2f5f8 com máscara facial simétrica, olhos azul-gelo claros e expressão calma e confiante com leve sorriso fechado), vestindo terno corporativo branco-prata (#ebf0f5) com lapelas azul-cobalto (#1e5eb5), estendendo a mão direita para o centro. Cortado na cintura.
- DIREITA (x = 46% a 90%, y = 28% a 100%): uma CEO raposa-dourada antropomórfica (pelagem ouro-cobre #db8d39 e focinho creme #f7efe2, olhos âmbar decididos e leve sorriso sereno de parceria), vestindo blazer azul-marinho escuro (#162542) com frisos dourados (#f2c249), estendendo a mão esquerda para encontrar o símbolo no centro. Cortada na cintura.
- SÍMBOLO HOLOGRÁFICO CENTRAL (x = 28% a 72%, y = 48% a 78%): pairando acima das mãos dos dois líderes no centro-baixo, dois anéis geométricos largos e brilhantes perfeitamente entrelaçados — um em ouro luminoso (#ffd24a) e outro em azul-ciano elétrico (#4af2ff) — sem nenhum texto, letra ou logotipo dentro.
- FUNDO PELA JANELA VERTICAL (x = 6% a 94%, y = 6% a 74%): alta janela envidraçada de teto elevado mostrando uma cidade-domo iluminada ao entardecer em Marte e céu degradê de âmbar-rosado (#eb915e) para azul-índigo (#1f2c52).

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de átrio executivo — nenhum dos dois personagens usa capacete. Expressões de respeito mútuo e visão compartilhada (sem caretas). Cortados na cintura, sem pernas e sem caudas.

ILUMINAÇÃO E PALETA:
Brilho duplo ouro e ciano subindo dos anéis entrelaçados no centro para iluminar os rostos, as mãos e as frentes dos ternos; luz quente crepuscular entrando pela janela alta atrás criando contorno dourado nas orelhas e ombros. Sombras cel-shaded duras em azul-marinho escuro (#0f182e).

ACABAMENTO LIMPO (EVITAR):
Anéis entrelaçados, ternos e vidraça totalmente lisos. NÃO copiar o lobo da cabine da imagem de referência (esta é uma parceria de dois CEOs distintos). Não gerar em formato horizontal ou quadrado. Não desenhar caudas, papéis de contrato escritos ou gráficos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `X42` — Novo Parceiro (*New Partner*) *(já pronta — `imgs/banner/X42.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Promo + Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/X42.webp`*

> **Efeito:** `+1 prod-megacredit` / `+2 rec-card superscript-exp-prelude *` (*Aumenta tua produção de M₡ em 1. Imediatamente compra 2 cartas de Prelúdio, joga 1 e descarta a outra.*) · **Contexto:** *Investindo numa promissora empresa start-up.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha a personagem e o protótipo fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#111929) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Clima jovem, inventivo e ensolarado pensado para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 45 mm, altura do peito) dentro de uma oficina-estúdio moderna e iluminada de start-up espacial. A jovem fundadora lontra-marinha ocupa o centro (~70% da altura, cortada na cintura), apresentando com orgulho um protótipo de motor brilhante diante de uma alta janela que mostra o foguete de testes lá fora.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 16% a 84%, y = 20% a 100%): uma única jovem fundadora lontra-marinha antropomórfica, vista em três-quartos olhando animada e confiante para o observador. Pelagem castanho-avelã (#8a5838) com rosto e garganta creme-claro (#f2e4d0), orelhas pequenas redondas, olhos castanhos brilhantes de entusiasmo contido e meio-sorriso sincero (boca fechada). Veste jaqueta técnica moderna laranja-coral (#eb6a34) aberta sobre camiseta branca limpa (#f4f7fa), sem crachás escritos. Cortada na cintura pela borda inferior.
- PROTÓTIPO EM PRIMEIRO PLANO (x = 26% a 74%, y = 58% a 90%): segurado com as duas mãos à frente do peito, um protótipo compacto e elegante de propulsor/gerador prismático em titânio branco-prata (#dce6f0) com núcleo transparente brilhando forte em azul-ciano elétrico (#47f2ff).
- FUNDO DA OFICINA (x = 0% a 100%, y = 0% a 82%): oficina arejada e limpa de paredes claras com uma bancada simples ao lado e uma alta janela vertical à direita-centro revelando a metade superior de um foguete-protótipo branco esguio na pista de testes sob céu marciano claro azul-pêssego.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de oficina de engenharia — a personagem NÃO usa capacete. Expressão entusiasta, inteligente e confiante (sem careta cômica). Cortada na cintura, sem pernas e sem cauda.

ILUMINAÇÃO E PALETA:
Luz natural clara entrando pela janela alta iluminando o rosto e a jaqueta laranja-coral; brilho frio azul-ciano forte vindo do protótipo nas mãos iluminando o queixo, a camiseta branca e o peito da jaqueta. Sombras cel-shaded duras em azul-ardósia médio (#293b54).

ACABAMENTO LIMPO (EVITAR):
Protótipo, jaqueta, camiseta e foguete totalmente lisos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, logos de empresa, adesivos escritos no notebook ou bagunça na bancada. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `X43` — Largada na Frente (*Head Start*) *(já pronta — `imgs/banner/X43.webp`)*
*Furry: Sim (1) · Tag: sem tag · Expansão: Promo + Prelúdio · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/X43.webp`*

> **Efeito:** `+2 rec-steel` / `+2 rec-megacredit / rec-card` / `2 AÇÕES IMEDIATAS` (*GANHA 2 AÇO. GANHA 2 M₡ POR CARTA DE PROJETO NA MÃO. REALIZA 2 AÇÕES IMEDIATAS.*) · **Contexto:** *Não esqueça o capacete.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o pioneiro e a nave fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta marrom-escura (#1c1218) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados no vidro e no traje. Formas dinâmicas e bem-humoradas sem perder o tom sci-fi épico pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical dinâmico (lente 40 mm, câmera baixa acompanhando o passo firme para a frente) na superfície rochosa de Marte. O explorador shiba avança em primeiro plano (~72% da altura, cortado nos joelhos/coxas), destacando em destaque absoluto o grande capacete bolha recém-travado enquanto o módulo de pouso pousou logo atrás.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PRIMEIRO PLANO CENTRAL (x = 16% a 84%, y = 14% a 100%): um único pioneiro cão shiba/akita antropomórfico em passo determinado para a frente e levemente para a esquerda. Pelagem dourado-mel (#de9338) com bochechas, focinho e sobrancelhas creme-claro (#f7efe2), orelhas pontudas eretas, olhos castanhos vivos e meio-sorriso confiante de boca fechada. Veste traje espacial rígido branco-fosco (#eef3f8) com ombreiras e faixas vermelho-coral (#e34d2b), cinto utilitário cinza-escuro e luvas reforçadas. Com a mão direita erguida até o colar metálico no pescoço, dá um toque firme conferindo que o capacete está 100% travado antes de sair na frente; na mão esquerda carrega uma sonda portátil cilíndrica limpa com luz ciano. Cortado nas coxas/cintura pela borda inferior — sem mostrar cauda.
- PLANO MÉDIO ATRÁS (x = 10% a 46%, y = 34% a 74%): estacionado na poeira vermelha logo atrás à esquerda, a rampa aberta e metade do casco vertical de um módulo de pouso branco e grafite (sem texto) com poeira suave marciana assentando na base.
- FUNDO E CÉU (y = 0% a 78%): cânion simples em rocha vermelho-terracota (#a84224) ao fundo baixo sob céu marciano limpo em degradê de pêssego-âmbar (#f29d5b) para laranja-ferrugem (#b84a27) no topo.

PERSONAGENS E AMBIENTE:
Superfície externa deserta de Marte — sem ar respirável.

REGRA CRÍTICA DE CAPACETE (OBRIGATÓRIA):
Marte não tem ar respirável — e o próprio tema da carta destaca lembrar do capacete! O shiba usa um capacete bolha esférico de vidro transparente MUITO GRANDE e vistoso (diâmetro ~45% maior que a cabeça), 100% FECHADO e selado pelo anel metálico cinza-escuro grosso que ele toca com a mão direita no pescoço. AMBAS as orelhas pontudas e o focinho ficam 100% DENTRO da bolha de vidro, com amplo espaço vazio visível entre a ponta das orelhas e o contorno do vidro. Reflexo curvo branco-azulado muito nítido na curva superior do vidro para deixar inconfundível que o capacete está fechado e seguro. Nenhuma cauda visível fora do traje.

ILUMINAÇÃO E PALETA:
Luz solar quente marciana vinda de cima à esquerda brilhando forte no traje branco, no vermelho-coral e na curva do capacete de vidro; toque frio azul-ciano da sonda na mão esquerda. Sombras cel-shaded duras em roxo-terracota escuro (#3b1822).

ACABAMENTO LIMPO (EVITAR):
Traje, módulo e sonda totalmente lisos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Nenhum visor aberto, nenhum capacete sendo segurado debaixo do braço (ele já está vestindo e travando o capacete na cabeça!), nenhuma orelha encostando ou furando o vidro, nenhuma cauda. ZERO texto, letras, números, códigos no casco, logotipos, placas, HUD ou bordas.
```

---

### `X49` — Técnicas Antidesertificação (*Anti-Desertification Techniques*) *(já pronta — `imgs/banner/X49.webp`)*
*Furry: Não · Tag: Planta (`tag-plant`), Micróbio (`tag-microbe`) · Expansão: Promo + Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/X49.webp`*

> **Efeito:** `+1 prod-plant prod-steel` / `+3 rec-megacredit` (*Ganha 3 M₡. Aumenta tuas produções de Planta e Aço em 1 cada.*) · **Contexto:** *Plantas fixadoras de solo em combinação com bactérias que convertem sais em materiais de construção.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha os blocos cristalizados, as raízes e os arbustos fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c1317) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos sais cristalizados. Formas claras em corte de terreno pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-baixo vertical em leve plongée na borda de uma duna marciana estabilizada (lente 35 mm). O primeiro plano inferior destaca a rede de raízes e o biofilme mineral solidificando a areia em blocos de construção, enquanto arbustos resistentes e uma barreira limpa contêm o vento no plano médio e alto.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- TERÇO INFERIOR — FIXAÇÃO E BIO-MINERALIZAÇÃO (x = 8% a 92%, y = 58% a 100%): corte e superfície de duna de areia vermelha marciana (#bd522d) sendo atravessada por grossas raízes entrelaçadas marrom-esverdeadas e uma rede brilhante de biofilme bacteriano em verde-ciano (#3de8b0) que solidifica parte do solo salino em três grandes blocos geométricos duros cinza-metálico de aço/rocha (#7c8fa3 e #425061) com reflexos nítidos.
- PLANO MÉDIO (x = 12% a 88%, y = 32% a 66%): crescendo firmes sobre a crista estabilizada, dois arbustos rústicos e vigorosos de folhas espessas verde-esmeralda (#25ad4c e #6ae366) lado a lado com um pequeno muro modular de contenção cinza-aço já erguido com os blocos locais.
- TERÇO SUPERIOR (x = 0% a 100%, y = 0% a 42%): deserto marciano distante com vento carregando duas faixas suaves e limpas de poeira pêssego-laranja (#eb8f54) sob céu claro azul-acinzentado (#587ca3) no topo.

PERSONAGENS E AMBIENTE:
Paisagem de bioengenharia e solo em Marte, estritamente sem personagens, sem operários, sem tratores e sem animais. Foco total na sinergia entre raízes, biofilme mineral luminoso, blocos solidificados e arbustos segurando a duna.

ILUMINAÇÃO E PALETA:
Luz solar quente vinda da esquerda iluminando os arbustos verdes e as arestas metálicas dos blocos recém-formados; brilho sutil frio verde-ciano saindo dos veios bacterianos na base. Sombras cel-shaded duras em roxo-ferrugem escuro (#3d1b1d).

ACABAMENTO LIMPO (EVITAR):
Blocos solidificados e muro totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar grãos de areia miúdos demais nem dezenas de bactérias microscópicas soltas sem forma clara. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `X54` — Métodos Estabelecidos (*Established Methods*) *(já pronta — `imgs/banner/X54.webp`)*
*Furry: Não · Tag: sem tag · Expansão: Promo + Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/X54.webp`*

> **Efeito:** `+30 rec-megacredit` / `2 PROJ. PADRÃO*` (*Ganha 30 M₡. Depois paga e realiza 2 projetos padrão (se não puderes pagar o 2º, gasta 10 M₡ ou o máximo possível).*) · **Contexto:** *Impulsionando seu começo com tecnologias comprovadas.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o guindaste, o módulo e os painéis fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c141a) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados no aço e nos painéis solares. Formas industriais clássicas e confiáveis pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em leve contra-plongée (lente 35 mm) em um canteiro organizado de obras pioneiro em Marte. A lança alta de um grande guindaste industrial sobe até o topo esquerdo, baixando um módulo habitacional pré-fabricado sobre fundações sólidas ao lado de painel solar e gerador térmico.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- BASE INFERIOR (x = 8% a 92%, y = 66% a 100%): fundação limpa de vigas de aço cinza-prateado (#7c90a6) assentada no solo vermelho de Marte (#9c3d22), ladeada à esquerda por um conjunto inclinado de painéis solares azul-safira (#1d5eb8) e à direita por um pequeno gerador cilíndrico escuro com brilho laranja e vapor branco limpo.
- FOCO CENTRAL E ESQUERDA-ALTO (x = 12% a 78%, y = 10% a 76%): erguendo-se da base esquerda até o terço superior, o braço treliçado robusto de um grande guindaste industrial amarelo-âmbar (#f0b329) e grafite (#2b3645) sustentando por cabos grossos no centro-direita (x = 38% a 78%, y = 42% a 68%) um módulo habitacional pré-fabricado hexagonal branco-fosco (#edf2f7) e laranja-sinalização pronto para encaixe.
- FUNDO E CÉU (y = 0% a 74%): mesas rochosas marcianas simples ao longe no horizonte baixo sob céu limpo e luminoso de dia claro em degradê de pêssego-suave (#f5b882) para azul-celeste (#4a8fd6) no alto.

PERSONAGENS E AMBIENTE:
Canteiro de engenharia clássica automatizado em Marte, estritamente sem personagens, sem operários na cabine (vidro escuro opaco/refletivo), sem animais e sem caminhões extras. Foco claro no guindaste clássico montando o módulo sobre base já energizada.

ILUMINAÇÃO E PALETA:
Luz solar nítida vinda da direita-alto fazendo brilhar o amarelo do guindaste, o branco do módulo suspenso e o azul profundo dos painéis solares contra a terra vermelha. Sombras cel-shaded duras em azul-ardósia escuro (#212d42).

ACABAMENTO LIMPO (EVITAR):
Guindaste, módulo e painéis totalmente lisos. Não gerar em formato horizontal ou quadrado. Não desenhar ferramentas miúdas no chão, andaimes confusos ou placas de obra escritas. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `X55` — Coletor Solar Gigante (*Giant Solar Collector*) *(já pronta — `imgs/banner/X55.webp`)*
*Furry: Não · Tag: Espaço (`tag-space`), Energia (`tag-power`) · Expansão: Promo + Prelúdio + Vênus · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/X55.webp`*

> **Efeito:** `+2 prod-power` / `+1 par-venus` (*Aumenta tua produção de Energia em 2. Aumenta Vênus em 1.*) · **Contexto:** *Fazendo a luz solar produzir eletricidade em vez de calor.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a matriz solar hexagonal e o feixe fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta azul-marinho escura (#080f21) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos painéis solares. Formas hexagonais grandes e feixe energético limpo pensados para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Close-up orbital vertical em ângulo inclinado (lente 35 mm) bem próximo de uma colossal matriz coletora solar em órbita de Vênus. A grande asa de painéis preenche os dois terços superiores em perspectiva, disparando do seu núcleo inferior um feixe concentrado vertical de energia até a curva dourada de Vênus na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- MATRIZ SOLAR SUPERIOR (x = 10% a 90%, y = 12% a 56%): gigantesca estrutura orbital em formato de asa ou flor hexagonal composta por 7 grandes módulos fotovoltaicos azul-safira profundo (#14499e e #287be6) com molduras douradas brilhantes (#f2be42) e linhas divisórias limpas, conectada a um núcleo emissor central cinza-aço (#2d3b4d) apontado para baixo. No canto superior esquerdo (x = 8% a 30%, y = 6% a 24%), um brilho solar intenso branco-dourado (#fff5b8) incide direto sobre os painéis.
- FEIXE DE ENERGIA CONCENTRADA (x = 34% a 66%, y = 48% a 88%): descendo reto do núcleo emissor até a camada alta da atmosfera abaixo, um feixe poderoso e limpo de micro-ondas/energia elétrica em azul-ciano brilhante (#4cf2ff), halo violeta (#8a5cff) e núcleo branco puro.
- BASE E FUNDO (x = 0% a 100%, y = 0% a 100%): espaço azul-índigo escuro (#070c1c) com estrelas pontuais na metade superior; na base (y = 74% a 100%), a grande curva luminosa das nuvens dourado-damasco de Vênus (#e89f48 e #ffd88a) recebendo a energia em um clarão azul-violeta no topo das nuvens.

PERSONAGENS E AMBIENTE:
Satélite coletor solar colossal puro em órbita de Vênus, estritamente sem personagens, sem astronautas e sem animais. Foco total na grandiosidade geométrica dos painéis azul-ouro e no feixe de energia descendo para Vênus.

ILUMINAÇÃO E PALETA:
Reflexo solar branco-dourado vivo na face superior dos painéis hexagonais, contrastando fortemente com o brilho frio ciano-violeta do feixe de transmissão na metade inferior sobre o tom quente de Vênus. Sombras cel-shaded duras quase pretas (#060a17).

ACABAMENTO LIMPO (EVITAR):
Módulos solares com poucos hexágonos grandes e bem definidos (nunca desenhar centenas de células minúsculas ilegíveis). Não gerar em formato horizontal ou quadrado. ZERO texto, letras, números, códigos no satélite, logotipos, placas, HUD ou bordas.
```

---

### `X65` — Planejamento Estratégico de Base (*Strategic Base Planning*) *(já pronta — `imgs/banner/X65.webp`)*
*Furry: Sim (1) · Tag: Espaço (`tag-space`), Construção (`tag-building`), Cidade (`tag-city`) · Expansão: Promo + Prelúdio + Colônias · Anexar `002.webp`: recomendado (referência só de traço/pintura; manter formato VERTICAL 3:4) · Novo arquivo: `imgs/banner/X65.webp`*

> **Efeito:** `~~ tile-city g-colony` / `-3 rec-megacredit` (*Paga 3 M₡. Coloca 1 Cidade. Coloca 1 colônia.*) · **Contexto:** *Com tantos mundos para desenvolver, bons planejadores urbanos estão em falta.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mesmo que haja uma imagem horizontal anexada como referência de estilo, gere o resultado obrigatoriamente em retrato vertical 3:4 e mantenha o planejador e os dois hologramas fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded (mesmo traço e acabamento da referência 002.webp, se anexada): contornos de tinta azul-escura (#0d1626) grossos, firmes e limpos; pintura em blocos de cor vibrantes com 2 a 3 degraus duros de sombra (cel-shading nítido); brilhos especulares brancos recortados. Formas claras de planejamento urbano-espacial pensadas para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio-curto vertical (lente 45 mm, altura do peito) em uma sala de arquitetura e logística espacial. O planejador castor ocupa o lado esquerdo-inferior (~68% da altura, cortado na cintura), enquanto à direita sobe uma projeção holográfica dupla conectando uma cidade-domo embaixo a uma colônia orbital acima.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- PERSONAGEM PRINCIPAL (x = 10% a 60%, y = 26% a 100%): um único planejador urbano castor antropomórfico, visto em três-quartos inclinado com atenção para a projeção à direita. Pelagem castanho-chocolate rica (#6e4226) com bochechas bege-claro (#e6ceb3), orelhas curtas redondas, olhos castanho-âmbar concentrados e boca fechada (apenas pontinha discreta dos dentes superiores aparecendo, sem exagero cômico). Veste camisa técnica azul-petróleo (#1e5c6e) sob colete utilitário cinza-claro (#cfd9e3) com poucos bolsos limpos. Com uma mão erguida à altura do peito, aponta ou ajusta o ponto de ligação do holograma. Cortado na cintura pela borda inferior.
- HOLOGRAMA DUPLO VERTICAL (x = 46% a 92%, y = 14% a 84%): projetado acima de uma mesa técnica escura na base direita, dois modelos wireframe 3D limpos sem texto empilhados em vertical — embaixo (y = 56% a 80%) uma cidade-domo marciana com três torres em azul-ciano brilhante (#45f0ff); no alto (y = 14% a 42%) uma colônia espacial modular em anel e módulos acoplados em ouro luminoso (#ffd24a), ligados entre si por uma linha curva pontilhada limpa.
- FUNDO DA SALA (x = 0% a 100%, y = 0% a 84%): sala panorâmica limpa cinza-azulada (#27364a) com janela vertical alta atrás deixando ver Marte e o céu escuro estrelado acima.

PERSONAGENS E AMBIENTE:
Ambiente INTERNO pressurizado de sala de planejamento — o personagem NÃO usa capacete. Expressão concentrada, metódica e criativa (sem careta). Cortado na cintura, sem pernas e sem cauda chata visível.

ILUMINAÇÃO E PALETA:
Brilho frio ciano vindo do holograma da cidade embaixo e brilho quente dourado vindo do holograma da colônia no alto iluminando o rosto e o colete do castor; luz fria azulada entrando pela janela atrás. Sombras cel-shaded duras em azul-índigo escuro (#111a2b).

ACABAMENTO LIMPO (EVITAR):
Hologramas wireframe, colete e mesa totalmente lisos. NÃO copiar o lobo nem a ponte da nave da imagem de referência. Não gerar em formato horizontal ou quadrado. Não desenhar cauda, plantas baixas com medidas escritas, réguas com números ou notas de texto. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `X78` — Plantas Albedo (*Albedo Plants*) *(já pronta — `imgs/banner/X78.webp`)*
*Furry: Não · Tag: Planta (`tag-plant`) · Expansão: Promo + Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/X78.webp`*

> **Efeito:** `tag-plant : +3 rec-heat` / `+1 prod-plant` / `+1 rec-plant` (*Efeito: Quando jogares tag de Planta, incluindo esta, ganha 3 Calor. Aumenta tua produção de Planta em 1. Ganha 1 Planta.*) · **Contexto:** *Projetadas para absorver calor tanto quanto luz.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha o agrupamento principal de plantas e a base de rocha gelada fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-preta (#140c14) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados na geada e nas folhas. Contraste visual único escuro/calor pensado para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Close-up botânico vertical rente ao solo gelado de Marte (lente macro-média 50 mm). Um agrupamento escultórico de plantas bioengenheiradas escuras preenche o centro e a altura do quadro, absorvendo luz solar intensa e irradiando calor que derrete a geada branca na base.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- FOCO BOTÂNICO CENTRAL (x = 14% a 86%, y = 18% a 84%): buquê robusto e simétrico-orgânico de plantas adaptadas com grandes folhas largas e carnosas voltadas para cima como coletores solares — superfície quase negra em roxo-obsidiana (#26142e) e verde-floresta muito escuro (#112b1f) para absorver máxima luz solar, cortadas por nervuras internas espessas que brilham em laranja-brasa (#ff6f1c) e amarelo-âmbar quente (#ffd04d) conduzindo o calor até o caule.
- BASE INFERIOR (x = 0% a 100%, y = 68% a 100%): solo rochoso marciano vermelho-ferrugem (#8c321c) coberto por placas brancas de geada azulada (#d4f2ff) nos cantos externos, mas derretendo exatamente ao redor das raízes quentes das plantas em poças pequenas de água escura líquida e dois filetes limpos de vapor quente subindo.
- FUNDO E CÉU (y = 0% a 74%): encosta rochosa simples e desfocada ao fundo baixo sob céu marciano alaranjado claro (#f09b5e) com um disco solar brilhante no alto esquerdo enviando dois raios suaves sobre as folhas escuras.

PERSONAGENS E AMBIENTE:
Flora bioengenheirada pura em Marte, estritamente sem personagens, sem jardineiros, sem insetos e sem animais. Foco total nas folhas muito escuras de nervuras quentes brilhando contra a geada fria.

ILUMINAÇÃO E PALETA:
Luz solar quente descendo da esquerda-alto criando brilhos nítidos sobre as folhas escuras e na geada; brilho interno laranja-âmbar saindo das nervuras das folhas contrastando com o branco-azulado gelado das pedras na base. Sombras cel-shaded duras quase pretas (#120b14).

ACABAMENTO LIMPO (EVITAR):
Folhas desenhadas em formas largas e poucas nervuras grossas bem legíveis (nada de centenas de espinhos ou folhinhas minúsculas). Não gerar em formato horizontal ou quadrado. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

### `X80` — Cidade em Expansão (*Boom Town*) *(já pronta — `imgs/banner/X80.webp`)*
*Furry: Não · Tag: Cidade (`tag-city`), Construção (`tag-building`) · Expansão: Promo + Prelúdio · Anexar `002.webp`: NÃO anexar (evita herdar formato horizontal ou personagem) · Novo arquivo: `imgs/banner/X80.webp`*

> **Efeito:** `rec-titanium : -1 rec-megacredit` / `~~ tile-city superscript-g-asterisk` / `+2 prod-titanium` (*Efeito: Teu Titânio vale 1 M₡ a menos. Coloca 1 Cidade em uma área com BÔNUS DE AÇO OU TITÂNIO. Aumenta tua produção de Titânio em 2.*) · **Contexto:** *Correndo para os primeiros depósitos, aceitando o baixo teor.*

```text
OBJETIVO E FORMATO:
Ilustração 2D VERTICAL (RETRATO 3:4 — altura visivelmente maior que a largura), full bleed até as quatro bordas, sem molduras nem margens brancas, para o banner lateral pequeno (~3 cm × 4 cm) de uma carta do jogo Terraforming Mars. Mantenha a mina na base e a cidade na crista fora dos 6% extremos das quatro bordas.

ESTILO VISUAL:
Quadrinhos sci-fi modernos em estilo 2D cel-shaded: contornos de tinta marrom-escura (#1c1218) grossos, firmes e limpos; cores vibrantes chapadas com 2 a 3 degraus duros de sombra (cel-shading nítido) e brilhos especulares brancos recortados nos metais e cúpulas. Composição vertical de fronteira energética pensada para impressão pequena. Sem fotorrealismo, sem renderização 3D/CGI, sem pintura borrada.

ENQUADRAMENTO E CÂMERA:
Plano médio vertical em contra-plongée leve (lente 35 mm) olhando da cava de uma mina recém-aberta em direção à cidade-fronteira que cresce apressada na crista acima. A metade inferior destaca a extração de titânio e aço; a metade superior exibe os domos, torres iluminadas e guindastes montando a cidade contra o céu crepuscular.

COMPOSIÇÃO E ELEMENTOS DA CENA:
- METADE INFERIOR — MINA ABERTA (x = 0% a 100%, y = 54% a 100%): terraços escavados em degraus largos de rocha marciana vermelho-escura (#7a2a1c e #4d1914) rasgados por veios reluzentes de titânio azul-prateado (#70d2ff) e ferro cinza-claro (#9fb2c7), com uma escavadeira de mineração amarela compacta à esquerda e dutos grossos subindo a encosta até a cidade acima.
- METADE SUPERIOR — CIDADE-FRONTEIRA EM EXPANSÃO (x = 10% a 90%, y = 20% a 58%): erguendo-se ao longo da borda da cratera acima da mina, uma cidade vibrante de fronteira — dois domos brancos iluminados por dentro em âmbar-dourado quente (#ffbd42), três torres modulares esguias brancas e cobre, e um grande guindaste amarelo erguendo mais um módulo novo no topo da cidade, com luzes de antenas e faróis acesos.
- CÉU DE FUNDO (y = 0% a 42%): céu marciano limpo ao pôr do sol em degradê dramático de laranja-brasa (#e86e35) sobre a cidade para roxo-índigo (#261e45) no topo.

PERSONAGENS E AMBIENTE:
Cenário urbano-minerador de fronteira em Marte, estritamente sem personagens, sem mineiros, sem transeuntes e sem animais. Foco claro na ligação direta entre os veios de minério embaixo e a cidade em construção acelerada no alto.

ILUMINAÇÃO E PALETA:
Luz rasante laranja-púrpura do pôr do sol marciano nos contornos dos prédios e dos degraus da mina; brilho acolhedor dourado-âmbar das janelas e holofotes da cidade no alto contrastando com o brilho frio azul-prateado dos veios de titânio na base. Sombras cel-shaded duras em roxo-carvão (#1e1224).

ACABAMENTO LIMPO (EVITAR):
Módulos, guindaste e degraus da mina com formas grandes e limpas. Não gerar em formato horizontal ou quadrado. Não desenhar centenas de barracos minúsculos, placas comerciais ou letreiros luminosos escritos. ZERO texto, letras, números, códigos, logotipos, placas, HUD ou bordas.
```

---

## Conversão rápida para WebP `3:4` (`360×480`)

Depois de gerar e salvar as imagens em uma pasta temporária (por exemplo `tmp_banners_preludios\P06.png`, `tmp_banners_preludios\P43.jpg`, `tmp_banners_preludios\X39.webp` etc.), rode no PowerShell dentro da pasta do projeto (sem usar `converter_banners.py`, pois ele recorta para `7:4`):

```powershell
@'
from pathlib import Path
from PIL import Image, ImageOps

origem = Path("tmp_banners_preludios")
destino = Path("imgs/banner")
EXTS = (".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif")

for p in sorted(origem.iterdir()):
    if not p.is_file() or p.suffix.lower() not in (".png", ".jpg", ".jpeg", ".webp"):
        continue
    cid = p.stem
    with Image.open(p) as raw:
        im = ImageOps.exif_transpose(raw).convert("RGB")
    w, h = im.size
    ratio = 3 / 4
    if w / h > ratio + 1e-4:
        cw = int(round(h * ratio))
        im = im.crop(((w - cw) // 2, 0, (w - cw) // 2 + cw, h))
    elif w / h < ratio - 1e-4:
        ch = int(round(w / ratio))
        im = im.crop((0, (h - ch) // 2, w, (h - ch) // 2 + ch))
    out = destino / f"{cid}.webp"
    im.resize((360, 480), Image.Resampling.LANCZOS).save(out, "WEBP", quality=82, method=6)
    for ext in EXTS:
        antigo = destino / f"{cid}{ext}"
        if antigo != out and antigo.is_file():
            antigo.unlink()
    print(f"{out.name}: {out.stat().st_size / 1024:.1f} KB")
'@ | py -; py gerar_cartas.py
```
