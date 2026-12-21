# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pessoas de Boa Esperança - MG e região procurando academia: querem saber o que a Ômega oferece, se está aberta, onde fica e como falar com alguém. A maioria chega pelo celular, muitas vezes vinda do Google ou do Instagram.

Alunos atuais usam o site de forma secundária, para conferir horário, endereço ou contato.

## Product Purpose

Site premium da **Academia Ômega**, com cara de estúdio/academia de primeira linha.

Sucesso significa o visitante abrir uma conversa no WhatsApp: matrícula, planos e valores, aula de spinning, avaliação física e postural. O WhatsApp é o único canal de conversão.

## Positioning (atualizado em 2026-12-14)

A Ômega se apresenta como **academia completa**, não como estúdio de personal.

- **Três pilares no topo:** Musculação, Spinning e Reabilitação.
- **Diferenciais:**
  1. Ambiente climatizado e higienizado (higienização constante das máquinas).
  2. Treino montado de acordo com o objetivo, por professores especializados.
  3. Estrutura completa e moderna: máquinas de musculação e equipamentos de cardio.
- **Manifesto:** "Aqui ninguém treina errado." (frase da parede da recepção).

## Regras de conteúdo

- **Nome:** sempre "Academia Ômega" ou "Ômega". **A palavra "Personal" não aparece em nenhum texto do site** (título, menu, títulos, descrições, alt das fotos). A única exceção é a URL do Instagram (`instagram.com/omegapersonal`), que é o endereço real da conta; o texto visível do link é "Instagram da Ômega".
- **Textos curtos:** títulos de impacto, selos curtos e frases de 1 a 2 linhas no máximo. Nada de parágrafos explicativos. Menos texto, mais hierarquia visual e fotos respirando.
- **Sem preços numéricos (R$)** em lugar nenhum. Valores só pelo WhatsApp.
- **Só fatos confirmados.** O que não foi confirmado aparece como "consulte pelo WhatsApp".

## Operating Context

- Unidade única: R. Pref. José Freire, 151, Boa Esperança - MG.
- WhatsApp (35) 99702-1297. Instagram: instagram.com/omegapersonal.
- **Horário de funcionamento:**
  - Segunda a sexta: 5h às 11h e 13h às 20h.
  - Sábado: consulte pelo WhatsApp.
  - Domingo: não é mencionado no site.
- `src/dados.js` é a fonte única de telefone, endereço, horários e dias do spinning: o build injeta esses valores no `index.html` pelos marcadores `{{...}}` (`vite.config.js`), e o status "Aberta agora / Fechada" usa os mesmos dados.

## Modalidades e serviços

- **Musculação:** o card mostra apenas os horários.
- **Spinning:** terças, quintas e sábados. Botão de WhatsApp "Agende sua aula aqui".
- **Avaliação física e postural:** substitui a antiga área de personal. Chamada "Agende sua avaliação física e postural".
- **Reabilitação:** um dos três pilares; chamada curta para o WhatsApp.
- **Nutrição:** "Desconto especial para alunos Ômega", com a nutricionista parceira @brunavinhasnutricionista.
- **Consultoria:** online ou presencial.

## Planos

Mensal, Trimestral e Anual. Trimestral e Anual levam o selo "Desconto especial". Sem preços: um botão "Consultar planos e valores no WhatsApp" com mensagem pré-preenchida.

## Fotos (em `public/img/`)

- Hero: `hero-academia-omega.jpg`.
- Manifesto: `recepcao-manifesto-omega.png` (versão editada, sem reflexo).
- Musculação: três fotos horizontais na sequência `estrutura-musculacao-01.jpg`, `estrutura-musculacao-meio.jpg`, `estrutura-musculacao-02.jpg`.
- Spinning: `spinning-professor.jpg` (quadrada, corte sem cortar a cabeça) e `spinning-sala-bikes.jpg` (horizontal).
- Unidade: `fachada-academia-omega.jpg` (vertical), ao lado dos horários e do mapa, mostrando a logo circular e o número 151.
- Professores: `equipe-professores.webp` e `professora-acompanhando.webp`.

## Pendências

- Nenhuma no momento. Link de avaliação do Google já no botão "Avaliar no Google": `https://search.google.com/local/writereview?placeid=ChIJyd0azM51tZQRSQQvxudSsHk`

## Brand Commitments

- Logo: `public/logo.png`. Lema: "Performance · Saúde · Qualidade de vida".
- Paleta da própria sala: laranja #f7941d, preto do piso, parede clara.

## Evidence on Hand

- **Não existem**: depoimentos, número de alunos, preços públicos, nomes nem currículos dos professores. Não fabricar nenhum desses.

## Product Principles

1. **Toda página leva ao WhatsApp**, com mensagem pré-preenchida para o contexto.
2. **Só fatos confirmados.**
3. **Pessoas e espaço reais, não banco de imagem.**
4. **Premium sem afastar:** visual de primeira linha, acessível para quem procura uma academia perto de casa.
