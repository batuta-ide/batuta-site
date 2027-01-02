# Agentes

![Três agentes lendo o projeto ao mesmo tempo](../telas/equipe.webp)

| Agente | O que faz | Muda arquivos |
|---|---|---|
| Regente | conduz: faz, ou divide a tarefa com os outros | sim |
| Explorador | lê o projeto e explica como algo funciona | não |
| Construtor | escreve código a partir de uma tarefa fechada | sim |
| Revisor | procura defeitos e diz como provar cada um | não |
| Testador | escreve e roda testes | sim |
| Documentador | escreve documentação a partir do código | sim |
| Jarvis | acompanha enquanto você programa e conversa por voz | sim |
| Arquiteto | desenha a solução antes do código | não |
| Depurador | reproduz o defeito, acha a causa e conserta | sim |
| Guardião | procura falhas de segurança e chaves expostas | não |
| Navegador | usa sites e testa o seu no navegador | não |

Quando o Regente divide o trabalho, os outros rodam ao mesmo tempo (até 4, em `batuta.agentes.simultaneos`). Cada um começa do zero, só com a tarefa que recebeu. Dois agentes nunca gravam o mesmo arquivo ao mesmo tempo, e nenhum grava por cima de uma mudança que não leu.

## A janela dos agentes

O botão na barra de título, ou `Ctrl+Alt+A` (`Ctrl+Cmd+A` no Mac), abre uma janela só para eles. O editor continua na outra.

- **À esquerda**, as conversas por dia. Dá para filtrar, buscar, renomear e marcar como concluída.
- **No meio**, a conversa.
- **À direita**, as mudanças, para manter ou desfazer uma a uma, os arquivos e o navegador.
- **Embaixo**, o terminal. O botão de rodar lista os scripts do projeto.

As licenças são as mesmas do editor: o que pede o seu sim lá também pede aqui.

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
| `remember` | guardar um fato do projeto para as próximas conversas |
| `use_skill` | abrir uma [skill](13-skills.md) |
| `aft` | escrever, conferir e rodar código [Aft](15-aft.md) |

## Modos

| Modo | O que o agente pode |
|---|---|
| Agente | ler, mudar arquivos e rodar comandos |
| Planejar | só ler, e entregar um plano |
| Perguntar | só ler, e responder |

## Tela cheia

`Ctrl+Alt+M` (`Ctrl+Cmd+M` no Mac) abre os agentes ocupando o editor inteiro, com a lista de conversas ao lado.

## Comparar modelos

Comando **Batuta: Comparar modelos na mesma tarefa**. Cada modelo trabalha numa cópia separada do projeto. No fim você vê o que cada um mudou e traz só o melhor.

## Cópia separada

Comando **Batuta: Trabalhar numa cópia separada do projeto**. A conversa passa a mexer numa cópia do Git, e a sua pasta fica como está até você mandar trazer. Precisa de um projeto com Git.

## Só terminar quando estiver certo

`/meta npm test` faz o agente continuar até o comando passar, por no máximo doze voltas. Tire a meta pelo aviso acima da caixa de texto.

## Paleta

`Ctrl+Alt+P` (`Ctrl+Cmd+P` no Mac) junta todas as ações, as conversas, os agentes e as automações. Se nada casar com o que você escreveu, o texto vira um pedido ao agente.
