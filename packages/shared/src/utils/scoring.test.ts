import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  calculateStarsScore,
  calculateRecencyScore,
  calculateDocumentationScore,
  calculateQualityScore,
} from './scoring';

describe('calculateStarsScore', () => {
  it('should return 0 for 0 or negative stars', () => {
    expect(calculateStarsScore(0)).toBe(0);
    expect(calculateStarsScore(-5)).toBe(0);
  });

  it('should scale logarithmically', () => {
    const score1 = calculateStarsScore(1);
    const score10 = calculateStarsScore(10);
    const score100 = calculateStarsScore(100);
    const score1000 = calculateStarsScore(1000);

    // Scores should increase, but not linearly
    expect(score10).toBeGreaterThan(score1);
    expect(score100).toBeGreaterThan(score10);
    expect(score1000).toBeGreaterThan(score100);

    // Gap should decrease as stars increase
    expect(score10 - score1).toBeGreaterThan(score100 - score10);
  });

  it('should cap at 100', () => {
    expect(calculateStarsScore(1000000)).toBeLessThanOrEqual(100);
  });
});

describe('calculateRecencyScore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2024-06-15T00:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return 0 for null input', () => {
    expect(calculateRecencyScore(null)).toBe(0);
  });

  it('should return 100 for very recent updates', () => {
    expect(calculateRecencyScore('2024-06-14T00:00:00Z')).toBe(100);
    expect(calculateRecencyScore('2024-06-10T00:00:00Z')).toBe(100);
  });

  it('should decrease for older updates', () => {
    const recent = calculateRecencyScore('2024-06-01T00:00:00Z'); // 14 days
    const older = calculateRecencyScore('2024-05-01T00:00:00Z'); // 45 days
    const oldest = calculateRecencyScore('2024-01-01T00:00:00Z'); // ~166 days

    expect(recent).toBeGreaterThan(older);
    expect(older).toBeGreaterThan(oldest);
  });

  it('should give low scores to very old content', () => {
    const twoYearsAgo = calculateRecencyScore('2022-06-15T00:00:00Z');
    expect(twoYearsAgo).toBeLessThan(10);
  });
});

describe('calculateDocumentationScore', () => {
  it('should return 0 for empty inputs', () => {
    expect(calculateDocumentationScore({})).toBe(0);
  });

  it('should score description length', () => {
    expect(calculateDocumentationScore({ description: 'Short' })).toBe(5);
    expect(calculateDocumentationScore({ description: 'A'.repeat(50) })).toBe(15);
    expect(calculateDocumentationScore({ description: 'A'.repeat(100) })).toBe(20);
  });

  it('should score content length and quality', () => {
    const withHeadings = `
# Title
Some content

## Section 1
More content

## Section 2
Even more content
    `;
    const scoreWithHeadings = calculateDocumentationScore({ content: withHeadings });
    expect(scoreWithHeadings).toBeGreaterThan(20);
  });

  it('should reward code blocks', () => {
    const withCode = `
# Usage

\`\`\`javascript
const foo = bar();
\`\`\`
    `;
    const withoutCode = '# Usage\n\nJust text here';

    expect(calculateDocumentationScore({ content: withCode })).toBeGreaterThan(
      calculateDocumentationScore({ content: withoutCode })
    );
  });

  it('should reward usage/example sections', () => {
    const withUsage = '# 사용법\n이렇게 사용합니다';
    const withExample = '# Example\nHere is how to use it';
    const plain = '# Introduction\nThis is a tool';

    expect(calculateDocumentationScore({ content: withUsage })).toBeGreaterThan(
      calculateDocumentationScore({ content: plain })
    );
    expect(calculateDocumentationScore({ content: withExample })).toBeGreaterThan(
      calculateDocumentationScore({ content: plain })
    );
  });

  it('should reward manifest presence', () => {
    expect(calculateDocumentationScore({ hasManifest: true })).toBe(20);
    expect(calculateDocumentationScore({ hasManifest: false })).toBe(0);
  });
});

describe('calculateQualityScore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2024-06-15T00:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should combine all factors', () => {
    const skill = {
      stars: 100,
      last_updated_at: '2024-06-10T00:00:00Z',
      description: 'A well-documented skill with plenty of information',
      content: `
# Skill Name

This is a great skill.

## Usage

\`\`\`
example code
\`\`\`

## Examples

More examples here.
      `,
      hasManifest: true,
    };

    const score = calculateQualityScore(skill);
    expect(score).toBeGreaterThan(50);
  });

  it('should handle minimal skill data', () => {
    const score = calculateQualityScore({});
    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(100);
  });

  it('should respect custom weights', () => {
    const skill = {
      stars: 1000,
      last_updated_at: null,
      description: null,
    };

    const starsHeavy = calculateQualityScore(skill, { stars: 1, recency: 0, documentation: 0 });
    const balanced = calculateQualityScore(skill);

    expect(starsHeavy).toBeGreaterThan(balanced);
  });
});
