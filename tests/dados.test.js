import { test } from 'node:test';
import assert from 'node:assert/strict';
import { situacao, whats } from '../src/dados.js';

// Horários em Boa Esperança (UTC-3). 2026-12-21 é uma segunda-feira.
const em = (dia, hora) => situacao(new Date(`2026-12-${dia}T${hora}:00-03:00`));

for (const [caso, dia, hora, aberta, texto] of [
  ['antes de abrir', 21, '04:59', false, 'Fechada · abre às 5h'],
  ['na abertura', 21, '05:00', true, 'Aberta agora · até as 11h'],
  ['fim do primeiro turno', 21, '10:59', true, 'Aberta agora · até as 11h'],
  ['no intervalo', 21, '11:00', false, 'Fechada · abre às 13h'],
  ['na reabertura', 21, '13:00', true, 'Aberta agora · até as 20h'],
  ['depois de fechar', 21, '20:00', false, 'Seg a sex · 5h às 11h e 13h às 20h'],
  ['sexta à tarde', 25, '15:00', true, 'Aberta agora · até as 20h'],
  ['sábado, sem horário publicado', 26, '09:00', null, 'Sábado: consulte pelo WhatsApp'],
  ['domingo, sem afirmar nada', 27, '09:00', null, 'Seg a sex · 5h às 11h e 13h às 20h'],
]) {
  test(`situação: ${caso}`, () => assert.deepEqual(em(dia, hora), { aberta, texto }));
}

test('WhatsApp: vai para o número da Ômega com a mensagem intacta', () => {
  const mensagem = 'Olá! Avaliação & planos: 100%?';
  const url = new URL(whats(mensagem));
  assert.equal(url.origin + url.pathname, 'https://api.whatsapp.com/send');
  assert.equal(url.searchParams.get('phone'), '5535997021297');
  assert.equal(url.searchParams.get('text'), mensagem);
});

test('WhatsApp: sem mensagem usa a padrão', () => {
  assert.match(new URL(whats()).searchParams.get('text'), /Academia Ômega/);
});
