#!/usr/bin/env bash
# Publica la copia de revisión en GitHub Pages (rama gh-pages).
set -euo pipefail
cd "$(dirname "$0")/.."
export GITHUB_PAGES=/lacucha-web NEXT_PUBLIC_SITE_URL=https://agusfer2022.github.io/lacucha-web NOINDEX=1
rm -rf out && npx next build && touch out/.nojekyll
tmp=$(mktemp -d)
git clone -q --depth 1 -b gh-pages https://github.com/agusfer2022/lacucha-web "$tmp"
find "$tmp" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a out/. "$tmp/"
cd "$tmp" && git add -A && git commit -q -m "${1:-Sitio publicado}" && git push origin gh-pages
