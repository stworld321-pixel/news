export interface DailyResearchResult {
  /** Stories dropped because no accurate image could be sourced. */
  skippedNoImage: number;
  publishedEnglish: number;
  publishedTamil: number;
  totalPublishedNow: number;
  sampleEnglishTitles: string[];
  sampleTamilTitles: string[];
}

export function runDailyResearch(options?: {
  targetPerLang?: number;
  maxTotal?: number;
}): Promise<DailyResearchResult>;
