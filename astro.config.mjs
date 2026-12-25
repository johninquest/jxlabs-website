// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Site URL: used for canonical links and absolute sitemap URLs.
  // Must be the canonical host (Netlify redirects www -> apex).
  site: 'https://johnxlabs.de',
  
  // Build output directory
  outDir: './dist',
  
  // Netlify serves every page at a trailing-slash URL (/imprint/), so keep
  // generated routes, canonicals and sitemap entries on that same form.
  trailingSlash: 'always',
  
  // Disable Astro dev toolbar
  devToolbar: {
    enabled: false
  },
  
  // Generates /sitemap-index.xml -> /sitemap-0.xml, referenced by public/robots.txt.
  // Only the documented keys are accepted (the options schema is strict), so URL
  // shape comes from the global `trailingSlash` setting above.
  integrations: [
    sitemap({
      // A 404 page is an error placeholder, and /sys/ is an unlisted build-info page.
      // Feeds, LLM discovery files and generated imprint SVGs are not HTML pages.
      filter: (page) => {
        const { pathname } = new URL(page);
        if (/^\/(404|sys)(\/|\.|$)/.test(pathname)) return false;
        if (/^\/(rss\.xml|llms\.txt|llms-full\.txt)$/.test(pathname)) return false;
        if (/^\/imprint-(name|address)\.svg$/.test(pathname)) return false;
        return true;
      }
    })
  ],
  
  // Site-wide font: Public Sans, fetched from Google at build time and served from
  // our own origin. Only 400 is loaded, so hierarchy comes from size, colour and
  // spacing rather than weight.
  // The variable is injected by <Font /> in Layout.astro; do not redeclare it.
  fonts: [{
    provider: fontProviders.google(),
    name: 'Public Sans',
    cssVariable: '--font-public-sans',
    weights: [400],
    styles: ['normal'],
    fallbacks: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
  }]
});
