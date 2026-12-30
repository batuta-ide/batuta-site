// Lê a versão publicada no GitHub e escreve o que o site e as atualizações usam. node scripts/versao.mjs <versão> [pasta dos .json de atualização]
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [v, sai = 'deploy/versoes'] = process.argv.slice(2), R = 'estevam5s/batuta', S = 'https://batuta.77-216-203-35.sslip.io';
const g = JSON.parse(execFileSync('gh', ['api', `repos/${R}/releases/tags/${v}`], { encoding: 'utf8' })), commit = JSON.parse(execFileSync('gh', ['api', `repos/${R}/commits/${v}`], { encoding: 'utf8' })).sha;
const C = { x64: 'Intel e AMD', arm64: 'ARM', amd64: 'Intel e AMD', x86_64: 'Intel e AMD', aarch64: 'ARM' }, curto = c => /arm64|aarch64/.test(c) ? 'arm64' : 'x64';
// [formato do nome, sistema, tipo, chave do instalar.sh, caminho do aviso de atualização]
const F = [
	[/^Batuta-darwin-(arm64|x64)-.*\.dmg$/, 'mac', 'Imagem de disco (.dmg)'],
	[/^Batuta-darwin-(arm64|x64)-.*\.zip$/, 'mac', 'Aplicativo (.zip)', c => `mac-${c}-zip`, c => `darwin/${c}`],
	[/^BatutaUserSetup-(x64|arm64)-.*\.exe$/, 'windows', 'Instalador, só para você', null, c => `win32/${c}/user`],
	[/^BatutaSetup-(x64|arm64)-.*\.exe$/, 'windows', 'Instalador, para todos', null, c => `win32/${c}/system`],
	[/^Batuta-win32-(x64|arm64)-.*\.zip$/, 'windows', 'Sem instalar (.zip)', null, c => `win32/${c}/archive`],
	[/^batuta_.*_(amd64|arm64)\.deb$/, 'linux', 'Debian e Ubuntu (.deb)', c => `linux-${c}-deb`],
	[/^batuta-.*\.(x86_64|aarch64)\.rpm$/, 'linux', 'Fedora e openSUSE (.rpm)', c => `linux-${c}-rpm`],
	[/^Batuta-.*(x86_64|aarch64)\.AppImage$/, 'linux', 'Qualquer Linux (AppImage)'],
	[/^Batuta-linux-(x64|arm64)-.*\.tar\.gz$/, 'linux', 'Sem instalar (.tar.gz)', c => `linux-${c}-tar`, c => `linux/${c}`],
	[/^batuta-.*-(x86_64)\.pkg\.tar\.zst$/, 'arch', 'Pacote do pacman', () => 'arch-x64'],
];
const arquivos = [], lista = [], fora = []; fs.rmSync(sai, { recursive: true, force: true }); fs.mkdirSync(`${sai}/stable`, { recursive: true });
for (const a of g.assets) {
	const i = F.findIndex(([r]) => r.test(a.name)); if (i < 0) { fora.push(a.name); continue; }
	const [r, sistema, tipo, chave, aviso] = F[i], c = curto(a.name.match(r)[1]), sha = a.digest?.replace('sha256:', ''), cam = `/arquivos/${v}/${a.name}`;
	if (!sha) { throw new Error(`sem SHA-256: ${a.name}`); }
	arquivos.push({ i, nome: a.name, sistema, chip: sistema === 'mac' ? (c === 'arm64' ? 'Apple' : 'Intel') : C[a.name.match(r)[1]], tipo, tamanho: a.size, sha });
	if (chave) { lista.push(`${chave(c)} ${sha} ${cam}`); }
	if (aviso) { const d = `${sai}/stable/${aviso(c)}`; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(`${d}/latest.json`, JSON.stringify({ url: S + cam, name: v, version: commit, productVersion: v, sha256hash: sha, timestamp: Date.parse(g.published_at) })); }
}
arquivos.sort((a, b) => a.i - b.i || (a.chip > b.chip ? 1 : -1)); arquivos.forEach(a => delete a.i);
fs.writeFileSync(`${sai}/atual.txt`, lista.join('\n') + '\n'); fs.writeFileSync(`${sai}/versao.txt`, v + '\n');
fs.writeFileSync('dados/versao.json', JSON.stringify({ versao: v, data: g.published_at.slice(0, 10), base: v.split('.').slice(0, 2).join('.') + '.1', arquivos }, null, 1));
const falta = F.filter(([r]) => !g.assets.some(a => r.test(a.name))).map(x => x[2]);
console.log(v, arquivos.length, 'arquivos no site;', 'fora do site:', fora.join(', ') || 'nenhum', falta.length ? `\nFALTA: ${falta.join(', ')}` : '');
