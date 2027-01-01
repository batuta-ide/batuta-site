// Traz a documentação, as novidades e o changelog do repositório da Batuta, e gera llms.txt e llms-full.txt.
// REPO=<pasta do repositório da Batuta> (padrão ../repo). Sem a pasta, usa o que já está em conteudo/.
import fs from 'node:fs'; import path from 'node:path';
const R = path.resolve(process.env.REPO || '../repo'), S = 'https://batuta.77-216-203-35.sslip.io', C = 'conteudo';
if (fs.existsSync(`${R}/docs/guia`)) {
	fs.rmSync(C, { recursive: true, force: true }); fs.mkdirSync(C, { recursive: true });
	for (const f of fs.readdirSync(`${R}/docs/guia`).filter(f => /^\d+.*\.md$/.test(f))) { fs.copyFileSync(`${R}/docs/guia/${f}`, `${C}/${f}`); }
	fs.mkdirSync('public/telas-docs', { recursive: true });
	for (const f of fs.readdirSync(`${R}/docs/telas`).filter(f => f.endsWith('.webp'))) { fs.copyFileSync(`${R}/docs/telas/${f}`, `public/telas-docs/${f}`); }
	fs.copyFileSync(`${R}/NOVIDADES.md`, `${C}/novidades.md`);
}
const docs = fs.readdirSync(C).filter(f => /^\d+/.test(f)).sort().map(f => { const t = fs.readFileSync(`${C}/${f}`, 'utf8'); return { slug: f.replace(/^\d+-|\.md$/g, ''), titulo: t.match(/^# (.+)/m)[1], t }; });
const resumo = d => d.t.replace(/^# .+/m, '').split('\n').map(l => l.trim()).find(l => l && !/^[#|`>-]/.test(l))?.replace(/\[([^\]]+)\]\([^)]+\)|[*`]/g, '$1').slice(0, 180) ?? '';
fs.writeFileSync('public/llms.txt', `# Batuta

> Editor de código para macOS, Windows e Linux com uma equipe de agentes de IA. Base: Code - OSS (o código aberto do VS Code). Licença MIT, gratuita, em português do Brasil.

Fatos: doze agentes prontos (Regente, Explorador, Construtor, Revisor, Testador, Documentador, Jarvis, Arquiteto, Depurador, Guardião, Navegador, Engenheiro); vinte e cinco ferramentas mais as do MCP; 28 origens de IA, três delas locais; 92 integrações MCP prontas; conversa por voz; automações em .batuta/automacoes.json; o terminal abre com a ttyai, o agente por texto; projetos prontos de agente e de servidor MCP em Python, Node e Aft; provas em .batuta/provas.json; configurações em JSON; agentes do projeto em .batuta/agentes.json; regras em .batuta/regras.md, AGENTS.md, CLAUDE.md ou .cursorrules. Não há servidor da Batuta entre o computador e o provedor de IA. Não há aplicativo nativo para iOS; há uma versão web sem terminal.

## Documentação

${docs.map(d => `- [${d.titulo}](${S}/docs/${d.slug}/): ${resumo(d)}`).join('\n')}

## Mais

- [Baixar](${S}/baixar/): instaladores com SHA-256
- [Código](https://github.com/estevam5s/batuta)
- [Tudo em um arquivo](${S}/llms-full.txt)
`);
fs.writeFileSync('public/llms-full.txt', docs.map(d => d.t.trim()).join('\n\n---\n\n') + '\n');
console.log(docs.length, 'paginas de documentacao');
