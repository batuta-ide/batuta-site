# Batuta 1.5

Os agentes ganharam uma janela só deles, e o Jarvis passou a agir na Batuta inteira.

- **Janela dos agentes**: o botão na barra de título abre uma janela própria. À esquerda, as conversas por dia, com filtro, busca, renomear e concluir. No meio, a conversa. À direita, as mudanças para manter ou desfazer, os arquivos e o navegador. Embaixo, o terminal. O botão de rodar lista os scripts do projeto. Atalho: `Ctrl+Alt+A`, ou `Ctrl+Cmd+A` no Mac.
- **Jarvis que faz**: ele abre telas, troca o tema, muda ajustes, roda comandos e usa o navegador, também quando a IA é a sua conta do Claude, do ChatGPT, do Gemini ou do Grok. Funciona sem pasta aberta.
- **Licença pela voz**: quando ele precisar do seu sim, responda "pode" ou "não" falando.
- **Tela do Jarvis refeita**: pedidos separados por assunto, cada ação com o seu estado, o que falta configurar com o botão que resolve, e a chave para agir no computador.
- **Vozes do Fish Audio**: o catálogo abre na Central, com amostra de cada voz. Com a sua chave, o Jarvis fala com a voz escolhida e também transcreve por lá.
- **Segurança**: o programa do Claude agora pede licença à Batuta antes de mudar arquivos e rodar comandos. Antes, ele podia agir sem perguntar.
- **Aft 2.8 embutida**: o motor em Rust agora trabalha também dentro de servidor web, painel e bot, e a transação de banco com várias threads foi corrigida.

# Batuta 1.4

A janela ganhou um desenho próprio, e o Jarvis saiu da lista para o canto de cima.

- **Desenho novo**: barra da esquerda larga, com o item aberto em destaque, explorador com mais respiro, campo central com a pasta, tela vazia com as ações em faixas e fundo de ondas. Vale nos temas Batuta Escuro e Batuta Claro.
- **Ícones de arquivo da Batuta**: 71 desenhos, com pastas coloridas pelo que guardam. Quem usa outro tema de ícones continua com ele.
- **Jarvis no canto**: um ícone pequeno, que se mexe ao lado de Agentes e fica dourado quando ele trabalha.
- **Tela do Jarvis**: um clique abre no meio da janela uma nuvem de pontos que acompanha a sua voz. Dali você fala ou escreve, lê a resposta, permite ou nega uma ação e pede o resumo do projeto, a revisão do que mudou, os testes, o commit ou a explicação da última falha. Ao lado ficam ramo, mudanças, problemas e agentes trabalhando.
- **Terminal com carregamento**: antes da ttyai aparecer, uma tela mostra o programa, o motor, os modelos baixados e o projeto ficando prontos, com o tempo de cada um. Qualquer tecla pula.
- **ttyai 1.4**: tela inicial centralizada, lista do `/` para baixo e configuração no primeiro uso.

# Batuta 1.3

O terminal já abre com um agente, e ele usa os modelos que você baixou.

- **ttyai no terminal**: todo terminal novo abre a [ttyai](https://ttyai.77-216-203-35.sslip.io), o agente que trabalha por texto. Fechou? O terminal comum continua na mesma aba. Quem prefere o comum escolhe isso na primeira pergunta.
- **Sem chave de API**: os modelos baixados na Batuta aparecem na ttyai sozinhos, sem baixar de novo. As chaves continuam valendo para quem usa, e você escolhe quais levar.
- **Do editor para o terminal**: selecione um trecho e mande para a ttyai pela paleta ou pelo botão direito. Nada vai antes do seu Enter.
- **Abertura**: uma linha acompanha o carregamento de verdade e diz em que etapa ele está; se demorar, o símbolo marca o compasso. Quem pediu menos movimento no sistema entra direto.
- **Tino**: a conversa no navegador fica a um comando, com a mesma conta da ttyai.
- **Faça os seus agentes**: a paleta cria um agente ou um servidor MCP que já roda e passa nos testes, em Python, Node ou Aft. O novo agente **Engenheiro** adapta ao seu caso, com um manual de onze páginas.
- **Provas**: pedidos com a resposta esperada, em um ou vários modelos, para saber se a mudança melhorou ou piorou.
- **Rastro**: cada passo de uma conversa, com tempo, falhas e repetições.
- **MCP de 2026**: servidores da versão nova do protocolo, sem sessão, funcionam junto dos antigos.
- **Documentação da Aft**: num projeto em Aft, os agentes consultam o site da linguagem sozinhos.
- **Aft 2.7**: redes neurais, modelos de linguagem e agentes feitos na linguagem, com 51 exercícios novos.

# Batuta 1.2

Os agentes saem da conversa e trabalham no editor inteiro.

- **Terminal**: os agentes rodam no terminal integrado, à sua vista, e leem o que você rodou. Um comando falhou? Um clique explica. `Ctrl+I` no terminal escreve o comando em português.
- **Navegador**: um Chrome separado para o agente testar o seu site ou usar outros, com licença por site.
- **Computador**: se você ligar, os agentes abrem programas, veem a tela, digitam e clicam. Cada ação pede o seu sim.
- **Jarvis com voz**: converse enquanto programa, dite pedidos e deixe que ele aponte defeitos no que você acabou de escrever. A transcrição pode ser toda no seu computador.
- **Automações**: por horário, ao salvar, depois de um commit ou quando algo falha, com aviso no Telegram, Discord ou Slack.
- **92 integrações** prontas, por assunto, com login pelo navegador. Traga também as do Cursor, do VS Code e do Claude.
- **Cinco agentes novos**: Jarvis, Arquiteto, Depurador, Guardião e Navegador. E `/meta`, para só terminar quando um comando passar.
- **Paleta da Batuta** (`Ctrl+Alt+P`): todas as ações num lugar só, e o que não existe vira pedido.
- **Cara nova**: temas Batuta Escuro e Batuta Claro, tela vazia com projetos e conversas recentes, e o ícone com a cor certa no macOS 26.
- **Consertos**: os menus do painel fecham no segundo clique e não cobrem mais a tela; servidores MCP demorados não caem na primeira abertura; uma automação aceita não perde mais a autorização.
- **Segurança**: aviso de ordem escondida em textos lidos, chaves fora das conversas e agente que não anda em círculos.

Base: Code - OSS 1.143.1. O macOS e o Windows avisam na primeira abertura, porque ainda não há certificado pago: veja [como instalar](https://github.com/estevam5s/batuta/blob/main/docs/guia/01-instalar.md).
