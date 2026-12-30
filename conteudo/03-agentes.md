# Agentes

| Agente | O que faz | Muda arquivos |
|---|---|---|
| Regente | conduz: faz, ou divide a tarefa com os outros | sim |
| Explorador | lê o projeto e explica como algo funciona | não |
| Construtor | escreve código a partir de uma tarefa fechada | sim |
| Revisor | procura defeitos e diz como provar cada um | não |
| Testador | escreve e roda testes | sim |
| Documentador | escreve documentação a partir do código | sim |

Quando o Regente divide o trabalho, os outros rodam ao mesmo tempo (até 4, em `batuta.agentes.simultaneos`). Cada um começa do zero, só com a tarefa que recebeu. Dois agentes nunca gravam o mesmo arquivo ao mesmo tempo, e nenhum grava por cima de uma mudança que não leu.

## Crie os seus

Comando **Batuta: Agentes do projeto**. Ele abre `.batuta/agentes.json`, com ajuda enquanto você digita:

```jsonc
{
	"agentes": [
		{
			"nome": "Tradutor",
			"cor": "#3DD68C",
			"descricao": "Traduz os textos da interface e confere se nada ficou de fora.",
			"instrucoes": "Traduza só os textos que a pessoa vê. Não mude chaves nem nomes de variáveis.",
			"ferramentas": ["list_files", "read_file", "search", "edit_file"],
			"modelo": "anthropic/claude-haiku-5-5"
		}
	]
}
```

- `descricao` é o que o Regente lê para decidir quem chamar.
- Sem `ferramentas`, o agente pode usar todas. Com a lista, só aquelas.
- Um nome igual ao de um agente pronto muda aquele agente.

## Ferramentas

| Nome | O que faz |
|---|---|
| `list_files`, `read_file`, `search` | olhar o projeto |
| `edit_file`, `write_file`, `delete_file` | mudar arquivos |
| `run_command` | rodar um comando no terminal do sistema |
| `diagnostics` | ver os erros que o editor aponta |
| `git_diff` | ver o que mudou no Git |
| `fetch_url` | abrir uma página |
| `update_plan`, `ask_user` | mostrar o plano e perguntar |
| `delegate` | chamar outros agentes |

## Modos

| Modo | O que o agente pode |
|---|---|
| Agente | ler, mudar arquivos e rodar comandos |
| Planejar | só ler, e entregar um plano |
| Perguntar | só ler, e responder |
