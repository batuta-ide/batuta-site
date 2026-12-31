/** Só descreve o que o programa e o site fazem hoje. Mudou o sistema, mude aqui e a data. */
export const DATA = '30 de dezembro de 2026';
type S = [string, ...string[]];
export const LEGAL: Record<string, { resumo: string; s: S[] }> = {
	termos: { resumo: 'O combinado para usar a Batuta e este site.', s: [
		['O que é', 'A Batuta é um editor de código gratuito, feito por Estevam Souza em Florianópolis, Santa Catarina. O programa não pede conta e não cobra nada. Este site entrega os instaladores, a documentação e a versão web.'],
		['Os agentes', 'Os agentes usam um provedor de IA escolhido por você. Você pode entrar com uma conta sua, colar uma chave ou rodar um modelo baixado. O contrato, o preço e os limites desse uso são entre você e o provedor, e cada modelo baixado tem a licença do autor. Você decide o que eles podem fazer sozinhos e responde pelo código que aceita.'],
		['O que não pode', 'Usar a marca para distribuir uma versão alterada como se fosse a oficial, tentar derrubar o site ou invadir o servidor. Achou uma falha? Relate em particular pelo GitHub.'],
		['Garantia', 'O programa é entregue como está, nos termos da licença MIT. Guarde cópia do seu trabalho e use o Git. Nada aqui tira direitos que a lei dá ao consumidor.'],
		['Lei e foro', 'Vale a lei brasileira. O foro é o de Florianópolis, sem impedir o consumidor de usar o da própria cidade.']] },
	privacidade: { resumo: 'O que sabemos de você: quase nada.', s: [
		['No programa', 'A Batuta não envia dados de uso para nós. Não há conta nem servidor nosso entre você e a IA. O que os agentes leem vai direto do seu computador para o provedor escolhido, e a política que vale ali é a dele.', 'As chaves ficam no cofre do sistema operacional. As conversas ficam no seu computador.', 'Sozinho, o programa consulta este site, para saber se há versão nova, e o Open VSX, para a loja de extensões. O resto só acontece quando você usa: o provedor de IA, nas conversas; o Hugging Face e o GitHub, para procurar e baixar modelos e o motor que os roda; o registro de agentes, o npm ou o PyPI e o fabricante, para conectar uma conta de IA; o OpenRouter, para a lista de modelos e preços; e o registro MCP, para procurar servidores. As extensões que você instala têm as próprias regras.', 'Ao entrar com uma conta de IA, quem pede e guarda o login é o programa oficial da empresa, instalado no seu computador.', 'A voz: o microfone só abre quando você pede. O som vai para quem você escolheu para transcrever (o Whisper ou o OpenJarvis no seu computador, ou a Groq, a OpenAI ou a Mistral com a sua chave) e não é guardado pela Batuta. A resposta falada usa as vozes do sistema.', 'O navegador dos agentes é uma janela separada, com um perfil próprio guardado no seu computador, que você pode apagar na Central. O que os agentes leem nas páginas, no terminal e, se você ligar, na tela, vai para o provedor de IA escolhido.', 'As integrações e os avisos por Telegram, Discord, Slack ou outro endereço só existem se você configurar, e o que passa por eles segue as regras de cada serviço.', 'Se você conectar o GitHub, a Batuta usa a sua conta para listar, baixar e enviar repositórios, mostrar a sua foto e guardar a cópia das configurações num repositório privado seu. Nada disso passa por nós. A cópia vai sem senhas e sem chaves.'],
		['No site', 'O servidor registra o acesso como qualquer site: endereço IP, data, página e navegador. Serve para segurança e para achar defeito. Não há anúncio nem rastreador de terceiros.', 'O nome do seu sistema, usado para destacar o instalador certo, é lido no próprio navegador e não é enviado.'],
		['No chat', 'Se você escrever no chat, guardamos a conversa e o que informar nela, para responder. O atendimento roda em servidor próprio.'],
		['Pedidos', 'Para ver, corrigir ou apagar o que você enviou, escreva no chat ou na [página de contato](/contato/).']] },
	cookies: { resumo: 'O site não usa cookie de anúncio nem de medição.', s: [
		['O que fica no navegador', 'Um aviso de que a abertura animada já tocou, apagado ao fechar a aba. Se você abrir o chat, um código para reencontrar a sua conversa.'],
		['Na versão web', 'O editor guarda as suas configurações, conversas e chaves no próprio navegador. Limpar os dados do site apaga tudo. Não use em computador de outra pessoa.'],
		['Como apagar', 'Nas configurações do navegador, em dados de sites, apague os deste endereço.']] },
	lgpd: { resumo: 'Como a Lei Geral de Proteção de Dados se aplica aqui.', s: [
		['Quem responde', 'Estevam Souza é o controlador dos dados do site e do chat. O contato é pela [página de contato](/contato/).'],
		['Por que tratamos', 'Registro de acesso: segurança, por legítimo interesse. Conversa do chat: responder ao seu pedido.'],
		['Por quanto tempo', 'Os registros de acesso são trocados conforme enchem. A conversa do chat fica até você pedir para apagar ou deixar de ser útil para o atendimento.'],
		['Seus direitos', 'Confirmar se há dados, ver, corrigir, apagar, levar e se opor, como diz o artigo 18 da lei. Você também pode procurar a Autoridade Nacional de Proteção de Dados.']] },
	licenca: { resumo: 'Código aberto, licença MIT.', s: [
		['O que você pode', 'Usar, copiar, mudar e distribuir, inclusive no trabalho e em produto pago. A condição é manter o aviso de direitos autorais e a licença.'],
		['O texto', 'Está no arquivo [LICENSE](https://github.com/estevam5s/batuta/blob/main/LICENSE) do repositório.'],
		['A marca', 'A licença cobre o código, não o nome e o símbolo. Se você distribuir uma versão alterada, dê a ela outro nome.']] },
	terceiros: { resumo: 'De onde vem o que não é nosso.', s: [
		['Base', 'A Batuta é montada a partir do Code - OSS, da Microsoft, com os scripts do projeto VSCodium. Os dois têm licença MIT. A tradução para o português vem do vscode-loc, também MIT. O programa traz as licenças de todos os componentes.'],
		['Sem ligação', 'A Batuta não é feita, patrocinada nem aprovada pela Microsoft, pelo VSCodium ou pelos provedores de IA. Visual Studio Code é marca da Microsoft. Os outros nomes citados são dos seus donos.'],
		['O que é baixado depois', 'Os programas das contas de IA, o motor llama.cpp (licença MIT) e os modelos não vêm no instalador. São baixados da página do autor quando você pede, e valem as regras de cada um.'],
		['Extensões', 'A loja usada é o Open VSX, da Eclipse Foundation. Cada extensão tem licença e autor próprios.']] },
	'uso-da-ia': { resumo: 'O que esperar dos agentes, sem exagero.', s: [
		['Eles erram', 'Um modelo de IA pode escrever código errado com muita certeza. Leia a mudança e rode os testes antes de confiar.'],
		['Eles agem', 'Um comando liberado roda com os seus poderes no computador. Não existe uma caixa isolada. O que um comando faz não volta com o botão Desfazer.'],
		['Eles podem sair do editor', 'O navegador pede licença a cada site novo e não preenche senha nem cartão. Controlar o computador vem desligado e pede licença a cada ação. Uma automação só roda sozinha depois que você lê os passos e liga.'],
		['Eles podem ser enganados', 'Um texto escondido em arquivo ou página pode tentar dar ordens ao modelo. Há travas para comandos perigosos e arquivos com segredos, mas nenhuma pega tudo. [Leia os limites](/docs/seguranca/).'],
		['Dados sensíveis', 'Antes de usar em código do trabalho, veja se a sua empresa permite enviar ao provedor. Com um modelo local, a conversa não sai do computador.'],
		['Skills e servidores MCP', 'São textos e programas de outras pessoas que os agentes seguem ou usam. Leia antes de ligar.']] },
	disponibilidade: { resumo: 'O que acontece se o site cair.', s: [
		['O programa', 'Não depende do site. Se ele sair do ar, o editor e os agentes seguem funcionando. Só o aviso de versão nova para.'],
		['Os arquivos', 'Os mesmos instaladores ficam nas [versões do GitHub](https://github.com/estevam5s/batuta/releases).'],
		['O site', 'É um projeto gratuito, sem promessa de tempo no ar. A situação medida aparece no [quadro público](https://sistemas.estevamsouza.com.br/sla).']] },
	seguranca: { resumo: 'Como o programa e os arquivos são cuidados.', s: [
		['A montagem', 'Todos os instaladores saem do GitHub Actions do repositório público, com o registro aberto. Cada arquivo tem o SHA-256 publicado.'],
		['Assinatura', 'Ainda não há certificado pago da Apple nem da Microsoft. Por isso o macOS e o Windows avisam na primeira vez. Confira o SHA-256 antes de liberar.'],
		['As travas', 'Pasta não confiável não roda comando. O projeto não dá permissão a si mesmo. Arquivos com segredos pedem licença para serem lidos.'],
		['Relatar uma falha', 'Em particular, pela [aba Security](https://github.com/estevam5s/batuta/security/advisories/new). Só a versão mais nova recebe correção.']] },
};
