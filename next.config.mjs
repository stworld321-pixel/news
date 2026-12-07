/** @type {import('next').NextConfig} */

// Slugs shortened 2026-12-01 (paths were up to 87 chars). Old URLs are in the
// news sitemap and may be indexed, so each one keeps a permanent redirect.
const SHORTENED_SLUGS = [
  ['/blog/ai-data-center-clean-energy-crisis-iea-forecast-cop31', '/blog/ai-data-centers-energy-demand-cop31'],
  ['/blog/foldable-smartphones-2026-india-comparison-galaxy-vivo-motorola-oppo', '/blog/foldable-phones-india-2026-compared'],
  ['/blog/nvidia-jensen-huang-return-binance-cz-government-pressure-debate', '/blog/jensen-huang-return-cz-state-pressure'],
  ['/blog/ramayana-part-1-box-office-1810-crore-ranbir-kapoor-yash-3000-crore-club', '/blog/ramayana-part-1-box-office-1810-crore'],
  ['/news/box-office-ramayana-helps-ranbir-kapoor-yash-enter-the-elite-3000-cr-r1wnk', '/news/ramayana-ranbir-yash-3000-crore-club'],
  ['/news/dell-xps-16-2026-panther-lake-tandem-oled-black-friday-deals', '/news/dell-xps-16-2026-review-deals'],
  ['/news/england-t20s-in-australia-liam-dawson-says-adil-rashid-still-no-1-sp-zo5fj', '/news/england-t20-australia-adil-rashid'],
  ['/news/india-delimitation-bill-850-seat-lok-sabha-2051-freeze-analysis', '/news/delimitation-bill-850-seat-lok-sabha'],
  ['/news/mohd-shami-and-m-siddharth-traded-to-rajasthan-royals-sam-curran-tra-xrhhd', '/news/shami-siddharth-rajasthan-royals-trade'],
  ['/news/nz-vs-india-2nd-test-christchurch-akash-deep-five-for-scorecard', '/news/nz-vs-india-2nd-test-akash-deep'],
  ['/news/rahul-gandhi-asks-brother-mk-stalin-to-rethink-delimitation-gets-a-r-0gv3k', '/news/rahul-gandhi-stalin-delimitation-reply'],
  ['/news/removal-of-jensen-huang-from-nvidia-was-potentially-government-drive-2wh9b', '/news/jensen-huang-nvidia-exit-cz-claim'],
  ['/news/srk-king-theatrical-release-december-24-2026-cast-details', '/news/srk-king-release-december-2026'],
  ['/news/tata-trusts-vs-tata-sons-bombay-hc-ruling-november-30-board', '/news/tata-trusts-vs-tata-sons-bombay-hc'],
  ['/tamil/news/constitution-day-tamil-nadu-celebrations-2026-highlights', '/tamil/news/constitution-day-tamil-nadu-2026'],
  ['/tamil/news/foldable-smartphones-india-2026-samsung-vivo-motorola-oppo-tamil', '/tamil/news/foldable-phones-india-2026'],
  ['/tamil/news/india-bloc-chennai-talks-mk-stalin-delimitation-bill-tamil-nadu-seat-share', '/tamil/news/chennai-india-bloc-delimitation-talks'],
  ['/tamil/news/ipl-2027-rohit-sharma-mumbai-indians-captain-hardik-punjab-trade', '/tamil/news/ipl-2027-rohit-sharma-mi-captain'],
  ['/tamil/news/makkal-kaavalan-manikandan-pa-ranjith-censor-december-4-release', '/tamil/news/makkal-kaavalan-censor-release'],
  ['/tamil/news/ta-entertainment-1795943087520-7coh9', '/tamil/news/moonwalk-trailer-release'],
  ['/tamil/news/ta-gadgets-1795943087520-qhvxu', '/tamil/news/foldable-phones-india-race'],
  ['/tamil/news/ta-politics-1795943087520-dj6yz', '/tamil/news/delimitation-bill-dmk-bjp-support'],
  ['/tamil/news/ta-sports-1795943087520-u8w0m', '/tamil/news/nathan-lyon-dropped-australia-test'],
  ['/tamil/news/ta-trending-1795943087520-7ixso', '/tamil/news/thiruparankundram-deepam-live'],
  ['/tamil/news/tamil-nadu-imd-rain-alert-bay-of-bengal-low-pressure-december', '/tamil/news/tamil-nadu-rain-alert-december'],
  ['/tamil/news/tata-trusts-vs-tata-sons-bombay-high-court-ruling-tamil', '/tamil/news/tata-trusts-vs-tata-sons-bombay-hc'],
  ['/tamil/news/thiruparankundram-deepam-public-access-nov-29-dec-15-court-receivers-update', '/tamil/news/thiruparankundram-deepam-public-access'],
  ['/tamil/news/thiruparankundram-deepam-supreme-court-crpf-verdict-tamil', '/tamil/news/thiruparankundram-deepam-supreme-court'],
];

const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      ...SHORTENED_SLUGS.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Removed pages whose forms sent nothing. Temporary, so they can come back.
      { source: '/contact', destination: '/about', permanent: false },
      { source: '/write-for-us', destination: '/about', permanent: false },
    ];
  },
};

export default nextConfig;
