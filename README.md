# Gefan Yang Homepage

Personal academic homepage for <https://gefanyang.github.io>, built with Astro and Tailwind CSS.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Development

Install dependencies:

```bash
npm ci
```

Start the local development server:

```bash
npm run dev
```

Build the static site:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Pages

- `/`: profile, About Me, and News; the four latest news items are visible by default.
- `/publications/`: full publications and preprints, linked from the top-right navigation.

## Project Structure

- `src/data/profile.ts` stores profile, SEO, asset, and social link metadata.
- `src/data/news.ts` stores homepage updates.
- `src/data/publications.ts` stores the publication list.
- `src/components/` contains the sidebar, homepage content, and publication components.
- `src/layouts/BaseLayout.astro` owns the document head, canonical URL, SEO metadata, and favicons.
- `src/styles/global.css` contains the Tailwind 4 entrypoint and site styles.
- `public/assets/` contains static images and files copied through to the deployed site.

## Before publishing

- Keep private files outside the public directory. Everything in `public/` is copied to the site.
- Keep credentials in local environment files or the hosting provider’s secret settings.
- Run `npm run build` and preview both pages before merging into `main`.

## Deployment

GitHub Actions deploys `dist/` to GitHub Pages on pushes to `main`. The site is configured for the repository root at `https://gefanyang.github.io`, so no Astro `base` path is set.
