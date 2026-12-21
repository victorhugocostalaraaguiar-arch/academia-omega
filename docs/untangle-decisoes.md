# Reorganização (untangle-codebase), 2026-12-21

## Correção

- Fazer de `src/dados.js` a fonte única dos fatos da academia. O build troca os marcadores `{{...}}` do `index.html` pelos valores de `fatosHtml` (plugin em `vite.config.js`), e o navegador usa os mesmos dados. Um marcador sem valor quebra o build em vez de sair em branco.
  - `index.html` repetia o telefone 14 vezes (11 links e 3 textos), embora `dados.js` dissesse "Troque aqui, não no HTML".
  - O horário estava escrito à mão em 6 lugares do HTML, além de `dados.js`, e cada dia útil repetia os mesmos turnos.
  - O endereço aparecia 4 vezes no HTML (2 em texto, 2 nos links do Maps). `omega.endereco` e `omega.nome` não eram usados.
  - Os dias do spinning estavam em 2 lugares.
  - `situacao()` tinha um `if (dia === 6)` solto. Agora o sábado é um dado (`omega.sabado`).

## Comentários

- Removidos `// ano no rodapé` e `// borda no cabeçalho depois de rolar`, que só repetiam o código.

## Testes

- O projeto não tem testes.

## Verificação

- O `dist/index.html` saiu idêntico ao de antes (fora os hashes dos assets), e o CSS saiu igual byte a byte.
- `situacao()` foi comparada com a versão antiga a cada 5 minutos de uma semana inteira (2016 horários), sem nenhuma diferença. `whats()` também ficou igual.
- `npm run dev` preenche os marcadores.
