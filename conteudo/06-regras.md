# Regras do projeto

Um texto que os agentes leem em toda conversa. Comando **Batuta: Regras do projeto**, que cria `.batuta/regras.md`.

A Batuta também lê o que você já tem, sem precisar converter:

| Arquivo | De onde vem |
|---|---|
| `AGENTS.md` | padrão usado por vários agentes |
| `CLAUDE.md` | Claude Code |
| `.cursorrules` | Cursor |
| `.cursor/rules/*.mdc` com `alwaysApply: true` | Cursor |

Regras suas, para todos os projetos, ficam na configuração `batuta.regras`.

Boas regras são curtas e dizem o que o código não mostra: como rodar os testes, o que nunca mudar, qual biblioteca usar e qual evitar.
