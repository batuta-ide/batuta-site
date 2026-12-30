#!/bin/bash
# Leva uma versão do GitHub para a VPS, confere cada SHA-256 e só depois a oferece como atualização.
# Uso: deploy/versao.sh <versão>; depois, deploy/deploy.sh para o site mostrar os arquivos novos.
set -euo pipefail
cd "$(dirname "$0")/.."
V=$1; HOST=${VPS_HOST:-root@77.216.203.35}; KEY=${VPS_KEY:-$HOME/.ssh/nexodesk-vps}; S="ssh -i $KEY -o BatchMode=yes $HOST"
node scripts/versao.mjs "$V" deploy/versoes
node -e 'for (const a of require("./dados/versao.json").arquivos) console.log(a.sha+"  "+a.nome)' | $S "set -e; D=/opt/batuta/dados/arquivos/$V; mkdir -p \$D; cd \$D; cat > .soma
  while read -r s n; do echo \"\$s  \$n\" | sha256sum -c --status 2>/dev/null || curl -fsSL --retry 5 -o \"\$n\" https://github.com/estevam5s/batuta/releases/download/$V/\$n; done < .soma
  sha256sum -c --quiet .soma; rm .soma; chmod -R a+rX /opt/batuta/dados; du -sh \$D"
COPYFILE_DISABLE=1 tar cf - --no-xattrs -C deploy/versoes . | $S 'D=/opt/batuta/dados; rm -rf $D/versoes.nova; mkdir $D/versoes.nova; tar xf - -C $D/versoes.nova; chmod -R a+rX $D/versoes.nova; rm -rf $D/versoes; mv $D/versoes.nova $D/versoes; cat $D/versoes/versao.txt; ls -t $D/arquivos | tail -n +4 | while read -r v; do rm -rf "$D/arquivos/$v"; done'
