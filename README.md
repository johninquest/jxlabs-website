# JohnX Labs Website

Static site for [johnxlabs.de](https://johnxlabs.de), built with [Astro](https://astro.build) and hosted on Netlify.

## Project structure

```text
/
├── public/
│   ├── _headers            # X-Robots-Tag: noindex, nofollow for /sys/
│   └── robots.txt          # sitemap reference + explicit AI crawler allowances
├── src/
│   ├── components/
│   │   ├── Layout.astro    # <head>: canonical, robots, Open Graph, Twitter, JSON-LD
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── SocialLinks.astro  # LinkedIn / Twitter / Instagram links
│   │   ├── ShareBar.astro     # copy-link + native share buttons for blog posts
│   │   ├── ProjectGrid.astro  # "Selected work" section + reveal-on-scroll
│   │   └── ProjectCard.astro  # single project card
│   ├── content/
│   │   ├── blog/           # one Markdown file per blog post
│   │   └── projects/       # one Markdown file per showcased project
│   ├── content.config.ts   # projects + blog collection schemas
│   ├── assets/
│   │   └── projects/       # optional cover images (imported via frontmatter)
│   ├── assets/
│   │   └── fonts/          # Public Sans latin subset + OFL license (for imprint SVGs)
│   ├── lib/
│   │   ├── blog.ts           # blog sorting, URLs, dates, reading time
│   │   ├── projects.ts       # shared project sorting
│   │   ├── seo.ts            # site constants + JSON-LD builders
│   │   ├── outlined-text.ts  # fontkitten glyph outlines -> SVG paths
│   │   ├── imprint.ts        # IMPRINT_ADDRESS parsing + default address
│   │   └── social.ts         # social profile URLs (empty = hidden)
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── blog/
│   │   │   ├── index.astro    # blog index
│   │   │   └── [slug].astro   # blog post page
│   │   ├── imprint.astro
│   │   ├── imprint-name.svg.ts     # build-time outlined SVG of IMPRINT_NAME
│   │   ├── imprint-address.svg.ts  # build-time outlined SVG of IMPRINT_ADDRESS
│   │   ├── llms.txt.ts        # concise GEO summary for LLMs
│   │   ├── llms-full.txt.ts   # full project + blog text for LLMs
│   │   ├── rss.xml.ts         # blog RSS feed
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

## Blog

Posts live in `src/content/blog/` as Markdown files. The filename becomes the URL slug (`/blog/<slug>/`). Frontmatter is validated by `src/content.config.ts`:

```yaml
---
title: "Post title"            # required
description: "One-sentence summary used in cards, meta tags and RSS."  # required
pubDate: 2026-12-25            # required
updatedDate: 2026-12-26        # optional
author: JohnX Labs             # optional, defaults to JohnX Labs
tags: [AI, Web]                # optional
draft: false                   # optional; drafts show in `npm run dev` only
---
```

- Posts are sorted newest first by `pubDate`.
- Each post renders with breadcrumbs, reading time, `BlogPosting` + `BreadcrumbList` JSON-LD, and a `ShareBar` (copy link + native share where supported).
- The blog index is at `/blog/`; the RSS feed is at `/rss.xml`.
- `ShareBar` uses the Clipboard API with an `execCommand('copy')` fallback and `navigator.share` when available. No third-party scripts or tracking.

## SEO and GEO notes

- `site` in `astro.config.mjs` must stay `https://johnxlabs.de` — it is the single source of truth for canonical URLs, JSON-LD and sitemap entries. Netlify redirects `www` and plain HTTP to this apex origin.
- `trailingSlash: 'always'` matches what Netlify actually serves (`/imprint/`, not `/imprint`). Keep internal links in the trailing-slash form so crawlers don't pay a redirect hop.
- `Layout.astro` emits a single `@graph` JSON-LD block (`Organization`, `WebSite`, `WebPage` plus page-specific nodes) on indexable pages, and skips it on `noindex` pages. Pass `jsonLd` nodes from `src/lib/seo.ts` for page-specific schema.
- Indexable pages get `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`; `404` and `/sys/` stay `noindex` / `noindex, nofollow`.
- `@astrojs/sitemap` generates `dist/sitemap-index.xml` → `dist/sitemap-0.xml`. The `filter` in `astro.config.mjs` keeps `404.html`, `/sys/`, `/rss.xml`, `/llms.txt`, `/llms-full.txt` and the generated imprint SVGs out of the index.
- `public/robots.txt` points at `sitemap-index.xml` and explicitly allows major AI crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `anthropic-ai`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`).
- `/llms.txt` is a concise site summary for LLMs; `/llms-full.txt` includes full project and blog text. Both are generated from the content collections at build time.
- `Layout.astro` accepts an optional `image` prop for `og:image`. It is unused today because `public/` only contains an SVG, which search engines and social platforms do not render as a preview image. Add a 1200×630 raster (e.g. `public/og.png`) and pass `image="/og.png"` to enable it.

## Upgrading Astro

Astro 7.x is available but is a major upgrade with breaking changes relevant to this codebase: the new Rust compiler errors on unclosed tags instead of silently correcting them, and `compressHTML` defaults to `'jsx'`, which strips whitespace between inline elements. Upgrade deliberately and diff the rendered output.
