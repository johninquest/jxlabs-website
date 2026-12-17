# JohnX Labs Website

Static site for [johnxlabs.de](https://johnxlabs.de), built with [Astro](https://astro.build) and hosted on Netlify.

## Project structure

```text
/
├── public/
│   └── robots.txt          # references /sitemap-index.xml
├── src/
│   ├── components/
│   │   ├── Layout.astro    # <head>: canonical, favicon, Open Graph, Twitter
│   │   ├── Header.astro
│   │   └── Footer.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── imprint.astro
│   │   ├── privacy.astro
│   │   └── 404.astro       # emitted as dist/404.html, served by Netlify
│   └── styles/
│       └── global.css
└── astro.config.mjs
```

## Requirements

- Node.js **26 LTS** (pinned in `.nvmrc`, which Netlify uses for the build)
- npm >= 9.6.5

## Commands

| Command           | Action                                        |
| :---------------- | :-------------------------------------------- |
| `npm install`     | Installs dependencies                         |
| `npm run dev`     | Starts local dev server at `localhost:4321`   |
| `npm run build`   | Builds the production site to `./dist/`       |
| `npm run preview` | Preview the build locally, before deploying   |

## SEO notes

- `site` in `astro.config.mjs` must stay `https://johnxlabs.de` — it is the single source of truth for canonical URLs and sitemap entries. Netlify redirects `www` and plain HTTP to this apex origin.
- `trailingSlash: 'always'` matches what Netlify actually serves (`/imprint/`, not `/imprint`). Keep internal links in the trailing-slash form so crawlers don't pay a redirect hop.
- `@astrojs/sitemap` generates `dist/sitemap-index.xml` → `dist/sitemap-0.xml`. The `filter` in `astro.config.mjs` keeps `404.html` out of the index.
- `public/robots.txt` must point at **`sitemap-index.xml`**. If the sitemap integration is ever removed, update or drop that `Sitemap:` line — a dead reference is reported as an error in Google Search Console.
- `Layout.astro` accepts an optional `image` prop for `og:image`. It is unused today because `public/` only contains an SVG, which search engines and social platforms do not render as a preview image. Add a 1200×630 raster (e.g. `public/og.png`) and pass `image="/og.png"` to enable it.

## Upgrading Astro

Astro 7.x is available but is a major upgrade with breaking changes relevant to this codebase: the new Rust compiler errors on unclosed tags instead of silently correcting them, and `compressHTML` defaults to `'jsx'`, which strips whitespace between inline elements. Upgrade deliberately and diff the rendered output.
