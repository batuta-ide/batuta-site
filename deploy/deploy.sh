#!/bin/bash
# Publica o site da Batuta. Uso: deploy/deploy.sh, de uma pasta fora do HD exFAT.
# Volta: na VPS, docker tag batuta-site:anterior batuta-site:1 e rodar /opt/batuta/subir.sh.
set -euo pipefail
cd "$(dirname "$0")/.."
HOST=${VPS_HOST:-root@77.216.203.35}; KEY=${VPS_KEY:-$HOME/.ssh/nexodesk-vps}; SSH="ssh -i $KEY -o BatchMode=yes"
grep -q '"sha": "0000' dados/versao.json && { echo "dados/versao.json ainda é de exemplo: rode node scripts/versao.mjs <versão>"; [ "${PROVISORIO:-}" = 1 ] || exit 1; }
npm run build
docker buildx build --pull=false --platform linux/amd64 -t batuta-site:1 --load .
docker save batuta-site:1 | gzip | $SSH "$HOST" "docker tag batuta-site:1 batuta-site:anterior 2>/dev/null || true; gunzip | docker load"
$SSH "$HOST" "mkdir -p /opt/batuta/dados/arquivos /opt/batuta/dados/versoes /opt/batuta/dados/web && cat > /opt/batuta/subir.sh && chmod +x /opt/batuta/subir.sh && /opt/batuta/subir.sh" < deploy/subir.sh
scp -q -i "$KEY" -o BatchMode=yes deploy/zz-batuta.yaml "$HOST:/etc/easypanel/traefik/config/zz-batuta.yaml"
