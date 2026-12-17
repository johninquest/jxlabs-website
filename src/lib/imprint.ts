export const DEFAULT_ADDRESS_LINES = ['Gartenstr. 14', '97072 Würzburg', 'Germany'];

/** Splits IMPRINT_ADDRESS on newlines or `|` separators into trimmed, non-empty lines. */
export function parseAddressLines(raw: string | undefined): string[] {
  const value = (raw ?? '').trim();
  if (!value) return [];
  return value
    .split(/\r?\n|\|/)
    .map((line) => line.trim().replace(/\s+/g, ' '))
    .filter(Boolean);
}

export function getAddressLines(): string[] {
  const lines = parseAddressLines(import.meta.env.IMPRINT_ADDRESS);
  return lines.length > 0 ? lines : DEFAULT_ADDRESS_LINES;
}
