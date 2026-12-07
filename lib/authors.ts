import { Author } from './types';

export const AUTHORS: Record<string, Author> = {
  // One desk byline for every story. Add a named person only with their real
  // photo and background; older records with other ids fall back to the desk.
  'editorial-desk': {
    id: 'editorial-desk',
    name: 'Media For News Desk',
    nameTa: 'மீடியா ஃபார் நியூஸ் செய்திப் பிரிவு',
    role: 'Editorial Desk',
    roleTa: 'செய்திப் பிரிவு',
    bio: 'Stories are compiled from public reporting and drafted with AI assistance. Where available, the publications used are listed at the foot of the story.',
    bioTa: 'பொதுச் செய்தி அறிக்கைகளிலிருந்து தொகுக்கப்பட்டு, ஏஐ உதவியுடன் எழுதப்படுகிறது. கிடைக்கும் இடங்களில், பயன்படுத்திய வெளியீடுகள் செய்தியின் இறுதியில் தரப்படும்.',
    avatar: '/icon.svg',
    expertise: ['News'],
  },
};

export function getAuthor(id: string): Author {
  return AUTHORS[id] ?? AUTHORS['editorial-desk'];
}
