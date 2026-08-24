/* Bundles the whole app into one offline-openable HTML file with hash routing.
   Uses esbuild (already present via Vite) so the TypeScript i18n dictionaries
   compile properly — the old regex-strip approach cannot handle types. */
import { readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const css = readFileSync('src/styles/global.css', 'utf8');

const result = await build({
  entryPoints: ['src/scripts/preview-app.js'],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: true,
  write: false,
  legalComments: 'none',
  resolveExtensions: ['.ts', '.js']
});

const js = result.outputFiles[0].text;

const html = `<!doctype html>
<html lang="en" data-theme="dark"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Algo Adda — Sorting &amp; Searching, step by step</title>
<script>
(function(){try{var s=localStorage.getItem('algoadda:theme');
document.documentElement.dataset.theme=s||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');}catch(e){}})();
<\/script>
<style>${css}</style>
</head><body>
<div id="root"></div>
<script>${js}<\/script>
</body></html>`;

writeFileSync('preview.html', html);
console.log('preview.html →', (html.length / 1024).toFixed(1) + ' KB');
