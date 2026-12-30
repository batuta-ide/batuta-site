# Primeiros passos

1. **Abra uma pasta.** Os agentes só enxergam a pasta aberta.
2. **Escolha de onde vem a IA.** Comando **Batuta: Provedores e chaves**. Cole a chave de um provedor, ou use o Ollama ou o LM Studio, que rodam no seu computador e não pedem chave.
3. **Escreva o que quer** no painel Agentes, à direita. Exemplo: `Conserte o teste que falha em @src/preco.js`.

O agente lê, muda os arquivos e pede licença para rodar comandos. No fim, o quadro acima da caixa mostra os arquivos mudados: **Manter** ou **Desfazer**, um por um ou todos.

## Na caixa de escrever

| Faça | Acontece |
|---|---|
| `@` | cita um arquivo do projeto |
| `/` | abre os comandos prontos: revisar, testes, explicar, documentar, compactar |
| colar uma imagem | vai junto, para modelos que enxergam |
| arrastar um arquivo do Explorador com Shift | anexa o arquivo |
| escrever enquanto ele trabalha | entra na fila e é lido no próximo passo |
| `Esc` | para o agente |

## Voltar atrás

Passe o mouse sobre uma mensagem sua e clique na seta. A conversa e os arquivos voltam ao ponto em que estavam antes dela.
