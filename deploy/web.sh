#!/bin/bash
# Publica o editor no navegador. Uso: deploy/web.sh <batuta-web-VERSAO.tar.gz ou pasta já aberta>
set -euo pipefail
cd "$(dirname "$0")/.."
HOST=${VPS_HOST:-root@77.216.203.35}; KEY=${VPS_KEY:-$HOME/.ssh/nexodesk-vps}; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; E=$1
[ -d "$E" ] || { mkdir "$T/e"; tar xzf "$1" -C "$T/e"; E=$T/e; }
node scripts/web.mjs "$E" "$T/s" https://batuta-vistas.77-216-203-35.sslip.io
COPYFILE_DISABLE=1 tar cf - --no-xattrs -C "$T/s" . | gzip -1 | ssh -i "$KEY" -o BatchMode=yes "$HOST" 'set -e; D=/opt/batuta/dados; rm -rf $D/web.nova; mkdir -p $D/web.nova $D/web/r; tar xzf - -C $D/web.nova; chmod -R a+rX $D/web.nova
  # As versões anteriores ficam, para quem está com a aba aberta. Só as duas últimas.
  for v in $(ls $D/web.nova/r); do rm -rf "$D/web/r/$v"; mv "$D/web.nova/r/$v" "$D/web/r/$v"; done; rmdir $D/web.nova/r; cp -a $D/web.nova/. $D/web/; rm -rf $D/web.nova; ls -t $D/web/r | tail -n +3 | while read -r v; do rm -rf "$D/web/r/$v"; done; ls $D/web/r'
