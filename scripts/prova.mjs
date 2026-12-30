// Prova o site montado (out/): fotos, largura no celular, links quebrados e erros. node scripts/prova.mjs [endereço]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright-core');
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', txt: 'text/plain', json: 'application/json', xml: 'application/xml' };
const s = http.createServer((q, r) => { let f = path.join('out', decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) { f += 'index.html'; } const ok = fs.existsSync(f) && fs.statSync(f).isFile(); r.writeHead(ok ? 200 : 404, { 'content-type': T[(ok ? f : 'x.html').split('.').pop()] ?? 'application/octet-stream' }); r.end(fs.readFileSync(ok ? f : 'out/404.html')); }).listen(8199);
const B = process.argv[2] || 'http://localhost:8199', F = process.env.FOTOS || 'fotos'; fs.mkdirSync(F, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu', '--use-angle=metal'] }), ruim = [];
const rotas = [...fs.readFileSync('out/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/[^/]+([^<]*)/g)].map(m => m[1]), links = new Set();
for (const [w, h, n] of [[1440, 900, 'pc'], [375, 812, 'cel']]) {
	const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => ruim.push(`${n} ${p.url()} ${e.message}`)); p.on('console', m => { if (m.type() === 'error' && !/sistemas\.estevamsouza|ERR_|404/.test(m.text())) { ruim.push(`${n} ${p.url()} ${m.text().slice(0, 300)}`); } });
	for (const r of [...rotas, '/nao-existe/']) {
		await p.goto(B + r); await p.waitForTimeout(r === '/' ? 1800 : 150);
		const x = await p.evaluate(() => ({ l: document.documentElement.scrollWidth - innerWidth, a: [...document.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href')), h: document.querySelectorAll('h1').length, i: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src) }));
		if (x.l > 0) { ruim.push(`${n} ${r} passa ${x.l}px da largura`); } if (x.h !== 1) { ruim.push(`${r} tem ${x.h} h1`); } x.i.forEach(i => ruim.push(`${r} imagem ${i}`)); x.a.forEach(a => links.add(a));
		if (r === '/') { const alt = await p.evaluate(() => document.body.scrollHeight); let k = 0; for (let y = 0; y < alt; y += h - 80) { await p.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(1100); await p.screenshot({ path: `${F}/${n}-${String(k++).padStart(2, '0')}.png` }); } }
		else if (/^\/(baixar|agentes|docs|docs\/seguranca|docs\/configuracoes|legal\/privacidade|nao-existe)\/$/.test(r)) { await p.waitForTimeout(500); await p.screenshot({ path: `${F}/${n}${r.replace(/\//g, '-')}.png` }); }
	}
}
for (const l of links) { const [u, a] = l.split('#'); if (/^\/(web|arquivos)\//.test(u)) { continue; } const f = path.join('out', u, u.endsWith('/') ? 'index.html' : ''); if (!fs.existsSync(f)) { ruim.push(`link quebrado ${l}`); } else if (a && !fs.readFileSync(f, 'utf8').includes(`id="${a}"`)) { ruim.push(`ancora sem destino ${l}`); } }
await b.close(); s.close(); console.log(ruim.length ? ruim.join('\n') : `ok: ${rotas.length} rotas, ${links.size} links`); process.exit(0);
