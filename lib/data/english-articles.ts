import { LiveWireItem, NewsArticle, RadarEvent } from '../types';

export const ENGLISH_LIVE_WIRE: LiveWireItem[] = [
  {
    id: 'en-wire-1',
    lang: 'en',
    time: '09:45 AM',
    tag: 'Entertainment',
    text: 'Shah Rukh Khan and Siddharth Anand lock December 24, 2026 theatrical release for action thriller King.',
    href: '/news/srk-king-release-december-2026',
  },
  {
    id: 'en-wire-2',
    lang: 'en',
    time: '08:50 AM',
    tag: 'Sports',
    text: 'Christchurch 2nd Test: Akash Deep claims 5/99 before concussion sub Prasidh Krishna replaces him.',
    href: '/news/nz-vs-india-2nd-test-akash-deep',
  },
  {
    id: 'en-wire-3',
    lang: 'en',
    time: '08:15 AM',
    tag: 'Politics',
    text: 'Draft Delimitation Bill proposes 850-seat Lok Sabha with uniform 50% rise and 2051 freeze.',
    href: '/news/delimitation-bill-850-seat-lok-sabha',
  },
];

export const ENGLISH_RADAR_EVENTS: RadarEvent[] = [
  {
    id: 'en-radar-1',
    lang: 'en',
    category: 'politics',
    badge: 'POLITICS',
    status: 'Developing',
    statusType: 'live',
    date: 'Nov 29, 2026',
    title: '850-Seat Lok Sabha & 2051 Freeze Debate',
    summary:
      'The Constitution (132nd Amendment) Bill proposes a uniform 50% increase across states to unlock the 33% women’s reservation quota.',
    impactScore: 9.4,
    region: 'India · Parliament',
    keySignals: ['850 Lok Sabha Ceiling', 'Uniform 50% Rise', 'Frozen Until 2051'],
    analysis:
      'By preserving 1971 state seat proportions through 2051, the draft seeks southern consensus while triggering fierce opposition scrutiny.',
    href: '/news/delimitation-bill-850-seat-lok-sabha',
  },
  {
    id: 'en-radar-2',
    lang: 'en',
    category: 'business',
    badge: 'BUSINESS',
    status: 'Court Watch',
    statusType: 'rising',
    date: 'Nov 28, 2026',
    title: 'Tata Trusts vs. Tata Sons Board Showdown',
    summary:
      'Bombay High Court refuses to stay the November 30 Tata Sons board meeting, keeping resolutions subject to final court ruling.',
    impactScore: 9.0,
    region: 'Mumbai · Corporate Law',
    keySignals: ['Nov 30 Board Meeting', 'Next Hearing Jan 21, 2027', 'SC Caveats Filed'],
    analysis:
      'At stake are Articles 104B and 121 governance vetoes, N. Chandrasekaran’s third term, and RBI-mandated public listing timelines.',
    href: '/news/tata-trusts-vs-tata-sons-bombay-hc',
  },
  {
    id: 'en-radar-3',
    lang: 'en',
    category: 'world',
    badge: 'WORLD',
    status: 'IEA Report',
    statusType: 'verified',
    date: 'Nov 28, 2026',
    title: 'AI Data Centers Strain Global Clean Grids',
    summary:
      'IEA projects data center electricity demand doubling to ~1,000 TWh by 2030, sparking fossil-fuel fallback warnings at COP31.',
    impactScore: 8.8,
    region: 'Global · Energy & Climate',
    keySignals: ['1,000 TWh by 2030', '93 AI Factories Built', 'COP31 Antalya Pledge'],
    analysis:
      'Hyperscale AI clusters require 24/7 baseload power faster than transmission grids can interconnect solar and wind.',
    href: '/news/ai-data-centers-energy-demand-cop31',
  },
];

export const ENGLISH_ARTICLES: NewsArticle[] = [
  {
    id: 'en-1',
    slug: 'srk-king-release-december-2026',
    seoTitle: 'Shah Rukh Khan’s King Locks 24 December 2026 Release',
    lang: 'en',
    title: 'Shah Rukh Khan’s Action Thriller King Locks December 24, 2026 Release With Ensemble Cast & Suhana Khan Debut',
    excerpt:
      'Directed by Siddharth Anand and backed by Red Chillies Entertainment and Marflix Pictures, King brings Shah Rukh Khan and Suhana Khan together for a Christmas Eve theatrical spectacle.',
    category: 'entertainment',
    categoryLabel: 'Entertainment',
    kind: 'news',
    isBreaking: true,
    isLeadHero: true,
    publishedAt: '2026-11-29T04:15:00Z',
    updatedAt: '2026-11-29T04:45:00Z',
    displayDate: 'Nov 29, 2026',
    displayTime: '9:45 AM',
    readTimeMinutes: 5,
    coverImage: '/images/news/srk-king-film.jpg',
    coverAlt: 'Cinematic red-carpet spotlight and dramatic movie stage lighting for Shah Rukh Khan action film launch',
    authorId: 'kavya-nair',
    tags: ['Entertainment', 'Shah Rukh Khan', 'King Movie', 'Bollywood'],
    directAnswer:
      'Shah Rukh Khan’s high-octane action thriller King is scheduled for worldwide theatrical release on December 24, 2026. Directed by Siddharth Anand and produced by Gauri Khan and Mamta Anand under Red Chillies Entertainment and Marflix Pictures, the film marks Suhana Khan’s big-screen theatrical debut alongside an ensemble cast featuring Deepika Padukone, Abhishek Bachchan, Rani Mukerji, Anil Kapoor, and Jaideep Ahlawat.',
    keyTakeaways: [
      'King releases in theaters worldwide on December 24, 2026, targeting the Christmas and New Year holiday corridor.',
      'The film marks the theatrical debut of Suhana Khan sharing screen space with Shah Rukh Khan.',
      'Director Siddharth Anand reunites with Shah Rukh Khan following the blockbuster success of Pathaan.',
      'Ensemble cast includes Abhishek Bachchan, Deepika Padukone, Rani Mukerji, Anil Kapoor, Jaideep Ahlawat, Jackie Shroff, Arshad Warsi, Abhay Verma, and Raghav Juyal.',
    ],
    entities: [
      { label: 'Film Title', value: 'King (2026)' },
      { label: 'Release Date', value: 'December 24, 2026' },
      { label: 'Director', value: 'Siddharth Anand' },
      { label: 'Studios', value: 'Red Chillies Entertainment & Marflix Pictures' },
      { label: 'Lead Cast', value: 'Shah Rukh Khan, Suhana Khan, Abhishek Bachchan, Deepika Padukone' },
    ],
    sections: [
      {
        heading: 'Christmas Eve Release Strategy and Studio Collaboration',
        paragraphs: [
          'Red Chillies Entertainment and Marflix Pictures have officially positioned King as the centerpiece holiday release of late 2026, locking December 24, 2026, for a global theatrical rollout. Produced jointly by Gauri Khan and Mamta Anand, the project pairs Shah Rukh Khan once again with director Siddharth Anand, whose previous collaboration Pathaan shattered box office benchmarks across domestic and overseas territories.',
          'Exhibition chains across Mumbai, Delhi-NCR, Chennai, London, Dubai, and North America are already preparing wide-format IMAX and Dolby Atmos allocations for the Christmas Eve weekend. Trade analysts note that a Thursday opening ahead of the Friday Christmas holiday gives the film an extended four-day opening frame with minimal direct competition.',
        ],
      },
      {
        heading: 'Suhana Khan’s Theatrical Debut Alongside Shah Rukh Khan',
        paragraphs: [
          'One of the defining storylines surrounding King is the theatrical debut of Suhana Khan, who steps onto the big screen opposite her father for the first time. While Suhana previously appeared in a streaming ensemble project, industry observers view King as her formal introduction to mass-market theatrical cinema under an action-thriller banner.',
          'Early production dispatches describe an emotionally grounded mentor-protege dynamic woven into stylized international action sequences. Rather than treating the pairing as a cameo novelty, Siddharth Anand’s screenplay reportedly anchors the central narrative around their shared conflict against a formidable antagonist.',
        ],
      },
      {
        heading: 'Powerhouse Ensemble Cast Across Generations',
        paragraphs: [
          'Beyond its headline duo, King boasts one of the deepest supporting rosters assembled for a Hindi theatrical event in 2026. Abhishek Bachchan, Deepika Padukone, Rani Mukerji, and Anil Kapoor headline the senior ensemble, bringing star power and dramatic weight to pivotal arcs across the film’s globe-trotting plot.',
          'Adding further grit and versatility are acclaimed performers Jaideep Ahlawat, Jackie Shroff, and Arshad Warsi, alongside younger breakout actors Abhay Verma and Raghav Juyal. Casting directors appear to have balanced marquee familiarity with sharp character acting to sustain audience engagement across multiple action set pieces.',
        ],
      },
      {
        heading: 'Box Office Expectations Heading Into Winter 2026',
        paragraphs: [
          'With theatrical footfalls rebounding strongly whenever major star vehicles deliver large-scale spectacle, distributors expect King to trigger aggressive advance bookings in mid-December. International markets—particularly the Middle East, the United Kingdom, Australia, and North America—remain vital revenue drivers for Shah Rukh Khan’s global brand.',
          'As promotional trailers and soundtrack singles roll out over the next three weeks, all eyes will be on how Red Chillies Entertainment paces its marketing campaign to convert anticipation into a historic year-end opening.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When is Shah Rukh Khan’s movie King releasing in theaters?',
        answer: 'King is scheduled for a worldwide theatrical release on December 24, 2026, coinciding with the Christmas holiday weekend.',
      },
      {
        question: 'Who is directing King and who else is in the cast?',
        answer: 'Siddharth Anand directs King, starring Shah Rukh Khan, Suhana Khan, Abhishek Bachchan, Deepika Padukone, Rani Mukerji, Anil Kapoor, Jaideep Ahlawat, Jackie Shroff, Arshad Warsi, Abhay Verma, and Raghav Juyal.',
      },
    ],
    views: '192.4K',
  },
  {
    id: 'en-2',
    slug: 'nz-vs-india-2nd-test-akash-deep',
    seoTitle: 'NZ vs India 2nd Test: Akash Deep Takes 5/99 at Christchurch',
    lang: 'en',
    title: 'NZ vs India 2nd Test: Akash Deep Claims 5/99 at Christchurch Before Concussion Forces Prasidh Krishna Sub',
    excerpt:
      'Akash Deep delivered a relentless 31.3-over spell to bowl New Zealand out for 356, before India replied with 246 behind Dhruv Jurel’s 88 and a dramatic helmet blow sidelined the pacer.',
    category: 'sports',
    categoryLabel: 'Sports',
    kind: 'news',
    isBreaking: true,
    isDeveloping: true,
    publishedAt: '2026-11-29T03:20:00Z',
    updatedAt: '2026-11-29T04:10:00Z',
    displayDate: 'Nov 29, 2026',
    displayTime: '8:50 AM',
    readTimeMinutes: 5,
    coverImage: '/images/news/nz-india-test-cricket.jpg',
    coverAlt: 'International Test cricket match at Hagley Oval Christchurch under overcast skies',
    authorId: 'rohan-kapoor',
    tags: ['Sports', 'Cricket', 'IND vs NZ', 'Akash Deep'],
    directAnswer:
      'In the 2nd Test between New Zealand and India at Hagley Oval, Christchurch, Indian fast bowler Akash Deep recorded career-defining figures of 5 for 99 in 31.3 overs to dismiss New Zealand for 356. India were bowled out for 246 in reply despite Dhruv Jurel’s resilient 88, and Akash Deep was later ruled out of the remainder of the match with a concussion, replaced by Prasidh Krishna.',
    keyTakeaways: [
      'Akash Deep returned 5/99 (31.3 overs, 8 maidens, 3.14 economy) as New Zealand posted 356 all out in 116.3 overs.',
      'Tom Blundell anchored New Zealand’s first innings with 89 runs alongside early momentum from Devon Conway.',
      'India replied with 246 all out, led by Dhruv Jurel’s gritty 88 off 170 balls and Akash Deep’s 29.',
      'Kyle Jamieson claimed 4/69 and struck Akash Deep multiple times on the helmet, prompting a concussion substitute.',
    ],
    entities: [
      { label: 'Match', value: 'New Zealand vs India, 2nd Test' },
      { label: 'Venue', value: 'Hagley Oval, Christchurch' },
      { label: 'NZ 1st Innings', value: '356 all out (116.3 overs)' },
      { label: 'India 1st Innings', value: '246 all out (Jurel 88, Jamieson 4/69)' },
      { label: 'Standout Bowler', value: 'Akash Deep — 5/99 (Concussion sub: Prasidh Krishna)' },
    ],
    sections: [
      {
        heading: 'Akash Deep Leads India’s Pace Attack on Hagley Oval Green',
        paragraphs: [
          'On a seam-friendly surface at Hagley Oval where senior spearhead Jasprit Bumrah went wicketless in 26 disciplined overs (0/49), Akash Deep shouldered the workload with remarkable stamina and seam movement. Bowling 31.3 overs including eight maidens, the right-arm quick finished with 5 for 99 at an economy rate of 3.14, repeatedly extracting bounce and late movement off the deck.',
          'Support from the rest of the pace unit helped keep New Zealand’s total within reach at 356 all out in 116.3 overs. Gurnoor Singh Brar (2/78 in 28 overs) and Anshul Kamboj (2/79 in 22 overs) chipped in with crucial breakthroughs, while Washington Sundar (1/36 in 9 overs) provided tight control from one end. For the hosts, wicketkeeper-batter Tom Blundell top-scored with a counter-attacking 89 after Devon Conway’s brisk start.',
        ],
      },
      {
        heading: 'Dhruv Jurel’s 88 Anchors India’s Reply to 246',
        paragraphs: [
          'Facing New Zealand’s tall pace battery under heavy cloud cover, India’s batting order struggled for sustained partnerships and was eventually dismissed for 246, conceding a 110-run first-innings deficit. Wicketkeeper-batter Dhruv Jurel stood tallest amid the collapse, compiling a composed 88 off 170 deliveries with crisp square drives and patient leaving outside off stump.',
          'Kyle Jamieson proved the chief wrecker for New Zealand, using his steep bounce to finish with 4 for 69. Further down the order, Akash Deep showed his all-round fight by contributing a valuable 29 runs to narrow the deficit before India’s innings wrapped up.',
        ],
      },
      {
        heading: 'Helmet Blows and Prasidh Krishna’s Concussion Substitution',
        paragraphs: [
          'Akash Deep’s gutsy lower-order resistance came at a physical cost. During his 29-run knock, the pacer absorbed multiple sharp blows to the helmet from Jamieson’s short-pitched barrage. Although he initially continued after mandatory on-field medical checks, delayed concussion symptoms emerged following the innings.',
          'Under ICC Test match protocols, India’s medical staff ruled Akash Deep out of the remainder of the Christchurch Test and named Prasidh Krishna as a like-for-like fast-bowling concussion substitute. Match officials approved the replacement, bringing Prasidh straight into the attack for New Zealand’s second innings.',
        ],
      },
      {
        heading: 'Tactical Stakes Entering the Decisive Phase',
        paragraphs: [
          'With a 110-run lead in hand, New Zealand hold the upper hand at Hagley Oval, where overhead conditions continue to assist seamers with the new ball. Prasidh Krishna’s extra height and hit-the-deck pace will be critical alongside Bumrah, Brar, and Kamboj if India are to restrict the hosts’ second-innings target below 320.',
          'For India, the match also underscores the growing depth of their red-ball fast-bowling reserves, even as team management monitors Akash Deep’s recovery ahead of upcoming fixtures.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What were Akash Deep’s bowling figures in the 2nd Test against New Zealand?',
        answer: 'Akash Deep took 5 wickets for 99 runs in 31.3 overs, including 8 maidens, as New Zealand were bowled out for 356 in Christchurch.',
      },
      {
        question: 'Why did Prasidh Krishna replace Akash Deep during the Christchurch Test?',
        answer: 'Akash Deep suffered a concussion after taking multiple helmet blows from Kyle Jamieson while scoring 29 in India’s first innings, and Prasidh Krishna was approved as his concussion substitute.',
      },
    ],
    views: '164.8K',
  },
  {
    id: 'en-3',
    slug: 'delimitation-bill-850-seat-lok-sabha',
    seoTitle: 'Draft Delimitation Bill Proposes an 850-Seat Lok Sabha',
    lang: 'en',
    title: 'Draft Delimitation Bill Proposes 850-Seat Lok Sabha With Uniform 50% Rise and Inter-State Freeze Till 2051',
    excerpt:
      'The Constitution (132nd Amendment) Bill aims to unlock the 33% women’s reservation quota while shielding southern states from population-based seat losses for another 25 years.',
    category: 'politics',
    categoryLabel: 'Politics',
    kind: 'news',
    isBreaking: true,
    isDeveloping: true,
    publishedAt: '2026-11-29T02:45:00Z',
    updatedAt: '2026-11-29T03:30:00Z',
    displayDate: 'Nov 29, 2026',
    displayTime: '8:15 AM',
    readTimeMinutes: 6,
    coverImage: '/images/news/delimitation-parliament.jpg',
    coverAlt: 'Indian Parliament chamber during legislative debate on constitutional amendment bill',
    authorId: 'arjun-menon',
    tags: ['Politics', 'Delimitation', 'Lok Sabha', 'Women Reservation'],
    directAnswer:
      'The draft Constitution (132nd Amendment) Bill, 2026 proposes raising the maximum strength of the Lok Sabha from 550 to 850 seats (815 from states and 35 from Union Territories) and State Assemblies from 500 to 650 seats. To protect southern states that curbed population growth, it mandates a uniform 50% pro-rata seat increase for every state based on 1971 proportions and freezes inter-state ratios until 2051, clearing the path for 33% women’s reservation.',
    keyTakeaways: [
      'Lok Sabha ceiling rises from 550 to 850 seats (815 for states, 35 for Union Territories); State Assembly cap moves from 500 to 650.',
      'A uniform 50% pro-rata increase preserves every state’s current parliamentary share based on the 1971 Census baseline.',
      'Inter-state seat allocations remain frozen for 25 years until 2051, while intra-state boundaries are redrawn using latest census data.',
      'The mechanism operationalizes the 106th Amendment’s 33% women’s reservation quota, including SC/ST sub-quotas.',
    ],
    entities: [
      { label: 'Legislation', value: 'Constitution (132nd Amendment) Bill, 2026' },
      { label: 'Proposed Lok Sabha Cap', value: '850 Seats (815 States + 35 UTs)' },
      { label: 'Allocation Formula', value: 'Uniform 50% Pro-Rata Increase' },
      { label: 'Inter-State Freeze', value: '25 Years (Until 2051)' },
      { label: 'Linked Mandate', value: '33% Women’s Reservation (106th Amendment)' },
    ],
    sections: [
      {
        heading: 'Inside the 850-Seat Restructuring and 2051 Freeze',
        paragraphs: [
          'The Union government’s draft Constitution (132nd Amendment) Bill, 2026 represents a high-stakes legislative effort to break a decades-old federal deadlock over parliamentary representation. Under the proposal, the constitutional ceiling for the Lok Sabha expands from 550 to 850 members—allocating up to 815 seats to states and 35 to Union Territories—while the upper cap for state legislative assemblies rises from 500 to 650.',
          'Crucially, the draft directly addresses anxieties voiced for years by Tamil Nadu, Kerala, Andhra Pradesh, Telangana, and Karnataka: that pure population-weighted delimitation would reward high-fertility northern states while shrinking the political weight of states that achieved demographic stabilization. By applying a uniform 50% pro-rata expansion to every state and Union Territory using 1971 population proportions, no state loses its relative share in Parliament.',
        ],
      },
      {
        heading: 'Unlocking the 33% Women’s Reservation Quota',
        paragraphs: [
          'When Parliament passed the 106th Constitutional Amendment in 2023—guaranteeing 33% reservation for women in the Lok Sabha and State Assemblies—its implementation was legally tethered to the completion of the next census and subsequent delimitation exercise. Without a consensus formula for delimitation, the women’s quota remained effectively paused.',
          'By keeping inter-state proportions frozen until 2051 while permitting boundary redrawing inside each state based on updated census figures, the 2026 Bill seeks to clear that procedural bottleneck. The expanded seat pool also creates political room to reserve one-third of constituencies for women, including sub-quotas for Scheduled Caste and Scheduled Tribe women, without displacing as many incumbent constituencies.',
        ],
      },
      {
        heading: 'Political Realignment: Regional Support vs. Opposition Critique',
        paragraphs: [
          'An earlier version of the legislation—the 131st Amendment Bill introduced in April 2026—fell short of the required two-thirds Lok Sabha majority largely because regional parties objected to the absence of explicit statutory guarantees locking in the 50% uniform formula. The revised text’s concrete safeguard has already shifted regional alignments, drawing notable backing from parties such as the DMK.',
          'However, the broader INDIA opposition bloc has mounted sharp resistance. Leaders including Rahul Gandhi have criticized the 850-seat restructuring as a threat to federal equilibrium and democratic accountability, arguing that the draft lacked broad public consultation and risks distorting proportional representation for Scheduled Castes and Scheduled Tribes under contemporary population realities.',
        ],
      },
      {
        heading: 'What Happens Next in Parliament',
        paragraphs: [
          'Because a constitutional amendment modifying parliamentary representation and federal balance requires a two-thirds majority of members present and voting in both Houses—and potentially ratification by at least half of India’s state legislatures—floor management in the upcoming session will be decisive.',
          'Constitutional scholars note that even if passed, intra-state delimitation commissions will face intense scrutiny over how new general, SC, ST, and women-reserved seats are demarcated across rapidly urbanizing districts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many seats will the Lok Sabha have under the draft Delimitation Bill 2026?',
        answer: 'The draft Constitution (132nd Amendment) Bill raises the maximum Lok Sabha ceiling from 550 to 850 seats, comprising 815 seats from states and 35 from Union Territories.',
      },
      {
        question: 'Why does the Bill freeze inter-state seat ratios until 2051?',
        answer: 'The 25-year freeze combined with a uniform 50% pro-rata increase protects southern and other population-stabilized states from losing parliamentary seat share while enabling local boundary redrawing and 33% women’s reservation.',
      },
    ],
    views: '211.6K',
  },
  {
    id: 'en-4',
    slug: 'tata-trusts-vs-tata-sons-bombay-hc',
    seoTitle: 'Bombay HC Refuses Stay on Tata Sons Nov 30 Board Meeting',
    translationPath: '/tamil/news/tata-trusts-vs-tata-sons-bombay-hc',
    lang: 'en',
    title: 'Tata Trusts vs. Tata Sons: Bombay High Court Refuses Stay on Nov 30 Board Meeting, Sets Jan 21 Hearing',
    excerpt:
      'Justice Abhay Ahuja declines interim relief to Sir Dorabji Tata Trust and RD Tata Trust over N. Chandrasekaran’s third-term reappointment and IPO agenda, making board decisions subject to final verdict.',
    category: 'business',
    categoryLabel: 'Business',
    kind: 'news',
    isBreaking: true,
    publishedAt: '2026-11-28T18:30:00Z',
    updatedAt: '2026-11-28T20:00:00Z',
    displayDate: 'Nov 28, 2026',
    displayTime: '6:30 PM',
    readTimeMinutes: 5,
    coverImage: '/images/news/tata-sons-court.jpg',
    coverAlt: 'Bombay High Court heritage facade and Mumbai corporate financial district',
    authorId: 'arjun-menon',
    tags: ['Business', 'Tata Sons', 'Tata Trusts', 'Bombay High Court'],
    directAnswer:
      'On November 27, 2026, a single-judge bench of the Bombay High Court (Justice Abhay Ahuja) refused to grant interim relief to Tata Trusts or stay the Tata Sons board meeting scheduled for November 30, 2026. While allowing the meeting to proceed, the court ruled that any resolutions passed will remain subject to the final outcome of the suit and scheduled the next hearing for January 21, 2027.',
    keyTakeaways: [
      'Bombay High Court declined to defer the November 30 Tata Sons board meeting, handing interim breathing room to management.',
      'All decisions taken at the November 30 board meeting will remain legally subject to the final court outcome.',
      'The dispute stems from a September 17, 2026 4:1 board vote reappointing N. Chandrasekaran for a third five-year term.',
      'Tata Sons filed preemptive caveats in both the Bombay High Court division bench and the Supreme Court.',
    ],
    entities: [
      { label: 'Petitioners', value: 'Sir Dorabji Tata Trust (SDTT) & RD Tata Trust (RDTT)' },
      { label: 'Respondent', value: 'Tata Sons Private Limited' },
      { label: 'Court & Judge', value: 'Bombay High Court (Justice Abhay Ahuja)' },
      { label: 'Board Meeting Date', value: 'November 30, 2026 (Next hearing: Jan 21, 2027)' },
      { label: 'Core Clauses', value: 'Articles 104B & 121 of Articles of Association' },
    ],
    sections: [
      {
        heading: 'How the September 17 Reappointment Triggered a Governance Clash',
        paragraphs: [
          'The rare public legal confrontation between India’s most storied philanthropic shareholding trusts and the holding company of the $165-billion-plus Tata Group traces back to a contentious September 17, 2026 Tata Sons board meeting. At that meeting, a resolution reappointing Executive Chairman N. Chandrasekaran for a third five-year term starting February 2027 passed via a 4:1 majority.',
          'According to court filings, acting chairman Harish Manwani exercised a casting vote to carry the resolution after Tata Trusts Chairman Noel Tata opposed the reappointment and Chandrasekaran abstained. Two principal trusts—the Sir Dorabji Tata Trust (SDTT) and the RD Tata Trust (RDTT), which together hold roughly 66% of Tata Sons—moved the Bombay High Court to declare the resolution ultra vires.',
        ],
      },
      {
        heading: 'Articles 104B and 121 vs. RBI Listing Pressure',
        paragraphs: [
          'At the heart of the Trusts’ legal challenge are Articles 104B and 121 of Tata Sons’ Articles of Association. The Trusts contend that key board decisions require an affirmative vote from a majority of trust-nominated directors, a safeguard they argue cannot be overridden by a casting vote when nominated directors disagree.',
          'Alongside the chairmanship dispute, the Trusts sought to restrain the November 30 board agenda concerning preparations for a potential Initial Public Offering (IPO) of Tata Sons. Under Reserve Bank of India (RBI) upper-layer NBFC regulations, Tata Sons has faced regulatory pressure toward public listing, a path Noel Tata’s camp has resisted in order to preserve private trust control.',
        ],
      },
      {
        heading: 'Justice Abhay Ahuja’s Order and Caveats in Higher Courts',
        paragraphs: [
          'In his November 27 order, Justice Abhay Ahuja declined to halt the November 30 board meeting, noting that corporate governance processes should not be frozen at the interim stage. However, the bench protected the Trusts’ legal rights by explicitly stipulating that any resolution adopted on November 30 will remain subject to the court’s final adjudication, setting January 21, 2027, for the next substantive hearing.',
          'Anticipating a swift appeal from the Trusts, Tata Sons immediately filed caveats before both a division bench of the Bombay High Court and the Supreme Court of India. The caveats ensure Tata Sons must be heard before any higher court passes an ex-parte stay order.',
        ],
      },
      {
        heading: 'Market Implications for Tata Group Companies',
        paragraphs: [
          'Corporate law experts note that while listed operating subsidiaries such as TCS, Tata Motors, Tata Steel, and Titan continue to run independently under their respective boards, prolonged litigation between the 66% promoter trusts and holding-company management carries reputational weight.',
          'Investors will closely watch the November 30 board readout for any formal steps on regulatory compliance or leadership transition, even as the definitive constitutional test over Articles 104B and 121 awaits January 2027.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Did the Bombay High Court stop the November 30 Tata Sons board meeting?',
        answer: 'No. Justice Abhay Ahuja refused to stay the November 30 board meeting, though the court ruled that any decisions passed at the meeting remain subject to the final outcome of the case.',
      },
      {
        question: 'Why did Tata Trusts challenge N. Chandrasekaran’s reappointment?',
        answer: 'Sir Dorabji Tata Trust and RD Tata Trust argued that the September 17 reappointment vote bypassed affirmative-consent requirements under Articles 104B and 121 of Tata Sons’ Articles of Association.',
      },
    ],
    views: '138.9K',
  },
  {
    id: 'en-5',
    slug: 'dell-xps-16-2026-review-deals',
    seoTitle: 'Dell XPS 16 (2026) Review: Panther Lake, Tandem OLED, Deals',
    lang: 'en',
    title: 'Dell XPS 16 (2026) Review & Black Friday Deals: Panther Lake Silicon, Tandem OLED & Up to $1,000 Off',
    excerpt:
      'Dell brings back physical function keys alongside Intel Core Ultra Series 3 processors and a 3.2K Tandem OLED screen, with holiday discounts slashing prices by up to $1,000.',
    category: 'gadgets',
    categoryLabel: 'Gadgets',
    kind: 'news',
    isTrending: true,
    publishedAt: '2026-11-28T14:10:00Z',
    updatedAt: '2026-11-28T15:00:00Z',
    displayDate: 'Nov 28, 2026',
    displayTime: '2:10 PM',
    readTimeMinutes: 5,
    coverImage: '/images/news/dell-xps-16.jpg',
    coverAlt: 'Dell XPS 16 2026 laptop featuring Tandem OLED display and physical function keys',
    authorId: 'elena-rostova',
    tags: ['Gadgets', 'Dell XPS 16', 'Panther Lake', 'Black Friday'],
    directAnswer:
      'The 2026 Dell XPS 16 upgrades Dell’s flagship laptop with Intel Core Ultra Series 3 ("Panther Lake") processors, a 3.2K (3200 x 2000) RGB Stripe Tandem OLED 20Hz–120Hz display, and the welcome return of physical function keys. During the Black Friday 2026 sales window, select configurations received $850 to $1,000 price cuts, dropping mid-tier models to $1,799 and creator specs to $2,149.',
    keyTakeaways: [
      'Powered by Intel Core Ultra Series 3 ("Panther Lake") chips such as Core Ultra 7 355 and Ultra X7 358H with ~50 TOPS NPU.',
      'Features a 3.2K (3200 x 2000) RGB Stripe Tandem OLED touchscreen with 20Hz–120Hz variable refresh rate.',
      'Replaces the polarizing capacitive touch row with tactile physical function keys and upgraded dual-fan cooling.',
      'Black Friday promotions cut up to $1,000 off: $1,799 for mid-tier configs (down from ~$2,650) and $2,149 for creator configs.',
    ],
    entities: [
      { label: 'Device', value: 'Dell XPS 16 (2026)' },
      { label: 'Processors', value: 'Intel Core Ultra Series 3 (Panther Lake)' },
      { label: 'Display', value: '3.2K (3200x2000) Tandem OLED, 20–120Hz' },
      { label: 'Connectivity', value: 'Wi-Fi 7, Bluetooth 6, 3x Thunderbolt 4' },
      { label: 'Holiday Pricing', value: '$1,799 – $2,149 (Up to $1,000 off)' },
    ],
    sections: [
      {
        heading: 'Physical Function Keys and Redesigned Thermal Architecture',
        paragraphs: [
          'For two product cycles, power users and software developers criticized Dell’s decision to replace tactile Esc and Function keys with a flat capacitive touch strip. With the 2026 XPS 16, Dell listened to feedback and restored full physical function keys above its CNC-machined aluminum deck while keeping the sleek seamless glass palm rest and haptic touchpad.',
          'Inside the chassis, Dell also reworked its thermal engineering with larger heat pipes and slimmer dual fans. Combined with Intel’s Panther Lake power-efficiency improvements, the 16-inch workstation stays noticeably quieter under sustained compilation, 4K timeline scrubbing, and local AI inference loads.',
        ],
      },
      {
        heading: 'Intel Panther Lake Silicon and Integrated Xe3 Arc Graphics',
        paragraphs: [
          'At the core of the 2026 refresh are Intel’s Core Ultra Series 3 ("Panther Lake") processors, spanning configurations from the Core Ultra 7 355 up to the Core Ultra X7 358H. Built-in neural processing units deliver roughly 50 TOPS of local AI throughput, accelerating offline transcription, image masking, and background noise removal without taxing battery life.',
          'Graphics performance scales from integrated Intel Arc Xe3 silicon for everyday creative workflows up to discrete NVIDIA RTX Creator Edition configurations paired with 16GB to 64GB of LPDDR5X memory and up to 2TB+ PCIe NVMe SSD storage. Connectivity is future-proofed with Wi-Fi 7, Bluetooth 6, and three Thunderbolt 4 ports.',
        ],
      },
      {
        heading: 'Why the 3.2K Tandem OLED Panel Stands Out',
        paragraphs: [
          'The headline visual upgrade on the 2026 XPS 16 is its RGB Stripe Tandem OLED touch panel. By stacking dual organic emission layers, Tandem OLED achieves substantially higher HDR peak brightness, cleaner subpixel text sharpness, and significantly longer panel lifespan than conventional single-stack laptop OLEDs.',
          'Running at a crisp 3200 x 2000 (3.2K) resolution, the display dynamically scales its refresh rate between 20Hz for static reading and 120Hz for smooth scrolling and motion, balancing studio-grade color accuracy with all-day portability.',
        ],
      },
      {
        heading: 'Black Friday 2026 Price Cuts Make It a Compelling Value',
        paragraphs: [
          'While Dell’s flagship launch pricing sits squarely in premium territory, Black Friday and Cyber weekend clearances have reshaped the value equation. Mid-tier models equipped with an Intel Core Ultra 7 355, 16GB–32GB RAM, and 1TB SSD—typically listed near $2,650—dropped to $1,799 across Dell’s storefront and major retailers.',
          'High-spec creator configurations featuring the Core Ultra X7 358H, 32GB RAM, and 1TB SSD saw $1,000 markdowns from roughly $3,150 down to $2,149, making the 2026 XPS 16 one of the most aggressive flagship Windows laptop deals of the holiday season.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Did Dell bring back physical function keys on the 2026 XPS 16?',
        answer: 'Yes. The 2026 Dell XPS 16 replaces the previous capacitive touch row with full physical function keys while retaining the haptic glass touchpad.',
      },
      {
        question: 'How much are the Black Friday 2026 discounts on the Dell XPS 16?',
        answer: 'Black Friday deals cut $850 to $1,000 off select models, bringing mid-tier configurations down to $1,799 and higher-end creator models to $2,149.',
      },
    ],
    views: '104.2K',
  },
  {
    id: 'en-6',
    slug: 'ai-data-centers-energy-demand-cop31',
    seoTitle: 'AI Data Centres Set to Double Global Power Demand by 2030',
    lang: 'en',
    title: 'AI Data Centers Set to Double Global Electricity Demand by 2030, Triggering Fossil-Fuel Clash at COP31',
    excerpt:
      'New IEA projections show 93 mega-scale AI factories straining power grids toward 1,000 TWh by 2030, forcing natural gas and coal fallbacks that sparked the Antalya AI Pledge.',
    category: 'world',
    categoryLabel: 'World',
    kind: 'essay',
    isTrending: true,
    publishedAt: '2026-11-28T11:30:00Z',
    updatedAt: '2026-11-28T12:15:00Z',
    displayDate: 'Nov 28, 2026',
    displayTime: '11:30 AM',
    readTimeMinutes: 6,
    coverImage: '/images/news/ai-datacenter-grid.jpg',
    coverAlt: 'Hyperscale AI data center surrounded by solar panels and high-voltage power transmission lines',
    authorId: 'arjun-menon',
    tags: ['World', 'AI Energy', 'COP31', 'Climate'],
    directAnswer:
      'According to the International Energy Agency (IEA), global data center electricity demand is projected to nearly double from ~485 TWh to roughly 1,000 TWh by 2030, with AI accounting for 75% of new growth. Because grid bottlenecks delay clean-energy connections, natural gas is projected to supply 60% of new U.S. data center power, prompting urgent accountability debates and the Antalya AI Pledge at COP31.',
    keyTakeaways: [
      'Global data center power consumption is forecast to jump from ~485 TWh to ~1,000 TWh by 2030.',
      'Artificial intelligence drives 75% of the new demand, with 93 mega-scale "AI factories" under construction (~50 GW combined).',
      'IEA warns natural gas could supply 60% of new U.S. data center power and coal roughly half of new demand in China.',
      'COP31 in Antalya introduced the Antalya AI Pledge amid NGO calls for moratoriums in water- and power-stressed regions.',
    ],
    entities: [
      { label: 'Source Agency', value: 'International Energy Agency (IEA)' },
      { label: '2030 Demand Forecast', value: '~1,000 TWh (Up from ~485 TWh)' },
      { label: 'AI Share of Growth', value: '75% of New Power Demand' },
      { label: 'Infrastructure Investment', value: '$4 Trillion Projected by 2030' },
      { label: 'Climate Summit', value: 'COP31 (Antalya, Turkey)' },
    ],
    sections: [
      {
        heading: 'The IEA’s 1,000 TWh Warning and the Rise of AI Factories',
        paragraphs: [
          'The explosive buildout of frontier artificial intelligence models has collided head-on with the physical limits of global electricity grids. In its latest World Energy Outlook assessments, the International Energy Agency projects that global data center electricity consumption will nearly double by 2030—climbing from roughly 485 terawatt-hours (about 120 GW of capacity) to around 1,000 TWh.',
          'Roughly 75% of that surge comes directly from AI training and inference workloads. Satellite tracking cited by the IEA identifies 93 mega-scale "AI factories" currently under construction worldwide; fewer than 100 major projects alone will command roughly 50 GW of combined capacity, matching the entire peak electricity demand of Great Britain. Associated infrastructure investment is forecast to reach $4 trillion by 2030.',
        ],
      },
      {
        heading: 'Grid Bottlenecks Force a Fossil-Fuel Fallback',
        paragraphs: [
          'Although major technology companies remain the world’s largest corporate buyers of wind and solar power purchase agreements, renewable generation cannot always be interconnected on the timelines hyperscalers demand. Multi-year transmission queue delays have pushed utilities and developers toward dispatchable fossil generation.',
          'The IEA warns that natural gas is projected to supply about 60% of new U.S. data center electricity through 2030, while coal could cover roughly half of new demand in China. Left unchecked, global data center carbon dioxide emissions could rise by up to 70% by 2030—threatening to absorb clean-energy capacity meant to retire aging coal and gas plants.',
        ],
      },
      {
        heading: 'COP31 in Antalya Confronts Big Tech’s Footprint',
        paragraphs: [
          'At the COP31 climate summit in Antalya, Turkey, the environmental footprint of computing infrastructure moved from a niche technical topic to a central negotiating flashpoint. The COP31 presidency formally folded data centers into the UN summit’s Action Agenda, unveiling the Antalya AI Pledge to push for transparent energy accounting and clean-grid matching.',
          'While negotiators promoted an international goal of 35% global electrification by 2035, civil society coalitions warned that electrifying economies with fossil-backed grids solely to feed AI clusters would derail Paris Agreement pathways.',
        ],
      },
      {
        heading: 'Local Water Scarcity and Community Pushback',
        paragraphs: [
          'Beyond carbon emissions, local communities and environmental NGOs at COP31 highlighted acute water consumption for evaporative cooling and rising residential utility tariffs near hyperscale hubs. Several coalitions called for strict moratoriums on mega-scale data center permits in regions lacking surplus renewable power and sustainable water tables.',
          'Energy economists conclude that closing the gap will require faster high-voltage grid permitting, co-located clean baseload storage, and hardware efficiency standards that keep pace with model scale.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much electricity will global data centers consume by 2030?',
        answer: 'The IEA forecasts global data center electricity demand will nearly double from ~485 TWh to roughly 1,000 TWh by 2030, with AI driving 75% of the growth.',
      },
      {
        question: 'What did COP31 propose regarding AI data center emissions?',
        answer: 'COP31 in Antalya integrated computing infrastructure into its Action Agenda and introduced the Antalya AI Pledge to promote clean-grid accountability.',
      },
    ],
    views: '89.7K',
  },
  {
    id: 'en-7',
    slug: 'foldable-phones-india-2026-compared',
    seoTitle: 'Foldable Phones in India 2026: Samsung, Vivo, Motorola, Oppo',
    translationPath: '/tamil/news/foldable-phones-india-2026',
    lang: 'en',
    title: 'Foldable Smartphones in India (2026): How Samsung, Vivo, Motorola & Oppo Stack Up on Hinge, Battery & Price',
    excerpt:
      'Silicon-carbon batteries, sub-9mm book-style chassis, and crease-minimizing titanium hinges have turned 2026 foldables into viable daily flagships across India.',
    category: 'trending',
    categoryLabel: 'Trending',
    kind: 'essay',
    isTrending: true,
    publishedAt: '2026-11-28T09:00:00Z',
    updatedAt: '2026-11-28T09:45:00Z',
    displayDate: 'Nov 28, 2026',
    displayTime: '9:00 AM',
    readTimeMinutes: 5,
    coverImage: '/images/news/foldable-smartphones-2026.jpg',
    coverAlt: 'Book-style and clamshell foldable smartphones side by side on dark slate studio desk',
    authorId: 'elena-rostova',
    tags: ['Trending', 'Foldable Phones', 'Smartphones 2026', 'India Tech'],
    directAnswer:
      'In late 2026, India’s foldable smartphone market has matured around ultra-thin book-style flagships and pocketable clamshells from Samsung, Vivo, Motorola, and Oppo. Key breakthroughs include 5,500mAh+ silicon-carbon batteries, sub-9.5mm folded profiles, IP48+ dust-and-water resistance, and sharper price tiers starting under ₹65,000 for flip models.',
    keyTakeaways: [
      'Book-style foldables now approach regular candybar thickness (under 9.5mm folded) thanks to redesigned teardrop hinges.',
      'High-density silicon-carbon anodes push foldable battery capacities past 5,500mAh without adding bulk.',
      'Motorola and Samsung lead clamshell flip adoption in India with larger 4-inch-class cover screens.',
      'Vivo and Oppo emphasize periscope telephoto cameras and near-invisible inner display creases.',
    ],
    entities: [
      { label: 'Category', value: 'Foldable Smartphones (India 2026)' },
      { label: 'Key Brands', value: 'Samsung, Vivo, Motorola, Oppo' },
      { label: 'Battery Tech', value: '5,500mAh+ Silicon-Carbon' },
      { label: 'Price Range', value: '₹60,000 (Flip) to ₹1,65,000 (Book Fold)' },
    ],
    sections: [
      {
        heading: 'From Early-Adopter Curiosities to Thin Daily Drivers',
        paragraphs: [
          'For years, Indian buyers admired foldable phones in retail stores but hesitated over three compromises: chunky folded thickness, modest battery endurance, and fragile inner screens. Across the 2026 product cycle, Samsung, Vivo, Motorola, and Oppo have systematically dismantled those barriers.',
          'Book-style foldables from Vivo, Oppo, and Samsung now measure under 9.5mm when closed—feeling remarkably close to a standard flagship smartphone in a trouser pocket—while unfolding into 7.8-to-8.1-inch mini-tablets ideal for split-screen spreadsheets, stock charts, and mobile gaming.',
        ],
      },
      {
        heading: 'Silicon-Carbon Batteries Solve the Endurance Gap',
        paragraphs: [
          'Perhaps the biggest engineering leap of 2026 is the widespread adoption of high-density silicon-carbon battery chemistry inside thin dual-cell enclosures. Vivo and Oppo’s latest book-style foldables pack 5,500mAh to 5,800mAh capacities alongside 80W fast wired charging, comfortably delivering a full workday of 5G hotspot and camera use.',
          'Meanwhile, Samsung’s ecosystem advantage remains formidable in India thanks to widespread service-center coverage, seven-year OS update commitments, and refined Galaxy AI multitasking tools across cover and inner displays.',
        ],
      },
      {
        heading: 'Clamshell Flip Phones Target Style and Value Buyers',
        paragraphs: [
          'In the ₹60,000 to ₹95,000 bracket, clamshell flip phones led by Motorola’s Razr lineup and Samsung’s Galaxy Z Flip series continue to drive the majority of Indian foldable unit volume. Edge-to-edge 4-inch outer displays let users reply to WhatsApp messages, scan UPI QR codes, and frame 50MP main-camera selfies without flipping the phone open.',
          'Aggressive bank cashback offers and exchange bonuses during late-2026 festive and year-end sales have brought entry flip models within reach of mainstream upper-midrange buyers.',
        ],
      },
      {
        heading: 'Which Foldable Makes Sense Before 2027?',
        paragraphs: [
          'Productivity-focused professionals who read documents and edit media on the go benefit most from book-style foldables by Samsung, Vivo, or Oppo, where periscope zoom cameras and multi-window workflows justify the ₹1.4L–₹1.65L flagship price.',
          'Buyers prioritizing pocketability, fashion-forward hardware, and vlogging versatility will find stronger value in Motorola and Samsung clamshells—especially with improved IP48 dust-and-water protection now standard across flagship tiers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are 2026 foldable smartphones durable enough for daily use in India?',
        answer: 'Yes. Flagship 2026 foldables feature reinforced titanium or armor-aluminum hinges, dust-resistant seals (IP48 or higher), and ultra-thin glass layers rated for hundreds of thousands of folds.',
      },
      {
        question: 'Which foldable style is better value in 2026: Flip or Book-style Fold?',
        answer: 'Clamshell flips offer better value between ₹60,000 and ₹95,000 for compact portability, while book-style folds excel for heavy multitasking, reading, and flagship camera zoom.',
      },
    ],
    views: '95.1K',
  },
];
