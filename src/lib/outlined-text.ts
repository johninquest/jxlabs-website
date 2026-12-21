import { create, type Font } from 'fontkitten';
import fontDataUrl from '../assets/fonts/public-sans-latin-400.woff2?inline';

let cachedFont: Font | undefined;

export function loadPublicSansFont(): Font {
  if (!cachedFont) {
    const base64 = fontDataUrl.slice(fontDataUrl.indexOf(',') + 1);
    const font = create(Buffer.from(base64, 'base64'));
    if (font.isCollection) {
      throw new Error('Expected a single font file, got a font collection.');
    }
    cachedFont = font;
  }
  return cachedFont;
}

export interface OutlinedTextOptions {
  /** CSS line-height multiplier for multi-line text. Defaults to 1.8 (matches .imprint-section p). */
  lineHeight?: number;
  fill?: string;
}

export function renderOutlinedTextSvg(lines: string[], options: OutlinedTextOptions = {}): string {
  const { lineHeight = 1.8, fill = '#666666' } = options;
  const font = loadPublicSansFont();
  const { ascent, descent, unitsPerEm } = font;

  // Single-line output stays tightly cropped so it can sit inline on the text baseline.
  const singleLine = lines.length === 1;
  const lineStep = singleLine ? ascent - descent : lineHeight * unitsPerEm;
  const halfLeading = singleLine ? 0 : (lineStep - (ascent - descent)) / 2;

  let minX = 0;
  let maxX = 0;
  const paths: string[] = [];

  lines.forEach((line, lineIndex) => {
    const baseline = halfLeading + ascent + lineIndex * lineStep;
    let x = 0;
    for (const char of line) {
      const codePoint = char.codePointAt(0)!;
      if (!font.hasGlyphForCodePoint(codePoint)) {
        throw new Error(
          `Outlined text contains "${char}" (U+${codePoint.toString(16).toUpperCase()}), which is not in the bundled Public Sans latin subset.`
        );
      }

      const glyph = font.glyphForCodePoint(codePoint);
      if (glyph.path.commands.length > 0) {
        // Flip Y (font coordinates go up) and move the baseline to the line's baseline.
        const path = glyph.path.transform(1, 0, 0, -1, x, baseline);
        const bbox = path.bbox;
        minX = Math.min(minX, bbox.minX);
        maxX = Math.max(maxX, bbox.maxX);
        paths.push(path.toSVG());
      }
      x += glyph.advanceWidth;
    }
    maxX = Math.max(maxX, x);
  });

  const width = maxX - minX;
  const height = lines.length * lineStep;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX} 0 ${width} ${height}"><path fill="${fill}" d="${paths.join('')}"/></svg>`;
}
