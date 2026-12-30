# Provedores de IA

| Provedor | Chave |
|---|---|
| Anthropic (Claude) | sim |
| OpenAI | sim |
| Google Gemini | sim |
| OpenRouter | sim |
| NVIDIA NIM | sim |
| Groq | sim |
| DeepSeek | sim |
| Mistral | sim |
| Ollama | não, roda no seu computador |
| LM Studio | não, roda no seu computador |

O uso é cobrado pelo provedor, na sua conta. A Batuta não cobra nada.

## Outro provedor

Qualquer serviço compatível com a API da OpenAI ou da Anthropic serve:

```jsonc
"batuta.provedores": [
	{ "id": "empresa", "nome": "IA da empresa", "url": "https://ia.exemplo.com/v1", "tipo": "openai" }
]
```

A chave não vai nesse arquivo. Depois de salvar, use **Batuta: Provedores e chaves**. Ela fica presa ao endereço: se a `url` mudar para outro servidor, a chave antiga não é enviada.

## Qual modelo escolher

Os agentes precisam de um modelo que saiba chamar ferramentas. Modelos pequenos do próprio computador respondem perguntas bem, mas costumam se perder em tarefas longas.
