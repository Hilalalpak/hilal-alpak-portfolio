# Architecture

This portfolio is intentionally kept static.

```text
Browser
   ↓
Cloudflare Edge
   ↓
Static HTML / CSS / JS
```

Astro generates the site at build time. There is no application server,
database, authentication layer, or runtime API.

## Why static?

The site only needs to serve:

- portfolio content
- project pages
- blog posts
- static assets

Adding a backend, container runtime, or Kubernetes cluster would add
operational complexity without solving a real requirement.

## Content

Blog posts are stored as Markdown and compiled during the Astro build.
Project, experience, and skills data live in typed TypeScript modules
under `src/data/`, separate from the content that renders them.

## Deployment

```text
astro build
      ↓
dist/ (static output)
      ↓
wrangler deploy
      ↓
Cloudflare Workers (static assets)
```

See [`deployment.md`](./deployment.md) for the full process.
