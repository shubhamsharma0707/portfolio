import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const { Plain } = await vite.ssrLoadModule('/src/pages/Plain.tsx');
  let hasResume = false;
  try { await access('public/resume.pdf'); hasResume = true; } catch {}
  const html = renderToStaticMarkup(createElement(Plain, { hasResume }));
  const css = await Promise.all(['src/styles/tokens.css', 'src/styles/plain.css'].map(path => readFile(path, 'utf8')));
  await mkdir('public/plain', { recursive: true });
  await writeFile('public/plain/index.html', '<!doctype html>' + html);
  await writeFile('public/plain.css', css.join('\n'));
} finally {
  await vite.close();
}
