import { Author } from './types';

export const AUTHORS: Record<string, Author> = {
  // Byline for machine-drafted reports. A named reporter on text no person
  // wrote would be a false claim, so generated articles use this entry.
  'editorial-desk': {
    id: 'editorial-desk',
    name: 'Media For News Desk',
    nameTa: 'மீடியா ஃபார் நியூஸ் செய்திப் பிரிவு',
    role: 'Editorial Desk',
    roleTa: 'செய்திப் பிரிவு',
    bio: 'Compiled from named public reporting, which is credited at the foot of each story. Drafting is AI-assisted.',
    bioTa: 'பெயர் குறிப்பிடப்பட்ட பொதுச் செய்தி அறிக்கைகளிலிருந்து தொகுக்கப்படுகிறது; ஆதாரங்கள் ஒவ்வொரு செய்தியின் இறுதியிலும் தரப்படும். எழுத்து வரைவு ஏஐ உதவியுடன் உருவாக்கப்படுகிறது.',
    avatar: '/icon.svg',
    expertise: ['News'],
  },
  'arjun-menon': {
    id: 'arjun-menon',
    name: 'Arjun Menon',
    nameTa: 'அர்ஜுன் மேனன்',
    role: 'Chief Political & Policy Editor',
    roleTa: 'தலைமை அரசியல் ஆசிரியர்',
    bio: 'Covers national governance, parliamentary policy, and economic legislation with 12 years of newsroom reporting.',
    bioTa: '12 ஆண்டுகளுக்கும் மேலாக தேசிய மற்றும் மாநில அரசியல், கொள்கை முடிவுகள் குறித்து ஆய்வுக் கட்டுரைகள் எழுதி வருகிறார்.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    expertise: ['Politics', 'Policy', 'Global Affairs'],
  },
  'kavya-nair': {
    id: 'kavya-nair',
    name: 'Kavya Nair',
    nameTa: 'காவ்யா நாயர்',
    role: 'Senior Entertainment & Culture Correspondent',
    roleTa: 'மூத்த சினிமா மற்றும் கலாச்சார செய்தியாளர்',
    bio: 'Tracks pan-Indian cinema, global streaming platforms, box office economics, and pop culture trends.',
    bioTa: 'தமிழ், இந்திய சினிமா, ஓடிடி தளங்கள் மற்றும் பொழுதுபோக்குத் துறை செய்திகளை துல்லியமாக தொகுத்து வழங்குகிறார்.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    expertise: ['Entertainment', 'Streaming', 'Trending'],
  },
  'rohan-kapoor': {
    id: 'rohan-kapoor',
    name: 'Rohan Kapoor',
    nameTa: 'ரோஹன் கபூர்',
    role: 'Lead Sports & Analytics Desk',
    roleTa: 'விளையாட்டு மற்றும் புள்ளிவிவரப் பிரிவுத் தலைவர்',
    bio: 'Specializes in international cricket, IPL strategy, Premier League football, and player telemetry.',
    bioTa: 'கிரிக்கெட், கால்பந்து, செஸ் உள்ளிட்ட சர்வதேச விளையாட்டுப் போட்டிகளின் தந்திரோபாயங்களைப் பகுப்பாய்வு செய்கிறார்.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    expertise: ['Sports', 'Cricket', 'Football'],
  },
  'elena-rostova': {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    nameTa: 'எலெனா ரோஸ்டோவா',
    role: 'Gadgets & Consumer Tech Lab Director',
    roleTa: 'கேட்ஜெட்ஸ் மற்றும் தொழில்நுட்ப ஆய்வாளர்',
    bio: 'Benchmarks flagship smartphones, AI silicon, laptops, and next-gen wearables at the Media For News Hardware Lab.',
    bioTa: 'ஸ்மார்ட்போன்கள், ஏஐ சிப்செட்கள் மற்றும் புதிய மின்னணு சாதனங்களை நேரடியாகப் பரிசோதித்து மதிப்பாய்வு செய்கிறார்.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    expertise: ['Gadgets', 'AI Hardware', 'Benchmarks'],
  },
  'karthik-sundaram': {
    id: 'karthik-sundaram',
    name: 'Karthik Sundaram',
    nameTa: 'கார்த்திக் சுந்தரம்',
    role: 'Tamil Edition Managing Editor',
    roleTa: 'தமிழ் பதிப்பு நிர்வாக ஆசிரியர்',
    bio: 'Leads the dedicated Tamil newsroom covering Tamil Nadu politics, Kollywood, sports, and digital trends.',
    bioTa: 'தமிழ்நாடு அரசியல், கோலிவுட் சினிமா, விளையாட்டு மற்றும் தொழில்நுட்பச் செய்திகளைத் தமிழ் வாசகர்களுக்காகத் தனித்துவமாக வழிநடத்துகிறார்.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    expertise: ['Tamil Politics', 'Kollywood', 'Tamil Tech'],
  },
  'priya-selvam': {
    id: 'priya-selvam',
    name: 'Priya Selvam',
    nameTa: 'பிரியா செல்வம்',
    role: 'Trending & Digital Culture Reporter',
    roleTa: 'டிரெண்டிங் மற்றும் டிஜிட்டல் செய்தியாளர்',
    bio: 'Verifies viral narratives, Google Discover trends, creator economy shifts, and real-time public conversations.',
    bioTa: 'இணையத்தில் வைரலாகும் செய்திகள், சமூக வலைதளப் போக்குகள் மற்றும் இளைஞர் கலாச்சாரம் குறித்து எழுதி வருகிறார்.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    expertise: ['Trending', 'Culture', 'Fact Check'],
  },
};

export function getAuthor(id: string): Author {
  return AUTHORS[id] ?? AUTHORS['arjun-menon'];
}
