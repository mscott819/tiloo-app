// provider-app.jsx — TILOO Provider Portal shell: iPad frame + sidebar + state.
// SEPARATE app from the member experience. Reached only via the launcher link.
const { useState: usePState, useCallback: usePCb } = React;
const PCtx = React.createContext({});
window.PCtx = PCtx;

// ─── iPad frame ─────────────────────────────────────────────
function IPadFrame({ children }) {
  return (
    <div style={{
      width: 1194, height: 834, borderRadius: 38, background: '#0c0b0b',
      padding: 13, boxShadow: '0 50px 110px rgba(0,0,0,0.30), 0 0 0 1px rgba(0,0,0,0.2)',
      position: 'relative',
    }}>
      {/* front camera */}
      <div style={{ position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)', width: 7, height: 7, borderRadius: '50%', background: '#1f1d1d', zIndex: 30 }} />
      <div style={{ width: '100%', height: '100%', borderRadius: 26, overflow: 'hidden', background: window.TC.charcoal, position: 'relative' }}>
        {children}
      </div>
    </div>
  );
}

// ─── Sidebar ────────────────────────────────────────────────
function Sidebar() {
  const ctx = React.useContext(PCtx);
  const C = window.TC, F = window.TF;
  const { SansWord } = window;
  const VBLUE = '#378ADD';
  const SHOP = window.PD.SHOP;
  const items = [
    { key: 'dashboard', label: 'Dashboard', icon: 'home' },
    { key: 'visits', label: SHOP.visitsLabel, icon: 'profile' },
    { key: 'profile', label: 'Service Profile', icon: 'shop' },
    { key: 'performance', label: 'Performance', icon: 'chart' },
    { key: 'victor', label: 'Victor', icon: 'shield', accent: VBLUE },
  ];
  // Gold dot when Victor has unread actionable cards (always live for 24h shops).
  const victorAlert = SHOP.is24h || window.PD.VICTOR.some(c => c.actionable);
  const tierCol = SHOP.tierNum >= 2 ? C.gold : C.blue;
  return (
    <div style={{ width: 252, flexShrink: 0, background: '#1C1A19', borderRight: `0.5px solid ${C.line}`, display: 'flex', flexDirection: 'column', padding: '26px 18px 20px' }}>
      <div style={{ padding: '0 6px', marginBottom: 24 }}>
        <SansWord size={20} til={C.cream} oo={C.gold} tracking="0.28em" weight={500} />
        <div style={{ fontFamily: F.ui, fontSize: 10, letterSpacing: '0.22em', color: C.faint, fontWeight: 300, marginTop: 7 }}>PROVIDER PORTAL</div>
      </div>

      {/* shop switcher card — tappable */}
      <button className="tiloo-tap" onClick={ctx.openSwitcher} style={{
        display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left', cursor: 'pointer',
        background: 'rgba(255,255,255,0.03)', border: `0.5px solid ${C.line}`, borderRadius: 8, padding: 14, marginBottom: 22,
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
            <span style={{ fontFamily: F.ui, fontSize: 14.5, fontWeight: 500, color: C.cream, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{SHOP.name}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 6px', borderRadius: 3, border: `1px solid ${tierCol}`, background: `${tierCol}14`, flexShrink: 0 }}>
              <span style={{ fontFamily: F.ui, fontSize: 8.5, fontWeight: 600, letterSpacing: '0.06em', color: tierCol, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>Tier {SHOP.tierNum}</span>
            </span>
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{SHOP.area}</div>
        </div>
        <window.Icon name="chevron" size={16} color={'rgba(200,169,110,0.55)'} style={{ flexShrink: 0 }} />
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: 1 }}>
        {items.map(it => {
          const on = ctx.screen === it.key || (it.key === 'visits' && ctx.screen === 'visit');
          const acc = it.accent || C.gold;
          const showDot = it.key === 'victor' && victorAlert;
          return (
            <button key={it.key} className="tiloo-tap" onClick={() => ctx.nav(it.key)} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px', borderRadius: 7, cursor: 'pointer',
              background: on ? (it.accent ? `${acc}16` : 'rgba(200,169,110,0.12)') : 'transparent', border: 'none', textAlign: 'left',
              borderLeft: on ? `2px solid ${acc}` : '2px solid transparent',
            }}>
              <window.Icon name={it.icon} size={19} color={on ? acc : C.sub} />
              <span style={{ fontFamily: F.ui, fontSize: 14, fontWeight: on ? 500 : 400, color: on ? (it.accent ? acc : C.cream) : C.sub, flex: 1 }}>{it.label}</span>
              {showDot && <span style={{ width: 7, height: 7, borderRadius: '50%', background: C.gold, flexShrink: 0 }} />}
            </button>
          );
        })}
      </div>

      {/* footer */}
      <div style={{ borderTop: `0.5px solid ${C.line}`, paddingTop: 16, marginTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, padding: '0 4px' }}>
          <div style={{ width: 34, height: 34, borderRadius: 17, background: 'rgba(200,169,110,0.14)', border: `1px solid rgba(200,169,110,0.3)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 500, color: C.goldSoft }}>{SHOP.ownerInitials}</span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.cream }}>{SHOP.owner}</div>
            <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300 }}>Owner</div>
          </div>
        </div>
        <a href="index.html" className="tiloo-tap" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, textDecoration: 'none',
          padding: '10px', borderRadius: 7, border: `0.5px solid ${C.line}`, color: C.sub,
          fontFamily: F.ui, fontSize: 12.5,
        }}>
          <window.Icon name="swap" size={15} color={C.sub} /> Switch experience
        </a>
      </div>
    </div>
  );
}

// ─── App shell ──────────────────────────────────────────────
function ProviderApp() {
  const C = window.TC, F = window.TF;
  const [shopId, setShopId] = usePState('wolfpen');
  // Set the active shop BEFORE children render so every window.PD read is current.
  window.PD = window.shopToPD(window.PD_SHOPS[shopId]);

  const [screen, setScreen] = usePState('dashboard');
  const [visitId, setVisitId] = usePState(window.PD.VISITS[0].id);
  const [profile, setProfileState] = usePState({ ...window.PD.PROFILE });
  const [submitted, setSubmitted] = usePState({});
  const [toastMsg, setToastMsg] = usePState(null);
  const [switcherOpen, setSwitcherOpen] = usePState(false);

  const nav = usePCb((s) => setScreen(s), []);
  const openVisit = usePCb((id) => { setVisitId(id); setScreen('visit'); }, []);
  const setProfile = usePCb((patch) => setProfileState(p => ({ ...p, ...patch })), []);
  const toast = usePCb((msg) => { setToastMsg({ msg, id: Date.now() }); setTimeout(() => setToastMsg(null), 2400); }, []);
  const submitVisit = usePCb((id, member, stars) => {
    setSubmitted(s => ({ ...s, [id]: { member, stars } }));
    toast(`Service confirmed — ${member} earned ${stars} Stars`);
  }, [toast]);
  const openSwitcher = usePCb(() => setSwitcherOpen(true), []);
  const closeSwitcher = usePCb(() => setSwitcherOpen(false), []);
  const setShop = usePCb((id) => {
    const sh = window.shopToPD(window.PD_SHOPS[id]);
    setShopId(id);
    setProfileState({ ...sh.PROFILE });
    setVisitId(sh.VISITS[0].id);
    setScreen(s => (s === 'visit' ? 'visits' : s)); // visit ids differ per shop
    setSwitcherOpen(false);
  }, []);

  const ctx = { screen, nav, visitId, openVisit, profile, setProfile, submitted, submitVisit, toast,
    shopId, setShop, openSwitcher, closeSwitcher };
  const map = { dashboard: window.PDashboard, visits: window.PVisits, profile: window.PProfile, visit: window.PVisit, performance: window.PPerformance, victor: window.PVictor };
  const ScreenComp = map[screen] || window.PDashboard;

  return (
    <PCtx.Provider value={ctx}>
      <IPadFrame>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 1.5, background: C.red, flexShrink: 0 }} />
          <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
            <Sidebar />
            <div key={shopId + screen} className="tiloo-scroll" style={{ flex: 1, overflowY: 'auto', padding: '34px 38px 48px', background: C.charcoal }}>
              <ScreenComp />
            </div>
          </div>
          <window.PShopSwitcher open={switcherOpen} onClose={closeSwitcher} />
          {toastMsg && (
            <div key={toastMsg.id} style={{
              position: 'absolute', bottom: 26, left: '50%', transform: 'translateX(-50%)', zIndex: 40,
              background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 8, padding: '13px 20px',
              display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 18px 40px rgba(0,0,0,0.4)',
              animation: 'tilooToast 260ms cubic-bezier(.2,.7,.2,1)',
            }}>
              <window.Icon name="check" size={17} color="#5FC79B" />
              <span style={{ fontFamily: F.ui, fontSize: 13.5, color: C.cream }}>{toastMsg.msg}</span>
            </div>
          )}
        </div>
      </IPadFrame>
    </PCtx.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ProviderApp />);
