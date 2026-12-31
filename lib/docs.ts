import fs from 'node:fs'; import path from 'node:path'; import { marked } from 'marked';
const PASTA = path.join(process.cwd(), 'conteudo');
export const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const id = (s: string) => semAcento(s.replace(/<[^>]+>/g, '')).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const nomes = fs.readdirSync(PASTA).filter(f => /^\d+.*\.md$/.test(f)).sort();
const slug = (f: string) => f.replace(/^\d+-|\.md$/g, '');
export function html(md: string) {
	const partes: { id: string; t: string }[] = [];
	const h = (marked.parse(md.replace(/^# .+\n/, ''), { async: false }) as string)
		.replace(/<h2>(.+?)<\/h2>/g, (_, t) => { partes.push({ id: id(t), t: t.replace(/<[^>]+>/g, '') }); return `<h2 id="${id(t)}"><a href="#${id(t)}">${t}</a></h2>`; })
		.replace(/<table>/g, '<div class="rola" tabindex="0"><table>').replace(/<\/table>/g, '</table></div>')
		.replace(/href="(?:docs\/guia\/)?\d+-([\w-]+)\.md(#[\w-]*)?"/g, (_, s, a = '') => `href="/docs/${s}/${a}"`)
		.replace(/<img src="\.\.\/telas\/([\w-]+)\.webp" alt="([^"]*)">/g, '<img src="/telas-docs/$1.webp" alt="$2" loading="lazy" width="1600" height="1000" style="width:100%;height:auto;border-radius:10px">')
		.replace(/href="https:\/\/batuta\.77-216-203-35\.sslip\.io/g, 'href="')
		.replace(/href="https?:/g, m => `target="_blank" rel="noreferrer" ${m}`);
	return { h, partes };
}
export const DOCS = nomes.map(f => { const md = fs.readFileSync(path.join(PASTA, f), 'utf8'); return { slug: slug(f), titulo: md.match(/^# (.+)/m)![1], md, ...html(md) }; });
export const NOVIDADES = html(fs.readFileSync(path.join(PASTA, 'novidades.md'), 'utf8'));
export const resumo = (md: string) => (md.replace(/^# .+/m, '').split('\n').map(l => l.trim()).find(l => l && !/^[#|`>-]/.test(l)) ?? '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '').slice(0, 150);
