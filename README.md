# Ghozi Alvin — Portfolio Website

Personal portfolio site with a small admin CMS. Built with React 19, Vite,
Tailwind CSS v4 and Supabase. Deployed to GitHub Pages.

**Live site:** https://ghozialvin.github.io

## Tech Stack

| Layer         | Tooling                                                  |
| ------------- | -------------------------------------------------------- |
| Framework     | React 19 + React Router 7 (data router, lazy routes)     |
| Build tool    | Vite 6                                                   |
| Styling       | Tailwind CSS v4, DaisyUI 5, Inter font                   |
| Backend / CMS | Supabase (Postgres, Auth, Storage, Row Level Security)   |
| Icons         | lucide-react, react-icons (brand icons), Simple Icons CDN |
| UI extras     | react-fast-marquee, react-scroll                         |
| Deployment    | gh-pages                                                 |
| Lint / format | ESLint (flat config), Prettier                           |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy the env template and fill in your Supabase project values
cp .env.example .env

# 3. Start the dev server
npm run dev
```

The site runs at http://localhost:5173/ and the admin panel at
http://localhost:5173/admin/login.

Without Supabase credentials the site still renders, using the content in
`src/data/fallbackData.js`.

## Available Scripts

| Script            | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR           |
| `npm run build`   | Production build → `dist/`, then SEO files (per-page HTML, sitemap, robots) |
| `npm run preview` | Preview the production build locally         |
| `npm run lint`    | Run ESLint across the project                |
| `npm run deploy`  | Build and publish `dist/` to the `Ghozialvin.github.io` repository |
| `npm run deploy:legacy-redirect` | Publish a redirect from the old `/Portofolio/` address |

## Project Structure

```
my-webporto-rect/
├── docs/                    # Setup guide (CMS_README.md) and design notes
├── scripts/
│   ├── generate-seo.mjs     # Post-build: per-page HTML, sitemap.xml, robots.txt, 404.html
│   ├── legacy-redirect/     # Redirect from the old /Portofolio/ URL
│   └── start-tunnel.ps1     # Dev server + Cloudflare quick tunnel
├── supabase/
│   ├── migrations/          # Database schema, RLS policies, storage bucket
│   └── seed.sql             # Initial portfolio content
├── public/                  # Static files copied as-is (favicons, manifest, og-image)
├── src/
│   ├── assets/              # Site logo (UI asset)
│   ├── components/
│   │   ├── admin/           # Admin panel: editors, uploader, route guard
│   │   ├── common/          # Shared pieces (Toast)
│   │   └── public/          # Sections of the public site
│   ├── context/             # Auth and theme providers
│   ├── data/                # Fallback content used when Supabase is unavailable
│   ├── hooks/               # usePortfolioData
│   ├── layouts/             # AdminLayout
│   ├── lib/                 # Supabase client, assetUrl (Storage paths → URLs)
│   ├── pages/               # Home and admin pages
│   ├── routes/              # Router definition
│   ├── services/            # Content and storage access (Supabase)
│   ├── styles/              # Tailwind entry point + theme
│   └── main.jsx             # App entry point
├── eslint.config.js
├── jsconfig.json            # Editor support for the path aliases
├── vite.config.js
└── package.json
```

### Import aliases

| Alias     | Points to     |
| --------- | ------------- |
| `@`       | `src/`        |
| `@assets` | `src/assets/` |

## Environment Variables

| Variable                 | Purpose                                                       |
| ------------------------ | ------------------------------------------------------------- |
| `VITE_BASE_PATH`         | Base path of the site; `/` for https://ghozialvin.github.io    |
| `VITE_SUPABASE_URL`      | Supabase project URL                                          |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon / publishable key (safe for the browser)        |

`.env` is git-ignored. Never put the Supabase service_role / secret key in it.

## Content Files (images, CV)

Project screenshots, certificates, profile photos and the CV are **not** in the
repository. They live in the Supabase Storage bucket `portfolio-assets`:

| Folder          | Contents               |
| --------------- | ---------------------- |
| `profile/`      | Hero and About photos  |
| `projects/`     | Project screenshots    |
| `certificates/` | Certificate images     |
| `documents/`    | CV (PDF)               |

The database stores only the path inside the bucket (e.g.
`projects/beach-waste-detection.png`); `src/lib/assetUrl.js` turns it into the
public URL. Upload or replace files from the admin panel.

## Supabase Setup

See [docs/CMS_README.md](docs/CMS_README.md) for creating the project,
running the migration and seed, and creating the admin user.

## Deployment

```bash
npm run deploy
```

This runs `npm run build` (via `predeploy`) with the values in `.env` and
publishes `dist/` to the `main` branch of the `Ghozialvin.github.io` repository,
which GitHub Pages serves at https://ghozialvin.github.io. The source code stays
in this repository.

## SEO

- Page titles and descriptions live in `src/lib/seo.js`. Each public section also
  has its own page (`/about/`, `/projects/`, `/experience/`, `/education/`,
  `/certifications/`) so Google can index it and may show it as a sitelink.
- `scripts/generate-seo.mjs` runs after every build and writes those pages' HTML,
  `sitemap.xml`, `robots.txt`, `404.html` and `.nojekyll`.
- Admin pages are marked `noindex`.
- Search Console steps are in [docs/CMS_README.md](docs/CMS_README.md).
