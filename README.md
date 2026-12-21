# JohnX Labs Website

Static site for [johnxlabs.de](https://johnxlabs.de), built with [Astro](https://astro.build) and hosted on Netlify.

## Project structure

```text
/
├── public/
│   ├── _headers            # X-Robots-Tag: noindex, nofollow for /sys/
│   └── robots.txt          # references /sitemap-index.xml
├── src/
│   ├── components/
│   │   ├── Layout.astro    # <head>: canonical, favicon, Open Graph, Twitter
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── SocialLinks.astro  # LinkedIn / Twitter / Instagram links
│   │   ├── ProjectGrid.astro  # "Selected work" section + reveal-on-scroll
│   │   └── ProjectCard.astro  # single project card
│   ├── content/
│   │   └── projects/       # one Markdown file per showcased project
│   ├── content.config.ts   # projects collection schema
│   ├── assets/
│   │   └── projects/       # optional cover images (imported via frontmatter)
│   ├── assets/
│   │   └── fonts/          # Public Sans latin subset + OFL license (for imprint SVGs)
│   ├── lib/
│   │   ├── outlined-text.ts  # fontkitten glyph outlines -> SVG paths
│   │   ├── imprint.ts        # IMPRINT_ADDRESS parsing + default address
│   │   └── social.ts         # social profile URLs (empty = hidden)
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── imprint.astro
│   │   ├── imprint-name.svg.ts     # build-time outlined SVG of IMPRINT_NAME
│   │   ├── imprint-address.svg.ts  # build-time outlined SVG of IMPRINT_ADDRESS
│   │   ├── privacy.astro
│   │   ├── sys.astro       # unlisted build info, noindex + nofollow
│   │   └── 404.astro       # emitted as dist/404.html, served by Netlify
│   └── styles/
│       └── global.css
└── astro.config.mjs
```

## Imprint name and address

The owner's name and address on `/imprint/` are rendered as outlined SVGs (`/imprint-name.svg`, `/imprint-address.svg`) instead of HTML text, so simple scrapers cannot copy them from the page source. Both are generated at build time from environment variables using the bundled Public Sans latin subset (`src/assets/fonts/public-sans-latin-400.woff2`) via `src/lib/outlined-text.ts`.

- Set `IMPRINT_NAME` and `IMPRINT_ADDRESS` in a local `.env` (see `.env.example`) and in Netlify site environment variables. They are not `PUBLIC_` variables, so they are never inlined into client bundles.
- `IMPRINT_ADDRESS` lines are separated by `|` (or newlines). If unset, the build warns and uses `Gartenstr. 14 | 97072 Würzburg | Germany`.
- If `IMPRINT_NAME` is unset, the build warns and renders `[Your Name]`.
- Characters outside the Public Sans latin subset fail the build with a clear error.
- This is deterrence only: OCR, headless browsers, or matching the glyph outlines against Public Sans can still recover the text, and screen readers will not read it (generic `alt` text).
- The bundled subset is the same woff2 Astro downloads for the site font. After changing the `fonts` config, copy it from the build output (`dist/_astro/fonts/*.woff2`) to `src/assets/fonts/public-sans-latin-400.woff2`.

## Typography

The site-wide font is **Public Sans**, weight 400 only, registered in `astro.config.mjs` through Astro's Google font provider and rendered with `<Font cssVariable="--font-public-sans" />` in `src/components/Layout.astro`. Astro downloads and self-hosts the latin subset at build time, so there is no `fonts.googleapis.com` request and no third-party font origin.

Because only 400 is loaded, headings and labels use `font-weight: 400` and hierarchy comes from size, colour and letter-spacing. `strong` / `b` still render faux-bold (the browser synthesises it) so semantic emphasis stays visible. Do not redeclare `--font-public-sans` in CSS — Astro injects it, along with a metric-matched system fallback.

## Social links

LinkedIn, Twitter / X and Instagram profiles are configured in `src/lib/social.ts`. Leave a `url` empty to hide that profile; the footer and About page only render configured links.

## Hidden system page

`/sys/` shows build-time information (package version, Astro and Node versions, route count, build mode/time, site URL). It is unlisted, excluded from the sitemap, marked `noindex, nofollow` in the page head, and served with an `X-Robots-Tag: noindex, nofollow` header from `public/_headers`. It is not linked from the site.

This is not access control: the page is still publicly reachable by URL, and the repository is public. Use Netlify password protection / Basic Auth if the page needs to be restricted.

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

## Adding a project

Create a Markdown file in `src/content/projects/` (the filename becomes the entry id). Frontmatter is validated at build time by `src/content.config.ts`:

```yaml
---
title: Signal Atlas            # required
tagline: One sentence about what it is and why it exists.  # required
year: 2026                     # required
status: live                   # live | beta | experiment | archived (default: live)
tags: [Astro, TypeScript]      # optional
url: https://example.com       # live site — at least one of url / repo is required
repo: https://github.com/...   # source code
cover: ../../assets/projects/signal-atlas.png  # optional, relative to the Markdown file
accent: '#4a9eff'              # optional 6-digit hex; tints the card and fallback art
featured: true                 # optional; spans two columns on desktop
order: 10                      # optional; higher sorts first (then year desc, then title)
draft: false                   # optional; drafts show in `npm run dev` only
---
```

- **Cover images** live in `src/assets/projects/` and are optimized by `astro:assets`. Without a cover, the card renders a generated gradient + monogram using `accent`.
- **Sorting**: `order` descending, then `year` descending, then `title`.
- **Drafts**: entries with `draft: true` are visible in development and excluded from production builds.
- **No detail pages**: cards link straight to `url` and/or `repo` in a new tab.

## SEO notes

- `site` in `astro.config.mjs` must stay `https://johnxlabs.de` — it is the single source of truth for canonical URLs and sitemap entries. Netlify redirects `www` and plain HTTP to this apex origin.
- `trailingSlash: 'always'` matches what Netlify actually serves (`/imprint/`, not `/imprint`). Keep internal links in the trailing-slash form so crawlers don't pay a redirect hop.
- `@astrojs/sitemap` generates `dist/sitemap-index.xml` → `dist/sitemap-0.xml`. The `filter` in `astro.config.mjs` keeps `404.html` and `/sys/` out of the index.
- `public/robots.txt` must point at **`sitemap-index.xml`**. If the sitemap integration is ever removed, update or drop that `Sitemap:` line — a dead reference is reported as an error in Google Search Console.
- `Layout.astro` accepts an optional `image` prop for `og:image`. It is unused today because `public/` only contains an SVG, which search engines and social platforms do not render as a preview image. Add a 1200×630 raster (e.g. `public/og.png`) and pass `image="/og.png"` to enable it.

## Upgrading Astro

Astro 7.x is available but is a major upgrade with breaking changes relevant to this codebase: the new Rust compiler errors on unclosed tags instead of silently correcting them, and `compressHTML` defaults to `'jsx'`, which strips whitespace between inline elements. Upgrade deliberately and diff the rendered output.
