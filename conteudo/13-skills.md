# Skills e comandos

![As skills que já vêm, ligadas](../telas/skills.webp)

Uma skill é uma pasta com um arquivo `SKILL.md`: instruções que o agente abre só quando a tarefa pede.

## As que já vêm

| Skill | Para quê |
|---|---|
| `aft` | escrever na linguagem Aft |
| `api` | desenhar e testar APIs |
| `commits` | separar mudanças e escrever mensagens |
| `depurar` | achar a causa antes de consertar |
| `documentar` | escrever para quem vai usar |
| `interface` | telas claras, acessíveis e sem enfeite |
| `revisao` | revisar uma mudança |
| `seguranca` | procurar falhas |
| `testes` | escrever testes que valem |

## As suas

- No projeto: `.batuta/skills/<nome>/SKILL.md`
- Em todos os projetos: `~/.batuta/skills/<nome>/SKILL.md`

A Batuta também lê as pastas de skills de outros editores, a menos que você desligue em `batuta.skills.deOutrosEditores`. Na Central, aba **Skills e comandos**, você traz skills de um repositório público, liga e desliga. Leia antes de ligar: uma skill é texto que o agente segue.

## Comandos

Um arquivo `.batuta/comandos/entregar.md` vira o comando `/entregar`. O texto depois do nome entra no lugar de `$ARGUMENTS`.
