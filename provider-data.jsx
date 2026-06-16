// provider-data.jsx — TILOO Provider Portal sample data, now multi-shop.
// window.PD_SHOPS  — keyed by shop id
// window.PD_SHOP_LIST — ordered list for the switcher
// window.PD — the *active* shop (set by the app on switch; defaults to Wolfpen)
//
// Shopify-style: each shop sees its OWN data only. No competitor comparisons, ever.
// Victor is the provider-side business-intelligence agent. His voice is direct,
// terse, authoritative — the most experienced person in the room, on the owner's side.

// ─── Victor category palette (chip colors) ──────────────────
const VCAT = {
  revenue:    { label: 'Revenue',    color: '#C8A96E' },
  member:     { label: 'Member',     color: '#4CAF7D' },
  reputation: { label: 'Reputation', color: '#EF4623' },
  compliance: { label: 'Compliance', color: '#BA7517' },
  growth:     { label: 'Growth',     color: '#378ADD' },
};

// ════════════════════════════════════════════════════════════
// SHOP 1 — WOLFPEN · ROSWELL GA  (Porsche / European, Tier 2)
// ════════════════════════════════════════════════════════════
const WOLFPEN = {
  id: 'wolfpen',
  name: 'Wolfpen',
  area: 'Roswell, GA',
  specialty: 'Porsche & European performance',
  tier: 'TILOO Certified · Tier 2',
  tierNum: 2,
  date: 'Monday, June 8, 2026',
  owner: 'Adrian Voss',
  ownerInitials: 'AV',

  visits: [
    {
      id: 'wp-james', member: 'James Calloway', initials: 'JC', time: '9:00 AM',
      vehicle: '2021 Porsche 911 Carrera', mileage: 14820, vin: 'WP0AB2',
      service: 'Stage 1 intake — install consultation', careFund: 240, stars: 1180, prep: 'Returning',
      cassandra: ['No open recalls', 'Intake filter logged — performing within spec'],
      raymond: 'Briefed on your Stage 1 process and OE-tolerance fitment. His profile shows he’s been reading Stage 2 options — expect the question.',
      history: [
        { date: 'Mar 2026', service: 'Annual inspection + fluids', rating: 5.0 },
        { date: 'Nov 2025', service: 'Brake fluid flush', rating: 4.9 },
        { date: 'Aug 2025', service: 'Stage 1 intake — install', rating: 5.0 },
      ],
    },
    {
      id: 'wp-elena', member: 'Elena Reyes', initials: 'ER', time: '2:00 PM',
      vehicle: '2019 Porsche Macan S', mileage: 41260, vin: 'WP1AA2',
      service: 'Warranty service — diagnostic', careFund: 180, stars: 0, prep: 'New member',
      cassandra: ['No open recalls', 'PDK transmission service due at 45k — flag soon'],
      raymond: 'First TILOO visit — briefed on your European-marque certification and warranty-work standards.',
      firstVisit: true,
    },
  ],

  metrics: [
    { label: 'Members served', value: '16', trend: 14, sub: 'this month' },
    { label: 'Satisfaction', value: '4.9', trend: 1, sub: 'avg rating' },
    { label: 'Member ticket avg', value: '$412', trend: 21, sub: 'vs non-member' },
    { label: 'Member revenue', value: '$6.6k', trend: 18, sub: 'this month' },
  ],

  profile: {
    ase: true, warrantyMonths: 24, warrantyMiles: '24k', parts: 'OE-grade',
    specialties: ['Porsche', 'European marques', 'Performance mods'],
    additional: ['Loaner cars', 'Dyno tuning'],
    words: 'We treat every Porsche like it’s headed to the track tomorrow. Precision fitment, OE-tolerance parts, and a written explanation of every change — no surprises, no upsell.',
    photos: ['Shop bay', 'The dyno', 'Stage 1 build', '911 detail'],
    responseAvg: '1.8 hrs', responseExpect: '4 hrs',
  },

  performance: {
    served: { value: 16, prior: 14, trend: 14 },
    satisfaction: { avg: 4.9, ratings: [
      'Members cite precise diagnostics on European drivetrains',
      'Praised for explaining performance trade-offs honestly',
      'Stage 1 install quality mentioned repeatedly',
      'Valued the written before/after on every modification',
      'A few wished for faster turnaround on special-order parts',
    ] },
    briefImpact: { yes: 14, total: 16 },
    returnRate: 68, referrals: 5,
  },

  victor: [
    {
      id: 'wp-v1', category: 'member', pinned: true, dismissible: false, actionable: true,
      headline: 'Good morning. Two members today, one Porsche specialist inquiry.',
      body: 'James at 9am — returning member, 2021 Porsche 911 Carrera, Stage 1 intake consultation. His profile shows he’s been researching Stage 2 options — he may ask. Elena at 2pm — first-time member, 2019 Porsche Macan, warranty service. Care Fund balance $180 available. No gap today.',
      cta: { label: 'View today’s visits →', action: 'visits' }, time: 'Today, 6:30am',
    },
    {
      id: 'wp-v2', category: 'growth', dismissible: true, actionable: false,
      headline: '4 new TILOO members in Roswell own Porsches.',
      body: 'Two 911s, one Cayenne, one Macan. All joined in the last 30 days. Your profile is showing to them as the only TILOO Certified Porsche specialist in North Atlanta.',
      time: 'Today, 6:45am',
    },
    {
      id: 'wp-v3', category: 'revenue', dismissible: true, actionable: false,
      headline: 'Your average Porsche ticket is $340. TILOO member average is $412.',
      body: 'TILOO members book higher-value services — consultations, performance work, multi-point inspections. Your member revenue per visit is 21% above your non-member average.',
      time: 'Yesterday, 11:00pm',
    },
    {
      id: 'wp-v4', category: 'compliance', dismissible: false, actionable: true,
      headline: 'Your “in your own words” profile hasn’t been updated in 11 months.',
      body: 'Members read this before every visit. Fresh copy increases booking confidence. Takes two minutes.',
      cta: { label: 'Update profile →', action: 'profile' }, time: '3 days ago',
    },
  ],
};

// ════════════════════════════════════════════════════════════
// SHOP 2 — DEFYNE CARS · MARIETTA GA  (Full-service, Tier 1)
// ════════════════════════════════════════════════════════════
const DEFYNE = {
  id: 'defyne',
  name: 'Defyne Cars',
  area: 'Marietta, GA',
  specialty: 'Full-service · domestic & import',
  tier: 'TILOO Certified · Tier 1',
  tierNum: 1,
  date: 'Tuesday, June 9, 2026',
  owner: 'Terrence Hill',
  ownerInitials: 'TH',

  visits: [
    {
      id: 'df-marcus', member: 'Marcus Ellison', initials: 'ME', time: '8:00 AM',
      vehicle: '2019 Toyota Camry XSE', mileage: 68240, vin: '4G7721',
      service: 'Oil change + tire rotation', careFund: 130, stars: 505, prep: 'Returning',
      cassandra: ['Airbag recall — acknowledged by member', 'Rear brakes ~3mm — flagged due soon'],
      raymond: 'Briefed on your maintenance-package pricing. He knows about the rear brake wear — expect him to ask for a quote.',
      history: [
        { date: 'Feb 2026', service: 'Front brakes + rotors', rating: 4.8 },
        { date: 'Oct 2025', service: 'Oil change + multipoint', rating: 5.0 },
        { date: 'Jun 2025', service: '60k service', rating: 4.7 },
      ],
    },
    {
      id: 'df-deshawn', member: 'DeShawn Carter', initials: 'DC', time: '10:00 AM',
      vehicle: '2020 Ford F-150 XLT', mileage: 52110, vin: '1FT8K2',
      service: 'Check-engine diagnostic', careFund: 95, stars: 0, prep: 'New member',
      cassandra: ['No open recalls', 'Cassandra code P0171 — lean condition, bank 1'],
      raymond: 'First TILOO visit — briefed on your diagnostic fee policy and ASE-certified team.',
      firstVisit: true,
    },
    {
      id: 'df-priya', member: 'Priya Anand', initials: 'PA', time: '1:00 PM',
      vehicle: '2018 Honda Accord Sport', mileage: 74900, vin: '1HG9C2',
      service: 'AC service + cabin filter', careFund: 75, stars: 320, prep: 'Returning',
      cassandra: ['No open recalls', 'Cabin air filter overdue'],
      raymond: 'Briefed on summer AC service range — comfortable with the estimate.',
      history: [
        { date: 'Jan 2026', service: 'Battery + alternator test', rating: 4.9 },
        { date: 'Sep 2025', service: 'Oil change', rating: 5.0 },
      ],
    },
    {
      id: 'df-greg', member: 'Greg Thomason', initials: 'GT', time: '2:30 PM',
      vehicle: '2016 Chevrolet Silverado', mileage: 102300, vin: '3GC4K2',
      service: 'Suspension inspection', careFund: 60, stars: 140, prep: 'Returning',
      cassandra: ['Front struts flagged at last visit', 'Alignment recommended'],
      raymond: 'Briefed on suspension diagnostic process and OE vs aftermarket strut options.',
      history: [
        { date: 'Dec 2025', service: 'Tire replacement (4)', rating: 4.6 },
      ],
    },
    {
      id: 'df-nina', member: 'Nina Brooks', initials: 'NB', time: '4:00 PM',
      vehicle: '2022 Subaru Outback', mileage: 28400, vin: 'JF2SK2',
      service: 'First service + inspection', careFund: 110, stars: 210, prep: 'Pre-briefed',
      cassandra: ['No open recalls', 'All maintenance current'],
      raymond: 'Reviewed your multipoint-inspection standard — knows exactly what’s included.',
      history: [
        { date: 'Mar 2026', service: 'Wiper + fluid top-off', rating: 5.0 },
      ],
    },
  ],

  metrics: [
    { label: 'Members served', value: '22', trend: 16, sub: 'this month' },
    { label: 'Satisfaction', value: '4.5', trend: -8, sub: 'avg rating' },
    { label: 'Quote → approval', value: '78%', trend: 4, sub: 'of quotes' },
    { label: 'Member revenue', value: '$4.8k', trend: 49, sub: 'this month' },
  ],

  profile: {
    ase: true, warrantyMonths: 12, warrantyMiles: '12k', parts: 'OEM',
    specialties: ['Domestic', 'Import', 'Fleet service'],
    additional: ['Shuttle service', 'Saturday hours'],
    words: 'Three generations of Marietta drivers trust us with everything from oil changes to engine work. Straight answers, fair prices, and we’ll always tell you what can wait.',
    photos: ['Storefront', 'The crew', 'Service bays', 'Waiting lounge'],
    responseAvg: '3.1 hrs', responseExpect: '4 hrs',
  },

  performance: {
    served: { value: 22, prior: 19, trend: 16 },
    satisfaction: { avg: 4.5, ratings: [
      'Two ratings mentioned Saturday-morning wait times',
      'Praised for honest “this can wait” guidance',
      'Members value the multi-technician turnaround',
      'A few noted the lobby gets crowded before 11am Saturdays',
      'Repeat praise for fair, itemized estimates',
    ] },
    briefImpact: { yes: 18, total: 22 },
    returnRate: 64, referrals: 7,
  },

  victor: [
    {
      id: 'df-v1', category: 'member', pinned: true, dismissible: false, actionable: true,
      headline: 'Good morning. Five members today. Busy Tuesday.',
      body: 'Marcus at 8am — oil change + tire rotation, 2019 Camry, 68k miles, Cassandra flagged rear brake wear. He knows. DeShawn at 10am — first-time member, 2020 F-150, Care Fund $95 available. Three more this afternoon — tap to see the full list.',
      cta: { label: 'View today’s visits →', action: 'visits' }, time: 'Today, 5:30am',
    },
    {
      id: 'df-v2', category: 'reputation', dismissible: false, actionable: true,
      headline: 'Satisfaction dropped 0.4 points this month.',
      body: 'Two ratings mentioned wait time on Saturday mornings. Saturday 9–11am has your three lowest ratings this month. Worth reviewing Saturday morning capacity.',
      cta: { label: 'See rating detail →', action: 'performance' }, time: 'Today, 5:30am',
    },
    {
      id: 'df-v3', category: 'compliance', dismissible: false, actionable: true,
      headline: 'ASE certification for your lead technician expires in 28 days.',
      body: 'Your TILOO Certified profile displays this credential to members before every visit. Update before expiration to maintain profile accuracy.',
      cta: { label: 'Update profile →', action: 'profile' }, time: 'Today, 5:30am',
    },
    {
      id: 'df-v4', category: 'revenue', dismissible: false, actionable: true,
      headline: 'You have 4 open slots next Thursday.',
      body: 'Three members in your area haven’t booked in 90 days. Want me to surface a reminder to them through their Raymond agents?',
      cta: { label: 'Surface reminders →', action: 'toast', toast: 'Reminders queued — Raymond will surface them to 3 members' }, time: 'Today, 6:00am',
    },
    {
      id: 'df-v5', category: 'growth', dismissible: true, actionable: false,
      headline: 'You’re on track for your best TILOO month.',
      body: '22 member bookings so far this month. Last month’s total was 19. At this pace you finish at 28 — a 47% increase. Member revenue is tracking to $4,800 vs $3,210 last month.',
      time: 'Today, 7:00am',
    },
  ],
};

// ════════════════════════════════════════════════════════════
// SHOP 3 — BIG A TOWING · ATLANTA GA  (24h roadside, Tier 1)
// ════════════════════════════════════════════════════════════
const BIGA = {
  id: 'biga',
  name: 'Big A Towing',
  area: 'Atlanta, GA',
  specialty: 'Towing & roadside · 24h metro',
  tier: 'TILOO Certified · Tier 1',
  tierNum: 1,
  date: 'Active shift · overnight',
  owner: 'Andre Boyd',
  ownerInitials: 'AB',
  is24h: true, // Victor adapts: rolling shift feed, not a morning briefing
  visitsLabel: 'Dispatches',

  visits: [
    {
      id: 'ba-marcus', member: 'Marcus Ellison', initials: 'ME', time: '11:42 PM',
      vehicle: '2019 Toyota Camry XSE', mileage: 68240, vin: '4G7721',
      service: 'Tow — 285N near Northside Dr', careFund: 0, stars: 505, prep: 'Active',
      statusTag: 'Active', eta: 'ETA 18 min',
      cassandra: ['Cassandra check-engine alert active', 'Code pattern matches breakdown risk'],
      raymond: 'Member en route notification sent — Raymond confirmed BIG A as recommended provider.',
      history: [
        { date: 'Jan 2026', service: 'Jump start — Midtown', rating: 4.8 },
      ],
    },
    {
      id: 'ba-keisha', member: 'Keisha Daniels', initials: 'KD', time: '10:05 PM',
      vehicle: '2017 Nissan Altima', mileage: 91500, vin: 'JN8AT2',
      service: 'Tow to Defyne Cars, Marietta', careFund: 0, stars: 740, prep: 'Completed',
      statusTag: 'Completed', rating: 5.0,
      cassandra: ['No active alerts at dispatch'],
      raymond: 'Raymond routed the tow destination to a TILOO Certified shop — Defyne Cars.',
      note: '“Driver was calm, professional, and kept me updated the whole time. Exactly what I needed at midnight.”',
      history: [
        { date: 'Apr 2026', service: 'Flatbed tow — I-75', rating: 5.0 },
        { date: 'Dec 2025', service: 'Lockout service', rating: 4.9 },
      ],
    },
    {
      id: 'ba-devon', member: 'Devon Pierce', initials: 'DP', time: '9:18 PM',
      vehicle: '2015 Jeep Grand Cherokee', mileage: 118200, vin: '1C4RJ2',
      service: 'Roadside — battery jump', careFund: 0, stars: 90, prep: 'Active',
      statusTag: 'Active', eta: 'ETA 9 min',
      cassandra: ['Battery health flagged at last reading'],
      raymond: 'First roadside dispatch — Raymond confirmed membership and surfaced BIG A instantly.',
      firstVisit: true,
    },
  ],

  metrics: [
    { label: 'Dispatches', value: '14', trend: 27, sub: 'this month' },
    { label: 'Satisfaction', value: '4.7', trend: 2, sub: 'avg rating' },
    { label: 'Avg ticket', value: '$185', trend: 5, sub: 'per dispatch' },
    { label: 'Member revenue', value: '$2.6k', trend: 22, sub: 'this month' },
  ],

  profile: {
    ase: false, warrantyMonths: 0, warrantyMiles: '—', parts: 'Flatbed',
    specialties: ['Flatbed tow', 'Wheel-lift', 'Lockout & jump'],
    additional: ['24-hour dispatch', 'Metro-wide coverage'],
    words: 'When you’re stuck at 2am, we answer. Average arrival under 30 minutes anywhere in the metro, and a driver who treats your bad night like it matters — because it does.',
    photos: ['Flatbed truck', 'Night dispatch', 'Recovery rig', 'The yard'],
    responseAvg: '22 min', responseExpect: '30 min',
  },

  performance: {
    served: { value: 14, prior: 11, trend: 27 },
    satisfaction: { avg: 4.7, ratings: [
      '“Driver was calm and kept me updated the whole time.”',
      'Highest satisfaction of any emergency service TILOO tracks',
      'Members cite fast arrival times overnight',
      'Praised for routing tows to TILOO Certified shops',
      'Stars awarded on every completed dispatch',
    ] },
    briefImpact: { yes: 13, total: 14 },
    returnRate: 31, referrals: 4,
  },

  victor: [
    {
      id: 'ba-v1', category: 'member', pinned: true, dismissible: false, actionable: true, shift: true,
      headline: '2 TILOO member dispatches active. 1 completed this shift.',
      body: 'Marcus — dispatched 11:42pm, 285N near Northside Dr, 2019 Camry, ETA confirmed 18 min. Completed: Keisha — tow to Defyne Cars Marietta, rated service 5.0, Stars awarded.',
      cta: { label: 'View active dispatches →', action: 'visits' }, time: 'Current shift',
    },
    {
      id: 'ba-v2', category: 'member', dismissible: false, actionable: false, urgent: true,
      headline: 'Member in distress — Cassandra alert active.',
      body: 'A TILOO member 4.2 miles from your yard has an active Cassandra check-engine alert matching codes associated with breakdown risk. They haven’t called yet. If they do, they’re a TILOO member.',
      time: '14 minutes ago',
    },
    {
      id: 'ba-v3', category: 'growth', dismissible: true, actionable: false,
      headline: 'You’re the only TILOO Certified towing partner in Atlanta.',
      body: 'Every TILOO member breakdown in the metro area who needs a tow sees BIG A as their recommended provider. This is a founding partner exclusive — no other towing company is on the platform yet.',
      time: 'Today, 6:00am',
    },
    {
      id: 'ba-v4', category: 'revenue', dismissible: true, actionable: false,
      headline: '14 TILOO member dispatches this month. Average ticket $185.',
      body: 'Total TILOO member revenue this month: $2,590. Members rate your service 4.7 average — highest satisfaction of any emergency service tracked by TILOO. Stars awarded on every completed dispatch.',
      time: 'Yesterday, 11:59pm',
    },
    {
      id: 'ba-v5', category: 'member', dismissible: true, actionable: false,
      headline: 'Keisha rated her tow 5.0 and left a note.',
      body: '“Driver was calm, professional, and kept me updated the whole time. Exactly what I needed at midnight.” Paraphrased member feedback — available in full in your performance dashboard.',
      time: '2 hours ago',
    },
  ],
};

// ─── registry ───────────────────────────────────────────────
const PD_SHOPS = { wolfpen: WOLFPEN, defyne: DEFYNE, biga: BIGA };
const PD_SHOP_LIST = [WOLFPEN, DEFYNE, BIGA];

// Map active-shop fields onto the legacy window.PD shape the screens read.
function shopToPD(s) {
  return {
    SHOP: { name: s.name, area: s.area, tier: s.tier, tierNum: s.tierNum, date: s.date, owner: s.owner, ownerInitials: s.ownerInitials, specialty: s.specialty, is24h: !!s.is24h, visitsLabel: s.visitsLabel || 'Member Visits' },
    VISITS: s.visits,
    METRICS: s.metrics,
    PROFILE: s.profile,
    PERFORMANCE: s.performance,
    VICTOR: s.victor,
    id: s.id,
  };
}

window.PD_SHOPS = PD_SHOPS;
window.PD_SHOP_LIST = PD_SHOP_LIST;
window.PD_VCAT = VCAT;
window.shopToPD = shopToPD;
window.PD = shopToPD(WOLFPEN); // default active shop
