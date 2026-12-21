// Fatos da Academia Ômega. Troque aqui, não no HTML: o build injeta estes
// valores no index.html (vite.config.js) e o site usa os mesmos no navegador.
export const omega = {
  telefone: '5535997021297',
  endereco: ['R. Pref. José Freire, 151', 'Boa Esperança - MG'],
  // Seg a sex, o mesmo horário: turnos [abre, fecha] em horas.
  semana: { rotulo: 'Seg a sex', dias: [1, 2, 3, 4, 5], turnos: [[5, 11], [13, 20]] },
  // Sábado não tem horário publicado. Domingo: sem atendimento publicado.
  sabado: { rotulo: 'Sábado', dia: 6, texto: 'Consulte pelo WhatsApp' },
  spinningDias: 'Terças, quintas e sábados',
};

const { semana, sabado } = omega;
const turnos = (sep) => semana.turnos.map(([a, f]) => `${a}h às ${f}h`).join(sep);
const horario = `${semana.rotulo} · ${turnos(' e ')}`;
const sabadoFrase = `${sabado.rotulo}: ${sabado.texto[0].toLowerCase()}${sabado.texto.slice(1)}`;

export const whats = (texto = 'Olá! Vim pelo site e quero saber mais sobre a Academia Ômega.') =>
  `https://api.whatsapp.com/send?phone=${omega.telefone}&text=${encodeURIComponent(texto)}`;

// Valores para os {{marcadores}} do index.html.
export const fatosHtml = {
  whatsapp: `https://api.whatsapp.com/send?phone=${omega.telefone}`,
  telefone: omega.telefone.replace(/^55(\d\d)(\d{5})(\d{4})$/, '($1) $2-$3'),
  enderecoLinhas: omega.endereco.join('<br>'),
  enderecoBusca: encodeURIComponent(omega.endereco.join(', ')).replace(/%20/g, '+').replace(/%2C/g, ','),
  semana: semana.rotulo,
  turnos: turnos(' e '),
  turnosLinhas: turnos('<br>'),
  horario,
  sabado: sabado.rotulo,
  sabadoTexto: sabado.texto,
  sabadoFrase,
  spinningDias: omega.spinningDias,
};

// Hora de Boa Esperança, não a do aparelho de quem visita.
function horaLocal(agora) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
    }).formatToParts(agora).map((x) => [x.type, x.value]),
  );
  const dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { dia: dias[p.weekday], h: Number(p.hour) + Number(p.minute) / 60 };
}

export function situacao(agora = new Date()) {
  const { dia, h } = horaLocal(agora);
  if (dia === sabado.dia) return { aberta: null, texto: sabadoFrase };
  if (!semana.dias.includes(dia)) return { aberta: null, texto: horario };
  const agoraTurno = semana.turnos.find(([a, f]) => h >= a && h < f);
  if (agoraTurno) return { aberta: true, texto: `Aberta agora · até as ${agoraTurno[1]}h` };
  const proximo = semana.turnos.find(([a]) => h < a);
  if (proximo) return { aberta: false, texto: `Fechada · abre às ${proximo[0]}h` };
  return { aberta: false, texto: horario };
}
