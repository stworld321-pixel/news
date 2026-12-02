export interface DailyResearchResult {
  /** Stories dropped because no readable source text could be fetched. */
  skippedNoSource: number;
  /** Stories dropped because no accurate image could be sourced. */
  skippedNoImage: number;
  /** Stories dropped because no draft passed the length, copying and figures checks. */
  skippedBadDraft: number;
  /** Why recent drafts were rejected, for diagnosing a low publish count. */
  draftProblems: string[];
  publishedEnglish: number;
  publishedTamil: number;
  totalPublishedNow: number;
  sampleEnglishTitles: string[];
  sampleTamilTitles: string[];
}

export function runDailyResearch(options?: {
  targetPerLang?: number;
  maxTotal?: number;
  /** Wall-clock limit in ms. Defaults to 45000, which fits a Vercel function. */
  budgetMs?: number;
}): Promise<DailyResearchResult>;
