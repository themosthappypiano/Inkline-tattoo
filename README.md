# Inkline-tattoo

## Deploy On Render

This repo is configured for Render Static Site deployment via `render.yaml`.

- Blueprint file: `render.yaml`
- Site root: `artifacts/inkline-tattoo`
- Build command: `pnpm install --frozen-lockfile && pnpm build`
- Publish directory: `dist/public`
- SPA rewrite: `/* -> /index.html`

## Local Build

```bash
PORT=3000 BASE_PATH=/ pnpm --filter inkline-tattoo build
```
