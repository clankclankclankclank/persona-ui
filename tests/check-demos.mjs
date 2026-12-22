import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, ws: false, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }
});
try {
  const {catalog} = await server.ssrLoadModule('/src/catalog.ts');
  const wanted = ['scene-transition', 'impact-typography', 'skill-tree', 'radial-inventory',
    'achievement-toast', 'dialogue-engine', 'wanted-poster', 'audio-visualizer', 'sticker-board', 'timeline-scrubber'];
  for (const id of wanted) {
    const entry = catalog.find(item => item.id === id);
    assert.ok(entry?.group, id);
    assert.ok(entry.files.every(file => file.source), id);
    assert.match(renderToStaticMarkup(createElement(entry.Demo)), /p-cut/);
  }
  console.log('Persona demo checks passed');
} finally {
  await server.close();
}
