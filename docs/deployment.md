# Deployment

## Local production check

```bash
npm run build
npm run preview
```

Before deploying:

- check responsive layout
- run Lighthouse
- verify internal links
- verify blog routes (English and Turkish)
- verify metadata (title, description, canonical, hreflang)
- check for console errors

## Production

Deployment is manual. There is no CI pipeline configured yet — a push to
a branch does not trigger a build. Deploys are run from the local
machine with Wrangler.

```bash
npm run deploy
```

This runs `astro build` and then `wrangler deploy`, which uploads the
build output to Cloudflare Workers as static assets.

## Build command

```bash
npm run build
```

## Output

```text
dist/
```

## Configuration

Deployment target and asset directory are defined in `wrangler.jsonc`.
