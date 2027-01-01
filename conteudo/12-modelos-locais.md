# Modelos no seu computador

![Procura de modelos para baixar](../telas/modelos.webp)

Central, aba **Modelos**. Dá para procurar entre os modelos abertos do [Hugging Face](https://huggingface.co) no formato GGUF, que são milhares.

1. Procure pelo nome ou escolha um dos sugeridos.
2. A Batuta mostra as versões de cada um, o tamanho e se cabe na memória do seu computador.
3. **Baixar**. Dá para pausar e continuar depois.
4. Escolha o modelo na conversa. A Batuta liga e desliga o motor sozinha.

O motor é o [llama.cpp](https://github.com/ggml-org/llama.cpp), baixado na primeira vez da página oficial do projeto. Ele atende só o seu computador e pede uma senha que muda a cada vez. Nada sai da máquina.

Os modelos baixados também servem à [ttyai do terminal](19-ttyai.md), sem baixar de novo.

## Qual escolher

| Memória | Tamanho do modelo | O que esperar |
|---|---|---|
| 8 GB | até 4 bilhões | perguntas e trechos curtos |
| 16 GB | de 7 a 14 bilhões | tarefas pequenas com ferramentas |
| 32 GB ou mais | 24 bilhões ou mais | tarefas de vários arquivos |

São ordens de grandeza, não promessas. Modelos pequenos costumam se perder em tarefas longas: para elas, use um modelo da nuvem.

Cada modelo tem a licença do autor. A página dele, que abre pela Central, diz se pode ser usado no trabalho.
