import type { Metadata } from 'next';
import { SavedArticlesView } from '@/components/SavedArticlesView';

export const metadata: Metadata = {
  title: 'சேமிக்கப்பட்ட தமிழ் கட்டுரைகள்',
  description: 'Media For News தமிழ் பதிப்பில் நீங்கள் சேமித்த செய்திகள்.',
};

export default function TamilSavedPage() {
  return <SavedArticlesView lang="ta" />;
}
