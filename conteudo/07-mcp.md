# Integrações e servidores MCP

![A aba Integrações da Central](../telas/integracoes.webp)

O MCP dá ferramentas novas aos agentes: banco de dados, tarefas, desenho, hospedagem e o que mais existir.

A Central, aba **Integrações**, tem 92 prontas, separadas por assunto, e procura no registro oficial, com milhares. Ao adicionar, a Batuta pede só o que falta e diz onde achar. Quando a integração usa a sua conta, o botão **Entrar** abre a página no navegador.

- **Adicionar a minha**: um endereço `https` ou um comando, com as chaves indo para o cofre do sistema.
- **Trazer de outro editor**: lê os servidores do Cursor, do VS Code, do Windsurf e do Claude deste computador.
- A chave ao lado de cada uma desliga sem apagar.
- Os comandos prontos de um servidor aparecem ao digitar `/servidor:`.

As que rodam no computador precisam do Node (`npx`) ou do uv (`uvx`), e a primeira abertura pode levar uns minutos, porque baixa o programa.

Para escrever à mão, comando **Batuta: Servidores MCP do projeto**. O arquivo é `.batuta/mcp.json`:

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
