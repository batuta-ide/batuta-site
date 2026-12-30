#!/bin/sh
# Instala a Batuta no macOS ou no Linux. Baixa do site oficial, confere o SHA-256 e só então instala.
# Uso: curl -fsSL https://batuta.77-216-203-35.sslip.io/instalar.sh | sh
set -eu
S=https://batuta.77-216-203-35.sslip.io
erro() { echo "Batuta: $1" >&2; exit 1; }
command -v curl >/dev/null || erro "preciso do curl."
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT INT TERM
case "$(uname -m)" in arm64|aarch64) C=arm64 ;; x86_64|amd64) C=x64 ;; *) erro "processador $(uname -m) sem versão pronta." ;; esac
case "$(uname -s)" in
	Darwin) [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ] && C=arm64; Q="mac-$C-zip" ;;
	Linux)
		if [ "$C" = x64 ] && command -v pacman >/dev/null; then Q=arch-x64
		elif command -v apt-get >/dev/null; then Q="linux-$C-deb"
		elif command -v dnf >/dev/null || command -v zypper >/dev/null; then Q="linux-$C-rpm"
		else Q="linux-$C-tar"; fi ;;
	*) erro "use o instalador do Windows em $S/baixar/" ;;
esac
curl -fsSL "$S/versoes/atual.txt" -o "$T/lista" || erro "não consegui ler a lista de versões."
L=$(awk -v q="$Q" '$1 == q' "$T/lista"); [ -n "$L" ] || erro "não há arquivo para $Q. Veja $S/baixar/"
SHA=$(echo "$L" | awk '{print $2}'); U=$(echo "$L" | awk '{print $3}'); A="$T/$(basename "$U")"
echo "Baixando $(basename "$U")"
curl -fL --progress-bar "$S$U" -o "$A" || erro "o download falhou."
if command -v sha256sum >/dev/null; then V=$(sha256sum "$A"); else V=$(shasum -a 256 "$A"); fi
[ "${V%% *}" = "$SHA" ] || erro "o SHA-256 não confere. Nada foi instalado."
echo "SHA-256 conferido."
SU=""; [ "$(id -u)" = 0 ] || SU=sudo
case "$Q" in
	mac-*) D=/Applications; [ -w "$D" ] || { D="$HOME/Applications"; mkdir -p "$D"; }
		mkdir "$T/x"; ditto -xk "$A" "$T/x"
		pgrep -xq Batuta && erro "feche a Batuta e rode de novo."
		rm -rf "$D/Batuta.app.antiga"; [ -d "$D/Batuta.app" ] && mv "$D/Batuta.app" "$D/Batuta.app.antiga"
		if ditto "$T/x/Batuta.app" "$D/Batuta.app"; then rm -rf "$D/Batuta.app.antiga"; else rm -rf "$D/Batuta.app"; [ -d "$D/Batuta.app.antiga" ] && mv "$D/Batuta.app.antiga" "$D/Batuta.app"; erro "não consegui copiar para $D."; fi
		echo "Pronto: $D/Batuta.app" ;;
	arch-*) $SU pacman -U "$A" </dev/tty ;;
	*-deb) chmod 755 "$T"; $SU apt-get install -y "$A" ;;
	*-rpm) if command -v dnf >/dev/null; then $SU dnf install -y "$A"; else $SU zypper --non-interactive install --allow-unsigned-rpm "$A"; fi ;;
	*-tar) D="$HOME/.local/share/batuta"; rm -rf "$D.nova"; mkdir -p "$D.nova" "$HOME/.local/bin"; tar xzf "$A" -C "$D.nova"; rm -rf "$D"; mv "$D.nova" "$D"
		B=$(find "$D" -path '*/bin/batuta' -type f | head -1); [ -n "$B" ] || erro "arquivo inesperado."; ln -sf "$B" "$HOME/.local/bin/batuta"; echo "Pronto: $HOME/.local/bin/batuta" ;;
esac
echo "Abra a Batuta pelo menu ou com o comando: batuta"
