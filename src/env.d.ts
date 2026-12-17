/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Name rendered as outlined SVG on the imprint page. Set in .env / Netlify env vars. */
  readonly IMPRINT_NAME?: string;
  /** Address rendered as outlined SVG on the imprint page. Lines separated by newlines or `|`. */
  readonly IMPRINT_ADDRESS?: string;
}
