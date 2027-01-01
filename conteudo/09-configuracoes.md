# Configurações

Tudo é JSON. Abra com **Preferências: Abrir as Configurações do Usuário (JSON)** ou pela tela de configurações, procurando por `batuta`. As configurações do VS Code continuam valendo.

## Modelo

| Configuração | Padrão | O que faz |
|---|---|---|
| `batuta.modelo` | vazio | Modelo dos agentes, no formato `provedor/modelo`, por exemplo `anthropic/claude-opus-5-6`, `local/nome-do-modelo` ou `conta/claude-acp`. Vazio usa o que você escolheu na Central. |
| `batuta.esforco` | "padrao" | Quanto o modelo pensa antes de responder. Vale para os modelos Claude. Valores: `padrao`, `low`, `medium`, `high`, `xhigh`, `max`. |
| `batuta.maximoDeSaida` | 0 | Máximo de tokens por resposta. 0 usa o padrão do provedor. |
| `batuta.provedores` | vazio | Outros provedores, compatíveis com a API da OpenAI ou da Anthropic. Um `id` igual ao de um pronto muda aquele. A chave não vai aqui: use o comando **Batuta: Provedores e chaves**. |
| `batuta.idiomaDasRespostas` | vazio | Idioma das respostas, por exemplo `português do Brasil`. Vazio responde no idioma em que você escreve. |

## Aprovação

| Configuração | Padrão | O que faz |
|---|---|---|
| `batuta.aprovacao.modo` | "editar" | O que os agentes fazem sem perguntar. Comandos perigosos (apagar pastas, `sudo`, forçar envio no Git, publicar) e arquivos com segredos **sempre** perguntam. Valores: `perguntar`, `editar`, `tudo`. |
| `batuta.aprovacao.comandosPermitidos` | 11 itens | Comandos que rodam sem perguntar. `npm test` libera também `npm test -- algo`, mas nunca um comando emendado com `&&`, `;` ou `\|`. |
| `batuta.aprovacao.comandosBloqueados` | vazio | Comandos que os agentes nunca rodam. Basta o comando conter o texto. |
| `batuta.aprovacao.sitesPermitidos` | 4 itens | Sites que os agentes abrem sem perguntar. Vale também para os subdomínios. |
| `batuta.aprovacao.mcpPermitidos` | vazio | Ferramentas MCP que rodam sem perguntar, no formato `servidor/ferramenta`. |
| `batuta.aft.documentacao` | true | Em projetos com arquivos `.aft`, liga a documentação da linguagem, só para leitura, em `aft-lang.com.br`. |

## Agentes

| Configuração | Padrão | O que faz |
|---|---|---|
| `batuta.modoInicial` | "agente" | Modo de uma conversa nova. Valores: `agente`, `planejar`, `perguntar`. |
| `batuta.agentes.simultaneos` | 4 | Quantos agentes trabalham ao mesmo tempo quando um divide a tarefa. |
| `batuta.agentes.maximoDePassos` | 80 | Depois de quantos passos o agente para e espera você. |
| `batuta.regras` | vazio | Regras suas, válidas em todos os projetos. As regras de cada projeto ficam em `.batuta/regras.md`; `AGENTS.md`, `CLAUDE.md`, `.cursorrules` e `.cursor/rules` também são lidos. |
| `batuta.contexto.arquivoAberto` | true | Conta ao agente qual arquivo está aberto e onde está o cursor. |
| `batuta.contexto.limite` | 150000 | Quando a conversa passa deste número de tokens, ela é resumida sozinha para caber no modelo. |
| `batuta.conversasGuardadas` | 60 | Quantas conversas guardar por projeto. |
| `batuta.avisos` | true | Avisa quando um agente termina ou espera você fora da tela. |
| `batuta.mcp` | vazio | Servidores MCP de todos os projetos. Os de um projeto ficam em `.batuta/mcp.json`. |

## Editor

| Configuração | Padrão | O que faz |
|---|---|---|
| `batuta.edicao.modelo` | vazio | Modelo da edição em linha. Vazio usa o dos agentes. |
| `batuta.completar.ligado` | false | Sugere código enquanto você digita. Cada pausa faz um pedido ao modelo, que pode ser cobrado. |
| `batuta.completar.modelo` | vazio | Modelo do completar. Prefira um rápido. Vazio usa o dos agentes. |
| `batuta.completar.espera` | 400 | Milissegundos sem digitar antes de pedir uma sugestão. |
| `batuta.completar.linguagensDesligadas` | 2 itens | Linguagens sem sugestão. |
| `batuta.commit.modelo` | vazio | Modelo da mensagem de commit. Vazio usa o dos agentes. |
| `batuta.commit.instrucoes` | vazio | Como você quer as mensagens de commit, por exemplo `Conventional Commits, em português`. |
| `batuta.atalhoDeSelecao` | false | Faz Ctrl+Shift+L (Cmd+Shift+L) pôr a seleção na conversa. Desligado, o atalho continua sendo o do VS Code: selecionar todas as ocorrências. |

## Modelos locais

| Configuração | Padrão | O que faz |
|---|---|---|
| `batuta.locais.pasta` | vazio | Pasta dos modelos baixados. Vazio usa a pasta de dados da Batuta. Vale depois de reiniciar. |
| `batuta.locais.contexto` | 0 | Tamanho da conversa que o modelo enxerga, em tokens. 0 ajusta sozinho à memória livre. |
| `batuta.locais.minutosParado` | 10 | Depois de quantos minutos sem uso o modelo sai da memória. |
| `batuta.locais.simultaneos` | 1 | Quantos modelos podem ficar na memória ao mesmo tempo. |
| `batuta.locais.placaDeVideo` | "automatico" | Como o motor usa a placa de vídeo. Valores: `automatico`, `vulkan`. |
| `batuta.locais.argumentos` | vazio | Argumentos a mais para o `llama-server`. |

## GitHub e skills

| Configuração | Padrão | O que faz |
|---|---|---|
| `batuta.copia.automatica` | false | Guarda uma cópia das configurações no seu repositório privado `batuta-backup`, uma vez por dia. |
| `batuta.copia.conversas` | false | Inclui o texto das conversas na cópia. Ele pode ter partes do seu código. |
| `batuta.skills.deOutrosEditores` | true | Usa também as skills, os comandos e os agentes das pastas `.claude`, `.cursor`, `.agents` e `.codex`. |
| `batuta.ganchos` | vazio | Comandos que rodam sozinhos. Exemplo: `{ "depoisDeEditar": "npx prettier --write {arquivo}", "aoTerminar": "npm test" }` |

## Terminal, navegador e computador

| Configuração | Padrão | O que faz |
|---|---|---|
| `batuta.terminal.usar` | true | Os agentes rodam comandos no terminal integrado, à sua vista. Desligado, rodam escondidos e só a saída aparece na conversa. |
| `batuta.terminal.mostrar` | true | Mostra o terminal quando um agente começa a usar. |
| `batuta.terminal.oferecer` | true | Quando um comando seu falha, oferece a explicação na barra de baixo. |
| `batuta.navegador.ligado` | true | Dá aos agentes um navegador de verdade, separado do seu. Cada site novo pede aprovação. |
| `batuta.navegador.mostrar` | true | Mostra a janela do navegador do agente. Desligado, ele trabalha escondido. |
| `batuta.navegador.programa` | vazio | Caminho do Chrome, Edge, Brave ou Chromium. Vazio procura sozinho. |
| `batuta.computador.ligado` | false | Deixa os agentes abrirem programas, verem a tela, digitarem e clicarem fora do editor. **Toda** ação pede aprovação. |
| `batuta.ttyai.abrirNoTerminal` | true | Todo terminal novo já abre com a ttyai, o agente de IA do terminal. Quando ela fecha, o shell continua na mesma aba. |
| `batuta.ttyai.deixarPronta` | true | Liga o motor da ttyai em segundo plano quando a Batuta abre, para ela aparecer na hora. |
| `batuta.ttyai.caminho` | vazio | Onde está o programa da ttyai. Vazio usa o que o instalador colocou. |

## Jarvis e voz

| Configuração | Padrão | O que faz |
|---|---|---|
| `batuta.jarvis.motor` | "auto" | Quem transforma a sua fala em texto. Valores: `auto`, `local`, `groq`, `openai`, `mistral`, `openjarvis`. |
| `batuta.jarvis.falar` | "curto" | Se o Jarvis lê a resposta em voz alta. Valores: `nao`, `curto`, `tudo`. |
| `batuta.jarvis.palavra` | false | Na conversa por voz, só atende quando você diz o nome dele. O microfone fica aberto até você encerrar. |
| `batuta.jarvis.nome` | "Jarvis" | O nome que ele atende. |
| `batuta.jarvis.voz` | vazio | Nome da voz do sistema, por exemplo `Luciana`. Vazio escolhe a do idioma. |
| `batuta.jarvis.ritmo` | 1.05 | Velocidade da fala. |
| `batuta.jarvis.idioma` | vazio | Idioma da fala, por exemplo `pt-BR`. Vazio usa o do editor. |
| `batuta.jarvis.silencio` | 1.4 | Segundos de silêncio que encerram a gravação. |
| `batuta.jarvis.acompanhar` | false | O Jarvis olha os trechos que você acabou de mudar e aponta defeitos em Problemas. Usa o modelo e gasta tokens. |
| `batuta.jarvis.modelo` | vazio | Modelo que acompanha o código. Prefira um rápido e barato. Vazio usa o dos agentes. |

## Exemplo

```jsonc
{
	"batuta.modelo": "anthropic/claude-opus-5-6",
	"batuta.aprovacao.modo": "editar",
	"batuta.aprovacao.comandosPermitidos": ["npm test", "npm run lint", "git status", "git diff"],
	"batuta.agentes.simultaneos": 4,
	"batuta.completar.ligado": true,
	"batuta.completar.modelo": "anthropic/claude-haiku-5-5"
}
```
