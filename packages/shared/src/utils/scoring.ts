import type { Skill } from '../schemas/skill';

export interface ScoringWeights {
  stars: number;
  recency: number;
  documentation: number;
  manualRating: number;
}

const DEFAULT_WEIGHTS: ScoringWeights = {
  stars: 0.3,
  recency: 0.25,
  documentation: 0.35,
  manualRating: 0.1,
};

/**
 * Calculate log-scaled stars score (0-100)
 * Uses log10 scaling to prevent very high star counts from dominating
 */
export function calculateStarsScore(stars: number): number {
  if (stars <= 0) return 0;
  // log10(1) = 0, log10(10) = 1, log10(100) = 2, log10(1000) = 3, log10(10000) = 4
  // Normalize to 0-100 range assuming max ~100k stars
  const logScore = Math.log10(stars + 1);
  const maxLogScore = Math.log10(100001); // ~5
  return Math.min(100, (logScore / maxLogScore) * 100);
}

/**
 * Calculate recency score (0-100)
 * More recent updates get higher scores
 */
export function calculateRecencyScore(lastUpdatedAt: string | null): number {
  if (!lastUpdatedAt) return 0;

  const now = new Date();
  const updated = new Date(lastUpdatedAt);
  const daysSinceUpdate = (now.getTime() - updated.getTime()) / (1000 * 60 * 60 * 24);

  // Scoring:
  // - Updated within 7 days: 100
  // - Updated within 30 days: 80-100
  // - Updated within 90 days: 50-80
  // - Updated within 180 days: 30-50
  // - Updated within 365 days: 10-30
  // - Older than 1 year: 0-10

  if (daysSinceUpdate <= 7) return 100;
  if (daysSinceUpdate <= 30) return 80 + ((30 - daysSinceUpdate) / 23) * 20;
  if (daysSinceUpdate <= 90) return 50 + ((90 - daysSinceUpdate) / 60) * 30;
  if (daysSinceUpdate <= 180) return 30 + ((180 - daysSinceUpdate) / 90) * 20;
  if (daysSinceUpdate <= 365) return 10 + ((365 - daysSinceUpdate) / 185) * 20;

  // Exponential decay for older content
  const yearsOld = daysSinceUpdate / 365;
  return Math.max(0, 10 * Math.exp(-yearsOld + 1));
}

/**
 * Calculate documentation completeness score (0-100)
 * Based on presence and quality of documentation signals
 */
export function calculateDocumentationScore(options: {
  description?: string | null;
  content?: string | null;
  hasManifest?: boolean;
}): number {
  const { description, content, hasManifest = false } = options;

  let score = 0;

  // Description exists (up to 20 points)
  if (description) {
    const descLength = description.length;
    if (descLength >= 100) score += 20;
    else if (descLength >= 50) score += 15;
    else if (descLength >= 20) score += 10;
    else score += 5;
  }

  // Content/body analysis (up to 60 points)
  if (content) {
    const contentLength = content.length;

    // Length score (up to 20 points)
    if (contentLength >= 2000) score += 20;
    else if (contentLength >= 1000) score += 15;
    else if (contentLength >= 500) score += 10;
    else if (contentLength >= 100) score += 5;

    // Heading count (up to 20 points)
    const headingMatches = content.match(/^#{1,6}\s+.+$/gm);
    const headingCount = headingMatches ? headingMatches.length : 0;
    if (headingCount >= 5) score += 20;
    else if (headingCount >= 3) score += 15;
    else if (headingCount >= 1) score += 10;

    // Code blocks (up to 10 points)
    const codeBlockMatches = content.match(/```[\s\S]*?```/g);
    const codeBlockCount = codeBlockMatches ? codeBlockMatches.length : 0;
    if (codeBlockCount >= 3) score += 10;
    else if (codeBlockCount >= 1) score += 5;

    // Usage/Examples section (up to 10 points)
    const hasUsage = /usage|example|사용법|예시|예제/i.test(content);
    if (hasUsage) score += 10;
  }

  // Manifest presence (up to 20 points)
  if (hasManifest) score += 20;

  return Math.min(100, score);
}

/**
 * Calculate overall quality score for a skill
 */
export function calculateQualityScore(
  skill: Partial<Skill> & {
    description?: string | null;
    content?: string | null;
    hasManifest?: boolean;
    manualRating?: number | null;
  },
  weights: Partial<ScoringWeights> = {}
): number {
  const w = { ...DEFAULT_WEIGHTS, ...weights };

  const starsScore = calculateStarsScore(skill.stars ?? 0);
  const recencyScore = calculateRecencyScore(skill.last_updated_at ?? null);
  const documentationScore = calculateDocumentationScore({
    description: skill.description,
    content: skill.content,
    hasManifest: skill.hasManifest,
  });

  // Manual rating (0-100), if provided
  const manualScore = skill.manualRating ?? 50; // Default to neutral if not rated

  const totalWeight = w.stars + w.recency + w.documentation + w.manualRating;
  const normalizedWeight = totalWeight > 0 ? 1 / totalWeight : 1;

  const finalScore =
    (starsScore * w.stars +
      recencyScore * w.recency +
      documentationScore * w.documentation +
      manualScore * w.manualRating) *
    normalizedWeight;

  // Round to 2 decimal places
  return Math.round(finalScore * 100) / 100;
}
