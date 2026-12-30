# O que o agente pode fazer sozinho

A configuração `batuta.aprovacao.modo` tem três valores:

| Valor | Editar arquivos | Rodar comandos |
|---|---|---|
| `perguntar` | pergunta | pergunta |
| `editar` (padrão) | faz | pergunta |
| `tudo` | faz | faz |

## Sempre pergunta

Mesmo no modo `tudo`:

- comandos que apagam pastas, pedem administrador, forçam envio no Git, baixam e executam programas ou publicam algo;
- ler arquivos que costumam guardar senhas, como `.env` e chaves privadas, porque o conteúdo iria para o provedor da IA;
- mudar `.git`, `.vscode`, `.batuta`, `.github/workflows` e outros arquivos que decidem o que o editor e o Git executam.

## O projeto não dá permissão a si mesmo

As configurações de aprovação, provedores e servidores MCP globais só valem nas **suas** configurações. O `settings.json` de um projeto baixado não consegue mudá-las. Um servidor MCP pedido pelo projeto só liga depois do seu sim, e pede de novo se o arquivo mudar.

Em pasta não confiável, os agentes não rodam comandos, não ligam MCP e não leem agentes nem regras do projeto.

## Limites que você precisa conhecer

- Comando liberado roda com os seus poderes no computador. Não existe uma caixa isolada: leia antes de permitir.
- A lista de comandos perigosos pega os casos comuns, não todos.
- Um texto dentro de um arquivo ou página pode tentar enganar o modelo. Os agentes são instruídos a não obedecer, mas isso não é garantia.
- **Desfazer** cobre os arquivos que o agente mudou pelas ferramentas, não o que um comando fez.

## Para onde vai o seu código

Do seu computador direto para o provedor que você escolheu. A Batuta não tem conta, não tem servidor no meio e não coleta uso. Com Ollama ou LM Studio, nada sai do computador. As chaves ficam no cofre do sistema.
