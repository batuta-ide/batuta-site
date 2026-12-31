# IA dentro do editor

![Trecho novo marcado no editor, com Manter, Desfazer e Ajustar o pedido](../telas/linha.webp)

## Editar no lugar

Selecione o código, aperte `Ctrl+I` (`Cmd+I` no Mac) e escreva o pedido. O trecho novo aparece marcado:

- `Ctrl+Enter` mantém;
- `Esc` desfaz;
- **Ajustar o pedido** refaz com outro texto.

Sem seleção, a IA escreve no ponto do cursor.

## Completar enquanto digita

Vem desligado, porque cada pausa ao digitar é um pedido que o provedor pode cobrar. Ligue com o comando **Batuta: Ligar ou desligar o completar com IA** e escolha um modelo rápido em `batuta.completar.modelo`. `Tab` aceita.

## Consertar um erro

Na lâmpada de um erro sublinhado, escolha **Consertar com o agente**.

## Mensagem de commit

No painel de Controle do Código-Fonte, o botão de brilho escreve a mensagem a partir do que está preparado, no estilo das últimas mensagens do repositório. Arquivos `.env` e chaves não entram no pedido.

## Terminal

Os comandos dos agentes rodam no terminal integrado, no terminal **Agente da Batuta**, e os que você roda eles conseguem ler: peça "olhe o erro do terminal" ou cite `@terminal`. Chaves conhecidas saem da saída antes de ir para o modelo.

- Quando um comando seu falha, a barra de baixo oferece **Comando falhou: explicar**.
- `Ctrl+I` (`Cmd+I`) dentro do terminal escreve um comando a partir do seu pedido em português. Quem aperta Enter é você.
- Na lista de terminais novos, **Conversa com a Batuta** abre os agentes sem sair do terminal.

Isso depende da integração com o shell, que o editor liga sozinho no zsh, bash, fish e PowerShell. Sem ela, os comandos rodam escondidos e a saída aparece na conversa. Desligue em `batuta.terminal.usar`.

Selecione a saída no terminal, clique com o botão direito e escolha **Pôr na conversa dos agentes**.
