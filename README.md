# Ghozi Alvin — Portfolio Website

Personal portfolio site built with React 19, Vite, Tailwind CSS v4, and
DaisyUI. Deployed to GitHub Pages.

**Live site:** https://GhoziAlvin.github.io/Portofolio

## Tech Stack

| Layer         | Tooling                                             |
| ------------- | ---------------------------------------------------- |
| Framework     | React 19 + React Router 7 (data router, lazy routes) |
| Build tool    | Vite 6                                                |
| Styling       | Tailwind CSS v4, DaisyUI                              |
| Icons         | Font Awesome, react-icons                             |
| UI extras     | Swiper (carousels), react-fast-marquee, react-scroll  |
| Deployment    | gh-pages                                              |
| Lint / format | ESLint (flat config), Prettier                        |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy the env template and adjust if needed
cp .env.example .env

# 3. Start the dev server
npm run dev
```

The app runs at http://localhost:5173 by default.

## Available Scripts

| Script            | Description                                      |
| ------------------ | ------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with HMR                |
| `npm run build`     | Type-check-free production build → `dist/`        |
| `npm run preview`   | Preview the production build locally              |
| `npm run lint`      | Run ESLint across the project                     |
| `npm run deploy`    | Build and publish `dist/` to GitHub Pages          |

## Project Structure

```
my-webporto/
├── public/                  # Static files copied as-is (favicon, etc.)
├── src/
│   ├── assets/               # Images and brand assets, imported by components
│   │   ├── images/
│   │   │   ├── certificates/  # Certification images used in the Blog section
│   │   │   ├── portfolio/     # Project screenshots used in the Portfolio section
│   │   │   └── profile/       # Profile / hero photos
│   │   └── logo/              # Site logo
│   ├── components/            # One folder per UI section/feature
│   │   ├── common/             # Shared, cross-page building blocks
│   │   │   ├── footer/
│   │   │   ├── loading/
│   │   │   ├── navbar/
│   │   │   ├── scroll-to-top/
│   │   │   └── social-media/
│   │   ├── blog/                # "Certification" section
│   │   ├── contact/              # (currently disabled, see Home.jsx)
│   │   ├── happy-clients/        # "Skills & Tools" marquee
│   │   ├── introduction/
│   │   ├── portfolio/
│   │   ├── profession/           # (currently disabled)
│   │   ├── profile/
│   │   ├── testimonial/          # (currently disabled)
│   │   ├── work-process/
│   │   └── work-together/
│   ├── config/
│   │   └── navigation.js         # Single source of truth for in-page nav links
│   ├── layouts/
│   │   └── MainLayout.jsx        # NavBar + <Outlet /> + Footer shell
│   ├── pages/
│   │   └── Home.jsx              # Composes the section components into the home page
│   ├── routes/
│   │   └── Router.jsx            # createBrowserRouter definition, lazy-loaded routes
│   ├── styles/
│   │   └── index.css             # Tailwind entry point + theme tokens
│   └── main.jsx                  # App entry point
├── eslint.config.js
├── jsconfig.json             # Enables editor auto-complete for the @ path aliases below
├── vite.config.js
└── package.json
```

### Import aliases

To avoid fragile relative imports (`../../../assets/...`), the project
defines path aliases in `vite.config.js` (and mirrors them in
`jsconfig.json` for editor IntelliSense):

| Alias          | Points to        |
| -------------- | ----------------- |
| `@`            | `src/`             |
| `@assets`      | `src/assets/`      |
| `@components`  | `src/components/`  |
| `@config`      | `src/config/`      |
| `@layouts`     | `src/layouts/`     |
| `@pages`       | `src/pages/`       |
| `@routes`      | `src/routes/`      |
| `@styles`      | `src/styles/`      |

Example:

```js
import Profile from "@components/profile/Profile";
import person from "@assets/images/profile/about-photo.jpeg";
```

## Environment Variables

| Variable          | Purpose                                                                 |
| ------------------ | ------------------------------------------------------------------------ |
| `VITE_REPO_NAME`   | Repository name, used to compute the Vite `base` path for GitHub Pages. |

Copy `.env.example` to `.env` and adjust as needed. `.env` is git-ignored.

## Adding a New Section

1. Create a folder under `src/components/<section-name>/` (kebab-case).
2. Export a default component, e.g. `src/components/<section-name>/SectionName.jsx`.
3. Import it in `src/pages/Home.jsx` using the `@components` alias and place it
   in the layout.
4. If it should appear in the nav bar / footer, add an entry to
   `src/config/navigation.js` with a `sectionId` matching the `id` prop on
   the section's root element.

## Known Follow-ups

These were intentionally left as-is because they change *behavior*, not just
file structure — flagging them here for a future pass:

- `Contact`, `Testimonial`, and `Profession` sections exist but are commented
  out in `src/pages/Home.jsx` pending final content.
- `HappyClients.jsx` fetches brand SVG icons from third-party CDNs
  (`simpleicons.org`, `unpkg.com`, `jsdelivr.net`) at runtime. This means
  those icons require an internet connection at page-load and may show a
  brief placeholder while loading. Consider vendoring the SVGs locally under
  `public/icons/` for reliability and performance.

## Deployment

The site deploys to GitHub Pages via `gh-pages`:

```bash
npm run deploy
```

This runs `vite build` (via `predeploy`) and publishes the `dist/` folder to
the `gh-pages` branch.
