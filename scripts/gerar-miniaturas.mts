// Gera as miniaturas (JPG) de src/assets/telas/ a partir dos mocks de src/mocks/, para elas nunca ficarem velhas
// (a imagem aparece sem JavaScript, nos cartões de módulo e na janela "Ver a tela inteira" não: esta usa o HTML).
// Uso (com o site já construído e servido):  node scripts/gerar-miniaturas.mts [nome ...]
//   GEO_BASE=http://127.0.0.1:4811  (padrão)   GEO_PLAYWRIGHT=<pasta do módulo playwright>
import { createRequire } from 'node:module';
import { readdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.GEO_PLAYWRIGHT ?? 'playwright');
const base = process.env.GEO_BASE ?? 'http://127.0.0.1:4811';
const DIM: Record<string, [number, number]> = { 'tablet-hoje': [1080, 740], 'campo-celulares': [640, 660] };
const todos = readdirSync('src/mocks').filter((f) => f.endsWith('.html')).map((f) => f.replace(/\.html$/, '')).filter((n) => !['bussola-chat', 'ao-vivo', 'tour-areas'].includes(n));
const nomes = process.argv.length > 2 ? process.argv.slice(2) : todos;
const b = await chromium.launch();
// o CSS do produto (prumo.css) já vem na página /plataforma/; o fragmento entra no lugar do corpo dela
for (const nome of nomes) {
  const [w, h] = DIM[nome] ?? [1160, 660];
  const fragmento = await (await fetch(`${base}/telas/${nome}.html`)).text();
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' });
  await p.goto(`${base}/plataforma/`, { waitUntil: 'load' });
  await p.evaluate(({ html, w, h }: { html: string; w: number; h: number }) => {
    document.body.className = '';
    document.body.style.cssText = 'margin:0;background:#fff';
    document.body.innerHTML = `<div style="width:${w}px;height:${h}px;overflow:hidden">${html}</div>`;
  }, { html: fragmento, w, h });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  await p.screenshot({ path: `src/assets/telas/${nome}.jpg`, type: 'jpeg', quality: 86, clip: { x: 0, y: 0, width: w, height: h } });
  await p.close();
  console.log('gerado', nome, `${w * 1.5}x${h * 1.5}`);
}
await b.close();
