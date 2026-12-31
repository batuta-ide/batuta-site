# Automações

![Modelos de automação prontos](../telas/automacoes.webp)

Trabalho que roda sozinho enquanto o projeto está aberto. Crie pela Central, aba **Automações**, a partir de um modelo ou descrevendo em português: "todo dia às 18h, rode os testes e me avise no Telegram se falhar".

Elas ficam em `.batuta/automacoes.json`, com ajuda enquanto você digita:

```jsonc
{
	"automacoes": [
		{
			"nome": "Testes ao salvar",
			"quando": { "tipo": "salvar", "arquivos": "src/**/*.ts" },
			"passos": [
				{ "comando": "npm test" },
				{ "pedir": "Os testes falharam. Ache a causa e conserte.\n{{saida}}", "se": "falhou" },
				{ "avisar": "Terminei: {{resposta}}", "canal": "telegram", "se": "sempre" }
			],
			"copia": true
		}
	]
}
```

| Quando (`tipo`) | Campo |
|---|---|
| `horario` | `hora`: `"seg a sex 09:00"`. Com `seAtrasar`, roda ao abrir se perdeu a hora |
| `intervalo` | `cada`: `"30 min"` |
| `salvar`, `criar` | `arquivos`: `"**/*.py"` |
| `commit`, `ramo`, `falha`, `problemas`, `abrir`, `manual` | nenhum |

Os passos são `comando`, `pedir`, `avisar`, `abrir`, `navegar`, `chamar` (um POST num endereço) e `esperar`. Cada um pode ter `se`: `passou` (o padrão), `falhou` ou `sempre`. Com `copia`, o agente trabalha numa cópia separada do projeto.

Textos aceitam `{{saida}}`, `{{resposta}}`, `{{arquivo}}`, `{{comando}}`, `{{codigo}}`, `{{data}}` e `{{hora}}`. Dentro de um comando, o valor entra como um argumento só. Por isso ele não pode ficar dentro de `sh -c`, `eval`, `$( )` nem `<<`.

Para avisar no Telegram, Discord, Slack ou num endereço seu, configure o canal na mesma aba. O token fica no cofre.

Com o editor fechado, nada roda.
