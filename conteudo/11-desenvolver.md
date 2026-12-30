# Como a Batuta é feita

A base é o [Code - OSS](https://github.com/microsoft/vscode), o código aberto do VS Code (licença MIT), montado com os scripts do [VSCodium](https://github.com/VSCodium/vscodium) (MIT), sem telemetria. Por cima vão a marca, os agentes, o português e a linguagem Aft.

```mermaid
flowchart LR
  A[Code - OSS] --> C[Montagem no GitHub Actions]
  B[Scripts do VSCodium] --> C
  D[extensoes/batuta-agentes] --> C
  E[idioma-pt-br e aft-language] --> C
  C --> F[macOS, Windows, Linux, Arch e web]
```

## Pastas

| Pasta | O que tem |
|---|---|
| `extensoes/batuta-agentes` | os agentes, em JavaScript puro, sem dependências |
| `extensoes/batuta-agentes/nucleo` | provedores, laço do agente, regras de aprovação e MCP; não conhece o editor, por isso é fácil de testar |
| `extensoes/idioma-pt-br` | traduções do projeto [vscode-loc](https://github.com/microsoft/vscode-loc) (MIT) |
| `extensoes/aft-language` | a extensão da [linguagem Aft](https://aft-lang.com.br) |
| `marca` | logo e gerador dos ícones |
| `patches` | mudanças no código do editor |
| `.github/workflows/montar.yml` | a montagem de todos os sistemas |

## Mexer nos agentes

Não é preciso compilar o editor:

```sh
cd extensoes/batuta-agentes
node --test testes/*.test.mjs
batuta --extensionDevelopmentPath="$PWD"
node empacota.mjs   # atualiza o arquivo da versão web
```

## Montar

```sh
gh workflow run montar.yml -f so=linux
gh workflow run montar.yml -f so=tudo -f publicar=true
```
