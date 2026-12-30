<div align="center">

<img src="public/marca/icone-192.png" alt="Batuta" width="88" />

# Site da Batuta

**O site, os downloads e o editor no navegador da [Batuta](https://github.com/estevam5s/batuta).**
Next.js exportado em arquivos, servido por nginx na VPS.

[Site](https://batuta.77-216-203-35.sslip.io) · [Editor no navegador](https://batuta-editor.77-216-203-35.sslip.io) · [Baixar](https://batuta.77-216-203-35.sslip.io/baixar/)

</div>

## O que tem aqui

| Pasta | Conteúdo |
|---|---|
| `app/`, `componentes/`, `conteudo/` | As páginas, a documentação e os textos legais |
| `dados/versao.json` | A versão publicada, com o tamanho e o SHA-256 de cada arquivo |
| `web/` | A página que abre o editor no navegador |
| `scripts/versao.mjs` | Lê a release do GitHub e gera a lista de downloads e a resposta da atualização automática |
| `scripts/web.mjs` | Prepara a versão web: português, política de segurança e compressão |
| `deploy/` | nginx, rota do Traefik e os três comandos de publicação |

## Trabalhar no site

```bash
npm install
npm run dev
npm run build     # sai em out/
```

## Publicar

```bash
deploy/versao.sh 1.143.18755        # a VPS baixa os aplicativos do GitHub e confere cada soma
deploy/web.sh batuta-web-*.tar.gz   # troca o editor do navegador
deploy/deploy.sh                    # monta a imagem no Mac e troca o contêiner
```

`deploy.sh` recusa publicar com dados de exemplo. A imagem anterior fica em `batuta-site:anterior`.

## Três endereços, de propósito

O editor do navegador guarda a chave de IA de quem usa. Por isso ele mora num endereço só dele, separado do site
(que tem chat) e das telas das extensões. Um não lê o que o outro guarda.
