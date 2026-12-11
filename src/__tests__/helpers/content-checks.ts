/** Shared checks for the neighbourhood and district content tests. */

export const words = (s: string): string[] => s.split(/\s+/).filter(Boolean);

export const wordCount = (s: string): number => words(s).length;

/** The type comments give a range; the tests allow 15% either side. */
export function inRange(n: number, min: number, max: number, slack = 0.15) {
  return (
    n >= Math.floor(min * (1 - slack)) && n <= Math.ceil(max * (1 + slack))
  );
}

/** Words that must never appear in location copy (unprovable claims). */
export const BANNED = [
  /(?:the|our|city's|india's|kolkata's) best/i,
  /best (?:interior|designers?|design|studio|quality|price|rated|in (?:kolkata|india|the city))/i,
  /\bno\.\s?1\b/i,
  /\bnumber one\b/i,
  /\bleading\b/i,
  /\bpremier\b/i,
  /\bguaranteed?\b/i,
  /\baward/i,
  /\bluxurious\b/i,
];

export function bannedHits(text: string): string[] {
  return BANNED.filter((re) => re.test(text)).map((re) => re.source);
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

/** The set of 6-word sequences in a text. */
export function shingles(text: string, size = 6): Set<string> {
  const w = norm(text);
  const out = new Set<string>();
  for (let i = 0; i + size <= w.length; i++)
    out.add(w.slice(i, i + size).join(' '));
  return out;
}

export function jaccard(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

/** Worst pair over a list of texts, for a readable failure message. */
export function worstOverlap(items: { id: string; text: string }[]): {
  a: string;
  b: string;
  score: number;
} {
  const sets = items.map((i) => ({ id: i.id, s: shingles(i.text) }));
  let worst = { a: '', b: '', score: 0 };
  for (let i = 0; i < sets.length; i++)
    for (let j = i + 1; j < sets.length; j++) {
      const score = jaccard(sets[i].s, sets[j].s);
      if (score > worst.score) worst = { a: sets[i].id, b: sets[j].id, score };
    }
  return worst;
}
