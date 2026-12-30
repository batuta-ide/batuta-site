#!/bin/bash
# Roda na VPS: recria o contêiner do site com os arquivos de /opt/batuta/dados.
set -e
docker rm -f batuta-site >/dev/null 2>&1 || true
docker run -d --name batuta-site --restart unless-stopped --network easypanel --memory 128m --cpus 1 --read-only --tmpfs /var/cache/nginx --tmpfs /run -v /opt/batuta/dados:/dados:ro --cap-drop ALL --cap-add SETUID --cap-add SETGID --cap-add CHOWN --security-opt no-new-privileges batuta-site:1 >/dev/null
sleep 2; docker exec batuta-site wget -qO- http://127.0.0.1:8080/saude; echo
