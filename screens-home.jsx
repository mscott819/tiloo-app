// screens-home.jsx — Home (command center) + ProtectionCard + CrewStrip
const { useContext } = React;

function ProtectionCard({ compact = false }) {
  const ctx = useContext(window.AppCtx);
  const C = window.TC, F = window.TF;
  const goal = ctx.goalItem;
  const pct = goal ? Math.min(1, ctx.stars / goal.cost) : 1;
  const away = goal ? Math.max(0, goal.cost - ctx.stars) : 0;
  return (
    <div data-tour="protection" style={{
      background: C.forest, borderRadius: 8, padding: 18,
      border: `0.5px solid ${C.forestHi}`, position: 'relative',
    }}>
      {/* clipped decorative layer */}
      <div style={{ position: 'absolute', inset: 0, borderRadius: 8, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', right: -30, top: -30, width: 140, height: 140,
          borderRadius: '50%', border: `1px solid rgba(200,169,110,0.10)`,
        }} />
        <div style={{
          position: 'absolute', right: -8, top: -8, width: 90, height: 90,
          borderRadius: '50%', border: `1px solid rgba(200,169,110,0.08)`,
        }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.18em', color: 'rgba(216,193,149,0.75)' }}>
            YOUR PROTECTION
          </span>
          <span style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 400, letterSpacing: '0.06em', color: 'rgba(240,237,230,0.55)' }}>
            {window.TD.MEMBER.tier}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <window.Icon name="star" size={18} color={C.gold} fill />
              <span style={{ fontFamily: F.serif, fontSize: 40, fontWeight: 600, color: C.gold, lineHeight: 0.9, fontVariantNumeric: 'tabular-nums' }}>
                {ctx.stars.toLocaleString()}
              </span>
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: 'rgba(240,237,230,0.6)', marginTop: 6, fontWeight: 300 }}>
              TILOO Stars balance
            </div>
          </div>
          <div style={{ width: 0.5, background: 'rgba(240,237,230,0.12)' }} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <window.Icon name="shield" size={16} color="#5FC79B" />
              <span style={{ fontFamily: F.mono, fontSize: 28, fontWeight: 500, color: C.cream, lineHeight: 1 }}>
                ${ctx.careFund}
              </span>
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: 'rgba(240,237,230,0.6)', marginTop: 6, fontWeight: 300 }}>
              Care Fund
            </div>
          </div>
        </div>
        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <span style={{ fontFamily: F.ui, fontSize: 12.5, color: 'rgba(240,237,230,0.78)', fontWeight: 300 }}>
              {away > 0
                ? <>{away} Stars from a <span style={{ color: C.goldSoft, fontWeight: 400 }}>{goal.name}</span></>
                : <>You can redeem your <span style={{ color: C.goldSoft, fontWeight: 400 }}>{goal ? goal.name : 'goal'}</span> now</>}
            </span>
            <button onClick={() => ctx.nav('goal')} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontFamily: F.ui, fontSize: 12, color: C.goldSoft, fontWeight: 400,
              display: 'flex', alignItems: 'center', gap: 2,
            }}>
              Change <window.Icon name="chevron" size={13} color={C.goldSoft} />
            </button>
          </div>
          <window.ProgressBar value={pct} fill={C.gold} track="rgba(255,255,255,0.10)" height={3} />
        </div>
      </div>

      {/* WYR Prestige tier badge — secondary, straddles the bottom-left border */}
      <div style={{ position: 'absolute', left: 16, bottom: -11, zIndex: 3 }}>
        <window.TierBadge />
      </div>
    </div>
  );
}

function CrewStrip() {
  const ctx = useContext(window.AppCtx);
  const C = window.TC, F = window.TF;
  // status per agent
  const status = {
    cassandra: { active: true, earn: 50, note: 'Recall' },
    valentina: { active: true, earn: 25, note: 'Quote' },
    raymond: { active: true, earn: 10, note: 'Visit' },
    forrest: { active: true, earn: 20, note: 'Event' },
    miles: { active: false, earn: 0, note: 'Quiet' },
  };
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12, padding: '0 2px' }}>
        <window.Section>Your Crew</window.Section>
        <span style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>4 watching now</span>
      </div>
      <div data-tour="crew" style={{ display: 'flex', gap: 4, padding: '2px 0 4px' }}>
        {window.TD.AGENT_ORDER.map(key => {
          const a = window.TD.AGENTS[key];
          const s = status[key];
          return (
            <button key={key} className="tiloo-tap" onClick={() => ctx.nav(key)} style={{
              flex: 1, minWidth: 0, background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, padding: 0,
            }}>
              <div style={{ position: 'relative' }}>
                <window.AgentAvatar agent={key} size={44} active={s.active} dim={!s.active} />
                {s.active && (
                  <span className="tiloo-pulse" style={{
                    position: 'absolute', top: 1, right: 1, width: 11, height: 11, borderRadius: '50%',
                    background: a.accent, border: `2px solid ${C.charcoal}`,
                  }} />
                )}
              </div>
              <span style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 500, color: s.active ? C.cream : C.faint, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>
                {a.name}
              </span>
              {s.active
                ? <window.Stars amount={s.earn} prefix="+" size={10} color={C.gold} />
                : <span style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>—</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ContextCard() {
  const ctx = useContext(window.AppCtx);
  const C = window.TC, F = window.TF;
  const acked = ctx.done.recall;
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, padding: '0 2px' }}>
        <window.Section>Watching Right Now</window.Section>
        <div style={{ display: 'flex', gap: 4 }}>
          {[0,1,2].map(i => <span key={i} style={{ width: i===0?14:5, height: 5, borderRadius: 3, background: i===0 ? C.gold : 'rgba(255,255,255,0.18)' }} />)}
        </div>
      </div>
      <window.Card accent={C.gold} pad={0} onClick={() => ctx.nav('cassandra')}>
        <div style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <window.AgentAvatar agent="cassandra" size={34} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, fontWeight: 600, color: C.gold, letterSpacing: '0.04em' }}>CASSANDRA</div>
              <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>Vehicle Intelligence</div>
            </div>
            {!acked
              ? <window.Chip color={C.red} solid>Urgent</window.Chip>
              : <window.Chip color="#5FC79B">Acknowledged</window.Chip>}
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 17, fontWeight: 500, color: C.cream, marginBottom: 6 }}>
            Open airbag recall on your Camry
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, lineHeight: 1.45 }}>
            “This is a free repair at any Toyota dealer. I’ll earn you 50 Stars when you acknowledge it.”
          </div>
        </div>
        {!acked && (
          <>
            <window.Divider />
            <button data-tour="earn" className="tiloo-tap" onClick={(e) => { e.stopPropagation(); ctx.complete('recall', 50, 'Acknowledged airbag recall'); }} style={{
              width: '100%', background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '13px 16px', color: C.gold, fontFamily: F.ui, fontSize: 14, fontWeight: 500,
            }}>
              <span>Acknowledge & schedule</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <window.Stars amount={50} prefix="+" size={12} />
                <window.Icon name="arrow" size={16} color={C.gold} />
              </span>
            </button>
          </>
        )}
      </window.Card>
    </div>
  );
}

function HomeScreen() {
  const ctx = useContext(window.AppCtx);
  const C = window.TC, F = window.TF;
  const { SansWord } = window;
  return (
    <div style={{ padding: '14px 16px 28px', display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* brand + greeting */}
      <div className="tiloo-in">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <SansWord size={19} til={C.cream} oo={C.gold} tracking="0.3em" weight={500} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button className="tiloo-tap" onClick={() => ctx.nav('help')} aria-label="Help" style={{
            width: 38, height: 38, borderRadius: 19, background: 'rgba(255,255,255,0.05)',
            border: `0.5px solid ${C.line}`, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: F.ui, fontSize: 18, fontWeight: 500, color: 'rgba(200,169,110,0.7)', lineHeight: 1 }}>?</span>
          </button>
          <button className="tiloo-tap" onClick={() => ctx.nav('cassandra')} style={{
            width: 38, height: 38, borderRadius: 19, background: 'rgba(255,255,255,0.05)',
            border: `0.5px solid ${C.line}`, cursor: 'pointer', position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <window.Icon name="bell" size={19} color={C.cream} />
            <span className="tiloo-pulse" style={{ position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: '50%', background: C.red }} />
          </button>
          </div>
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 23, fontWeight: 600, color: C.cream, letterSpacing: '0.01em' }}>
          Good morning, {window.TD.MEMBER.first}.
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, marginTop: 3 }}>
          Tuesday, June 6 · your Camry is in good hands.
        </div>
      </div>

      <div className="tiloo-in" style={{ animationDelay: '60ms' }}><ProtectionCard /></div>
      {ctx.pendingRating && <div className="tiloo-in"><window.WyrRatingPrompt /></div>}
      <div className="tiloo-in" style={{ animationDelay: '120ms' }}><CrewStrip /></div>
      <div className="tiloo-in" style={{ animationDelay: '180ms' }}><ContextCard /></div>

      {/* earn nudge */}
      <div className="tiloo-in" style={{ animationDelay: '240ms' }}>
        <button className="tiloo-tap" onClick={() => ctx.earn(10, 'Read your weekly digest')} style={{
          width: '100%', background: 'rgba(200,169,110,0.07)', border: `0.5px dashed rgba(200,169,110,0.35)`,
          borderRadius: 6, padding: '13px 15px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <window.Icon name="bolt" size={19} color={C.gold} />
          <span style={{ flex: 1, textAlign: 'left', fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400 }}>
            Read this week’s digest
          </span>
          <window.Stars amount={10} prefix="+" size={12} />
          <window.Icon name="arrow" size={15} color={C.gold} />
        </button>
      </div>
    </div>
  );
}

window.HomeScreen = HomeScreen;
window.ProtectionCard = ProtectionCard;
