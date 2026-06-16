// app.jsx — root: launcher (role picker), member app shell, navigation + state
const { useState, useCallback, useMemo } = React;
const AppCtx = React.createContext({});
window.AppCtx = AppCtx;

const TABS = ['home', 'car', 'stars', 'shops', 'profile'];

// Tweakable defaults — tier is the member's current prestige tier.
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "tier": "gold"
}/*EDITMODE-END*/;

function MemberApp({ onExit }) {
  const C = window.TC, F = window.TF;
  const [stars, setStars] = useState(window.TD.STARS.balance);
  const [careFund, setCareFund] = useState(window.TD.CARE_FUND.balance);
  const [goalId, setGoalId] = useState('wash');
  const [earnings, setEarnings] = useState(window.TD.EARNINGS.slice());
  const [done, setDone] = useState({});
  const [stack, setStack] = useState(['home']);
  const [activeTab, setActiveTab] = useState('home');
  const [celebration, setCelebration] = useState(null);
  const [toast, setToast] = useState(null);
  const [onboarded, setOnboarded] = useState(false);
  const [infoToast, setInfoToast] = useState(null);
  const [tourActive, setTourActive] = useState(false);
  const [wyrLog, setWyrLog] = useState([]);
  const [pendingRating, setPendingRating] = useState(null);

  // ── Prestige tier system ──────────────────────────────────────
  const [tw, setTweak] = window.useTweaks(TWEAK_DEFAULTS);
  const tier = window.TD.TIERS[tw.tier] ? tw.tier : 'gold';
  const [passLog, setPassLog] = useState(() => window.TD.GUEST_PASSES_SEED.slice());
  const [shareOpen, setShareOpen] = useState(false);
  const [tierCelebration, setTierCelebration] = useState(null);
  const monthlyPasses = window.TD.TIERS[tier].passes;
  const passesAvail = Math.max(0, monthlyPasses - passLog.filter(p => p.cycle === 'this').length);

  const sharePass = useCallback((info) => {
    setPassLog(prev => [{ id: 'gp-' + Date.now(), name: info.name, contact: info.contact, note: info.note, date: 'Today', status: 'Pending', cycle: 'this' }, ...prev]);
    setShareOpen(false);
    setInfoToast({ msg: 'Guest pass sent to ' + info.name + '.', id: Date.now() });
  }, []);

  const celebrateTier = useCallback((key) => { setTweak('tier', key); setTierCelebration(key); }, [setTweak]);

  const current = stack[stack.length - 1];
  const goalItem = useMemo(() => window.TD.CATALOG.find(c => c.id === goalId), [goalId]);

  const nav = useCallback((v) => {
    if (TABS.includes(v)) { setActiveTab(v); setStack([v]); }
    else setStack(s => [...s, v]);
  }, []);
  const back = useCallback(() => setStack(s => s.length > 1 ? s.slice(0, -1) : s), []);

  const earn = useCallback((amount, reason) => {
    setStars(prev => {
      const after = prev + amount;
      const g = window.TD.CATALOG.find(c => c.id === goalIdRef.current);
      if (amount >= 15) {
        setCelebration({ amount, reason, balanceAfter: after, goalAway: g ? Math.max(0, g.cost - after) : null, goalName: g ? g.name : '' });
      } else {
        setToast({ amount, reason, id: Date.now() });
      }
      return after;
    });
    setEarnings(prev => [{ agent: reasonAgent(reason), action: reason, date: 'Just now', amount }, ...prev]);
  }, []);

  // keep a ref to goalId for use inside earn's setStars updater
  const goalIdRef = React.useRef(goalId);
  React.useEffect(() => { goalIdRef.current = goalId; }, [goalId]);

  const complete = useCallback((key, amount, reason) => {
    setDone(prev => {
      if (prev[key]) return prev;
      earn(amount, reason);
      return { ...prev, [key]: true };
    });
  }, [earn]);

  // grant = add Stars + history with NO overlay (onboarding controls its own celebration)
  const grant = useCallback((amount, reason) => {
    setStars(prev => prev + amount);
    setEarnings(prev => [{ agent: reasonAgent(reason), action: reason, date: 'Just now', amount }, ...prev]);
  }, []);

  // spend Stars (redemption at booking) — no celebration, logs a negative entry
  const spendStars = useCallback((amount, reason) => {
    if (!amount) return;
    setStars(prev => Math.max(0, prev - amount));
    setEarnings(prev => [{ agent: 'forrest', action: reason, date: 'Just now', amount: -amount }, ...prev]);
  }, []);

  // WYR Detail — service completion (job webhook): fire celebration, log the
  // service, queue a home-screen rating prompt.
  const completeWyrService = useCallback((service, total) => {
    const name = 'WYR Detail · ' + service.name;
    earn(service.earn, name + ' complete');
    setWyrLog(prev => [{ date: 'Today', shop: 'WYR Detail · Midtown', service: service.name, cost: total }, ...prev]);
    setPendingRating({ id: service.id, name: service.name });
    setStack(['home']); setActiveTab('home');
  }, [earn]);

  const rateWyrService = useCallback(() => {
    setPendingRating(null);
    earn(20, 'Rated your WYR Detail service');
  }, [earn]);

  const ctx = {
    stars, careFund, goalId, goalItem, earnings, done,
    monthEarn: window.TD.STARS.monthEarn,
    nav, back, setGoal: setGoalId, earn, complete, exit: onExit,
    info: (msg) => setInfoToast({ msg, id: Date.now() }),
    grant, startTour: () => setTourActive(true),
    wyrLog, pendingRating, completeWyrService, rateWyrService, spendStars,
    // tier system
    tier, tierConf: window.TD.TIERS[tier], setTier: (k) => setTweak('tier', k),
    passesAvail, monthlyPasses, passLog, sharePass,
    shareOpen, openShare: () => setShareOpen(true), closeShare: () => setShareOpen(false),
    celebrateTier,
  };

  const isTab = TABS.includes(current);
  const agentKeys = window.TD.AGENT_ORDER;

  const screenMap = {
    home: window.HomeScreen, car: window.MyCarScreen, stars: window.StarsScreen,
    shops: window.ShopsScreen, profile: window.ProfileScreen,
    goal: window.GoalScreen, wyr: window.WyrDetailScreen, tier: window.TierScreen,
    cassandra: window.CassandraScreen, valentina: window.ValentinaScreen,
    raymond: window.RaymondScreen, forrest: window.ForrestScreen, miles: window.MilesScreen,
    help: window.HelpHome, 'help-stars': window.HelpStars, 'help-crew': window.HelpCrew,
    'help-fund': window.HelpFund, 'help-certified': window.HelpCertified,
  };
  const ScreenComp = screenMap[current] || window.HomeScreen;

  let topBar = null;
  const helpTitles = { help: 'Help & Resources', 'help-stars': 'How Stars Work', 'help-crew': 'Your Crew', 'help-fund': 'About the Care Fund', 'help-certified': 'TILOO Certified' };
  if (current === 'goal') {
    topBar = <window.TopBar title="Set Your Goal" accent={C.gold} onBack={back} />;
  } else if (current === 'tier') {
    topBar = <window.TopBar title="WYR Prestige" accent={window.TD.TIERS[tier].glow} onBack={back}
      right={<window.Stars amount={stars} size={12} mono />} />;
  } else if (helpTitles[current]) {
    topBar = <window.TopBar title={helpTitles[current]} accent={C.gold} onBack={back} />;
  } else if (agentKeys.includes(current)) {
    const a = window.TD.AGENTS[current];
    topBar = <window.TopBar title="Your Crew" accent={a.accent} onBack={back}
      right={<window.Stars amount={stars} size={12} mono />} />;
  }

  const navBar = isTab ? <window.NavBar active={activeTab} onNav={nav} starsBalance={stars} /> : null;

  // Tweaks panel lives outside the scaled #stage (portal to body) so it stays
  // pinned to the viewport at 1:1 instead of being shrunk by the phone transform.
  const tweaksUI = window.TweaksPanel ? ReactDOM.createPortal(
    <window.TweaksPanel title="Tweaks">
      <window.TweakSection label="WYR Prestige tier" />
      <window.TweakRadio label="Current tier" value={tier}
        options={[{ value: 'silver', label: 'Silver' }, { value: 'gold', label: 'Gold' }, { value: 'platinum', label: 'Platinum' }]}
        onChange={(v) => setTweak('tier', v)} />
      <div style={{ font: '11px/1.4 ui-sans-serif, system-ui', color: 'rgba(41,38,27,.55)', marginTop: -2 }}>
        Switches the badge, profile card, Prestige tab benefits & guest passes.
      </div>
      <window.TweakSection label="Tier unlock celebration" />
      <window.TweakButton label="Play Gold unlock" onClick={() => celebrateTier('gold')} />
      <window.TweakButton label="Play Platinum unlock" onClick={() => celebrateTier('platinum')} secondary />
    </window.TweaksPanel>,
    document.body
  ) : null;

  return (
    <AppCtx.Provider value={ctx}>
      {tweaksUI}
      <window.IOSDevice dark>
        <div style={{ height: '100%', position: 'relative' }}>
          {!onboarded ? (
            <window.OnboardingFlow onDone={() => { setOnboarded(true); setTourActive(true); }} />
          ) : (
            <>
              <window.Screen key={current} topBar={topBar} nav={navBar}>
                <ScreenComp />
              </window.Screen>
              {celebration && <window.Celebration data={celebration} onDismiss={() => setCelebration(null)} />}
              {toast && <window.TilooToast key={toast.id} data={toast} onDone={() => setToast(null)} />}
              {infoToast && <window.OBToast key={infoToast.id} data={infoToast} onDone={() => setInfoToast(null)} />}
              {shareOpen && <window.ShareSheet />}
              {tierCelebration && <window.TierCelebration tierKey={tierCelebration}
                onShare={() => { setTierCelebration(null); nav('tier'); setShareOpen(true); }}
                onDismiss={() => setTierCelebration(null)} />}
              {tourActive && current === 'home' && <window.Tour onDone={() => setTourActive(false)} />}
            </>
          )}
        </div>
      </window.IOSDevice>
    </AppCtx.Provider>
  );
}

function reasonAgent(reason) {
  const r = reason.toLowerCase();
  if (r.includes('recall') || r.includes('rotation') || r.includes('digest') || r.includes('brake') && r.includes('due')) return 'cassandra';
  if (r.includes('quote') || r.includes('analyz')) return 'valentina';
  if (r.includes('brief')) return 'raymond';
  if (r.includes('rsvp') || r.includes('event') || r.includes('coffee')) return 'forrest';
  if (r.includes('value') || r.includes('sell')) return 'miles';
  return 'cassandra';
}

// ─── Mount the MEMBER app only. The launcher (index.html) and the provider
// portal (TILOO Provider Portal.html) are SEPARATE files reached by navigation,
// never an in-app role toggle. ───────────────────────────────
ReactDOM.createRoot(document.getElementById('root')).render(
  <MemberApp onExit={() => { window.location.href = 'index.html'; }} />
);
