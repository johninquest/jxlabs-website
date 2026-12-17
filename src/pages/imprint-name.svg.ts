import type { APIRoute } from 'astro';
import { renderOutlinedTextSvg } from '../lib/outlined-text';

const FALLBACK_NAME = '[Your Name]';

export const GET: APIRoute = () => {
  const configured = (import.meta.env.IMPRINT_NAME ?? '').trim().replace(/\s+/g, ' ');
  let name = configured;
  if (!name) {
    console.warn('IMPRINT_NAME is not set; using placeholder name on the imprint page.');
    name = FALLBACK_NAME;
  }

  return new Response(renderOutlinedTextSvg([name]), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
};
