// Fatos da Ômega. Troque aqui, não no HTML.
export const omega = {
  nome: 'Ômega Personal Training',
  telefone: '5535997021297',
  endereco: 'R. Pref. José Freire, 151, Boa Esperança - MG, 37170-000',
  // 0 = domingo … 6 = sábado. [abre, fecha]; null = sem horário confirmado.
  // Pelo Google: fecha às 21h e abre às 5h em dia útil. Fim de semana: confirmar.
  horarios: {
    0: null,
    1: [5, 21],
    2: [5, 21],
    3: [5, 21],
    4: [5, 21],
    5: [5, 21],
    6: null,
  },
};

export const whats = (texto = 'Olá! Vim pelo site e quero saber mais sobre a Ômega.') =>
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

export function situacao(agora = new Date()) {
  const { dia, h } = horaLocal(agora);
  const hoje = omega.horarios[dia];
  if (!hoje) return { aberta: null, texto: 'Hoje: horário pelo WhatsApp' };
  if (h >= hoje[0] && h < hoje[1]) return { aberta: true, texto: `Aberta agora · fecha às ${hoje[1]}h` };
  if (h < hoje[0]) return { aberta: false, texto: `Fechada · abre hoje às ${hoje[0]}h` };
  const amanha = omega.horarios[(dia + 1) % 7];
  return { aberta: false, texto: amanha ? `Fechada · abre amanhã às ${amanha[0]}h` : 'Fechada agora' };
}
