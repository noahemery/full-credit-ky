#!/usr/bin/env bash
# fonts.sh - Linux only. Fetches the two free fonts that checks/fonts.conf names, so checks/verify.mjs measures the
# same layout on GitHub's runner or in a cloud session as it does on the team's Windows laptop.
# Run from the project folder:
#
#   bash checks/fonts.sh
#   FONTCONFIG_FILE=$PWD/checks/fonts.conf node checks/verify.mjs
#
# Selawik (Microsoft, SIL Open Font License) has the widths of Segoe UI. P052 (URW, from the Ghostscript fonts) has
# the widths of Palatino Linotype. Each file is checked against a known SHA-256 before it is used. They go into your
# own fonts folder, not into the project, and they are not part of the entry: full-credit-ky.html downloads nothing.
set -euo pipefail

dir="${XDG_DATA_HOME:-$HOME/.local/share}/fonts/full-credit-checks"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$dir"

# fetch URL FILE SHA256: download, then stop if the file is not the one expected.
fetch() {
  curl -fsSL --retry 3 --retry-delay 2 -o "$2" "$1"
  echo "$3  $2" | sha256sum -c - >/dev/null || { echo "fonts.sh: $1 is not the file expected" >&2; exit 1; }
}

fetch https://github.com/microsoft/Selawik/releases/download/1.01/Selawik_Release.zip "$tmp/selawik.zip" \
  3f62c51e05e3b5a1e6241cf92a371f0be2ea1183aa87b30718bbd40832a8d423
unzip -j -o -q "$tmp/selawik.zip" '*.ttf' -d "$dir"

urw=https://raw.githubusercontent.com/ArtifexSoftware/urw-base35-fonts/20200910/fonts
fetch "$urw/P052-Roman.otf" "$tmp/P052-Roman.otf" f054a7389d8d0e9f4c5f7b4c21feb7e2b14bec8004a1e92778a78d149524eea9
fetch "$urw/P052-Bold.otf" "$tmp/P052-Bold.otf" ba6503baaf0f9e4e40a69cc4c0e57049fbde313fe183aba8fe823208337a94af
fetch "$urw/P052-Italic.otf" "$tmp/P052-Italic.otf" 1feac6055211cf5c6c812c026e398195070f174064cc4d390f0db01647443b0e
fetch "$urw/P052-BoldItalic.otf" "$tmp/P052-BoldItalic.otf" 63e15828175e55559ae09c9bdcd09fc0354537657d43109edb6e2a5509f8299f
cp "$tmp"/P052-*.otf "$dir/"

fc-cache -f "$dir" >/dev/null 2>&1 || true

# Say what the page's two font lists now resolve to, so a run's log shows it.
conf="$(cd "$(dirname "$0")" && pwd)/fonts.conf"
echo "Segoe UI           -> $(FONTCONFIG_FILE="$conf" fc-match -f '%{family}' 'Segoe UI')"
echo "Century Schoolbook -> $(FONTCONFIG_FILE="$conf" fc-match -f '%{family}' 'Century Schoolbook')"
