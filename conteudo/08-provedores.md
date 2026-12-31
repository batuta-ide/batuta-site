# Contas e provedores de IA

![A aba Contas da Central](../telas/contas.webp)

Há três caminhos. Todos ficam na Central, aba **Contas**.

## Entrar com a conta que você já tem

| Conta | Programa que faz o login |
|---|---|
| Claude (Pro, Max, Team ou Console) | o agente oficial da Anthropic |
| ChatGPT (Plus, Pro, Business) | Codex, da OpenAI |
| Google | Gemini CLI |
| xAI (SuperGrok, X Premium) | Grok Build |
| GitHub com Copilot | Copilot CLI |
| Kimi, Qwen, Mistral, Cursor, OpenCode | o programa de cada um |

A Batuta baixa o programa oficial, do registro público do [Agent Client Protocol](https://agentclientprotocol.com), e abre no seu computador. Quem pede o login é ele: **a Batuta não vê a sua senha**. O que entra em cada plano e os limites de uso são de cada empresa.

Esses programas têm as próprias ferramentas e regras. A Batuta mostra a conversa, pergunta antes do que muda e guarda o desfazer dos arquivos.

## Entrar no OpenRouter

Um login só para centenas de modelos de várias empresas. O navegador abre, você autoriza e a chave volta sozinha.

## Colar uma chave

Anthropic, OpenAI, Google, xAI, DeepSeek, Mistral, Groq, NVIDIA NIM, Moonshot, Qwen, Z.ai, MiniMax, Cerebras, Together, Fireworks, Hugging Face, Cohere, SambaNova, DeepInfra, Nebius, Novita, StepFun, Vercel AI Gateway, OpenRouter e Ollama na nuvem.

A chave fica no cofre do sistema e só vai para o endereço do provedor dela. O uso é cobrado pelo provedor, na sua conta. A Batuta não cobra nada.

## Sem conta nenhuma

[Baixe um modelo](12-modelos-locais.md) pela própria Batuta, ou use o Ollama ou o LM Studio que você já tem.

## Outro provedor

Qualquer serviço compatível com a API da OpenAI ou da Anthropic serve:

```jsonc
"batuta.provedores": [
	{ "id": "empresa", "nome": "IA da empresa", "url": "https://ia.exemplo.com/v1", "tipo": "openai" }
]
```

A chave não vai nesse arquivo: ela é pedida na Central. Fica presa ao endereço, e se a `url` mudar para outro servidor a chave antiga não é enviada.
