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
      // A 404 page is an error placeholder, not an indexable page.
      filter: (page) => !page.includes('/404')
    })
  ],
  
  // Font configuration for Google Font Inter
  fonts: [{
    provider: fontProviders.google(),
    name: 'Inter',
    cssVariable: '--font-inter',
    weights: [400, 500, 600, 700],
    styles: ['normal']
  }]
});
