import '@fontsource-variable/archivo/wdth.css';
import './style.css';
import { whats, situacao } from './dados.js';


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
