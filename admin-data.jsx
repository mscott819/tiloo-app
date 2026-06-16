// admin-data.jsx — all realistic TILOO Admin Portal data. window.AD
(function () {
  const sp = (base, n, amp, up) => Array.from({ length: n }, (_, i) => Math.round(base + (up ? i / n : 0) * amp + Math.sin(i * 1.3) * amp * 0.25 + (i % 3) * amp * 0.08));

  // ── ROLES & SECTION ACCESS ────────────────────────────────
  const ROLES = {
    super:   { label: 'Super Admin', tone: 'red', name: 'Michael Freeman' },
    platform:{ label: 'Platform Admin', tone: 'gold', name: 'Dana Okafor' },
    ops:     { label: 'Operations', tone: 'blue', name: 'Luis Romero' },
    finance: { label: 'Finance', tone: 'green', name: 'Priya Shah' },
    ai:      { label: 'AI Engineer', tone: 'amber', name: 'Kenji Watanabe' },
    partner: { label: 'Partner Manager', tone: 'forest', name: 'Aisha Bello' },
    analyst: { label: 'Read-Only Analyst', tone: 'grey', name: 'Tom Becker' },
  };
  // section keys: command,reporting,members,providers,access,stars,revenue,bookings,messaging,agents,agentic,settings
  const ALL = ['command','reporting','members','providers','access','stars','revenue','bookings','messaging','agents','agentic','settings'];
  const ACCESS = {
    super:   Object.fromEntries(ALL.map(k => [k, 'full'])),
    ops:     { command:'full', members:'full', providers:'full', bookings:'full', messaging:'full' },
    finance: { command:'full', stars:'full', revenue:'full', reporting:'full', members:'read', providers:'read' },
    ai:      { agents:'full', agentic:'full' },
    platform:{ command:'full', reporting:'full', members:'full', providers:'full', stars:'full', revenue:'full', bookings:'full', messaging:'full', agents:'read', agentic:'read', settings:'read', access:'read' },
    partner: { command:'full', providers:'full', messaging:'full' },
    analyst: Object.fromEntries(ALL.map(k => [k, 'read'])),
  };

  // ── PLATFORM ──────────────────────────────────────────────
  const PLATFORM = {
    healthScore: 84, healthLabel: 'Strong',
    narrative: 'Platform health is strong. MRR growth and retention are both above trend. Watch Stars redemption rate.',
    members: 847, founding: 82, standard: 765, mrr: 21175, market: 'Atlanta',
  };

  const METRICS = [
    { key:'members', label:'Active Members', value:'847', trend:12, accent:'gold', spark: sp(700,30,150,1) },
    { key:'mrr', label:'MRR', value:'$21,175', trend:8, accent:'gold', spark: sp(17000,30,4200,1) },
    { key:'ret', label:'30-Day Retention', value:'87%', trend:4, trendUnit:'pts', accent:'forest', spark: sp(80,30,8,1) },
    { key:'earn', label:'Stars Earning Rate', value:'3.2', trend:0.4, trendUnit:'', accent:'purple', sub:'actions / member / week', spark: sp(2.6,30,0.7,1) },
    { key:'sat', label:'Shop Satisfaction Avg', value:'4.7', flat:true, accent:'blue', spark: sp(47,30,2,0).map(v=>v/10) },
    { key:'agent', label:'Agent Interactions', value:'12,840', trend:22, accent:'amber', spark: sp(8000,30,5000,1) },
  ];

  const NARRATIVE = [
    'Founding member cohort is retaining at 94% at 90 days — 12 points above the platform average. Their Stars engagement is 2.3× higher.',
    'BIG A Towing webhook has had 2 failed retries in the last 4 hours. Monitoring. Auto-retry scheduled in 8 minutes.',
    'Valentina quote upload adoption is at 22% of members — significantly below the 40% target. The agentic ops center has a recommendation pending review.',
    'Wolfpen added 2 new Porsche members this week — both from referrals by existing member James Kowalski.',
  ];

  const ACTIVITY = [
    { type:'join', tone:'gold', icon:'users', text:'New member joined', who:'Elena Reyes', t:'2 min ago' },
    { type:'stars', tone:'purple', icon:'star', text:'Earned 50★ · Cassandra recall ack', who:'James Calloway', t:'4 min ago' },
    { type:'booking', tone:'blue', icon:'truck', text:'Booking confirmed · WYR Detail', who:'Defyne Cars', t:'7 min ago' },
    { type:'webhook', tone:'red', icon:'bolt', text:'Webhook failed · 504', who:'BIG A Towing', t:'11 min ago' },
    { type:'agent', tone:'amber', icon:'brain', text:'Valentina quote analysis', who:'Priya Anand', t:'13 min ago' },
    { type:'redeem', tone:'forest', icon:'star', text:'Redeemed 880★ · hand wash', who:'Marcus Ellison', t:'18 min ago' },
    { type:'cert', tone:'gold', icon:'shieldcheck', text:'Tier 2 review queued', who:'Wolfpen', t:'24 min ago' },
    { type:'stars', tone:'purple', icon:'star', text:'Earned 200★ · VIN welcome', who:'DeShawn Carter', t:'31 min ago' },
    { type:'booking', tone:'blue', icon:'truck', text:'Booking completed', who:'Wolfpen', t:'38 min ago' },
    { type:'churn', tone:'red', icon:'down', text:'Member cancelled · price', who:'Standard member', t:'52 min ago' },
    { type:'agent', tone:'amber', icon:'brain', text:'Raymond pre-visit brief sent', who:'Nina Brooks', t:'1 hr ago' },
    { type:'join', tone:'gold', icon:'users', text:'New member joined · referral', who:'Greg Thomason', t:'1 hr ago' },
  ];

  const RISK = [{ metric:'Valentina quote upload rate', value:'22%', threshold:'Below 30% target', days:8, link:'reporting' }];

  // ── MEMBERS ───────────────────────────────────────────────
  const TIERS = { founding:{label:'Founding', tone:'gold'}, standard:{label:'Standard', tone:'blue'} };
  const mk = (id,name,email,joined,tier,stars,care,eng,bonus,status,vehicle,vin,sub,market='Atlanta',ref='Organic') =>
    ({ id,name,email,joined,tier,stars,care,eng,bonus,status,vehicle,vin,sub,market,ref, initials:name.split(' ').map(w=>w[0]).join('') });
  const MEMBERS = [
    mk('TIL-0001','James Calloway','james.c@email.com','Dec 12, 2025','founding',1180,240,9,'Used','Active','2021 Porsche 911 Carrera','WP0AB2','sub_1Qk7','Atlanta','Referral'),
    mk('TIL-0002','Marcus Ellison','m.ellison@email.com','Dec 14, 2025','founding',505,130,8,'Used','Active','2019 Toyota Camry XSE','4G7721','sub_1Qk8'),
    mk('TIL-0014','Elena Reyes','elena.r@email.com','Jun 6, 2026','standard',0,180,6,'Active 47d','Active','2019 Porsche Macan S','WP1AA2','sub_2Lm3','Atlanta','Referral'),
    mk('TIL-0009','Priya Anand','priya.a@email.com','Feb 2, 2026','standard',320,75,7,'Used','Active','2018 Honda Accord Sport','1HG9C2','sub_1Zp4'),
    mk('TIL-0021','DeShawn Carter','d.carter@email.com','Jun 7, 2026','standard',0,95,4,'Active 47d','Active','2020 Ford F-150 XLT','1FT8K2','sub_2Mn1'),
    mk('TIL-0003','Nina Brooks','nina.b@email.com','Dec 18, 2025','founding',680,210,9,'Used','Active','2022 Subaru Outback','JF2SK2','sub_1Qm2','Atlanta','Referral'),
    mk('TIL-0030','Greg Thomason','greg.t@email.com','Jun 1, 2026','standard',140,60,5,'Active 41d','Active','2016 Chevrolet Silverado','3GC4K2','sub_2Nx7'),
    mk('TIL-0007','Keisha Daniels','keisha.d@email.com','Jan 9, 2026','standard',740,90,8,'Used','Active','2017 Nissan Altima','JN8AT2','sub_1Yk5'),
    mk('TIL-0011','Tomás Rivera','t.rivera@email.com','Jan 22, 2026','standard',285,40,3,'Expired','Lapsed','2015 Mazda CX-5','JM3KE2','sub_1Zz9'),
    mk('TIL-0005','Sarah Kim','sarah.k@email.com','Dec 20, 2025','founding',905,300,10,'Used','Active','2023 Tesla Model Y','5YJ3E2','sub_1Qp8','Atlanta','Referral'),
    mk('TIL-0026','André Boyd','a.boyd@email.com','May 18, 2026','standard',90,30,4,'Active 28d','Active','2015 Jeep Grand Cherokee','1C4RJ2','sub_2Kb3'),
    mk('TIL-0018','Hannah Liu','h.liu@email.com','Mar 14, 2026','standard',410,120,7,'Used','Active','2020 Hyundai Tucson','5NM2C2','sub_2Aa1'),
    mk('TIL-0033','Victor Mendes','v.mendes@email.com','Apr 2, 2026','standard',60,20,2,'Ineligible','Lapsed','2012 BMW 328i','WBA3A2','sub_2Bc4'),
    mk('TIL-0024','Olivia Grant','o.grant@email.com','May 2, 2026','standard',515,150,8,'Active 12d','Active','2021 Mazda3','3MZ4B2','sub_2Jd6','Atlanta','Referral'),
  ];

  const COHORTS = [
    { label:'Founding · Dec', highlight:true, cells:[100,98,96,95,95,94,94] },
    { label:'Standard · Jan', cells:[100,91,86,84,83,82,82] },
    { label:'Standard · Feb', cells:[100,90,85,83,82,81,null] },
    { label:'Standard · Mar', cells:[100,89,84,82,81,null,null] },
    { label:'Standard · Apr', cells:[100,88,83,81,null,null,null] },
    { label:'Standard · May', cells:[100,87,82,null,null,null,null] },
    { label:'Standard · Jun', cells:[100,85,null,null,null,null,null] },
  ];
  const COHORT_COLS = ['M0','M1','M2','M3','M4','M5','M6'];

  // ── SHOPS ─────────────────────────────────────────────────
  const SHOPS = [
    { id:'wolfpen', name:'Wolfpen', area:'Roswell, GA', tier:2, sat:4.9, visits:16, victorEng:74, status:'Active', specialty:['Porsche','European','Performance'], onboard:'Dec 2025', x:210, y:70, r:9,
      cert:[['TILOO certification',true],['ASE certified techs',true],['Insurance verified',true],['Member agreement signed',true]],
      satTrend: sp(46,12,5,1).map(v=>v/10), upgrade:{ to:'Tier 3', items:[['Satisfaction ≥ 4.8','4.9','ok'],['Certified months ≥ 9','6','no'],['Visits/mo ≥ 30','16','no'],['Victor engagement ≥ 70%','74%','ok']] } },
    { id:'defyne', name:'Defyne Cars', area:'Marietta, GA', tier:1, sat:4.6, visits:22, victorEng:61, status:'Active', specialty:['Domestic','Import','Fleet'], onboard:'Feb 2026', x:120, y:120, r:11,
      cert:[['TILOO certification',true],['ASE certified techs',true],['Insurance verified',true],['Member agreement signed',true]],
      satTrend: sp(45,12,3,0).map(v=>v/10), upgrade:{ to:'Tier 2', items:[['Satisfaction ≥ 4.5','4.6','ok'],['Certified months ≥ 3','4','ok'],['Visits/mo ≥ 20','22','ok'],['Victor engagement ≥ 60%','61%','ok']] } },
    { id:'biga', name:'BIG A Towing', area:'Atlanta, GA', tier:1, sat:4.7, visits:14, victorEng:68, status:'Active', specialty:['Towing','Roadside','24h'], onboard:'Mar 2026', x:185, y:160, r:8,
      cert:[['TILOO certification',true],['Insurance verified',true],['Member agreement signed',true],['Victor configured',true]],
      satTrend: sp(46,12,3,1).map(v=>v/10), upgrade:{ to:'Tier 2', items:[['Satisfaction ≥ 4.5','4.7','ok'],['Certified months ≥ 3','3','ok'],['Dispatches/mo ≥ 20','14','no'],['Victor engagement ≥ 60%','68%','ok']] } },
  ];
  const ONBOARDING = [
    { name:'Atlanta Euro Werks', steps:['Application','TILOO review','Certification','Agreement','Portal access','Victor config'], step:2, mgr:'Aisha Bello' },
    { name:'Peachtree Tire & Auto', steps:['Application','TILOO review','Certification','Agreement','Portal access','Victor config'], step:4, mgr:'Aisha Bello' },
    { name:'Buckhead Detail Co.', steps:['Application','TILOO review','Certification','Agreement','Portal access','Victor config'], step:1, mgr:'Unassigned' },
  ];

  // ── STARS ─────────────────────────────────────────────────
  const STARS = {
    issued: 284400, redeemed: 71200, liability: 1847000, liabilityValue: 83115, costPct: 3.2, breakage: 28,
    issuanceMix:[{label:'Vehicle care',value:38,color:window.AC.gold},{label:'Weekly engagement',value:44,color:window.AC.blue},{label:'Community',value:18,color:window.AC.purple}],
    redemptionMix:[{label:'WYR Detail services',value:68,color:window.AC.forest},{label:'Events',value:14,color:window.AC.amber},{label:'Fund deposits',value:12,color:window.AC.green},{label:'Products',value:6,color:window.AC.gold}],
  };
  const LEDGER = [
    ['2026-06-08 09:42','James Calloway','earned','Cassandra recall acknowledgment','+50',1180],
    ['2026-06-08 09:31','Marcus Ellison','redeemed','WYR Detail hand wash','-880',505],
    ['2026-06-08 09:18','Sarah Kim','earned','Valentina quote upload','+25',905],
    ['2026-06-08 08:57','Nina Brooks','earned','Weekly digest read','+10',680],
    ['2026-06-08 08:44','DeShawn Carter','earned','VIN welcome bonus','+200',200],
    ['2026-06-08 08:30','Keisha Daniels','redeemed','Forrest event RSVP','-150',740],
    ['2026-06-08 08:12','Hannah Liu','earned','Booking completed','+120',410],
    ['2026-06-08 07:59','Olivia Grant','adjusted','Manual adjustment · support','+50',515],
    ['2026-06-08 07:41','Priya Anand','earned','Mileage update','+5',320],
    ['2026-06-07 23:50','André Boyd','earned','Parking location save','+2',90],
    ['2026-06-07 23:12','Greg Thomason','redeemed','Fund deposit $25','-500',140],
    ['2026-06-07 22:30','Tomás Rivera','expired','Stars expired · 12mo inactive','-40',285],
    ['2026-06-07 21:05','James Calloway','earned','Referral bonus','+250',1130],
    ['2026-06-07 20:18','Sarah Kim','earned','Forrest event attended','+75',880],
  ];
  const CATALOG = [
    { name:'WYR Detail hand wash', tier:1, cost:880, retail:'$45', count:312, status:true, wyrCost:'$22', supply:'service' },
    { name:'Interior deep clean', tier:1, cost:1500, retail:'$85', count:96, status:true, wyrCost:'$48', supply:'service' },
    { name:'Forrest cars & coffee', tier:1, cost:150, retail:'$15', count:142, status:true, wyrCost:'$6', supply:'event' },
    { name:'Care Fund deposit $25', tier:2, cost:500, retail:'$25', count:88, status:true, wyrCost:'$25', supply:'fund' },
    { name:'Paint enhancement', tier:2, cost:2400, retail:'$140', count:24, status:true, wyrCost:'$80', supply:'service' },
    { name:'Ceramic coating', tier:3, cost:1000, retail:'$600', count:6, status:true, wyrCost:'$320', supply:'service', note:'aspirational' },
  ];
  const EARN_ACTIONS = [
    ['Valentina quote upload',9600,210,2.1,71,34],
    ['Cassandra recall acknowledgment',14200,540,1.4,68,31],
    ['Booking completed',37440,312,1.2,66,30],
    ['Weekly digest read',28400,612,2.8,58,24],
    ['Forrest event RSVP',6800,182,0.9,61,28],
    ['Referral made',12500,145,0.4,93,52],
    ['Multipoint inspection ack',5200,160,0.6,55,21],
    ['Goal set',3200,420,0.7,52,19],
    ['VIN welcome bonus',169400,847,1.0,44,12],
    ['App open streak',9100,510,3.4,48,15],
    ['Maintenance reminder ack',4400,240,0.8,50,17],
    ['Profile completed',2100,690,0.3,46,13],
    ['Mileage update',1600,320,0.5,43,8],
    ['Parking location save',900,180,4.1,41,6],
  ];
  const LIABILITY = {
    horizons: [
      { label:'90-day', values:{ con:78000, opt:96000, str:124000 } },
      { label:'6-month', values:{ con:210000, opt:280000, str:380000 } },
      { label:'12-month', values:{ con:360000, opt:480000, str:640000 } },
    ],
    series: [{ key:'con', label:'Conservative', color:window.AC.text3 }, { key:'opt', label:'Optimistic', color:window.AC.gold }, { key:'str', label:'Stress', color:window.AC.red }],
    breakageTrend: [18,20,22,24,26,28],
  };

  // ── REVENUE ───────────────────────────────────────────────
  const REVENUE = {
    mrr:21175,
    waterfall:[
      { label:'Starting', type:'start', value:19600 },
      { label:'New', type:'add', value:2850 },
      { label:'Expansion', type:'add', value:420 },
      { label:'Contraction', type:'sub', value:295 },
      { label:'Churned', type:'sub', value:1400 },
      { label:'Ending', type:'end', value:21175 },
    ],
    cards:[['New members','+38','green'],['Churned members','−12','red'],['Net member change','+26','green'],['Avg revenue / member','$25.00','gold']],
    churnRate:[3.4,3.1,2.9,3.2,2.8,2.6,2.9,2.7,2.5,2.4,2.6,2.3],
    churnReasons:[{label:'Price',value:34,color:window.AC.red},{label:'Not enough use',value:28,color:window.AC.amber},{label:'Situation changed',value:22,color:window.AC.blue},{label:'Found better',value:10,color:window.AC.purple},{label:'Other',value:6,color:window.AC.text3}],
    subEvents:[
      ['2026-06-08 09:40','Elena Reyes','new','+$25.00','sub_2Lm3'],
      ['2026-06-08 08:15','Marcus Ellison','renewal','+$25.00','sub_1Qk8'],
      ['2026-06-08 02:11','Standard member','payment_failed','—','sub_1Xy2'],
      ['2026-06-07 19:44','Standard member','cancellation','−$25.00','sub_1Zz9'],
      ['2026-06-07 14:20','Olivia Grant','renewal','+$25.00','sub_2Jd6'],
      ['2026-06-07 11:02','André Boyd','reactivation','+$25.00','sub_2Kb3'],
    ],
    pricing:{ signingBonus:'50%', tier1:'15%', tier2:'10%', tier3:'$150 fixed', duration:'90 days', eligible:'Tier 1 only', fourPlus:'Active' },
    careFloat:{ total:'$142,800', yield:'4.6% APY', monthly:'$547', ytd:'$3,180' },
  };

  // ── BOOKINGS ──────────────────────────────────────────────
  const BOOKINGS = [
    ['TIL-2026-004810','James Calloway','Wolfpen','Stage 1 consult',2,'$340','$306','tier2-ongoing','+34','Completed','Sent','Received','Yes'],
    ['TIL-2026-004812','Marcus Ellison','Defyne Cars','Oil + rotation',1,'$72','$61','tier1-ongoing','+30','Completed','Sent','Received','Yes'],
    ['TIL-2026-004818','Sarah Kim','Wolfpen','Annual inspection',2,'$210','$189','tier2-ongoing','+20','In Progress','Sent','Awaiting','Pending'],
    ['TIL-2026-004821','Keisha Daniels','BIG A Towing','Tow → Defyne',1,'$185','$157','tier1-ongoing','+30','Confirmed','Failed','Error','Error'],
    ['TIL-2026-004822','André Boyd','BIG A Towing','Roadside jump',1,'$95','$81','tier1-ongoing','+30','Confirmed','Failed','Error','Error'],
    ['TIL-2026-004823','Devon Pierce','BIG A Towing','Flatbed tow',1,'$210','$178','tier1-ongoing','+30','Confirmed','Failed','Error','Error'],
    ['TIL-2026-004824','Hannah Liu','BIG A Towing','Lockout',1,'$75','$64','tier1-ongoing','+30','Confirmed','Failed','Error','Error'],
    ['TIL-2026-004826','Nina Brooks','Defyne Cars','First service',1,'$110','$94','signing-bonus','+30','Confirmed','Sent','Awaiting','Pending'],
    ['TIL-2026-004828','Priya Anand','Defyne Cars','AC service',1,'$130','$110','tier1-ongoing','+30','Completed','Sent','Received','Yes'],
    ['TIL-2026-004830','Greg Thomason','Defyne Cars','Suspension',1,'$160','$136','tier1-ongoing','+30','Disputed','Sent','Received','Error'],
    ['TIL-2026-004831','Olivia Grant','Wolfpen','Detail',2,'$140','$126','tier2-ongoing','+20','Completed','Sent','Received','Yes'],
    ['TIL-2026-004833','Tomás Rivera','Defyne Cars','Brake inspection',1,'$60','$51','tier1-ongoing','+30','Cancelled','Sent','—','—'],
  ];
  const WEBHOOK = {
    outbound:{ success:97.8, sent:312, failed:7, retry:4, avgMs:412 },
    inbound:{ success:99.1, sent:298, failed:3, retry:1, avgMs:280 },
    log:[
      ['out','BIG A Towing','504',2,'8.2 KB','11 min ago','error'],
      ['out','Defyne Cars','200',0,'7.4 KB','12 min ago','ok'],
      ['in','Wolfpen','200',0,'3.1 KB','14 min ago','ok'],
      ['out','Wolfpen','200',0,'6.9 KB','18 min ago','ok'],
      ['in','Defyne Cars','200',0,'2.8 KB','22 min ago','ok'],
      ['out','BIG A Towing','504',1,'8.2 KB','29 min ago','error'],
    ],
  };
  const DISPUTES = [
    { id:'TIL-2026-004830', member:'Greg Thomason', shop:'Defyne Cars', reason:'Stars not awarded', status:'Open', assignee:'Luis Romero', days:1 },
    { id:'TIL-2026-004721', member:'Hannah Liu', shop:'Wolfpen', reason:'Pricing discrepancy', status:'Under Review', assignee:'Luis Romero', days:3 },
  ];

  // ── AGENTS ────────────────────────────────────────────────
  const AGENTS = [
    { key:'cassandra', name:'Cassandra', role:'Vehicle Intelligence', tone:'gold', status:'Operational', model:'Claude Sonnet 4', interactions:4200, cost:'$546', err:0.4, icon:'shieldcheck', perWk:1.4, costPer:'$0.13', rating:4.6 },
    { key:'raymond', name:'Raymond', role:'Shop Intelligence', tone:'blue', status:'Operational', model:'Claude Sonnet 4', interactions:2100, cost:'$273', err:0.3, icon:'pin', perWk:0.9, costPer:'$0.13', rating:4.5 },
    { key:'valentina', name:'Valentina', role:'Financial Advocacy', tone:'purple', status:'Operational', model:'Claude Opus 4', interactions:1850, cost:'$518', err:0.6, icon:'dollar', perWk:0.6, costPer:'$0.28', rating:4.3 },
    { key:'forrest', name:'Forrest', role:'Culture & Events', tone:'green', status:'Operational', model:'Claude Haiku 4', interactions:1620, cost:'$130', err:0.2, icon:'sparkle', perWk:0.7, costPer:'$0.08', rating:4.7 },
    { key:'miles', name:'Miles', role:'Lifecycle Advisor', tone:'amber', status:'Degraded', model:'Claude Sonnet 4', interactions:1480, cost:'$192', err:1.8, icon:'activity', perWk:0.5, costPer:'$0.13', rating:4.2 },
    { key:'victor', name:'Victor', role:'Business Intelligence', tone:'blue', status:'Operational', model:'Claude Sonnet 4', interactions:1590, cost:'$183', err:0.5, icon:'chart', perWk:0.8, costPer:'$0.12', rating:4.6 },
  ];
  const AGENT_COST = { total:'$1,842', perInt:'$0.143', spendSeries:[
    { name:'Cassandra', color:window.AC.gold, data: sp(420,12,140,1) },
    { name:'Valentina', color:window.AC.purple, data: sp(360,12,170,1) },
    { name:'Raymond', color:window.AC.blue, data: sp(200,12,80,1) },
  ]};
  const FEEDBACK = [
    ['2026-06-08 09:20','Valentina','Quote analysis',2,'Felt the transmission estimate was off for an older vehicle'],
    ['2026-06-08 08:40','Cassandra','Recall alert',5,'Clear and reassuring — knew exactly what to do'],
    ['2026-06-08 07:55','Raymond','Pre-visit brief',4,'Helpful, arrived a bit late before the visit'],
    ['2026-06-07 22:10','Forrest','Event suggestion',5,'Loved the cars & coffee invite'],
    ['2026-06-07 19:30','Valentina','Quote analysis',2,'Wanted more detail on labor rates'],
    ['2026-06-07 16:12','Miles','Lifecycle nudge',3,'Notification timing felt random'],
  ];

  // ── ACCESS ────────────────────────────────────────────────
  const USERS = [
    ['Michael Freeman','michael@tiloo.app','super','2 min ago','Active'],
    ['Dana Okafor','dana@tiloo.app','platform','18 min ago','Active'],
    ['Luis Romero','luis@tiloo.app','ops','1 hr ago','Active'],
    ['Priya Shah','priya@tiloo.app','finance','3 hr ago','Active'],
    ['Kenji Watanabe','kenji@tiloo.app','ai','Yesterday','Active'],
    ['Aisha Bello','aisha@tiloo.app','partner','2 days ago','Active'],
    ['Tom Becker','tom@tiloo.app','analyst','—','Invited'],
  ];
  const AUDIT = [
    ['2026-06-08 09:50','Michael Freeman','super','Stars adjustment','TIL-0024','+0 → +50','10.0.4.21'],
    ['2026-06-08 09:12','Luis Romero','ops','Dispute opened','TIL-2026-004830','— → Open','10.0.4.55'],
    ['2026-06-08 08:30','Dana Okafor','platform','Catalog edit','Hand wash','860★ → 880★','10.0.4.32'],
    ['2026-06-07 17:05','Michael Freeman','super','Sprint approval','TIL-247','— → Approved','10.0.4.21'],
    ['2026-06-07 14:40','Priya Shah','finance','Report export','Liability model','—','10.0.4.70'],
    ['2026-06-07 11:22','Michael Freeman','super','Role assigned','Tom Becker','— → Analyst','10.0.4.21'],
  ];
  const SESSIONS = [
    ['Michael Freeman','super','MacBook Pro','10.0.4.21','Atlanta, US','09:02','active now'],
    ['Dana Okafor','platform','Chrome / Win','10.0.4.32','Atlanta, US','08:40','12 min ago'],
    ['Kenji Watanabe','ai','MacBook Air','10.0.4.61','Remote, US','07:30','40 min ago'],
  ];
  const ROLE_MATRIX_ROLES = ['super','platform','ops','finance','ai','partner','analyst'];

  // ── SETTINGS ──────────────────────────────────────────────
  const FLAGS = [
    ['Phase 2 teases','Members','Live','green'],
    ['TILOO Stars program','Members','Live','green'],
    ['WYR Detail booking (in-app)','Members','Live','green'],
    ['HYSA yield pass-through','Members','Disabled · legal review','grey'],
    ['Stars float as financial instrument','Finance','Disabled · legal review','grey'],
    ['Relationship Dividend','Providers','Disabled · legal review','grey'],
    ['White-label Stars','Partners','Disabled · Phase 3','grey'],
    ['Groups & meetups (Forrest)','Members','Disabled · Phase 3','grey'],
    ['Car of the week','Members','Disabled · Phase 2','grey'],
    ['Daily driving tips','Members','Disabled · Phase 2','grey'],
  ];
  const MARKETS = [
    { name:'Atlanta', status:'Active', tone:'green', members:847, shops:3, note:'Launched 6 months ago · all features live' },
    { name:'Charlotte', status:'Configured', tone:'amber', members:0, shops:0, note:'Launch pending · feature flags not yet enabled' },
    { name:'Nashville', status:'Template only', tone:'grey', members:0, shops:0, note:'Not yet configured' },
  ];
  const INTEGRATIONS = [
    ['Stripe','Connected','green','webhook health 100%','2 min ago',0],
    ['AWS Bedrock','Connected','green','6 agents active','1 min ago',0],
    ['NHTSA API · Cassandra','Connected','green','last poll 4 min ago','4 min ago',0],
    ['Zapier · WYR Detail','Connected','green','3 active zaps','5 min ago',0],
    ['Zapier · Defyne Cars','Connected','green','active','12 min ago',0],
    ['Zapier · BIG A Towing','Error','red','504 · retry queue 4','11 min ago',7],
    ['Wolfpen','Pending setup','amber','awaiting config','—',0],
  ];
  const APIKEYS = [
    ['prod-platform-key','Dec 1, 2025','Michael Freeman','2 min ago','Full platform','Dec 1, 2026'],
    ['bedrock-service','Dec 1, 2025','Kenji Watanabe','1 min ago','Bedrock invoke','Dec 1, 2026'],
    ['zapier-outbound','Feb 10, 2026','Dana Okafor','11 min ago','Webhook send','Feb 10, 2027'],
    ['analytics-read','Mar 5, 2026','Tom Becker','3 hr ago','Read-only','Mar 5, 2027'],
  ];

  // ── REPORTING (extra) ─────────────────────────────────────
  const FUNNEL = [
    { label:'Welcome', value:1000, pct:100, drop:0 },
    { label:'Add Vehicle', value:940, pct:94, drop:6 },
    { label:'VIN Scan', value:870, pct:87, drop:7 },
    { label:'Confirmed', value:820, pct:82, drop:6 },
    { label:'Intelligence Drop', value:610, pct:61, drop:26 },
    { label:'Welcome Bonus', value:580, pct:58, drop:5 },
    { label:'Goal Setter', value:440, pct:44, drop:24 },
    { label:'Home Active D2', value:380, pct:38, drop:14 },
  ];
  const FUNNEL_SCATTER = [{x:1,y:18},{x:2,y:24},{x:3,y:31},{x:4,y:38},{x:5,y:71},{x:6,y:74},{x:7,y:82},{x:8,y:88}];
  const ENGAGE_LAYERS = [
    { name:'Active', color:window.AC.gold, data: sp(120,12,140,1) },
    { name:'Moderate', color:window.AC.blue, data: sp(220,12,40,0) },
    { name:'Light', color:window.AC.amber, data: sp(260,12,-30,0) },
    { name:'Dormant', color:window.AC.red, data: sp(180,12,-60,0) },
  ];
  const SEGMENTS = [
    ['Founding Members',82,94,680],
    ['Standard Members',765,82,285],
    ['High Stars Earners 500+',124,96,847],
    ['Low Engagement',198,41,85],
    ['WYR Detail Customers',312,91,520],
    ['Multi-Vehicle Households',67,95,710],
    ['Referral Sources',145,93,640],
  ];
  const CHURN_BEHAVIOR = {
    churned:{ name:'Churned', color:window.AC.red, data:[8,6,4,2] },
    retained:{ name:'Retained', color:window.AC.forest, data:[9,9,8,9] },
  };
  const SVC_CATEGORIES = [
    { label:'Tier 1 Wash/Detail', value:62, color:window.AC.gold },
    { label:'Tier 1 Full Detail', value:24, color:window.AC.blue },
    { label:'Tier 2 Enhancement', value:10, color:window.AC.purple },
    { label:'Tier 3 Premium', value:4, color:window.AC.forest },
  ];
  const TOP_SERVICES = [
    ['Hand wash + wax','$45','4.8'],['Full interior detail','$85','4.7'],['Stage 1 intake consult','$340','4.9'],['Oil + tire rotation','$72','4.6'],['Paint enhancement','$140','4.8'],
  ];
  const OUTCOME_ROWS = ['Cassandra recall ack','Cassandra maint flag','Valentina quote upload','Raymond pre-visit brief','Forrest event RSVP','Miles lifecycle nudge'];
  const OUTCOME_COLS = ['Stars earned','Return 48h','Booking 7d','Rating','Referral 30d'];
  const OUTCOME_MATRIX = [
    [0.92,0.81,0.64,0.55,0.42],
    [0.74,0.62,0.58,0.40,0.30],
    [0.95,0.88,0.79,0.61,0.66],
    [0.70,0.66,0.72,0.74,0.38],
    [0.61,0.58,0.30,0.52,0.55],
    [0.40,0.44,0.28,0.35,0.22],
  ];

  // ── MESSAGING ─────────────────────────────────────────────
  const CAMPAIGNS = [
    { name:'Signing bonus expiring soon', date:'Jun 5', size:124, open:'68%', action:'31% booked' },
    { name:'Stars milestone · 500★', date:'Jun 1', size:88, open:'74%', action:'42% redeemed' },
    { name:'Phase 2 sneak peek', date:'May 24', size:847, open:'61%', action:'18% opened app' },
    { name:'Reengage · inactive 14d', date:'May 18', size:212, open:'39%', action:'12% returned' },
  ];
  const TEMPLATES = ['Signing bonus expiring soon','Stars balance milestone','Phase 2 announcement','Seasonal promotion','Reengagement — inactive 14 days'];
  const TICKETS = [
    { id:'SUP-1042', who:'Marcus Ellison', cat:'Stars', tone:'purple', preview:'My hand wash redemption didn’t deduct…', open:'18 min', sla:'On track', assignee:'LR', msgs:[['m','My hand wash redemption didn’t deduct from my balance.'],['a','Hi Marcus — checking the ledger now, one moment.']] },
    { id:'SUP-1041', who:'Hannah Liu', cat:'Billing', tone:'green', preview:'Charged twice this month?', open:'1 hr', sla:'At risk', assignee:'PS', msgs:[['m','I think I was charged twice this month.']] },
    { id:'SUP-1039', who:'Wolfpen', cat:'Provider', tone:'blue', preview:'Victor card not loading on iPad', open:'2 hr', sla:'On track', assignee:'AB', msgs:[['m','The Victor feed isn’t loading on our shop iPad.']] },
    { id:'SUP-1038', who:'Tomás Rivera', cat:'Account', tone:'amber', preview:'How do I reactivate?', open:'4 hr', sla:'Breached', assignee:'LR', msgs:[['m','How do I reactivate my membership?']] },
  ];

  // ── AGENTIC OPS ───────────────────────────────────────────
  const OPS_COUNTS = { all:22, errors:3, findings:7, recs:12, approved:4, rejected:2 };
  const OPS_SUMMARY = [
    { label:'Active Errors', value:'3', sub:'↑ 2 since yesterday', accent:'red' },
    { label:'New Findings', value:'7', sub:'last 7 days', accent:'amber' },
    { label:'Pending Approval', value:'12', sub:'oldest: 4 days ago', accent:'blue' },
    { label:'Approved in Sprint', value:'4', sub:'↑ 2 this week', accent:'green' },
    { label:'Approval Rate', value:'89%', sub:'↑ from 76% last month', accent:'gold' },
  ];
  const OPS_AGENTS = [['Cassandra','1 error','red'],['Valentina','no items','grey'],['Raymond','2 findings','amber'],['Forrest','no items','grey'],['Miles','no items','grey'],['Victor','1 finding','amber']];
  const OPS_CARDS = [
    { id:'op1', kind:'error', tone:'red', chip:'Error · Immediate', confidence:null, agent:'Victor', agentIcon:'shieldcheck', t:'14 min ago',
      title:'Zapier outbound webhook failing for BIG A Towing — 4 bookings unconfirmed, Stars pending',
      code:`POST hooks.zapier.com/hooks/catch/[BIG_A_ID]/\nStatus: 504 Gateway Timeout · Retry 1/5 failed · Retry 2/5 failed\nAffected: TIL-2026-004821, 004822, 004823, 004824\nFirst failure: 2026-06-08T09:14:33Z · Auto-retry in: 08:00`,
      stats:[['Bookings affected','4'],['Members waiting','4'],['Stars pending','+120★'],['Auto-retry in','8 min']],
      impact:'Risk: Members booked but BIG A has no dispatch record. Manual outreach required if retry 3 fails.',
      actions:[['Suppress','outlineFaint'],['View bookings','blue'],['Force retry now','green']] },
    { id:'op2', kind:'rec', tone:'blue', chip:'Recommendation', confidence:['High confidence','green'], agent:'Cassandra', agentIcon:'eye', t:'2 hours ago',
      title:'Add inline Cassandra alert after VIN confirmation — projected +40% day-2 return rate',
      observed:'Members who earn Stars on two separate actions during onboarding have a 40% higher day-2 return rate. Currently 83% of members earn only the 200★ VIN welcome bonus. The Cassandra alert on the next screen is reached by only 31% of members before they exit.',
      observedStat:['31%','reach Cassandra in onboarding'],
      proposed:'Display a single Cassandra alert card inline immediately after VIN confirmation — no navigation required. Frame: “Cassandra found something. Acknowledge it to earn 50 Stars now.” Projected: +40% day-2 return rate based on cohort comparison.',
      proposedStat:['+40%','projected day-2 return','green'],
      impact:'Sprint impact: 2–3 hr frontend only. Additive, reversible. Risk: Low.',
      actions:[['Defer','outlineFaint'],['Reject','outline'],['Approve → Sprint','green']] },
    { id:'op3', kind:'finding', tone:'amber', chip:'Finding · No action yet', confidence:['Medium confidence','amber'], agent:'Raymond', agentIcon:'pin', t:'6 hours ago',
      title:'Raymond pre-visit brief open rate drops 38% for Tuesday PM visits at Defyne Cars — 3 weeks running',
      observed:'Tuesday afternoon Defyne Cars appointments show 38% lower brief open rate vs platform average. Members who skip the brief rate visits 0.6 points lower on average. Pattern consistent for 3 consecutive weeks.',
      observedStat:['38%','lower open rate · Tue PM','red'],
      observedLabel:'Pattern detected',
      proposed:'Tuesday PM appointments at Defyne Cars are often same-day bookings — the 2-hour lead time for brief delivery may not exist. Alternatively, briefs may be arriving during peak work hours. More data needed before proposing a specific fix.',
      proposedLabel:'Hypothesis · not yet confirmed',
      impact:'No action required yet. Monitor 2 more weeks. A recommendation will be generated automatically if pattern holds.',
      actions:[['Dismiss','outline'],['View full data','blue'],['Watch · 2 weeks','outlineFaint']] },
    { id:'op4', kind:'approved', tone:'green', chip:'Approved · In Sprint', confidence:['High confidence','green'], agent:'Forrest', agentIcon:'sparkle', t:'Approved 3 days ago · Michael Freeman',
      title:'Increase Forrest RSVP earn from 20★ to 25★ for first-time event RSVPs only',
      footerOnly:true,
      impact:'Sprint: TILOO-Sprint-2 · Ticket #TIL-247 · Assigned to engineering · Expected ship: June 14 · Outcome measurement begins: June 28',
      actions:[['View ticket','outline']] },
  ];
  const IMPROVEMENT_LOG = [
    ['Tiered Stars on referral chains','Michael Freeman','May 20','+18% referrals','+21% referrals','Confirmed','up'],
    ['Cassandra weekly digest timing shift','Dana Okafor','May 12','+12% open rate','+9% open rate','Partial','flat'],
    ['Valentina labor-rate detail in quotes','Kenji Watanabe','Apr 28','+0.4 rating','+0.5 rating','Confirmed','up'],
    ['Miles re-engagement push at D7','Michael Freeman','Apr 14','+15% D14 return','+6% D14 return','Missed','down'],
  ];

  window.AD = {
    ROLES, ACCESS, ALL, PLATFORM, METRICS, NARRATIVE, ACTIVITY, RISK,
    MEMBERS, TIERS, COHORTS, COHORT_COLS, SHOPS, ONBOARDING,
    STARS, LEDGER, CATALOG, EARN_ACTIONS, LIABILITY,
    REVENUE, BOOKINGS, WEBHOOK, DISPUTES,
    AGENTS, AGENT_COST, FEEDBACK,
    USERS, AUDIT, SESSIONS, ROLE_MATRIX_ROLES,
    FLAGS, MARKETS, INTEGRATIONS, APIKEYS,
    FUNNEL, FUNNEL_SCATTER, ENGAGE_LAYERS, SEGMENTS, CHURN_BEHAVIOR,
    SVC_CATEGORIES, TOP_SERVICES, OUTCOME_ROWS, OUTCOME_COLS, OUTCOME_MATRIX,
    CAMPAIGNS, TEMPLATES, TICKETS,
    OPS_COUNTS, OPS_SUMMARY, OPS_AGENTS, OPS_CARDS, IMPROVEMENT_LOG,
  };
})();
