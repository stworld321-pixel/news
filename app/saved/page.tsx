import type { Metadata } from 'next';
import { SavedArticlesView } from '@/components/SavedArticlesView';

export const metadata: Metadata = {
  title: 'Saved English Articles',
  description: 'Your bookmarked English stories on Media For News.',
};

export default function EnglishSavedPage() {
  return <SavedArticlesView lang="en" />;
}
