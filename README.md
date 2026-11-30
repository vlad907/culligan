# Culligan of Chico — website concept

Static homepage concept (dark premium redesign). Deployed via GitHub Pages.

Real brand assets and photos sourced from the existing site media library; testimonials/ratings are illustrative placeholders.

## Deploying

The live site (culliganofchico.com) is a Cloudflare Pages project, published with Wrangler from this folder:

```sh
./deploy.sh
```

`deploy.sh` runs `build.sh`, which copies only the public files into `dist/`, then publishes `dist/`. Do not run `wrangler pages deploy .` — that publishes every file in the repo, including config.

The GitHub Actions workflow only deploys once the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repo secrets are set; without them it reports success and skips the deploy.
