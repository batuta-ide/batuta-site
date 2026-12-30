// Prepara a versão web para a VPS. node scripts/web.mjs <pasta descompactada do batuta-web> <saída> <endereço das vistas>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import zlib from 'node:zlib'; import { stripTypeScriptTypes } from 'node:module';
const [ent, sai, vistas] = process.argv.slice(2), v = JSON.parse(fs.readFileSync(`${ent}/package.json`)).version, R = `${sai}/r/${v}`;
fs.rmSync(sai, { recursive: true, force: true }); fs.mkdirSync(R, { recursive: true }); fs.cpSync(ent, R, { recursive: true });
// 1. interface em português, na mesma ordem das mensagens em inglês
const pac = JSON.parse(fs.readFileSync(`${R}/extensions/idioma-pt-br/translations/main.i18n.json`)).contents, ing = JSON.parse(fs.readFileSync(`${R}/out/nls.messages.json`)), pt = []; let n = 0;
for (const [m, ks] of JSON.parse(fs.readFileSync(`${R}/out/nls.keys.json`))) { for (const k of ks) { const t = pac[m]?.[k]; if (t) { n++; } pt.push(t || ing[pt.length]); } }
if (pt.length !== ing.length) { throw new Error('a lista de mensagens não casa'); }
fs.writeFileSync(`${R}/out/nls.pt-br.js`, `globalThis._VSCODE_NLS_MESSAGES=${JSON.stringify(pt)};globalThis._VSCODE_NLS_LANGUAGE="pt-br";`);
// 2. vistas (webviews) num endereço só nosso, separado do editor: troca a conferência do nome por uma lista de origens aceitas
const P = `${R}/out/vs/workbench/contrib/webview/browser/pre/index.html`; let h = fs.readFileSync(P, 'utf8'); const antes = h;
h = h.replace("if (hostname === parentOriginHash || hostname.startsWith(parentOriginHash + '.')) {", `if (${JSON.stringify((process.env.ORIGENS || 'https://batuta-editor.77-216-203-35.sslip.io').split(','))}.includes(parentOrigin)) {`);
if (h === antes) { throw new Error('a conferência das vistas mudou de forma'); }
const js = h.match(/<script async type="module">([\s\S]*?)<\/script>/)[1]; h = h.replace(/'sha256-[^']+'/, `'sha256-${crypto.createHash('sha256').update(js).digest('base64')}'`); fs.writeFileSync(P, h);
// 3. tira da barra de baixo o botão do Copilot, que não faz parte da Batuta
const M = `${R}/out/vs/workbench/workbench.web.main.internal.js`, m = fs.readFileSync(M, 'utf8'), m2 = m.replace('update(){if(this.chatEntitlementService.sentiment.hidden)this.entry?.dispose()', 'update(){if(true)this.entry?.dispose()');
if (m2 === m) { throw new Error('o botão do Copilot mudou de forma'); } fs.writeFileSync(M, m2);
// a mesma abertura do aplicativo, tirada do código do editor
const F = [process.env.ABERTURA, 'web/abertura.ts'].find(x => x && fs.existsSync(x)); fs.writeFileSync(`${sai}/abertura.js`, stripTypeScriptTypes(fs.readFileSync(F, 'utf8'), { mode: 'strip' }));
for (const f of ['index.html', 'iniciar.js']) { fs.writeFileSync(`${sai}/${f}`, fs.readFileSync(`web/${f}`, 'utf8').replaceAll('__V__', v).replaceAll('__VISTAS__', vistas)); }
fs.writeFileSync(`${sai}/site.webmanifest`, JSON.stringify({ name: 'Batuta', short_name: 'Batuta', start_url: '/', scope: '/', display: 'standalone', background_color: '#101435', theme_color: '#101435', icons: [{ src: '/marca/icone-512.png', sizes: '512x512', type: 'image/png' }] }));
fs.mkdirSync(`${sai}/marca`); for (const f of ['batuta.svg', 'batuta-quadro.svg', 'apple.png', 'icone-512.png']) { fs.copyFileSync(`public/marca/${f}`, `${sai}/marca/${f}`); }
fs.writeFileSync(`${sai}/robots.txt`, 'User-agent: *\nDisallow: /\n');
for (const f of ['nls.metadata.json', 'nls.keys.json', 'nls.messages.json']) { fs.rmSync(`${R}/out/${f}`); }
// 4. já deixa comprimido, para o servidor não refazer a conta a cada visita
for (const f of fs.readdirSync(R, { recursive: true })) { const p = path.join(R, f); if (/\.(js|css|json|wasm|svg|ttf|html)$/.test(f) && fs.statSync(p).isFile() && fs.statSync(p).size > 900) { fs.writeFileSync(`${p}.gz`, zlib.gzipSync(fs.readFileSync(p), { level: 9 })); } }
console.log(v, `${n} de ${pt.length} textos em português`);
