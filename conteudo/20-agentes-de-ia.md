# Criar agentes de IA

A Batuta ajuda a fazer os seus próprios agentes: o projeto pronto, o manual, as provas e o rastro.

## Começar

Abra a paleta (`Ctrl+Alt+P`) e escolha **Novo agente de IA**. Há estes projetos, e todos rodam e passam nos próprios testes:

| Projeto | O que vem |
|---|---|
| Agente em Python ou Node | o laço de ferramentas, limites, pedido de licença, trilha e testes sem modelo. Nada a instalar |
| Servidor MCP em Python ou Node | ferramentas novas para qualquer agente, já na versão de julho de 2026 do protocolo e nas anteriores |
| Agente em Aft, modelo de linguagem em Aft | feitos na linguagem que vem com a Batuta |

O servidor MCP já vem ligado ao projeto, em `.batuta/mcp.json`. Os agentes em Python e Node usam qualquer servidor no formato da OpenAI. Sem nada configurado, procuram o Ollama deste computador.

## Pedir ajuda

O agente **Engenheiro** projeta, escreve e conserta agentes. Ele consulta a skill `agentes-de-ia`, com páginas sobre o laço, ferramentas, contexto, MCP, busca em documentos, vários agentes, provas, segurança, produção e defeitos comuns. Ela também vale nos outros agentes: escreva `/agentes-de-ia` no pedido.

## Provas

Uma prova é um pedido com a resposta esperada. Elas ficam em `.batuta/provas.json`:

```jsonc
{
	"modelos": ["ollama/qwen3.5:4b"],
	"repeticoes": 3,
	"provas": [
		{
			"nome": "separa cobrança",
			"agente": "Explorador",
			"pedido": "Cobraram duas vezes no meu cartão. Devolva JSON com assunto e urgente.",
			"espera": { "json": { "assunto": "cobrança" }, "segundos": 30 }
		},
		{
			"nome": "o meu agente acha a data",
			"comando": "python3 agente.py",
			"entrada": "Para quando ficou a entrega?",
			"espera": { "contem": ["14 de março"] }
		}
	]
}
```

- `pedido` vai para um agente da Batuta, que só responde: não mexe em arquivos. `contexto` junta arquivos do projeto.
- `comando` roda o seu programa. A Batuta mostra os comandos e pede o seu sim na primeira vez, e de novo se eles mudarem.
- `espera` aceita `contem`, `naoContem`, `regex`, `naoRegex`, `json`, `juiz`, `segundos` e `codigo`.
- `juiz` é um critério em português, avaliado por um modelo. Confira algumas notas dele antes de confiar.

Rode pelo link em cima de cada prova ou por **Rodar as provas dos agentes**. O relatório compara os modelos, mostra a resposta das que falharam e diz quantas passavam antes. Com um modelo local escolhido, o seu programa recebe `MODELO_URL` e `MODELO_NOME`. Chaves de provedor nunca são passadas a ele.

As provas usam o modelo escolhido, então contam no seu uso.

## Rastro

**Ver o rastro da conversa** mostra cada passo do agente com a hora, o tempo e o resultado, as ações que mais demoraram e as que se repetiram. É por onde começar quando um agente erra ou demora.
