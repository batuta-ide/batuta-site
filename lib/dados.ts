import v from '@/dados/versao.json';
export const SITE = 'https://batuta.77-216-203-35.sslip.io', GIT = 'https://github.com/estevam5s/batuta', VERSAO = v;
export type Arquivo = { nome: string; sistema: string; chip: string; tipo: string; tamanho: number; sha: string };
export const ARQUIVOS = v.arquivos as Arquivo[];
export const de = (sistema: string) => ARQUIVOS.filter(a => a.sistema === sistema);
export const mb = (n: number) => `${Math.round(n / 1048576)} MB`;
export const url = (a: Arquivo) => `/arquivos/${v.versao}/${a.nome}`;

export const AGENTES = [
	{ id: 'regente', nome: 'Regente', papel: 'Faz ou divide o trabalho', muda: 'Lê, escreve e roda comandos', texto: 'É com ele que você conversa. Pequeno, ele resolve sozinho. Grande, ele separa em partes, chama os outros ao mesmo tempo e junta o resultado.', peca: 'Conserte o desconto das 18h e rode os testes.' },
	{ id: 'explorador', nome: 'Explorador', papel: 'Lê e explica', muda: 'Só lê', texto: 'Procura no projeto inteiro e responde com o arquivo e a linha. Não muda nada, então pode ser chamado sem medo num projeto que você não conhece.', peca: 'Onde o preço final é calculado e quem usa?' },
	{ id: 'construtor', nome: 'Construtor', papel: 'Escreve código', muda: 'Lê, escreve e roda comandos', texto: 'Escreve no estilo do que já existe. Cada arquivo mudado aparece com o antes e o depois, para você manter ou desfazer.', peca: 'Crie a tela de pedidos com busca por data.' },
	{ id: 'revisor', nome: 'Revisor', papel: 'Procura defeitos', muda: 'Lê e roda comandos, sem editar arquivos', texto: 'Lê a mudança como um colega exigente: erro de conta, caso esquecido, falha de segurança. Diz onde está e o que acontece.', peca: 'Revise o que mudei desde o último commit.' },
	{ id: 'testador', nome: 'Testador', papel: 'Escreve e roda testes', muda: 'Lê, escreve e roda comandos', texto: 'Escreve o teste que faltava, roda e mostra a saída de verdade. Se falhou, conta que falhou.', peca: 'Escreva os testes do troco, com centavos quebrados.' },
	{ id: 'documentador', nome: 'Documentador', papel: 'Escreve a documentação', muda: 'Lê, escreve e roda comandos', texto: 'Transforma o que o código faz em texto que alguém consegue seguir: README, guia de instalação e comentários onde fazem falta.', peca: 'Escreva o README com os passos para rodar.' },
];
export const PROVEDORES = ['Claude', 'ChatGPT', 'Gemini', 'Grok', 'DeepSeek', 'OpenRouter', 'Mistral', 'Kimi', 'Qwen', 'NVIDIA NIM', 'Hugging Face', 'Ollama'];
export const MENU: [string, string][] = [['Início', '/'], ['Recursos', '/#recursos'], ['Agentes', '/agentes/'], ['Tarefa', '/#tarefa'], ['Baixar', '/baixar/'], ['Documentação', '/docs/'], ['Novidades', '/novidades/'], ['Dúvidas', '/#duvidas']];
export const LEGAIS: [string, string][] = [['termos', 'Termos de uso'], ['privacidade', 'Privacidade'], ['cookies', 'Cookies'], ['lgpd', 'LGPD'], ['licenca', 'Licença'], ['terceiros', 'Terceiros e marcas'], ['uso-da-ia', 'Uso da IA'], ['disponibilidade', 'Disponibilidade'], ['seguranca', 'Segurança']];
