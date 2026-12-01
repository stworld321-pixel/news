export interface DailyResearchResult {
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
