# Instalar

Baixe em [batuta.77-216-203-35.sslip.io/baixar](https://batuta.77-216-203-35.sslip.io/baixar) ou nas [versões do GitHub](https://github.com/estevam5s/batuta/releases). Cada arquivo tem o SHA-256 ao lado.

## macOS

Abra o `.dmg` e arraste a Batuta para Aplicativos. Há uma versão para chip Apple (arm64) e uma para Intel (x64).

A Batuta ainda não tem o certificado pago da Apple, então o macOS avisa na primeira vez que não conseguiu verificar o programa. Para abrir: Ajustes do Sistema, Privacidade e Segurança, botão **Abrir Mesmo Assim**. Quem prefere o terminal pode usar:

```sh
xattr -dr com.apple.quarantine /Applications/Batuta.app
```

## Windows

Rode o instalador `BatutaUserSetup` (só para você, sem pedir administrador) ou `BatutaSetup` (para todos os usuários). O `.zip` funciona sem instalar.

O instalador também não tem certificado pago. Se o SmartScreen aparecer, clique em **Mais informações** e em **Executar assim mesmo**, depois de conferir o SHA-256.

## Linux

| Sistema | Arquivo | Como instalar |
|---|---|---|
| Debian, Ubuntu, Mint | `.deb` | `sudo apt install ./batuta_*.deb` |
| Fedora, openSUSE | `.rpm` | `sudo dnf install ./batuta-*.rpm` |
| Arch, Manjaro | `.pkg.tar.zst` | `sudo pacman -U batuta-*.pkg.tar.zst` |
| Qualquer um | `.AppImage` | `chmod +x Batuta-*.AppImage` e abrir |
| Qualquer um | `.tar.gz` | descompactar e rodar `bin/batuta` |

## iPhone e iPad

O iOS não deixa um aplicativo rodar um editor completo com terminal, por isso não existe instalador. A [Batuta no navegador](https://batuta.77-216-203-35.sslip.io/web/) abre no Safari: edita arquivos e conversa com os agentes, sem terminal, sem Git e sem servidores MCP locais.

## Português

A interface segue o idioma do sistema. Na primeira abertura ela aparece em inglês; da segunda em diante, em português.

## Trazer o que você já usa

As extensões vêm do [Open VSX](https://open-vsx.org). Os arquivos `settings.json` e `keybindings.json` do VS Code funcionam sem mudança: copie para a pasta `User` da Batuta.
