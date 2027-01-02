# Jarvis e voz

![A tela do Jarvis no meio da janela](../telas/jarvis.webp)

O Jarvis é o agente que conversa com você enquanto programa. Ele vê o que você acabou de mudar, o terminal e os erros do editor, e age com as mesmas regras de licença dos outros.

## A tela do Jarvis

O ícone que se mexe no canto de cima, ao lado de **Agentes**, abre o Jarvis no meio da janela. A nuvem de pontos fica branca quando ele espera e dourada quando trabalha ou responde, e acompanha o volume da sua voz.

- Escreva no campo de baixo ou use **Falar**.
- À esquerda ficam os pedidos prontos: como está o projeto, revisar o que mudou, rodar os testes, explicar o arquivo aberto, preparar o commit e explicar a última falha do terminal.
- À direita, o ramo, as mudanças, os problemas e os agentes trabalhando agora, e os ajustes de voz.
- Quando uma ação precisa do seu sim, **Permitir** e **Não permitir** aparecem ali mesmo. Na conversa por voz, responda "pode" ou "não".
- O que falta configurar aparece com o botão que resolve.
- `Esc` fecha. A voz para, e o que o agente já começou continua no painel.

## O que ele faz na Batuta

Peça falando ou escrevendo: abrir uma tela, trocar o tema, mudar um ajuste, rodar um comando ou usar o navegador. Funciona também sem pasta aberta, e quando a IA é a sua conta do Claude, do ChatGPT, do Gemini ou do Grok. Agir no computador, fora da Batuta, vem desligado: a chave está na própria tela.

## Falar

- **Conversar**: `Ctrl+Alt+J` (`Ctrl+Cmd+J` no Mac) ou o botão de onda na caixa de texto. Fale; quando você para, ele responde e volta a ouvir. O mesmo botão encerra.
- **Ditar**: `Ctrl+Alt+V` (`Ctrl+Cmd+V`) ou o microfone. A fala vira texto na caixa, e você envia.

O microfone só abre quando você pede. O som fica na memória e é descartado depois de transcrito.

## Quem transforma a fala em texto

Escolha na Central, aba **Jarvis e voz**:

| Opção | Para onde vai a sua voz |
|---|---|
| Whisper neste computador | não sai daqui. Instale com `brew install whisper-cpp` e baixe o modelo de 190 MB pela Central |
| Groq, OpenAI ou Mistral | para o provedor, com a chave que você já guardou |
| OpenJarvis | para o seu servidor local, em `localhost:8000` |

A resposta em voz alta usa as vozes do próprio sistema, ou uma do **Fish Audio**. O catálogo abre na Central, com amostra de cada voz. Precisa da sua chave, e o texto da resposta vai para eles. Com a mesma chave, a transcrição também pode ser feita lá.

## Acompanhar o código

Ligado, ele olha os trechos que você mudou quando você para de digitar, no máximo a cada dois minutos, e aponta defeitos em **Problemas**. Vem desligado, porque gasta tokens. Arquivos de senha nunca vão.

## OpenJarvis

O [OpenJarvis](https://github.com/open-jarvis/OpenJarvis) é um projeto aberto de assistente pessoal, separado da Batuta. Se você o usa, ligue com `jarvis serve`: ele aparece como provedor de modelos em Contas e como transcritor.
