export type AccountCode = 'Creator' | 'ArtistOrBrand';

export const brand = { prefix: 'rain', suffix: 'ads', tagline: 'Trend Smarter. Earn Faster.' };

export const nav = [
  { label: 'How it works', href: '#how' },
  { label: 'Creators and brands', href: '#sides' },
  { label: 'Waitlist', href: '#waitlist' },
];

export const hero = {
  title: 'Turn social posts into campaigns you can measure.',
  lede: 'RainAds connects artists, brands and creators. Brands fund a campaign, creators publish for it, and everyone sees what it earned.',
  primary: 'Join the waitlist',
  secondary: 'See how it works',
};

export const campaign = { name: 'New Music Discovery', note: 'Simulated data' };

export const stages = [
  { creators: 8, posts: 1, reach: 3200, engagements: 190, budgetPct: 12, handle: '@dami.creates', message: 'joined the campaign' },
  { creators: 17, posts: 6, reach: 18400, engagements: 980, budgetPct: 27, handle: '@tolucreates', message: 'published a TikTok video' },
  { creators: 29, posts: 14, reach: 52700, engagements: 3180, budgetPct: 43, handle: '@creatorone', message: 'submitted campaign content' },
  { creators: 38, posts: 25, reach: 91400, engagements: 6120, budgetPct: 56, handle: '@thebrandcreator', message: 'reached a campaign milestone' },
  { creators: 48, posts: 39, reach: 128450, engagements: 9820, budgetPct: 64, handle: null, message: '48 creators are now taking part' },
];

export const steps = [
  { title: 'Fund a campaign', body: 'Artists and brands set a goal, a budget and what creators need to post.' },
  { title: 'Creators join and publish', body: 'Creators find campaigns that fit, post on their own platforms and submit the work.' },
  { title: 'Track results and rewards', body: 'Reach, engagement and spend update in one dashboard. Creators see their earnings in a wallet.' },
];

export const sides = [
  {
    code: 'Creator' as AccountCode, label: 'For creators', dark: false,
    title: 'Get paid for the content you already make.',
    body: 'Find campaigns, publish, and follow your performance and earnings in one place.',
    bullets: ['Browse open campaigns', 'Submit and track your content', 'Watch your wallet and results'],
    cta: 'Join as a creator',
  },
  {
    code: 'ArtistOrBrand' as AccountCode, label: 'For artists and brands', dark: true,
    title: 'Get a crowd of creators behind your launch.',
    body: 'Run a campaign, see who takes part, and understand what the spend delivered.',
    bullets: ['Create and fund campaigns', 'Monitor creator activity', 'Read campaign performance'],
    cta: 'Join as an artist or brand',
  },
];
