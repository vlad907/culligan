#!/bin/sh
# Assemble the public site into ./dist.
#
# Cloudflare Pages serves every file in the folder it is given, so deploying the
# repo root also published wrangler.jsonc, .wrangler/, README.md, .gitignore and
# .github/. This copies only what visitors should be able to load:
#   - root-level *.html, *.txt and *.xml
#   - _headers and _redirects (Pages config, read from the output folder)
#   - img/, media/, css/, js/ and .well-known/
#   - every top-level folder with an index.html (the service pages)
# Any other new top-level folder of public files must be added to the list below.
# functions/ is not copied: Wrangler bundles it from the project root.
set -eu
cd "$(dirname "$0")"

rm -rf dist
mkdir dist
cp ./*.html ./*.txt ./*.xml _headers _redirects dist/
cp -R img media css js .well-known dist/
for page in ./*/index.html; do
  case "$page" in ./dist/*) continue ;; esac
  cp -R "$(dirname "$page")" dist/
done
find dist -name .DS_Store -delete

echo "Built dist/ ($(find dist -type f | wc -l | tr -d ' ') files)"
