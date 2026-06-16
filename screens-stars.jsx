// screens-stars.jsx — TILOO Stars (loyalty engine) + Goal setter
const { useState: useStateS, useContext: useCtxS } = React;

function distance(cost, stars) {
  if (stars >= cost) return { txt: 'You have this', has: true };
  return { txt: `${(cost - stars).toLocaleString()} away`, has: false };
}

function CatalogRow({ item, onPick, picked }) {
  const ctx = useCtxS(window.AppCtx);
  const C = window.TC, F = window.TF;
  const d = distance(item.cost, ctx.stars);
  return (
    <window.Card pad={14} onClick={() => onPick && onPick(item)}
      style={picked ? { borderColor: C.gold, borderLeft: `2px solid ${C.gold}` } : {}}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 6, flexShrink: 0,
          background: 'rgba(200,169,110,0.10)', border: `0.5px solid rgba(200,169,110,0.25)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <window.Icon name={item.icon} size={21} color={C.gold} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: F.ui, fontSize: 14.5, fontWeight: 500, color: C.cream }}>{item.name}</div>
          <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300, marginTop: 2 }}>
            {item.partner}{item.retail > 0 && <> · <span style={{ fontFamily: F.mono }}>${item.retail}</span> value</>}
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <window.Stars amount={item.cost} size={12} mono />
          <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 400, marginTop: 3, color: d.has ? '#5FC79B' : C.faint }}>
            {picked ? '● Current goal' : d.txt}
          </div>
        </div>
      </div>
    </window.Card>
  );
}

function StarsScreen() {
  const ctx = useCtxS(window.AppCtx);
  const C = window.TC, F = window.TF;
  const [tab, setTab] = useStateS('WYR Detail');
  const goal = ctx.goalItem;
  const items = window.TD.CATALOG.filter(i => i.cat === tab);
  const away = goal ? Math.max(0, goal.cost - ctx.stars) : 0;

  return (
    <div style={{ padding: '16px 16px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* balance header */}
      <div className="tiloo-in">
        <window.Section style={{ marginBottom: 10 }}>TILOO Stars</window.Section>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <window.Icon name="star" size={30} color={C.gold} fill />
          <span style={{ fontFamily: F.ui, fontSize: 46, fontWeight: 600, color: C.gold, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            {ctx.stars.toLocaleString()}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 22, marginTop: 14 }}>
          <div>
            <div style={{ fontFamily: F.mono, fontSize: 15, color: C.cream }}>{window.TD.STARS.lifetime.toLocaleString()}</div>
            <div style={{ fontFamily: F.ui, fontSize: 11, color: C.faint, fontWeight: 300, marginTop: 2 }}>Lifetime earned</div>
          </div>
          <div style={{ width: 0.5, background: C.line }} />
          <div>
            <div style={{ fontFamily: F.mono, fontSize: 15, color: '#5FC79B' }}>+{ctx.monthEarn}</div>
            <div style={{ fontFamily: F.ui, fontSize: 11, color: C.faint, fontWeight: 300, marginTop: 2 }}>This month</div>
          </div>
        </div>
      </div>

      {/* active goal */}
      <window.Card className="tiloo-in" onClick={() => ctx.nav('goal')} accent={C.gold}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 500, letterSpacing: '0.1em', color: C.faint, textTransform: 'uppercase' }}>Active Goal</span>
          <window.Icon name="chevron" size={15} color={C.faint} />
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 500, color: C.cream, marginBottom: 4 }}>{goal ? goal.name : '—'}</div>
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginBottom: 11 }}>
          {away > 0 ? `${away} Stars to go` : 'Ready to redeem'}
        </div>
        <window.ProgressBar value={goal ? ctx.stars / goal.cost : 1} height={3} />
      </window.Card>

      {/* category tabs */}
      <div className="tiloo-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '0 -2px', padding: '0 2px' }}>
        {['WYR Detail', 'WYR Prestige', ...window.TD.CATALOG_CATS.filter(c => c !== 'WYR Detail')].map(c => (
          <button key={c} className="tiloo-tap" onClick={() => setTab(c)} style={{
            flex: '0 0 auto', padding: '8px 15px', borderRadius: 20, cursor: 'pointer',
            fontFamily: F.ui, fontSize: 13, fontWeight: 500, letterSpacing: '0.01em',
            background: tab === c ? C.gold : 'rgba(255,255,255,0.05)',
            color: tab === c ? C.charcoal : C.sub,
            border: `0.5px solid ${tab === c ? C.gold : C.line}`,
          }}>{c}</button>
        ))}
      </div>

      {tab === 'WYR Prestige' ? (
        <window.PrestigeTab />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map(item => <CatalogRow key={item.id} item={item} picked={ctx.goalId === item.id} onPick={(it) => ctx.setGoal(it.id)} />)}
        </div>
      )}

      {/* earning history */}
      <div>
        <window.Section style={{ marginBottom: 12, marginTop: 4 }}>Recent Earnings</window.Section>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {ctx.earnings.slice(0, 5).map((e, i) => {
            const a = window.TD.AGENTS[e.agent];
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 2px', borderBottom: i < 4 ? `0.5px solid ${C.line}` : 'none' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: a.accent, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400 }}>{e.action}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 11, color: C.faint, fontWeight: 300, marginTop: 1 }}>{a.name} · {e.date}</div>
                </div>
                <window.Stars amount={e.amount} prefix="+" size={12} mono />
              </div>
            );
          })}
        </div>
      </div>

      {/* floating earn prompt */}
      <button className="tiloo-tap" onClick={() => ctx.earn(10, 'Read your weekly digest')} style={{
        background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 6, padding: '14px 16px',
        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <window.Icon name="bolt" size={19} color={C.gold} />
        <span style={{ flex: 1, textAlign: 'left', fontFamily: F.ui, fontSize: 13.5, color: C.cream }}>Earn 10 Stars — read your weekly digest</span>
        <window.Icon name="arrow" size={16} color={C.gold} />
      </button>
    </div>
  );
}

function GoalScreen(props) {
  const { obMode, onPick, onSkip } = props || {};
  const ctx = useCtxS(window.AppCtx);
  const C = window.TC, F = window.TF;
  const goal = ctx.goalItem;
  const pick = (it) => { ctx.setGoal(it.id); if (obMode && onPick) onPick(); else ctx.nav('stars'); };
  return (
    <div style={{ padding: '18px 16px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
          <window.Stars amount={ctx.stars} size={14} mono />
          <span style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>
            {goal ? `${Math.round((ctx.stars / goal.cost) * 100)}% there` : ''}
          </span>
        </div>
        <window.ProgressBar value={goal ? ctx.stars / goal.cost : 0} gradient height={4} />
      </div>
      <div>
        <div style={{ fontFamily: F.serif, fontSize: 25, color: C.cream, fontWeight: 500, lineHeight: 1.15 }}>
          {obMode ? 'Set your first goal.' : <>What are you<br />saving toward?</>}
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, marginTop: 8 }}>
          {obMode ? 'Your progress bar tracks this on your home screen.' : 'Pick one and your home screen updates instantly. Change it anytime.'}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {window.TD.CATALOG.map(item => (
          <CatalogRow key={item.id} item={item} picked={ctx.goalId === item.id} onPick={pick} />
        ))}
      </div>
      {obMode && (
        <button onClick={onSkip} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, padding: '4px 0', alignSelf: 'center' }}>
          Skip for now →
        </button>
      )}
    </div>
  );
}

window.StarsScreen = StarsScreen;
window.GoalScreen = GoalScreen;
