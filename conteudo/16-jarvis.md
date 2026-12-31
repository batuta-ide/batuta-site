# Jarvis e voz

![A aba Jarvis e voz da Central](../telas/jarvis.webp)

O Jarvis é o agente que conversa com você enquanto programa. Ele vê o que você acabou de mudar, o terminal e os erros do editor, e age com as mesmas regras de licença dos outros.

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

A resposta em voz alta usa as vozes do próprio sistema.

## Acompanhar o código

Ligado, ele olha os trechos que você mudou quando você para de digitar, no máximo a cada dois minutos, e aponta defeitos em **Problemas**. Vem desligado, porque gasta tokens. Arquivos de senha nunca vão.

## OpenJarvis

O [OpenJarvis](https://github.com/open-jarvis/OpenJarvis) é um projeto aberto de assistente pessoal, separado da Batuta. Se você o usa, ligue com `jarvis serve`: ele aparece como provedor de modelos em Contas e como transcritor.
