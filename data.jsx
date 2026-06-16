// data.jsx — TILOO sample data (Atlanta). Believable, internally consistent.
// Exported to window.TD

const AGENTS = {
  cassandra: {
    key: 'cassandra', name: 'Cassandra', role: 'Vehicle Intelligence',
    accent: '#C8A96E', tagline: 'Recalls, maintenance & what your car needs next.',
    voice: 'Calm. Precise. Never alarmist.',
    blurb: 'Your airbag recall is open — a free repair. Acknowledge it and I’ll earn you 50 Stars.',
  },
  valentina: {
    key: 'valentina', name: 'Valentina', role: 'Financial Intelligence',
    accent: '#EF4623', tagline: 'Quote analysis & Atlanta pricing context.',
    voice: 'Direct. On your side. Never judges the shop.',
    blurb: 'Upload a quote and I’ll show you where it lands in the Atlanta market — in under 60 seconds.',
  },
  raymond: {
    key: 'raymond', name: 'Raymond', role: 'Shop Intelligence',
    accent: '#378ADD', tagline: 'Pre-visit briefs so you walk in prepared.',
    voice: 'Prepared. Confident. Equipping.',
    blurb: 'You’ve got a visit Thursday. I’ve briefed you on the shop — here’s what to know and what to ask.',
  },
  forrest: {
    key: 'forrest', name: 'Forrest', role: 'Culture & Community',
    accent: '#4CAF7D', tagline: 'Events, meets & car culture around Atlanta.',
    voice: 'Enthusiastic. Connected.',
    blurb: 'Cars & Coffee is Sunday at 7am. RSVP now — you’ll earn 20 Stars and I’ve got your first-timer guide.',
  },
  miles: {
    key: 'miles', name: 'Miles', role: 'Lifecycle & Exit',
    accent: '#7F77DD', tagline: 'Your car’s value & the road to what’s next.',
    voice: 'Strategic. Unhurried. Dealer-neutral.',
    blurb: 'You’re leaving $3,900 on the table versus the dealer’s offer. Here’s how to close that gap.',
  },
};

const AGENT_ORDER = ['cassandra', 'valentina', 'raymond', 'forrest', 'miles'];

const MEMBER = {
  name: 'Marcus Ellison',
  first: 'Marcus',
  since: 'March 2024',
  tier: 'TILOO Member',
  city: 'Atlanta, GA',
};

const VEHICLE = {
  year: 2019, make: 'Toyota', model: 'Camry XSE',
  mileage: 61480, vin: '4G7721', plate: 'GA · CWE 4421',
  color: 'Celestial Silver',
};

const STARS = {
  balance: 480,
  lifetime: 2340,
  monthEarn: 180,
};

const CARE_FUND = {
  balance: 145,
  monthly: 8,
  goal: 300,
};

// Redemption catalog — drives Stars tab + Goal setter
const CATALOG = [
  { id: 'wash', cat: 'WYR Detail', name: 'WYR Signature Wash', partner: 'WYR Detail · Midtown', retail: 65, cost: 680, icon: 'sparkle' },
  { id: 'interior', cat: 'WYR Detail', name: 'Interior Deep Clean', partner: 'WYR Detail · Midtown', retail: 140, cost: 1400, icon: 'sparkle' },
  { id: 'detail', cat: 'WYR Detail', name: 'Full Signature Detail', partner: 'WYR Detail · Midtown', retail: 295, cost: 2600, icon: 'sparkle' },
  { id: 'cc-entry', cat: 'Events', name: 'Cars & Coffee — Reserved Spot', partner: 'Avalon · Alpharetta', retail: 0, cost: 150, icon: 'calendar' },
  { id: 'popup', cat: 'Events', name: 'WYR Pop-Up — Early Access', partner: 'Ponce City Market', retail: 25, cost: 300, icon: 'calendar' },
  { id: 'fund-50', cat: 'Fund', name: '$25 into your Care Fund', partner: 'TILOO Care Fund', retail: 25, cost: 500, icon: 'shield' },
  { id: 'fund-100', cat: 'Fund', name: '$50 into your Care Fund', partner: 'TILOO Care Fund', retail: 50, cost: 950, icon: 'shield' },
  { id: 'wax', cat: 'Products', name: 'WYR Ceramic Spray', partner: 'WYR Shop', retail: 34, cost: 360, icon: 'box' },
  { id: 'mat', cat: 'Products', name: 'All-Weather Floor Liners', partner: 'WYR Shop', retail: 119, cost: 1200, icon: 'box' },
];

const CATALOG_CATS = ['WYR Detail', 'Events', 'Fund', 'Products'];

// Recent earning history — agent color coded
const EARNINGS = [
  { agent: 'cassandra', action: 'Acknowledged tire rotation reminder', date: 'Jun 2', amount: 15 },
  { agent: 'forrest', action: 'RSVP’d to Cars & Coffee', date: 'May 30', amount: 20 },
  { agent: 'valentina', action: 'Analyzed a brake quote', date: 'May 27', amount: 25 },
  { agent: 'cassandra', action: 'Read your weekly digest', date: 'May 24', amount: 10 },
  { agent: 'raymond', action: 'Reviewed a pre-visit brief', date: 'May 21', amount: 10 },
];

// Cassandra alerts (urgency tiers)
const ALERTS = [
  {
    id: 'recall', tier: 'urgent', title: 'Open airbag recall',
    nhtsa: '19V-060', desc: 'Front passenger airbag inflator may deploy improperly. This is a free repair at any Toyota dealer.',
    action: 'Acknowledge & schedule', earn: 50,
  },
  {
    id: 'brakes', tier: 'soon', title: 'Front brakes due soon',
    desc: 'Pads estimated at ~3mm. Plan service within the next 1,500 miles to stay ahead of rotor wear.',
    action: 'Get a Raymond brief', earn: 15,
  },
  {
    id: 'tires', tier: 'monitor', title: 'Tire rotation window open',
    desc: 'Last rotation 6,100 miles ago. Rotate at your next visit to even out tread wear.',
    action: 'Mark as planned', earn: 15,
  },
];

// Maintenance roadmap (My Car + Cassandra)
const ROADMAP = [
  { name: 'Oil & filter', mileage: '58,000', status: 'done', brief: false },
  { name: 'Cabin air filter', mileage: '60,000', status: 'done', brief: false },
  { name: 'Tire rotation', mileage: '61,500', status: 'due', brief: true },
  { name: 'Front brakes', mileage: '63,000', status: 'soon', brief: true },
  { name: 'Transmission fluid', mileage: '66,000', status: 'upcoming', brief: false },
  { name: '60k major service', mileage: '60,000', status: 'done', brief: false },
];

// Service log (My Car)
const SERVICE_LOG = [
  { date: 'May 12, 2026', shop: 'Eastside Auto Werks', service: 'Oil & filter, inspection', cost: 78 },
  { date: 'Mar 03, 2026', shop: 'WYR Detail · Midtown', service: 'Signature detail', cost: 295 },
  { date: 'Jan 22, 2026', shop: 'Eastside Auto Werks', service: 'Cabin + engine air filters', cost: 96 },
  { date: 'Nov 09, 2025', shop: 'Peachtree Precision', service: '60k major service', cost: 412 },
  { date: 'Sep 30, 2025', shop: 'Eastside Auto Werks', service: 'Battery replacement', cost: 189 },
];

// Valentina — quote analysis
const QUOTE = {
  service: 'Front brakes — pads + rotors',
  yourQuote: 640,
  low: 420, high: 760, fair: 560,
  shop: 'Peachtree Precision Motors',
  ask: 'Are these OE-grade rotors, and what’s the warranty on parts and labor?',
  fundAvail: 145,
};

const QUOTE_HISTORY = [
  { service: 'Alternator replacement', date: 'Apr 18', verdict: 'Fair', saved: 0 },
  { service: 'AC recharge + diagnosis', date: 'Feb 02', verdict: 'High — asked, saved $85', saved: 85 },
  { service: 'Brake fluid flush', date: 'Dec 11', verdict: 'Below market', saved: 0 },
];

// Shops (TILOO Certified) — Airbnb-style trust
const SHOPS = [
  {
    id: 'eastside', name: 'Eastside Auto Werks', area: 'Decatur', tier: 'Certified Pro',
    rating: 4.9, visits: 212, ase: true, warranty: '24 mo / 24k mi', parts: 'OE-grade',
    specialty: 'Japanese makes', quote: 'We treat your timeline like it’s our own — no surprises, no upsell.',
    paid: { cat: 'Brake service', members: 34, avg: 540 },
    notes: ['Members mention clear explanations before any work', 'Frequently praised for honest diagnostics'],
  },
  {
    id: 'peachtree', name: 'Peachtree Precision Motors', area: 'Buckhead', tier: 'Certified',
    rating: 4.7, visits: 168, ase: true, warranty: '12 mo / 12k mi', parts: 'OEM',
    specialty: 'European & luxury', quote: 'Dealer-level care without the dealer markup.',
    paid: { cat: 'Major service', members: 21, avg: 410 },
    notes: ['Members note clean, communicative service', 'A few mention premium pricing on parts'],
  },
  {
    id: 'grantpark', name: 'Grant Park Garage', area: 'Grant Park', tier: 'Certified',
    rating: 4.8, visits: 97, ase: true, warranty: '18 mo / 18k mi', parts: 'OE-grade',
    specialty: 'General repair', quote: 'Neighborhood shop, big-shop standards.',
    paid: { cat: 'Diagnostics', members: 12, avg: 130 },
    notes: ['Members value the no-pressure approach', 'Praised for quick turnaround'],
  },
];

// Raymond — upcoming visit
const VISIT = {
  shop: SHOPS[0], date: 'Thursday, Jun 11', time: '8:30 AM',
  service: 'Tire rotation + brake inspection', briefed: false,
};

// Forrest — events
const EVENTS = [
  { id: 'cc', name: 'Sunday Cars & Coffee', date: 'Sun · Jun 8 · 7:00 AM', loc: 'Avalon, Alpharetta', type: 'Free', rsvpEarn: 20 },
  { id: 'popup', name: 'WYR Detail Pop-Up', date: 'Sat · Jun 14 · 10:00 AM', loc: 'Ponce City Market', type: 'Stars', rsvpEarn: 15 },
  { id: 'track', name: 'Track Night — Atlanta Motorsports', date: 'Fri · Jun 20 · 5:30 PM', loc: 'Dawsonville', type: 'Ticket', rsvpEarn: 25 },
];

const COMMUNITY = [
  { id: 'c1', who: 'Devon R.', cap: '60k service done at Eastside. Runs like new.', tag: 'Service win' },
  { id: 'c2', who: 'Priya S.', cap: 'First Cars & Coffee with the first-timer guide. Hooked.', tag: 'Event recap' },
  { id: 'c3', who: 'WYR Detail', cap: 'Ceramic coating breakdown — before & after.', tag: 'Shop spotlight' },
];

// WYR DETAIL — TILOO-native detailer (Shops tab featured listing + booking flow)
const WYR = {
  name: 'WYR Detail',
  area: 'Midtown · Atlanta',
  rating: 4.95,
  reviews: 318,
  cert: 'IDA Certified',
  tagline: 'TILOO-native · Treated like our own',
  bonusDaysLeft: 47,
  benefits: [
    { label: '15% off every service' },
    { label: '50% signing bonus', sub: '47 days left', countdown: true },
    { label: '$150 off ceramic + PPF' },
  ],
  // Three catalog sections, one per service tier.
  sections: [
    {
      tier: 1, label: 'Wash & Detail',
      services: [
        { id: 'w-full', tier: 1, name: 'Full Interior + Exterior Detail', retail: 75, memberPct: 0.15, stars: 300, earn: 30, bonusEligible: true },
        { id: 'w-int', tier: 1, name: 'Interior Only', retail: 55, memberPct: 0.15, stars: 250, earn: 30, bonusEligible: false },
        { id: 'w-ext', tier: 1, name: 'Exterior Only', retail: 45, memberPct: 0.15, stars: 220, earn: 30, bonusEligible: false },
      ],
    },
    {
      tier: 2, label: 'Enhancement',
      services: [
        { id: 'e-paint', tier: 2, name: 'Single-Stage Paint Correction', retail: 250, memberPct: 0.10, stars: 450, earn: 20, bonusEligible: false },
        { id: 'e-head', tier: 2, name: 'Headlight Restoration', retail: 120, memberPct: 0.10, stars: 240, earn: 20, bonusEligible: false },
      ],
    },
    {
      tier: 3, label: 'Premium Protection',
      services: [
        { id: 'p-ceramic', tier: 3, name: 'Ceramic Coating — 3-Year', rangeLow: 2800, rangeHigh: 3500, quote: 3500, benefit: 150, earn: 50, fixed: true },
        { id: 'p-ppf', tier: 3, name: 'Ceramic + PPF Package', rangeLow: 4200, rangeHigh: 5200, quote: 4800, benefit: 150, earn: 50, fixed: true },
      ],
    },
  ],
};

// Miles — lifecycle / valuation
const VALUATION = {
  privateSale: 18400, tradeIn: 14500, delta: 3900, detailAdd: 600,
  timeline: 'Next 6–9 months', timelineProgress: 0.4,
  prefs: { body: 'SUV / Crossover', budget: '$28k–$34k', power: 'Hybrid preferred', timeline: 'Q1 2027' },
  matches: [
    { name: '2024 Toyota RAV4 XLE Hybrid', miles: '12,400 mi', price: 31900, dealer: 'Atlanta Toyota' },
    { name: '2023 Honda CR-V EX-L', miles: '18,900 mi', price: 29400, dealer: 'Ed Voyles Honda' },
  ],
};

// ─── WYR DETAIL PRESTIGE ────────────────────────────────────────
// WYR Detail's loyalty program — SEPARATE from TILOO Stars. Labelled
// "WYR Prestige" everywhere, never "TILOO Prestige." Three tiers:
// Silver = automatic. Gold = 6 WYR Detail services. Platinum = 12
// services AND 12 months. Tier colors are fixed by brand; `stats` per
// tier drive the progress story; `comp` = yearly complimentary services
// (Interior Only OR Exterior Only); `passes` = monthly guest passes.
const TIERS = {
  silver: {
    key: 'silver', name: 'Silver', label: 'SILVER',
    // metallic silver, anchored to brand silver rgba(160,160,170,0.9)
    grad: 'linear-gradient(135deg, #CFCFD8 0%, #9A9AA6 50%, #CFCFD8 100%)',
    solid: 'rgba(160,160,170,0.9)',
    glow: '#A8A8B4',
    ink: '#2B2B33',          // engraved mark/text over the metal
    passes: 0,
    stats: { months: 4, services: 5 },
    tagline: 'Where every TILOO member begins.',
    requirement: 'Included with membership',
    benefits: [
      { icon: 'star', title: 'Stars on everything', desc: 'Earn on every service, recall, and check-in.' },
      { icon: 'shield', title: 'Care Fund matching', desc: 'We match into your Care Fund every month.' },
      { icon: 'shop', title: 'Certified shop access', desc: 'Book any TILOO Certified shop with confidence.' },
      { icon: 'doc', title: 'Quote analysis', desc: 'Valentina checks every quote against the market.' },
    ],
  },
  gold: {
    key: 'gold', name: 'Gold', label: 'GOLD',
    grad: 'linear-gradient(135deg, #E6CF95 0%, #C8A96E 48%, #A8853F 100%)',
    solid: '#C8A96E',        // WYR Gold
    glow: '#C8A96E',
    ink: '#3A2C10',
    passes: 1,
    stats: { months: 9, services: 7 },
    comp: { perYear: 2, used: 0, cadence: 'this year' },
    inherits: 'Silver',
    tagline: 'Recognized for sticking with the standard.',
    requirement: '6 WYR Detail services logged',
    benefits: [
      { icon: 'tag', title: '1 guest pass / month', desc: 'Share a month of TILOO with someone you trust.' },
      { icon: 'bolt', title: '1.25× Stars', desc: 'Earn a quarter more on every interaction.' },
      { icon: 'clock', title: 'Priority booking', desc: 'Skip the line for WYR Detail appointments.' },
      { icon: 'sparkle', title: 'Birthday detail credit', desc: 'A signature wash on us, every year.' },
    ],
  },
  platinum: {
    key: 'platinum', name: 'Platinum', label: 'PLATINUM',
    // brand platinum — silver-white gradient
    grad: 'linear-gradient(135deg, #E8E8E8, #B8B8C0, #E8E8E8)',
    solid: '#D8D8E0',
    glow: '#CFCFDA',
    ink: '#34343C',
    passes: 3,
    stats: { months: 14, services: 13 },
    comp: { perYear: 4, used: 1, cadence: 'quarterly' },
    inherits: 'Gold',
    tagline: 'The full measure of trust, earned over time.',
    requirement: '12 WYR Detail services and 12 months as a client',
    benefits: [
      { icon: 'tag', title: '3 guest passes / month', desc: 'Bring your whole circle into TILOO.' },
      { icon: 'bolt', title: '1.5× Stars', desc: 'The highest earn rate TILOO offers.' },
      { icon: 'sparkle', title: 'Annual signature detail', desc: 'A full detail, complimentary, every year.' },
      { icon: 'bell', title: 'Concierge line', desc: 'A dedicated line to your crew, any time.' },
      { icon: 'calendar', title: 'Early event access', desc: 'First seats at every WYR event and pop-up.' },
    ],
  },
};

const TIER_ORDER = ['silver', 'gold', 'platinum'];
const TIER_THRESH = {
  gold: { months: 6, services: 6, mode: 'or' },
  platinum: { months: 12, services: 12, mode: 'and' },
};

// Seeded guest-pass history (prior cycle — does not consume this month's passes).
// A guest pass = a complimentary WYR Detail service shared with someone.
// When a recipient's pass is Completed, the member earns 30 ★.
const GUEST_PASSES_SEED = [
  { id: 'gp-1', name: 'Jordan Avery', contact: 'jordan.avery@gmail.com', date: 'May 30', status: 'Booked', cycle: 'prev' },
  { id: 'gp-2', name: 'Renée Park', contact: '(404) 555-0142', date: 'May 18', status: 'Completed', earned: 30, cycle: 'prev' },
];

const PASS_STATUS = {
  Pending: '#C8A96E',
  Booked: '#378ADD',
  Completed: '#5FC79B',
};

// Progress of `tierKey` toward the next tier, from that tier's demo stats.
// Returns null at Platinum. `metric` is the threshold that still gates the climb.
function tierProgress(tierKey) {
  if (tierKey === 'platinum') return null;
  const idx = TIER_ORDER.indexOf(tierKey);
  const nextKey = TIER_ORDER[idx + 1];
  const th = TIER_THRESH[nextKey];
  const s = TIERS[tierKey].stats;
  const svc = { label: 'services', count: s.services, target: th.services, ratio: s.services / th.services };
  const mo = { label: 'months', count: s.months, target: th.months, ratio: s.months / th.months };
  const next = TIERS[nextKey].name;
  if (th.mode === 'or') {
    if (s.services >= th.services || s.months >= th.months) return { next, eligible: true, both: [svc, mo] };
    const pick = svc.ratio >= mo.ratio ? svc : mo;           // closest to the bar
    return { next, eligible: false, ...pick, both: [svc, mo] };
  }
  if (s.services >= th.services && s.months >= th.months) return { next, eligible: true, both: [svc, mo] };
  const incomplete = [svc, mo].filter(x => x.ratio < 1).sort((a, b) => a.ratio - b.ratio);
  const pick = incomplete[0];                                // the gating threshold
  return { next, eligible: false, ...pick, both: [svc, mo] };
}

window.TD = {
  AGENTS, AGENT_ORDER, MEMBER, VEHICLE, STARS, CARE_FUND,
  CATALOG, CATALOG_CATS, EARNINGS, ALERTS, ROADMAP, SERVICE_LOG,
  QUOTE, QUOTE_HISTORY, SHOPS, VISIT, EVENTS, COMMUNITY, VALUATION,
  WYR,
  TIERS, TIER_ORDER, TIER_THRESH, GUEST_PASSES_SEED, PASS_STATUS, tierProgress,
};
