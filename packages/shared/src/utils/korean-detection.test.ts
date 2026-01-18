import { describe, it, expect } from 'vitest';
import {
  countHangulChars,
  getHangulRatio,
  isKoreanByHeuristic,
  isKoreanLanguageCode,
  detectKorean,
} from './korean-detection';

describe('countHangulChars', () => {
  it('should count Hangul syllables correctly', () => {
    expect(countHangulChars('안녕하세요')).toBe(5);
    expect(countHangulChars('Hello')).toBe(0);
    expect(countHangulChars('Hello 안녕')).toBe(2);
  });

  it('should count Hangul Jamo', () => {
    expect(countHangulChars('ㄱㄴㄷ')).toBe(3);
  });

  it('should handle empty strings', () => {
    expect(countHangulChars('')).toBe(0);
  });
});

describe('getHangulRatio', () => {
  it('should calculate ratio correctly', () => {
    expect(getHangulRatio('안녕하세요')).toBe(1);
    expect(getHangulRatio('Hello')).toBe(0);
    // '안녕 Hello' = 2 Hangul, 7 non-whitespace chars
    expect(getHangulRatio('안녕 Hello')).toBeCloseTo(2 / 7, 2);
  });

  it('should ignore whitespace in calculation', () => {
    expect(getHangulRatio('안녕   하세요')).toBe(1);
  });

  it('should return 0 for empty or whitespace-only strings', () => {
    expect(getHangulRatio('')).toBe(0);
    expect(getHangulRatio('   ')).toBe(0);
  });
});

describe('isKoreanByHeuristic', () => {
  it('should return true for Korean-dominant text', () => {
    expect(isKoreanByHeuristic('이것은 한국어 텍스트입니다')).toBe(true);
    expect(isKoreanByHeuristic('한국어 스킬을 검색합니다')).toBe(true);
  });

  it('should return false for non-Korean text', () => {
    expect(isKoreanByHeuristic('This is English text')).toBe(false);
    expect(isKoreanByHeuristic('これは日本語です')).toBe(false);
  });

  it('should handle mixed text based on threshold', () => {
    // With default 0.3 threshold
    expect(isKoreanByHeuristic('안녕 Hello World')).toBe(false); // 2/13 < 0.3
    expect(isKoreanByHeuristic('안녕하세요 Hi')).toBe(true); // 5/7 > 0.3
  });

  it('should respect custom threshold', () => {
    expect(isKoreanByHeuristic('안녕 Hello', 0.1)).toBe(true);
    expect(isKoreanByHeuristic('안녕 Hello', 0.5)).toBe(false);
  });
});

describe('isKoreanLanguageCode', () => {
  it('should recognize Korean language codes', () => {
    expect(isKoreanLanguageCode('ko')).toBe(true);
    expect(isKoreanLanguageCode('KO')).toBe(true);
    expect(isKoreanLanguageCode('kor')).toBe(true);
    expect(isKoreanLanguageCode('korean')).toBe(true);
    expect(isKoreanLanguageCode('Korean')).toBe(true);
  });

  it('should return false for non-Korean codes', () => {
    expect(isKoreanLanguageCode('en')).toBe(false);
    expect(isKoreanLanguageCode('ja')).toBe(false);
    expect(isKoreanLanguageCode('zh')).toBe(false);
  });

  it('should handle null/undefined', () => {
    expect(isKoreanLanguageCode(null)).toBe(false);
    expect(isKoreanLanguageCode(undefined)).toBe(false);
  });
});

describe('detectKorean', () => {
  it('should use manual override when provided', () => {
    expect(detectKorean({ manualOverride: true })).toBe(true);
    expect(detectKorean({ manualOverride: false })).toBe(false);
    expect(
      detectKorean({
        languageDeclared: 'ko',
        manualOverride: false,
      })
    ).toBe(false);
  });

  it('should check declared language', () => {
    expect(detectKorean({ languageDeclared: 'ko' })).toBe(true);
    expect(detectKorean({ languageDeclared: 'en' })).toBe(false);
  });

  it('should fall back to heuristic detection', () => {
    expect(detectKorean({ title: '한국어 스킬 제목' })).toBe(true);
    expect(detectKorean({ description: '이것은 설명입니다' })).toBe(true);
    expect(detectKorean({ title: 'English Title' })).toBe(false);
  });

  it('should combine text for heuristic', () => {
    expect(
      detectKorean({
        title: 'Skill',
        description: '한국어 설명입니다',
      })
    ).toBe(true);
  });

  it('should return false when no signals', () => {
    expect(detectKorean({})).toBe(false);
  });
});
