#!/usr/bin/env bash
# Publica la copia de revisión en GitHub Pages (rama gh-pages).
set -euo pipefail
cd "$(dirname "$0")/.."
export GITHUB_PAGES=/lacucha-web NEXT_PUBLIC_SITE_URL=https://agusfer2022.github.io/lacucha-web NOINDEX=1
rm -rf out && npx next build && touch out/.nojekyll
cd out && git init -q -b gh-pages && git add -A && git commit -q -m "${1:-Sitio publicado}"
git push -f https://github.com/agusfer2022/lacucha-web gh-pages
