import '@fontsource-variable/archivo/wdth.css';
import './style.css';
import { whats, situacao } from './dados.js';

// decidido no <head> do index.html (respeita o sistema; ?movimento=1 força)
const reduzido = document.documentElement.classList.contains('reduzido');
const temPonteiro = matchMedia('(hover: hover) and (pointer: fine)').matches;

// links de WhatsApp: data-whats="mensagem" (ou vazio para a mensagem padrão).
// O href do HTML já abre a conversa sem JS; aqui só entra a mensagem pronta.
for (const a of document.querySelectorAll('[data-whats]')) {
  a.href = whats(a.dataset.whats || undefined);
  a.target = '_blank';
  a.rel = 'noopener';
}

// status ao vivo na foto da abertura (hora de Boa Esperança)
const elStatus = document.querySelector('[data-status]');
const textoSit = document.querySelector('[data-situacao]');
function atualizaSituacao() {
  const s = situacao();
  textoSit.textContent = s.texto;
  elStatus.classList.toggle('status--aberta', s.aberta === true);
}
atualizaSituacao();
setInterval(atualizaSituacao, 60_000);

// menu do celular: fecha com Esc, com toque fora ou ao escolher um link
const botaoMenu = document.querySelector('[data-menu]');
const menu = document.getElementById('menu');
const menuAberto = () => botaoMenu.getAttribute('aria-expanded') === 'true';
function abreMenu(abrir) {
  botaoMenu.setAttribute('aria-expanded', String(abrir));
  botaoMenu.querySelector('.so-leitor').textContent = abrir ? 'Fechar menu' : 'Abrir menu';
  menu.classList.toggle('cab__nav--aberto', abrir);
}
botaoMenu.addEventListener('click', () => abreMenu(!menuAberto()));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abreMenu(false); });
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuAberto()) { abreMenu(false); botaoMenu.focus(); }
});
addEventListener('pointerdown', (e) => {
  if (menuAberto() && !menu.contains(e.target) && !botaoMenu.contains(e.target)) abreMenu(false);
});

// galeria: setas rolam uma foto por vez
const trilho = document.querySelector('[data-trilho]');
for (const b of document.querySelectorAll('[data-galeria]')) {
  b.addEventListener('click', () => {
    const passo = trilho.querySelector('li:nth-child(2)').getBoundingClientRect().width + 14;
    trilho.scrollBy({ left: passo * Number(b.dataset.galeria), behavior: reduzido ? 'auto' : 'smooth' });
  });
}

// borda no cabeçalho depois de rolar
const cab = document.querySelector('[data-cab]');
const marcaRolagem = () => cab.classList.toggle('cab--rolou', scrollY > 8);
addEventListener('scroll', marcaRolagem, { passive: true });
marcaRolagem();

// botão flutuante: aparece depois da abertura, some no fecho (que já tem o botão)
const flutuante = document.querySelector('[data-flutuante]');
const visiveis = new Map();
const obsFlutuante = new IntersectionObserver((entradas) => {
  for (const e of entradas) visiveis.set(e.target, e.isIntersecting);
  const naAbertura = visiveis.get(document.querySelector('.abre'));
  const noFim = visiveis.get(document.querySelector('.fecho')) || visiveis.get(document.querySelector('.rodape'));
  const mostra = !naAbertura && !noFim;
  flutuante.classList.toggle('flutuante--visivel', mostra);
  flutuante.tabIndex = mostra ? 0 : -1;
}, { threshold: 0.12 });
for (const s of ['.abre', '.fecho', '.rodape']) obsFlutuante.observe(document.querySelector(s));

// ano no rodapé
document.querySelector('[data-ano]').textContent = new Date().getFullYear();

/* Lente das modalidades (adaptada do "Magnified Bento" do 21st.dev).
   A lupa segue o cursor com uma mola de verdade: posição e raio são
   integrados quadro a quadro, então ela tem inércia e pode ser
   interrompida no meio do caminho sem saltar. */
if (temPonteiro && !reduzido) {
  const RIGIDEZ = 210;
  const AMORTECIMENTO = 21;
  const RAIO = 96;

  for (const tile of document.querySelectorAll('[data-lente]')) {
    const foto = tile.querySelector('.tile__foto');
    const lupa = tile.querySelector('.tile__lupa');
    const m = { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, ax: 0, ay: 0, ar: 0 };
    let rodando = false;
    let ultimo = 0;

    const passo = (agora) => {
      const dt = Math.min((agora - ultimo) / 1000, 1 / 30);
      ultimo = agora;
      for (const [p, v, alvo] of [['x', 'vx', 'ax'], ['y', 'vy', 'ay'], ['r', 'vr', 'ar']]) {
        const forca = -RIGIDEZ * (m[p] - m[alvo]) - AMORTECIMENTO * m[v];
        m[v] += forca * dt;
        m[p] += m[v] * dt;
      }
      lupa.style.setProperty('--x', `${m.x}px`);
      lupa.style.setProperty('--y', `${m.y}px`);
      lupa.style.setProperty('--r', `${Math.max(0, m.r)}px`);
      const parado = Math.abs(m.x - m.ax) < 0.3 && Math.abs(m.y - m.ay) < 0.3 && Math.abs(m.r - m.ar) < 0.3
        && Math.abs(m.vx) + Math.abs(m.vy) + Math.abs(m.vr) < 2;
      if (parado) { rodando = false; return; }
      requestAnimationFrame(passo);
    };
    const acorda = () => {
      if (rodando) return;
      rodando = true;
      ultimo = performance.now();
      requestAnimationFrame(passo);
    };

    // o link do card cobre a foto, então quem escuta é o card inteiro
    let dentro = false;
    tile.addEventListener('pointermove', (e) => {
      const caixa = foto.getBoundingClientRect();
      const x = e.clientX - caixa.left;
      const y = e.clientY - caixa.top;
      const agoraDentro = x >= 0 && y >= 0 && x <= caixa.width && y <= caixa.height;
      if (agoraDentro && !dentro && m.r < 1) {
        // nasce no ponto de entrada, sem atravessar a foto
        m.x = x; m.y = y; m.vx = m.vy = 0;
      }
      dentro = agoraDentro;
      m.ax = x; m.ay = y;
      m.ar = dentro ? RAIO : 0;
      acorda();
    });
    tile.addEventListener('pointerleave', () => { dentro = false; m.ar = 0; acorda(); });
  }
}
