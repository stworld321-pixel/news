// Run the daily publish from a machine with open network access (your computer
// or a CI job), from the repository root:
//   GROQ_API_KEY=... node scripts/run-daily.mjs
// It writes data/live/*.json. Commit and push those files to publish: the
// deployed function's filesystem is read-only, so a run there cannot persist.
import { runDailyResearch } from './daily-news-research.mjs';

if (!process.env.GROQ_API_KEY) {
  console.error('GROQ_API_KEY is not set');
  process.exit(1);
}

// Groq's free tier allows 8,000 tokens a minute, so a full run takes several minutes.
const result = await runDailyResearch({ targetPerLang: 5, maxTotal: 10, budgetMs: 25 * 60 * 1000 });
console.log(JSON.stringify(result, null, 2));
