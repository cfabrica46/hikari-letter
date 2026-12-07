import { build } from 'vite';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const outputDirectory = new URL('../portable/', import.meta.url);
const outputFile = new URL('Abrir mi regalo.html', outputDirectory);

// Use the existing bundler, but embed every asset and avoid module loading:
// a classic script works when the recipient opens the HTML via file://.
const result = await build({
  root,
  publicDir: false,
  base: './',
  build: {
    write: false,
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: {
      output: { format: 'iife' },
    },
  },
});
const outputs = (Array.isArray(result) ? result : [result]).flatMap(item => item.output);
const html = outputs.find(item => item.fileName === 'index.html');
const scripts = outputs.filter(item => item.type === 'chunk');
const styles = outputs.filter(item => item.fileName.endsWith('.css'));
const unexpected = outputs.filter(item => item !== html && !scripts.includes(item) && !styles.includes(item));
if (!html || scripts.length !== 1 || unexpected.length) {
  throw new Error(`Recursos sin incorporar: ${unexpected.map(item => item.fileName).join(', ')}`);
}
let content = String(html.source)
  .replace(/<script\b[^>]*\bsrc="[^"]+"[^>]*><\/script>/g, '')
  .replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/g, '');
content = content.replace('</head>', () =>
  `${styles.map(item => `<style>${String(item.source).replace(/<\/style/gi, '<\\/style')}</style>`).join('\n')}\n</head>`);
content = content.replace('</body>', () =>
  `${scripts.map(item => `<script>${item.code.replace(/<\/script/gi, '<\\/script')}</script>`).join('\n')}\n</body>`);
await mkdir(outputDirectory, { recursive: true });
await writeFile(outputFile, content);
console.log(`\nCopia sin conexión: ${fileURLToPath(outputFile)} (${(Buffer.byteLength(content) / 1024).toFixed(0)} KB)`);
