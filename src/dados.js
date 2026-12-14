// Fatos da Academia Ômega. Troque aqui, não no HTML.
export const omega = {
  nome: 'Academia Ômega',
  telefone: '5535997021297',
  endereco: 'R. Pref. José Freire, 151, Boa Esperança - MG',
  // 1 = segunda … 5 = sexta: turnos [abre, fecha] em horas.
  // Sábado (6): horário pelo WhatsApp. Domingo (0): sem atendimento publicado.
  horarios: {
    1: [[5, 11], [13, 20]],
    2: [[5, 11], [13, 20]],
    3: [[5, 11], [13, 20]],
    4: [[5, 11], [13, 20]],
    5: [[5, 11], [13, 20]],
  },
};

export const whats = (texto = 'Olá! Vim pelo site e quero saber mais sobre a Academia Ômega.') =>
  `https://api.whatsapp.com/send?phone=${omega.telefone}&text=${encodeURIComponent(texto)}`;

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

const PADRAO = 'Seg a sex · 5h às 11h e 13h às 20h';

export function situacao(agora = new Date()) {
  const { dia, h } = horaLocal(agora);
  if (dia === 6) return { aberta: null, texto: 'Sábado: consulte pelo WhatsApp' };
  const turnos = omega.horarios[dia];
  if (!turnos) return { aberta: null, texto: PADRAO };
  const agoraTurno = turnos.find(([a, f]) => h >= a && h < f);
  if (agoraTurno) return { aberta: true, texto: `Aberta agora · até as ${agoraTurno[1]}h` };
  const proximo = turnos.find(([a]) => h < a);
  if (proximo) return { aberta: false, texto: `Fechada · abre às ${proximo[0]}h` };
  return { aberta: false, texto: PADRAO };
}
