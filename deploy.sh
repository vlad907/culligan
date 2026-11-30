#!/bin/sh
# Build ./dist and publish it to Cloudflare Pages production.
# Uses `npx wrangler` unless WRANGLER points at an installed copy, e.g.
#   WRANGLER=../culligan-tools/node_modules/.bin/wrangler ./deploy.sh
set -eu
cd "$(dirname "$0")"

./build.sh
${WRANGLER:-npx wrangler} pages deploy dist --project-name=culligan-of-chico --branch=main --commit-dirty=true
