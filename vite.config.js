import { defineConfig } from 'vite';
import { fatosHtml } from './src/dados.js';

const fatosNoHtml = {
  name: 'fatos-no-html',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replace(/\{\{(\w+)\}\}/g, (_, chave) => {
        if (!(chave in fatosHtml)) throw new Error(`index.html: marcador {{${chave}}} não existe em src/dados.js`);
        return fatosHtml[chave];
      }),
  },
};

export default defineConfig({ plugins: [fatosNoHtml] });
