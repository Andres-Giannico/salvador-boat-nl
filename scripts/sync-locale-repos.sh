#!/usr/bin/env bash
# Copia el árbol de salvador-boat a los repos hermanos y fija llms.txt + locale del widget.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PARENT="$(cd "$ROOT/.." && pwd)"

sync_one() {
  local dir="$1"
  local lang="$2"
  local dest="$PARENT/$dir"
  if [[ ! -d "$dest" ]]; then
    echo "Saltando $dir (no existe $dest)"
    return
  fi
  echo "→ $dir ($lang)"
  rsync -a --delete \
    --exclude '.git' \
    --exclude 'node_modules' \
    --exclude '.next' \
    --exclude '.env' \
    --exclude '.env.local' \
    --exclude '.env.production' \
    --exclude '.vercel' \
    "$ROOT/src/" "$dest/src/"
  rsync -a --delete "$ROOT/content/" "$dest/content/"
  mkdir -p "$dest/public" "$dest/docs" "$dest/scripts"
  cp "$ROOT/content/llms/llms.${lang}.txt" "$dest/public/llms.txt"
  cp "$ROOT/docs/SYNC-LOCALE-REPOS.md" "$dest/docs/SYNC-LOCALE-REPOS.md"
  cp "$ROOT/scripts/sync-locale-repos.sh" "$dest/scripts/sync-locale-repos.sh"
  if [[ -f "$dest/src/lib/turbnb-widget-assets.ts" ]]; then
    perl -i -pe "s/export const TURBNB_DEFAULT_LOCALE = '[a-z]+';/export const TURBNB_DEFAULT_LOCALE = '${lang}';/" \
      "$dest/src/lib/turbnb-widget-assets.ts"
  fi
}

sync_one salvador-esp es
sync_one salvador-boat-nl nl
sync_one salvador-boat-fr fr

echo "Listo. public/llms.txt del maestro (.com) no se toca; sigue en inglés."
