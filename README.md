# Culligan of Chico — website concept

Static homepage concept (dark premium redesign). Deployed via GitHub Pages.

Real brand assets and photos sourced from the existing site media library; testimonials/ratings are illustrative placeholders.

## Reviewing and deploying

Merging to `main` updates the GitHub Pages review copy only. It serves the site under `/culligan/` and ignores `functions/`, `_redirects` and `_headers`, so use relative links in pages.

Each service page is a folder with an `index.html`. They share `css/service.css` and `js/service.js`. Add new ones to `sitemap.xml` and `llms.txt`, and check that no `_redirects` rule matches the new path.

The live site (culliganofchico.com) is a Cloudflare Pages project, published with Wrangler from this folder:

```sh
./deploy.sh
```

`deploy.sh` runs `build.sh`, which copies only the public files into `dist/`, then publishes `dist/`. Do not run `wrangler pages deploy .` — that publishes every file in the repo, including config.

The GitHub Actions workflow runs only when started by hand, and deploys only once the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repo secrets are set; without them it reports success and skips the deploy.
