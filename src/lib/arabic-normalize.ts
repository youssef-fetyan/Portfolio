const ARABIC_DIACRITICS_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const ARABIC_TATWEEL_RE = /\u0640/g;

/**
 * Common Arabic transliterations mapped to canonical Latin technical terms
 * so any project mentioning Kafka/Spark/Power BI/Oracle/Airflow in its stack
 * automatically matches Arabic queries without requiring per-project aliases.
 */
const ARABIC_TECH_ALIASES: readonly (readonly [string, string])[] = [
  ['باور بي اي', 'power bi'],
  ['كافكا', 'kafka'],
  ['سبارك', 'spark'],
  ['بوستجرس', 'postgresql'],
  ['اوراكل', 'oracle'],
  ['ايرفلو', 'airflow'],
  ['نيفاي', 'nifi'],
  ['فلاسك', 'flask'],
  ['ازور', 'azure'],
  ['داكس', 'dax'],
  ['داشبورد', 'dashboard'],
  ['لوحه', 'dashboard'],
];

/**
 * Normalizes mixed English/Arabic strings for forgiving bilingual search:
 * - Strips Arabic tashkeel (diacritics) and tatweel
 * - Unifies Alef variants (أ/إ/آ/ٱ -> ا), Taa Marbuta (ة -> ه), Alef Maksura (ى -> ي),
 *   and Hamza seats (ؤ -> و, ئ -> ي)
 * - Strips markdown backticks, lowercases Latin text, and collapses whitespace
 */
export function normalizeForSearch(input: string): string {
  return input
    .replace(/`/g, '')
    .replace(ARABIC_DIACRITICS_RE, '')
    .replace(ARABIC_TATWEEL_RE, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function expandArabicAliases(normalizedQuery: string): string {
  let expanded = normalizedQuery;
  for (const [arTerm, enTerm] of ARABIC_TECH_ALIASES) {
    if (expanded.includes(arTerm)) {
      expanded = expanded.replaceAll(arTerm, enTerm);
    }
  }
  return expanded;
}

/**
 * Token-based AND match over normalized text so multi-word queries
 * (e.g. "kafka spark", "power bi", "باور بي آي", "99,441") match regardless of word order.
 */
export function matchesSearchQuery(haystack: string, rawQuery: string): boolean {
  const normalizedQuery = normalizeForSearch(rawQuery);
  if (normalizedQuery.length === 0) return true;

  const normalizedHaystack = normalizeForSearch(haystack);
  const directTokens = normalizedQuery.split(' ').filter((token) => token.length > 0);
  if (directTokens.every((token) => normalizedHaystack.includes(token))) {
    return true;
  }

  const expandedQuery = expandArabicAliases(normalizedQuery);
  if (expandedQuery !== normalizedQuery) {
    const expandedTokens = expandedQuery.split(' ').filter((token) => token.length > 0);
    return expandedTokens.every((token) => normalizedHaystack.includes(token));
  }

  return false;
}
