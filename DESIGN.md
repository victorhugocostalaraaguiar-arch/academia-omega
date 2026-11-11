---
name: Ômega Personal Training
description: A própria sala da academia como sistema visual; parede clara, faixa laranja na altura do espelho, piso de borracha preto e o emblema do leão.
colors:
  laranja: "#f7941d"
  laranja-forte: "#ff9f2e"
  laranja-texto: "#a14e00"
  chao: "#f3f3f1"
  papel: "#ffffff"
  tinta: "#0e0e0e"
  tinta-2: "#1b1b1b"
  tinta-3: "#2a2a2a"
  noite: "#03040e"
  texto: "#121212"
  texto-2: "#55524d"
  texto-claro: "#c9c5bf"
  linha: "#dedbd5"
  whats: "#25d366"
typography:
  display:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.4vw, 5.9rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 68"
  headline:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 5vw, 4.1rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 72"
  title:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(28px, 2.5vw, 36px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 74"
  title-sm:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(24px, 2.2vw, 30px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 78"
  lead:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "clamp(17px, 1.35vw, 20px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  label:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 700
    letterSpacing: "0.005em"
  caption:
    fontFamily: "'Archivo Variable', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
rounded:
  foco: "8px"
  nav: "10px"
  raio: "24px"
  moldura: "32px"
  pilula: "999px"
spacing:
  gutter: "clamp(16px, 4vw, 44px)"
  caixa: "1240px"
  bento-gap: "16px"
  secao: "clamp(80px, 11vw, 140px)"
  tile-padding: "24px 26px 26px"
components:
  botao-laranja:
    backgroundColor: "{colors.laranja}"
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    rounded: "{rounded.pilula}"
    padding: "0 24px 0 28px"
    height: "56px"
  botao-laranja-hover:
    backgroundColor: "{colors.laranja-forte}"
    textColor: "{colors.tinta}"
  botao-tinta:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    typography: "{typography.label}"
    rounded: "{rounded.pilula}"
    padding: "0 24px 0 28px"
    height: "56px"
  botao-p:
    rounded: "{rounded.pilula}"
    padding: "0 20px"
    height: "44px"
  botao-g:
    rounded: "{rounded.pilula}"
    padding: "0 30px 0 34px"
    height: "64px"
  nav-link:
    textColor: "{colors.texto}"
    rounded: "{rounded.nav}"
    padding: "10px 14px"
  status:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.texto}"
    rounded: "{rounded.pilula}"
    padding: "12px 18px 12px 14px"
  tile:
    backgroundColor: "{colors.tinta-2}"
    textColor: "{colors.papel}"
    rounded: "{rounded.raio}"
    padding: "{spacing.tile-padding}"
  tile-laranja:
    backgroundColor: "{colors.laranja}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.raio}"
    padding: "{spacing.tile-padding}"
  seta:
    textColor: "{colors.tinta}"
    rounded: "{rounded.pilula}"
    size: "54px"
  flutuante-bola:
    backgroundColor: "{colors.whats}"
    textColor: "{colors.papel}"
    rounded: "{rounded.pilula}"
    size: "62px"
  flutuante-rotulo:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    rounded: "{rounded.pilula}"
    padding: "11px 16px"
---

# Design System: Ômega Personal Training

## Overview

**Creative North Star: "A Sala da Ômega"**

O sistema visual não foi inventado; foi tirado da sala de musculação da própria academia. A parede clara vira o chão da página, a faixa laranja que corre na altura do espelho vira o único acento, o piso de borracha preto vira as seções escuras, e o emblema do leão é a marca. Quem conhece a academia reconhece a sala; quem não conhece vê um lugar real, não um molde de site de academia.

A página alterna entre parede (claro, acolhedor, onde se lê com calma) e piso (escuro, denso, onde estão as fotos das modalidades). O laranja aparece como campo cheio, faixa ou botão, nunca como enfeite espalhado. Os títulos são estreitos e pesados, mas em caixa normal: falam com quem chega, não gritam. O movimento é físico: botões, cards e a lente das fotos se comportam como molas, com inércia e leve ultrapassagem, e somem quando o usuário pede menos movimento.

Rejeições confirmadas: o molde genérico de academia preto e laranja, com palavras gigantes vazadas (só contorno), anéis de texto girando e cunhas diagonais; texto com degradê; números e estatísticas inventados.

**Key Characteristics:**
- Paleta mapeada a materiais físicos da sala, cada cor com uma fonte e um papel.
- Um laranja só, usado como campo, faixa e ação.
- Archivo variável estreito (wdth 64–78), peso 800, caixa normal, entrelinha apertada.
- Molas geradas por simulação física para todo movimento de resposta; apertar é rápido, soltar é mola.
- Fotos reais da academia como protagonistas; nada de ilustração genérica.

## Colors

Uma sala clara com piso preto e uma única faixa laranja: neutros quentes de parede, pretos de borracha e um laranja de sinalização.

### Primary
- **Laranja da Faixa** (`laranja`): a faixa pintada na parede na altura do espelho e a moldura do espelho na foto da abertura. Usado como campo cheio (bloco de fechamento, card de Nutrição), como a faixa que sai da foto da abertura, como fundo do botão principal, como sublinhado de links fortes, como cor dos títulos dos pilares sobre o fundo noturno e como cor de foco e seleção sobre fundo escuro. Sempre leva texto `tinta` por cima, nunca branco.
- **Laranja Aceso** (`laranja-forte`): só o estado de hover do botão laranja; a faixa "acende" sob o ponteiro.
- **Laranja de Leitura** (`laranja-texto`): a versão do laranja que passa em contraste como texto sobre `chao` ou `papel`. Reservado para qualquer texto laranja em fundo claro; hoje aparece apenas na cor (rgba 161,78,0) das sombras do botão laranja.

### Neutral
- **Parede da Sala** (`chao`): fundo padrão da página, cabeçalho translúcido (rgba 243,243,241,.88 com desfoque), seções de galeria e dúvidas.
- **Papel** (`papel`): a seção Unidade, o menu aberto no celular e a pílula de status. Branco puro é a superfície mais clara, um degrau acima da parede.
- **Piso de Borracha** (`tinta`): seção de modalidades, rodapé, botão escuro, rótulo do botão flutuante e o contorno de foco sobre fundo claro. Também é a cor de todo texto sobre laranja.
- **Borracha Gasta** (`tinta-2`): fundo dos cards do bento sobre o piso.
- **Junta do Piso** (`tinta-3`): filetes divisórios sobre o piso (faixa de valores, linha final do rodapé).
- **Noite da Equipe** (`noite`): o azul quase preto do fundo da foto da equipe; a seção "Aqui ninguém treina sozinho" usa exatamente esse fundo para a foto se fundir à página.
- **Texto** (`texto`): texto corrido sobre fundos claros.
- **Texto Calmo** (`texto-2`): subtítulos, rótulos de dados e respostas das dúvidas sobre fundos claros.
- **Texto sobre o Piso** (`texto-claro`): parágrafos dentro dos cards e da faixa de valores, sobre `tinta`/`tinta-2`.
- **Rejunte** (`linha`): filetes de 1px sobre fundo claro (borda do cabeçalho rolado, linhas de dados, divisórias das dúvidas).
- **Verde do WhatsApp** (`whats`): exclusivo do botão flutuante do WhatsApp. Não é cor da marca.

### Named Rules
**A Regra da Faixa Única.** Existe um laranja. Ele aparece como campo, faixa ou ação; não vira degradê, borda decorativa nem cor de ícone solto. Se uma tela pede um segundo acento, a resposta é foto, não cor.

**A Regra da Tinta sobre Laranja.** Todo texto sobre `laranja` ou `laranja-forte` é `tinta`. Texto laranja só existe sobre fundos escuros (`tinta`, `noite`) ou, sobre fundo claro, como `laranja-texto`.

**A Regra do Fundo da Foto.** Uma seção que recebe uma foto recortada sem moldura usa a cor do fundo da própria foto (como `noite` para a equipe), para a imagem pertencer ao lugar.

## Typography

**Display Font:** Archivo Variable, eixo de largura (com system-ui, sans-serif)
**Body Font:** Archivo Variable (com system-ui, sans-serif)

**Character:** Uma família só, em dois registros. Nos títulos, o eixo `wdth` é fechado (64–78) e o peso vai a 800: a forma estreita e firme da sinalização de academia, sem gritar em maiúsculas. No texto, a mesma Archivo na largura normal, a 17px, calma e legível no celular.

### Hierarchy
- **Display** (800, wdth 68, `clamp(3rem, 6.4vw, 5.9rem)`, entrelinha 0.9, até 11.5ch): só o h1 da abertura. No celular, `clamp(2.7rem, 11.5vw, 4.2rem)`.
- **Headline** (800, wdth 72, `clamp(2.3rem, 5vw, 4.1rem)`, entrelinha 0.95, até 16ch): títulos de seção. O fechamento sobe para `clamp(2.4rem, 5.4vw, 4.6rem)`, até 14ch.
- **Title** (800, wdth 74, `clamp(28px, 2.5vw, 36px)`): nome da modalidade em cada card do bento.
- **Title pequeno** (800, wdth 78, `clamp(24px, 2.2vw, 30px)`): pilares em laranja sobre o fundo noturno. Quanto menor o título, mais largo o eixo.
- **Marca tipográfica** (800, wdth 64, `clamp(34px, 3.4vw, 50px)`, entrelinha 0.92): o nome da parceira no card de Nutrição, usado como imagem quando não há foto. É o registro mais estreito do sistema.
- **Lead** (400, `clamp(17px, 1.35vw, 20px)`, entrelinha 1.5, até 34em): subtítulo da abertura, em `texto-2`.
- **Body** (400, 17px, entrelinha 1.55, números tabulares): texto corrido; linhas limitadas a 30–40em.
- **Label** (700, 16.5px, espaçamento 0.005em): botões. 15px no botão pequeno, 18px no grande.
- **Caption** (600, 13px): rótulos de dados (`dt`) e legenda da marca no cabeçalho.

### Named Rules
**A Regra da Caixa Normal.** Títulos são escritos como frases, em caixa normal, com ponto final quando são frase. Nenhum título tipografado vai em maiúsculas corridas; o peso e a largura estreita já dão a força.

**A Regra do Texto Sólido.** Texto é sempre cor chapada. Nada de degradê, contorno vazado (`-webkit-text-stroke`) ou textura dentro das letras.

**A Regra do Eixo.** Títulos usam sempre `font-variation-settings: 'wdth'` entre 64 e 78, com `text-wrap: balance` e espaçamento negativo (−0.015em a −0.025em). Corpo nunca é estreitado.

## Layout

Coluna central de no máximo 1240px (`caixa`) com respiro lateral fluido (`gutter`). As seções empilham em faixas de cor cheia de ponta a ponta (parede, noite, piso, parede, papel, parede, laranja, piso), com respiro vertical de `clamp(80px, 11vw, 140px)`. Grades em duas colunas assimétricas (`1.08fr / .92fr`, `1.2fr / .8fr`, `1fr / 1.1fr`) em vez de colunas iguais. O cabeçalho é fixo no topo (76px; 64px no celular) e a rolagem por âncora compensa com `scroll-padding-top` de 84px (72px no celular).

**Primeira tela.** O h1 fica à esquerda e a foto alta da aluna à direita (3:4, até 520px de largura), com a pílula de status ao vivo presa na foto. A faixa laranja da parede passa atrás da foto e continua para fora dela, alinhada à moldura laranja do espelho que aparece dentro da imagem: no desktop, `top: 28.1%; height: 1.9%`. No celular a foto vira 1:1 e a faixa se reposiciona para `top: 25.8%; height: 2.5%`, de borda a borda. A abertura ocupa `100svh − 76px` no desktop.

**Pontos de quebra:**
- **1024px (tablet):** o bento passa a duas colunas (`alta larga / alta p / n n`); o card de Nutrição vira faixa larga sem altura mínima; os pilares empilham título e texto.
- **860px (celular):** tudo vira uma coluna. O menu vira botão redondo `tinta` de 48px com painel `papel` flutuante. Na abertura, o texto vem antes da foto, os fatos (horário/endereço) somem (a pílula de status fica na foto), e o botão principal ocupa a largura toda. O bento perde as áreas nomeadas e cada foto ganha proporção fixa (4:3; 4:4.2 na alta; 16:9 na larga). Botões de valores, unidade e fechamento ficam com 100% de largura. A pílula de status sobe para o canto superior esquerdo da foto.
- **560px:** some o subtítulo da marca no cabeçalho; dados viram rótulo sobre valor; a galeria mostra cards de 72vw (88vw o largo); o botão flutuante cai para 58px.

**A Regra da Faixa Contínua.** A faixa laranja atrás da foto da abertura só existe porque continua uma linha laranja que já está na foto. Se a foto mudar, as porcentagens mudam junto; a faixa nunca é colocada solta.

**A Regra do Toque Inteiro.** No celular, toda ação principal ocupa a largura da coluna e tem pelo menos 44px de altura (56px no botão padrão).

## Elevation & Depth

Híbrido: a profundidade principal vem das faixas de cor (parede, piso, noite, laranja); as sombras são suaves, com espalhamento negativo, caindo para baixo como luz de teto, e servem para destacar o que flutua sobre a foto ou sobre a página (botões, pílula de status, menu, botão flutuante). Nada de sombra dura deslocada. O cabeçalho usa vidro (fundo `chao` a 88% com `saturate(1.4) blur(14px)`) e ganha um filete `linha` depois de 8px de rolagem.

### Shadow Vocabulary
- **Brilho do botão laranja** (`box-shadow: 0 10px 24px -14px rgba(161, 78, 0, .7)`; hover `0 16px 30px -14px rgba(161, 78, 0, .75)`): sombra tingida de laranja-texto, nunca cinza, sob o botão laranja.
- **Botão escuro** (`0 10px 24px -14px rgba(0, 0, 0, .6)`; hover `0 16px 30px -14px rgba(0, 0, 0, .65)`).
- **Moldura da abertura** (`0 40px 70px -40px rgba(14, 14, 14, .55)`): a foto principal assenta na parede.
- **Pílula flutuante** (`0 14px 30px -12px rgba(14, 14, 14, .35)`): status ao vivo.
- **Card levantado** (`0 30px 50px -30px rgba(0, 0, 0, .9)`): só no hover do card do bento, sobre o piso.
- **Painel** (`0 24px 50px -20px rgba(14, 14, 14, .45)`): menu aberto no celular.
- **Botão flutuante** (`0 14px 28px -10px rgba(14, 14, 14, .45)`; rótulo `0 12px 24px -12px rgba(14, 14, 14, .5)`).

### Named Rules
**A Regra da Luz de Teto.** Sombras têm deslocamento só vertical e espalhamento negativo; caem para baixo e somem antes da borda. Sombra de cor só sob o laranja, e tingida dele.

## Shapes

Formas de academia de verdade: anilhas e botões redondos, cards de cantos generosos. Ações são pílulas (999px) ou círculos (setas da galeria, menu, botão flutuante, sinal de mais das dúvidas). Superfícies de foto e cards usam `raio` (24px); a foto da abertura, a maior, usa 32px. Links de navegação têm 10px e o contorno de foco 8px. Filetes são sempre 1px; o contorno das setas é 1.5px de `tinta`. Fotos sempre cortadas por `overflow: hidden` no próprio raio, nunca com borda ou passe-partout. A foto da equipe é a exceção: sem moldura, dissolvida no fundo `noite` por máscara vertical (transparente até 28%).

## Components

### Movimento (vale para todos os componentes)

Todo movimento de resposta usa molas geradas por simulação física (massa 1, integradas e amostradas em 41 pontos para `linear()`):

- **`--mola`** (rigidez 260, amortecimento 20, `--t-mola` 700ms): ultrapassa cerca de 8%. Setas dos botões, traço do CTA dos cards, sublinhado do link forte, sinal de mais das dúvidas, barras do menu, bola do botão flutuante, card do bento.
- **`--mola-firme`** (rigidez 420, amortecimento 34, `--t-mola-firme` 470ms): quase sem ultrapassar (cerca de 1%). Soltar dos botões, setas da galeria, botão do menu, painel do menu abrindo, entrada vertical dos elementos da abertura, saída do botão flutuante.
- **`--mola-viva`** (rigidez 180, amortecimento 13, `--t-mola-viva` 1000ms): ultrapassa cerca de 17%. Só para chegadas que merecem ser notadas: a pílula de status e a entrada do botão flutuante.
- **`--ease-out`** (`cubic-bezier(0.23, 1, 0.32, 1)`): opacidade, sombras, revelação de imagem e todo "apertar".

**A Regra Apertar Rápido, Soltar Mola.** No `:active`, o elemento encolhe em 110ms com `--ease-out` (botões `scale(.97)`, card `scale(.985)`, setas, menu e bola do WhatsApp `scale(.92)`). Ao soltar, volta pela transição de mola do estado de repouso. Cor de fundo nunca usa mola (200ms `ease`).

**A Regra do Ponteiro Fino.** Todo hover vive dentro de `@media (hover: hover) and (pointer: fine)`. Toque nunca herda estado de hover preso.

**Movimento reduzido.** Com `prefers-reduced-motion: reduce`: rolagem suave desligada; transições limitadas a opacidade e cores (`transition-property` forçada para opacity, color, background-color, border-color, filter); a lente some e as fotos voltam à cor plena; o botão flutuante aparece e some só por opacidade; as animações de entrada só rodam sob `no-preference`; a galeria rola sem `smooth`.

### Buttons
- **Shape:** pílula (999px), altura mínima 56px; seta desenhada em SVG (traço 2, pontas arredondadas) à direita.
- **Primary (laranja):** fundo `laranja`, texto `tinta`, sombra tingida de laranja. Uma ação principal por bloco.
- **Escuro (tinta):** fundo `tinta`, texto `papel`; usado sobre fundos claros e sobre o bloco laranja do fechamento.
- **Tamanhos:** pequeno (44px, 15px) no cabeçalho; grande (64px, 18px) no fechamento.
- **Hover:** sobe 2px, a seta avança 4px com `--mola`, o fundo acende (`laranja-forte` ou #262626) e a sombra cresce.
- **Focus:** contorno de 3px `tinta` afastado 3px (laranja nas seções escuras).
- **Link forte:** link de texto 700 com sublinhado laranja de 2px afastado 7px; no hover o sublinhado sobe para 4px com `--mola`. É a ação secundária ao lado de um botão.

### Navigation
- **Desktop:** cabeçalho de vidro sobre `chao`, marca (emblema redondo de 46px + "Ômega" em 800 wdth 72 + "Personal Training" em 13px) à esquerda, links 15.5px/600 com fundo `rgba(14,14,14,.06)` no hover, e o botão escuro pequeno "Agendar treino" no fim.
- **Celular (≤860px):** botão circular `tinta` de 48px com duas barras que giram em X com `--mola`. O painel é um cartão `papel` com raio 24px, que abre com `--mola-firme` a partir do canto superior direito e fecha rápido com `--ease-out` em 200ms. Fecha com Esc (devolvendo o foco ao botão), toque fora ou escolha de link. Links de 18px separados por filetes; botão de largura total.

### Status ao vivo
Pílula `papel` presa na foto da abertura, com ponto de 10px: cinza quando fechada, verde com halo quando aberta. O texto vem de `src/dados.js` e atualiza a cada minuto. Entra por último, aos 700ms, com `--mola-viva`.

### Cards / Containers (Bento das modalidades)
Adaptado do componente "Magnified Bento" (0xUrvish, 21st.dev) para JS puro.
- **Grade:** três colunas, áreas `alta larga larga / alta p n`, espaço 16px; colapsa em 1024 e 860 (ver Layout).
- **Card:** fundo `tinta-2`, raio 24px, foto em cima (altura mínima 220px; 420px no alto) e texto embaixo (24px 26px 26px). O título é um link cuja área cobre o card todo; o "CTA" é um rótulo laranja com um traço que cresce de 18px para 30px no hover.
- **Card de Nutrição:** sem foto, campo `laranja` com o nome da parceira como marca tipográfica estreita (wdth 64) no lugar da imagem, texto `tinta`.
- **Hover:** o card sobe 6px com `--mola` e ganha a sombra de card levantado.
- **Lente (assinatura):** com ponteiro fino, a foto base fica em tons de cinza (`grayscale(.85) brightness(.66)` sob o ponteiro; `grayscale(.35) brightness(.86)` em repouso) e uma segunda cópia colorida, ampliada 1.14×, é revelada por um `clip-path: circle()` que segue o cursor. Posição e raio são integrados quadro a quadro em JS por uma mola real (RIGIDEZ 210, AMORTECIMENTO 21, RAIO 96px, passo limitado a 1/30s); a lente nasce no ponto onde o cursor entra, tem inércia, pode ser interrompida no meio sem salto e encolhe a zero ao sair. Desligada em toque e sob movimento reduzido.

### Galeria
Trilho horizontal com rolagem por encaixe, alinhado à coluna central mas sangrando até a borda; cards 3:4 (`clamp(230px, 23vw, 310px)`) e um largo 4:3, raio 24px, sem barra de rolagem. Setas circulares de 54px com contorno `tinta`; no hover enchem de `tinta` com seta laranja.

### Dúvidas (acordeão)
`details` nativos separados por filetes `linha`, pergunta 19px/650. O sinal de mais é desenhado (dois traços laranja num círculo `tinta` de 38px) e gira 135° com `--mola` ao abrir; a resposta abre em altura com `--ease-out` em 320ms.

### Abertura (entrada)
Adaptada do componente "Hero Section" (moumensoliman, 21st.dev) para CSS e JS puros: só a sequência de entrada sobreviveu. Título, subtítulo, ações e fatos sobem 20px em cascata (70ms entre cada um, começando em 80ms) com `--mola-firme` no movimento e 500ms `--ease-out` na opacidade. A foto se revela de baixo para cima por `clip-path` (1100ms) enquanto a imagem assenta de `scale(1.12)` (1400ms). O texto em degradê e as estatísticas falsas do original foram retirados.

### Botão flutuante do WhatsApp
Bola `whats` de 62px (58px abaixo de 560px) no canto inferior direito, respeitando a área segura (`max(16px, env(safe-area-inset-*))`). Um IntersectionObserver (limite 0.12) o mantém escondido enquanto a abertura ou o fechamento/rodapé estão visíveis, porque ali já existe um botão de WhatsApp; escondido, ele sai do foco por teclado (`tabIndex -1`). Entra com `--mola-viva` (de `translateY(18px) scale(.9)`) e sai com `--mola-firme`. No hover, a bola cresce e gira (`scale(1.06) rotate(-8deg)`) e o rótulo "Fale com a gente" (pílula `tinta`, fora do fluxo, à esquerda) se revela por `clip-path` da direita para a esquerda com `--mola-firme`; o mesmo vale para foco por teclado.

## Do's and Don'ts

### Do:
- **Do** mapear qualquer cor nova a um material da sala antes de usar; se não houver fonte física, ela não entra.
- **Do** usar `tinta` em todo texto sobre `laranja`, e `laranja-texto` (nunca `laranja`) para texto laranja sobre fundo claro.
- **Do** escrever títulos em caixa normal, Archivo 800 com `wdth` entre 64 e 78, `text-wrap: balance`.
- **Do** usar `--mola-firme` ao soltar e reposicionar, `--mola` em detalhes de resposta e `--mola-viva` só em chegadas importantes; apertar sempre em 110ms `--ease-out`.
- **Do** colocar todo hover sob `(hover: hover) and (pointer: fine)` e dar ao movimento reduzido uma versão só de opacidade e cor.
- **Do** usar fotos reais da academia, cortadas no raio do card, com `object-position` ajustado por foto.
- **Do** deixar as ações principais com largura total no celular e altura mínima de 44px.

### Don't:
- **Don't** usar o molde genérico de academia preto e laranja: palavras gigantes vazadas, anéis de texto girando, cunhas diagonais.
- **Don't** colocar degradê, contorno vazado ou textura dentro de texto.
- **Don't** escrever títulos tipografados em maiúsculas corridas.
- **Don't** inventar números, estatísticas, depoimentos ou selos para preencher espaço.
- **Don't** pôr rótulos-sobrancelha (kickers) acima dos títulos; o título fala sozinho.
- **Don't** usar o verde do WhatsApp fora do botão flutuante, nem um segundo acento além do laranja.
- **Don't** usar sombras duras deslocadas ou sombras cinza sob o botão laranja.
- **Don't** animar cor de fundo com mola nem deixar hover ativo em telas de toque.
