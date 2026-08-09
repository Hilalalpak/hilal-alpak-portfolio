# Hilal Alpak — Portfolio

Personal portfolio and engineering blog built with Astro.

## Stack

- Astro
- TypeScript
- Tailwind CSS
- Markdown
- Cloudflare

## Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Structure

```text
src/
├── components/
├── content/
│   └── blog/
├── data/
├── i18n/
├── layouts/
├── pages/
└── styles/

public/
```

## Content

Blog posts live under:

```text
src/content/blog/
```

Project and site content is kept separately from presentation code where possible.

## Deployment

The site is statically built and deployed to Cloudflare Workers.
See [`docs/deployment.md`](docs/deployment.md) for the full process.

## License

See [`LICENSE`](LICENSE).
