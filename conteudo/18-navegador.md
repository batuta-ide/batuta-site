# Navegador e computador

## Navegador

Os agentes abrem páginas, clicam, escrevem, rolam, fotografam e leem o console, num Chrome, Edge, Brave ou Chromium que você já tem. É uma janela separada da sua, sem as suas contas.

- Cada site novo pede licença. `localhost` não pede.
- Campos de senha e de cartão são só seus: o agente não escreve neles nem recebe o valor quando lê a página. Uma foto mostra o que estiver visível, então não deixe um cartão na tela.
- Botão que compra, envia, publica ou apaga sempre pede licença.
- Para o agente trabalhar num site com login, abra **Batuta: Abrir o navegador do agente**, entre você mesmo e peça. **Apagar os dados** na Central sai de tudo.

Peça, por exemplo: "ligue o servidor, abra no navegador e confira a tela em 1440 e 375 pixels".

## Computador

Vem desligado. Em **O que podem fazer**, na Central, você deixa os agentes abrirem programas, verem a tela, digitarem e clicarem fora do editor. Cada ação pede licença, sempre. No Mac, o sistema também pede Acessibilidade e Gravação de Tela.

No Linux, instale `xdotool`, `xclip`, `wmctrl` e `scrot`. Digitar e clicar foram testados no X11; no Wayland, o sistema pode barrar.

Quem está na frente recebe o que for digitado: confira a janela antes de permitir.
