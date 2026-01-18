/**
 * Hangul Unicode ranges:
 * - Hangul Jamo: U+1100 - U+11FF
 * - Hangul Compatibility Jamo: U+3130 - U+318F
 * - Hangul Syllables: U+AC00 - U+D7AF
 * - Hangul Jamo Extended-A: U+A960 - U+A97F
 * - Hangul Jamo Extended-B: U+D7B0 - U+D7FF
 */
const HANGUL_REGEX =
  /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF\uA960-\uA97F\uD7B0-\uD7FF]/g;

/**
 * Count the number of Hangul characters in a string
 */
export function countHangulChars(text: string): number {
  const matches = text.match(HANGUL_REGEX);
  return matches ? matches.length : 0;
}

/**
 * Calculate the ratio of Hangul characters to total non-whitespace characters
 */
export function getHangulRatio(text: string): number {
  if (!text || text.trim().length === 0) {
    return 0;
  }

  const nonWhitespace = text.replace(/\s/g, '');
  if (nonWhitespace.length === 0) {
    return 0;
  }

  const hangulCount = countHangulChars(text);
  return hangulCount / nonWhitespace.length;
}

/**
 * Determine if a text is Korean based on Hangul ratio
 * Default threshold: 30% of non-whitespace characters are Hangul
 */
export function isKoreanByHeuristic(text: string, threshold = 0.3): boolean {
  return getHangulRatio(text) >= threshold;
}

/**
 * Check if a language code indicates Korean
 */
export function isKoreanLanguageCode(languageCode: string | null | undefined): boolean {
  if (!languageCode) return false;

  const normalized = languageCode.toLowerCase().trim();
  return normalized === 'ko' || normalized === 'kor' || normalized === 'korean';
}

/**
 * Determine if content is Korean using multiple signals
 *
 * Priority:
 * 1. Explicit language declaration
 * 2. Manual override (if provided)
 * 3. Heuristic detection on content
 */
export function detectKorean(options: {
  languageDeclared?: string | null;
  title?: string | null;
  description?: string | null;
  content?: string | null;
  manualOverride?: boolean | null;
  threshold?: number;
}): boolean {
  const { languageDeclared, title, description, content, manualOverride, threshold = 0.3 } = options;

  // Manual override takes precedence
  if (manualOverride !== undefined && manualOverride !== null) {
    return manualOverride;
  }

  // Check declared language
  if (isKoreanLanguageCode(languageDeclared)) {
    return true;
  }

  // Combine text for heuristic detection
  const combinedText = [title, description, content].filter(Boolean).join(' ');

  if (combinedText.length > 0) {
    return isKoreanByHeuristic(combinedText, threshold);
  }

  return false;
}
