#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
target=${HERDR_APP_HOME:-"$HOME/.config/herdr-app"}
name=quiet-friday
mod="$target/mods/$name"
layout="$target/layouts/$name.json"
command -v herdr-app >/dev/null || { echo "Add herdr-app to PATH first." >&2; exit 1; }
for builtin in sheet-side sheet-tabs sheet-pane files changes; do
  [[ -d "$target/mods/$builtin" ]] || { echo "Missing Herdr component $builtin in $target" >&2; exit 1; }
done
for path in "$mod" "$layout"; do
  if [[ -e "$path" || -L "$path" ]]; then
    echo "Already present at $path. Installation stopped." >&2
    exit 1
  fi
done
mkdir -p "$target/layouts"
mkdir "$mod"
cleanup() {
  for item in main.js board.js cats.js cats.png mod.json state.js atlas.js friday.png; do
    rm -f -- "$mod/$item"
  done
  rmdir "$mod" 2>/dev/null || true
}
trap cleanup EXIT
cp "mods/$name/"{main.js,board.js,cats.js,cats.png,mod.json,state.js,atlas.js,friday.png} "$mod/"
herdr-app check "$mod"
( set -C; cat "layouts/$name.json" > "$layout" )
trap - EXIT
echo "Installed. Activate with the layout.switch command in README.md."
