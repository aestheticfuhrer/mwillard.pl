// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync, writeFileSync } from 'node:fs';

const CSS = new URL('./src/styles/site.css', import.meta.url);

// Dev-only: lets the palette panel (src/components/PalettePanel.astro) save colours into site.css.
/** @type {import('vite').Plugin} */
const paletteSaver = {
  name: 'palette-saver',
  configureServer(server) {
    server.middlewares.use('/__palette', (req, res) => {
      let body = '';
      req.on('data', (c) => (body += c));
      req.on('end', () => {
        let css = readFileSync(CSS, 'utf8');
        for (const [name, hex] of Object.entries(JSON.parse(body))) {
          if (!/^[a-z0-9-]+$/.test(name) || !/^#[0-9a-f]{6}$/i.test(String(hex))) continue;
          css = css.replace(new RegExp(`(--${name}:\\s*)#[0-9a-fA-F]{6};`), `$1${hex};`);
        }
        writeFileSync(CSS, css);
        res.end('ok');
      });
    });
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://mwillard.pl',
  redirects: { '/salon': '/', '/seance': '/', '/notatnik': '/resume' },
  vite: { plugins: [paletteSaver] },
});
