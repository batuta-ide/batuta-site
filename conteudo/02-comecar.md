# Primeiros passos

![A conversa nova, com sugestões do que pedir](../telas/vazio.webp)

1. **Abra uma pasta.** Os agentes só enxergam a pasta aberta. A tela inicial já traz os atalhos.
2. **Escolha de onde vem a IA.** Botão **Conectar uma IA**: entre com a conta que você já tem, cole uma chave ou baixe um modelo para o seu computador. Veja [contas e provedores](08-provedores.md) e [modelos no computador](12-modelos-locais.md).
3. **Escreva o que quer** no painel Agentes, à direita. Exemplo: `Conserte o teste que falha em @src/preco.js`.

O agente lê, muda os arquivos e pede licença para rodar comandos. No fim, o quadro acima da caixa mostra os arquivos mudados: **Manter** ou **Desfazer**, um por um ou todos.

## Na caixa de escrever

| Faça | Acontece |
|---|---|
| `@` | cita um arquivo ou uma pasta |
| `@git` | põe as mudanças do Git na conversa |
| `@problemas` | põe os erros que o editor aponta |
| `/` | abre os comandos prontos, os seus e as skills |
| colar uma imagem | vai junto, para modelos que enxergam |
| arrastar um arquivo do Explorador com Shift | anexa o arquivo |
| escrever enquanto ele trabalha | entra na fila e é lido no próximo passo |
| `Esc` | para o agente |

## Voltar atrás

Passe o mouse sobre uma mensagem sua e clique na seta. A conversa e os arquivos voltam ao ponto em que estavam antes dela.

## A Central

`Ctrl+Alt+B` (`Ctrl+Cmd+B` no Mac) abre a Central: contas, modelos, agentes, skills, MCP, GitHub, Aft e o quanto você usou.

## A animação de abertura

Um clique ou uma tecla pula. Para desligar, mude `batuta.animacaoDeAbertura` para `false`. Quem pede menos movimento ao sistema nunca vê.
