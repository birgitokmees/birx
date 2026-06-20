# Birgit Okmees — Personal Site

Personal profile, CV, and practical communications tools for employer branding and internal communications.

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4
- React Router
- lucide-react

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deploy (Cloudflare Pages)

Live site: [birx.pages.dev](https://birx.pages.dev)

Pushes to `main` deploy via GitHub Actions. Add these repository secrets:

- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with **Cloudflare Pages → Edit**
- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID

Manual deploy from your machine (requires `wrangler login`):

```bash
npm run build
npx wrangler pages deploy dist --project-name=birx
```

## Pages

- **Home** — profile summary, achievements, projects, frameworks, tools
- **CV** — full profile with experience, education, volunteer work
- **Tools** — diagnostic tools for SMEs and growth companies
  - Employer Brand Health Check
  - Internal Comms Maturity Assessment
  - Ambassador Program Builder

## Language (ET / EN)

- URL-based locales: `/et` and `/en` (e.g. `/en/cv`, `/en/tools/employer-brand`)
- Language switcher in sidebar (ET | EN)
- Preference saved to `localStorage` and detected from browser on first visit
- Legacy paths (`/cv`, `/tools/...`) redirect to the default locale
- `html lang`, page title, and meta description update per language
