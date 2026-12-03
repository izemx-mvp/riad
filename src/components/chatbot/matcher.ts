/**
 * Intent matcher for the scripted concierge. Pure functions, no React, no network.
 *
 * - normalize(): lowercase, strip accents and punctuation
 * - stem(): light FR/EN stemming so "chambres" ≈ "chambre", "booked" ≈ "book"
 * - tokens match exactly, by prefix (≥ 5 letters) or within a small edit distance
 * - multi-word keywords ("petit dejeuner") must match every word and weigh more
 */

export type Keywords = { fr: readonly string[]; en: readonly string[] };
export type MatchableIntent<Id extends string = string> = { id: Id; keywords: Keywords };
export type MatchResult<Id extends string = string> = { id: Id; score: number };

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[’'`´]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function stem(token: string): string {
  let t = token;
  if (t.length > 3 && (t.endsWith("s") || t.endsWith("x"))) t = t.slice(0, -1);
  if (t.length > 5 && t.endsWith("ing")) t = t.slice(0, -3);
  else if (t.length > 5 && t.endsWith("ed")) t = t.slice(0, -2);
  while (t.length > 4 && t.endsWith("e")) t = t.slice(0, -1);
  return t;
}

export function tokenize(input: string): string[] {
  const n = normalize(input);
  return n ? n.split(" ").map(stem) : [];
}

/** Damerau–Levenshtein distance (adjacent transpositions count as one edit). */
export function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, d[i - 2]![j - 2]! + 1);
      }
      d[i]![j] = v;
    }
  }
  return d[a.length]![b.length]!;
}

/** How well one input token matches one keyword token: 1 exact, 0.9 prefix, 0.8 typo, 0 none. */
export function tokenScore(input: string, keyword: string): number {
  if (input === keyword) return 1;
  if (keyword.length >= 5 && input.startsWith(keyword)) return 0.9;
  if (input.length >= 5 && keyword.startsWith(input)) return 0.9;
  const allowed = keyword.length >= 8 ? 2 : keyword.length >= 5 ? 1 : 0;
  if (allowed > 0 && Math.abs(input.length - keyword.length) <= allowed) {
    if (editDistance(input, keyword) <= allowed) return 0.8;
  }
  return 0;
}

/** Score of a keyword (one or several words) against the input tokens. */
export function keywordScore(inputTokens: string[], keyword: string): number {
  const kTokens = tokenize(keyword);
  if (kTokens.length === 0) return 0;
  let total = 0;
  for (const k of kTokens) {
    let best = 0;
    for (const tok of inputTokens) best = Math.max(best, tokenScore(tok, k));
    if (best === 0) return 0;
    total += best;
  }
  // Multi-word keywords are more specific: give them extra weight.
  return kTokens.length > 1 ? total + 0.5 : total;
}

export function scoreIntent(inputTokens: string[], intent: MatchableIntent): number {
  let score = 0;
  for (const kw of [...intent.keywords.fr, ...intent.keywords.en]) {
    score += keywordScore(inputTokens, kw);
  }
  return score;
}

/**
 * Best matching intent, or null when nothing scores at least `threshold`.
 * Both languages are checked whatever the site language, since guests mix them.
 * On a tie the intent listed first wins.
 */
export function matchIntent<Id extends string>(
  input: string,
  intents: readonly MatchableIntent<Id>[],
  threshold = 0.8,
): MatchResult<Id> | null {
  const tokens = tokenize(input);
  if (tokens.length === 0) return null;
  let best: MatchResult<Id> | null = null;
  for (const intent of intents) {
    const score = scoreIntent(tokens, intent);
    if (score >= threshold && (!best || score > best.score)) best = { id: intent.id, score };
  }
  return best;
}

const NUMBER_WORDS: Record<string, number> = {
  un: 1,
  une: 1,
  one: 1,
  deux: 2,
  two: 2,
  trois: 3,
  three: 3,
  quatre: 4,
  four: 4,
  cinq: 5,
  five: 5,
  six: 6,
};

const PARTY_NOUNS =
  /^(personne|pers|people|person|adult|adulte|guest|voyageur|pax|enfant|children|child|kid|bebe|baby)/;

/**
 * Number of guests mentioned in free text: "4 personnes", "2 adults and 1 child",
 * "deux adultes". "famille" / "family" with no number counts as 3.
 */
export function extractPartySize(input: string): number | undefined {
  const words = normalize(input).split(" ");
  let total = 0;
  let found = false;
  for (let i = 0; i < words.length; i++) {
    const w = words[i]!;
    const n = /^\d+$/.test(w) ? Number(w) : NUMBER_WORDS[w];
    if (n === undefined || n <= 0 || n > 20) continue;
    const next = words[i + 1] ?? "";
    if (PARTY_NOUNS.test(next)) {
      total += n;
      found = true;
      i++;
    }
  }
  if (found) return total;
  if (/\b(famille|family|familial|familiale)\b/.test(normalize(input))) return 3;
  return undefined;
}

/** Dates typed in the chat: 2027-05-12, 12/05/2027, 12-05-27, 12.05.2027 → "2027-05-12". */
export function parseDate(input: string): string | undefined {
  const s = input.trim();
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  let y: number, mo: number, d: number;
  if (m) {
    y = Number(m[1]);
    mo = Number(m[2]);
    d = Number(m[3]);
  } else {
    m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})$/.exec(s);
    if (!m) return undefined;
    d = Number(m[1]);
    mo = Number(m[2]);
    y = Number(m[3]);
    if (y < 100) y += 2000;
  }
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) {
    return undefined;
  }
  return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
