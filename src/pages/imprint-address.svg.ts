import type { APIRoute } from 'astro';
import { getAddressLines, parseAddressLines } from '../lib/imprint';
import { renderOutlinedTextSvg } from '../lib/outlined-text';

export const GET: APIRoute = () => {
  if (parseAddressLines(import.meta.env.IMPRINT_ADDRESS).length === 0) {
    console.warn('IMPRINT_ADDRESS is not set; using the default address on the imprint page.');
  }

  return new Response(renderOutlinedTextSvg(getAddressLines()), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
};
