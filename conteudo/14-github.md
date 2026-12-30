# GitHub

Central, aba **GitHub**, botão **Conectar**. A Batuta mostra um código, a página do GitHub abre e você autoriza. A sua foto aparece na barra lateral.

| Você quer | Como |
|---|---|
| baixar um ou todos os seus repositórios | marque na lista e escolha a pasta |
| salvar o projeto | **Batuta: Salvar o projeto no GitHub**. Se ainda não existe lá, nasce privado |
| guardar as configurações | **Batuta: Guardar cópia das configurações no GitHub**. Vai para `batuta-backup`, privado |
| trazer num computador novo | **Batuta: Trazer a cópia das configurações** |

## O que não sai do seu computador

- Arquivos `.env`, chaves e certificados ficam fora do commit, e a Batuta avisa quais eram.
- A cópia das configurações vai sem senhas, tokens e chaves. As contas de IA precisam ser conectadas de novo.
- As conversas só entram na cópia se você ligar `batuta.copia.conversas`.
- Se `batuta-backup` estiver público, a cópia não é feita.

A permissão pedida (`repo`) deixa ler e escrever nos seus repositórios, porque é isso que baixar e salvar exigem. Para tirar o acesso: GitHub, Settings, Applications.

No navegador o GitHub não aceita o código: ali é preciso colar um token.
