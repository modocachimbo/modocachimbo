// Captura una parte de la teoría en PC, tablet horizontal y celular, en claro y oscuro, sin iniciar sesión.
// Uso: node captura.js <repo> <curso> <codigo> <parte desde 0> <salida>   → salida-pc-claro.png, -pc-oscuro, -tab-claro, -cel-claro, -cel-oscuro
const http = require('http'), fs = require('fs'), path = require('path');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); }   // si no está en el repositorio, usa el instalado en el equipo
const { chromium } = pw;
const [repo, curso, codigo, parte = '0', salida = 'captura'] = process.argv.slice(2), raiz = path.resolve(repo);
const TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(raiz + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TIPO[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
srv.listen(0, '127.0.0.1', async () => {
  const base = 'http://127.0.0.1:' + srv.address().port, b = await chromium.launch();
  try {
    await Promise.all([['pc', 1366, 'claro'], ['pc', 1366, 'oscuro'], ['tab', 1180, 'claro'], ['cel', 390, 'claro'], ['cel', 390, 'oscuro']].map(async ([eq, ancho, modo]) => {
      const p = await (await b.newContext({ viewport: { width: ancho, height: 850 } })).newPage();
      p.on('pageerror', e => console.log('ERROR JS (' + eq + ' ' + modo + '): ' + e.message));
      await p.route('**/*', r => /guardia\.js|auth\.js|\/app\.js|sonido|supabase/.test(r.request().url()) ? r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }) : r.continue());
      await p.addInitScript(m => localStorage.setItem('mc-modo-beta', m), modo);
      await p.goto(base + '/teoria.html?curso=' + curso + '&c=' + codigo + '#p/' + parte, { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('.blk', { timeout: 20000 });
      const todo = p.locator('[data-todo]').first(); if (await todo.isVisible().catch(() => false)) await todo.click();   // muestra todos los bloques
      await p.waitForTimeout(3500);   // que terminen las animaciones
      const sobra = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (sobra > 1) console.log('AVISO: se sale ' + sobra + ' px a lo ancho (' + eq + ')');
      await p.screenshot({ path: salida + '-' + eq + '-' + modo + '.png', fullPage: true });
    }));
    console.log('Listo: ' + salida + '-pc-claro.png, -pc-oscuro.png, -tab-claro.png, -cel-claro.png, -cel-oscuro.png');
  } catch (e) { console.log('FALLA: ' + e.message.slice(0, 300)); process.exitCode = 1; }
  await b.close(); srv.close();
});
