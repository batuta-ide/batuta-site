# A ttyai no terminal

Todo terminal novo da Batuta abre a [ttyai](https://ttyai.77-216-203-35.sslip.io), um agente de IA que trabalha por texto. Você escreve o pedido em português, e ela lê os arquivos, roda comandos e mostra cada mudança.

Quando ela fecha, o terminal comum continua na mesma aba. Escreva `ttyai` para voltar.

Enquanto ela fica pronta, uma tela mostra o programa, o motor, os modelos baixados e o projeto, com o tempo de cada um. Qualquer tecla pula. Para desligar, use `batuta.ttyai.carregamento`.

## Na primeira vez

Se a ttyai ainda não está no computador, o terminal pergunta:

| Tecla | O que acontece |
|---|---|
| Enter | instala agora, cerca de 95 MB |
| s | abre o terminal comum desta vez |
| n | abre sempre o terminal comum |

Nada é baixado sem o seu Enter.

## Sem chave de API

Os modelos que você baixou em [Modelos no seu computador](12-modelos-locais.md) aparecem na ttyai sozinhos, sem baixar de novo. Com um deles você conversa e programa sem chave e sem conta.

Se você usa chaves na Batuta, **Levar chaves para a ttyai**, na paleta, mostra a lista e você marca quais ela também pode usar. As contas de Claude, ChatGPT, Gemini e Grok não são copiadas: entre nelas pela própria ttyai.

## Do editor para o terminal

Selecione um trecho e escolha **Mandar este trecho para a ttyai**, na paleta ou no botão direito, em Batuta. O arquivo e as linhas aparecem na caixa dela, e você completa o pedido. Nada é enviado antes do seu Enter.

## Com o Tino

O [Tino](https://tino.77-216-203-35.sslip.io) é a conversa no navegador, com a mesma conta da ttyai. **Abrir o Tino**, na paleta, leva até lá.

## Ajustes

| Ajuste | Faz |
|---|---|
| `batuta.ttyai.abrirNoTerminal` | desligue para o terminal novo abrir o comum |
| `batuta.ttyai.deixarPronta` | deixa a ttyai preparada, para abrir na hora |
| `batuta.ttyai.caminho` | usa outro executável |

Para um terminal comum só desta vez, escolha **Abrir o terminal comum** na paleta, ou a seta ao lado do `+` do terminal.

Os agentes do painel lateral e a ttyai são independentes: cada um tem a própria conversa e pede licença do próprio jeito.
