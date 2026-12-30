# Servidores MCP

O MCP dá ferramentas novas aos agentes: banco de dados, navegador, chamados e o que mais existir.

A Central, aba **MCP**, tem dez indicados (navegador, documentação de bibliotecas, GitHub, Linear, Notion, Sentry, Supabase e outros) e procura no registro oficial. Os que têm login abrem a página no navegador.

Para escrever à mão, comando **Batuta: Servidores MCP**, depois **Editar**. O arquivo é `.batuta/mcp.json`:

```jsonc
{
	"servidores": {
		"banco": { "comando": "npx", "args": ["-y", "nome-do-servidor"], "env": { "MODO": "leitura" } },
		"interno": { "url": "https://exemplo.com/mcp", "cabecalhos": { "x-time": "loja" } }
	}
}
```

O formato `mcpServers` de outros editores também é aceito. Servidores para todos os projetos ficam em `batuta.mcp`, nas suas configurações.

Cada ferramenta MCP pede licença antes de rodar. **Sempre permitir** guarda a escolha em `batuta.aprovacao.mcpPermitidos`.

Não escreva senhas em `.batuta/mcp.json`: ele costuma ir para o Git. Nas suas configurações, use `${chave:nome}`: a Batuta pergunta o valor uma vez e guarda no cofre do sistema.
