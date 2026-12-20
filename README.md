# Maitee Batista · UI/UX Portfolio

Source for [maiteebatista.site](https://maiteebatista.site), the portfolio of Maitee Batista, a UI/UX designer in Santo Domingo. The site is a single page in Spanish that presents her services, design process and selected projects, and ends with a contact form.

## Stack

- [Astro 5](https://astro.build), static output, one route (`src/pages/index.astro`)
- Plain CSS in a single global stylesheet (`src/styles/global.css`)
- `astro:assets` for optimized project images
- [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/) for `sitemap-index.xml`
- [Bun](https://bun.sh) as the package manager

## Getting started

```sh
bun install
bun dev        # http://localhost:4321
bun run build  # production build in ./dist
bun preview    # serve the production build
```

## Project structure

```text
src/
├── assets/portfolio/   Project screenshots and profile photo
├── components/         One component per page section (Hero, About, Services, Projects, Process, Contact…)
├── data/
│   ├── content.ts      Nav links, services, process steps, certifications
│   └── projects.ts     Portfolio projects (title, description, image, Figma link)
├── layouts/Layout.astro  <head>: SEO, Open Graph, JSON-LD, analytics, fonts
├── pages/index.astro   Composes the sections
├── scripts/            Scroll reveal effects and the contact form
├── styles/global.css   All site styles
└── config.ts           Contact API base URL
public/                 favicon, Open Graph image, robots.txt
```

## Editing content

- **Add or change a project:** put the image in `src/assets/portfolio/`, import it in `src/data/projects.ts` and add an entry to the array.
- **Services, process steps, certifications, nav:** edit `src/data/content.ts`.
- **Page title, description, social preview:** edit the props in `src/layouts/Layout.astro`.

## Contact form

The form posts JSON to `<CONTACT_API_BASE>/api/contact`. That endpoint is a Vercel serverless function that lives in a separate project, not in this repo. The base URL is set in `src/config.ts` and can be overridden at build time:

```sh
PUBLIC_CONTACT_API_URL=https://your-api.example.com bun run build
```

The backend's `ALLOWED_ORIGINS` must include `https://maiteebatista.site`.

## Deployment

Every push to `main` builds and deploys the site to GitHub Pages through `.github/workflows/deploy.yml`.
