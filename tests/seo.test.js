// Confere o HTML que o build gera de verdade, não o index.html com marcadores.
import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const SITE = 'https://omegabe.com.br/';
const raiz = fileURLToPath(new URL('..', import.meta.url));
const publico = (nome) => `${raiz}public/${nome}`;
let html;

before(async () => {
  const { output } = await build({ root: raiz, logLevel: 'error', build: { write: false } });
  html = output.find((a) => a.fileName === 'index.html').source;
});

const meta = (nome) => html.match(new RegExp(`<meta property="${nome}" content="([^"]*)"`))?.[1];
function academia() {
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(json, 'o HTML não tem dados estruturados');
  return JSON.parse(json);
}

test('URL canônica e og:url apontam para o domínio oficial', () => {
  assert.equal(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1], SITE);
  assert.equal(meta('og:url'), SITE);
});

test('verificação do Google Search Console está no <head>', () => {
  const head = html.slice(0, html.indexOf('</head>'));
  assert.match(head, /<meta name="google-site-verification" content="V6bwXqsaAzTEL3yj5jo5r8fIPIBXHb1T4nLhn8wp48I"/);
});

test('imagem de compartilhamento tem endereço completo e existe', () => {
  const imagem = meta('og:image');
  assert.equal(imagem, `${SITE}img/estrutura-musculacao-01.jpg`); // horizontal: a vertical sai cortada no WhatsApp
  assert.ok(existsSync(publico(imagem.slice(SITE.length))));
});

test('dados estruturados: identificação, telefone e endereço', () => {
  const a = academia();
  assert.equal(a['@context'], 'https://schema.org');
  assert.equal(a['@type'], 'ExerciseGym');
  assert.equal(a.name, 'Academia Ômega');
  assert.equal(a.url, SITE);
  assert.equal(a.telephone, '+5535997021297');
  assert.deepEqual(a.address, {
    '@type': 'PostalAddress',
    streetAddress: 'R. Pref. José Freire, 151',
    addressLocality: 'Boa Esperança',
    addressRegion: 'MG',
    postalCode: '37170-000',
    addressCountry: 'BR',
  });
});

test('dados estruturados: só os turnos confirmados, de segunda a sexta', () => {
  const dayOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  assert.deepEqual(academia().openingHoursSpecification, [
    { '@type': 'OpeningHoursSpecification', dayOfWeek, opens: '05:00', closes: '11:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek, opens: '13:00', closes: '20:00' },
  ]);
});

test('dados estruturados: as imagens existem', () => {
  const { image, logo } = academia();
  for (const url of [image, logo]) {
    assert.ok(url.startsWith(SITE));
    assert.ok(existsSync(publico(url.slice(SITE.length))), url);
  }
});

test('nenhum marcador {{...}} sobra no HTML', () => assert.doesNotMatch(html, /\{\{\w+\}\}/));

test('robots.txt libera o site e indica o sitemap', () => {
  assert.ok(existsSync(publico('robots.txt')), 'falta robots.txt');
  const robots = readFileSync(publico('robots.txt'), 'utf8');
  assert.match(robots, /^User-agent: \*$/m);
  assert.doesNotMatch(robots, /^Disallow: \//m);
  assert.ok(robots.includes(`Sitemap: ${SITE}sitemap.xml`));
});

test('sitemap.xml lista só a página inicial', () => {
  assert.ok(existsSync(publico('sitemap.xml')), 'falta sitemap.xml');
  const urls = [...readFileSync(publico('sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(urls, [SITE]);
});

test('fotos da página: todas existem e são WebP', () => {
  const fotos = [...html.matchAll(/(?:src|href)="\/(img\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(fotos.length > 0);
  for (const foto of fotos) {
    assert.match(foto, /\.webp$/);
    assert.ok(existsSync(publico(foto)), foto);
  }
});
