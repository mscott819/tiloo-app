// screens-tier.jsx — TILOO Prestige Tier System
// TierMark · TierBadge · TierProgress · GuestPassModule · ShareSheet ·
// TierScreen · TierCelebration. Built on window.TC / window.TF / window.Card etc.
const { useContext: useCtxT, useState: useStateT, useEffect: useEffT } = React;

// ── Metallic emblem: brand interlock-OO engraved on a tier-colored disc ──────
function TierMark({ tierKey, size = 84, glow = true }) {
  const tier = window.TD.TIERS[tierKey];
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: tier.grad,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: '1px solid rgba(255,255,255,0.4)',
      boxShadow: glow
        ? '0 14px 36px rgba(0,0,0,0.42), inset 0 2px 3px rgba(255,255,255,0.55), inset 0 -4px 8px rgba(0,0,0,0.20)'
        : 'inset 0 1px 2px rgba(255,255,255,0.5)',
    }}>
      <window.InterlockOO s={size * 0.5} ring={tier.ink} sw={5.5} />
    </div>
  );
}

// ── Subtle pill badge for the protection card — secondary, never loud ────────
// Per-tier quiet treatment. Sits at the bottom-left of the protection card,
// overlapping its border. Tier name only, DM Mono spaced caps.
const TIER_BADGE_STYLE = {
  silver:   { bg: 'rgba(200,200,210,0.70)', fg: '#231F20', border: 'transparent' },
  gold:     { bg: 'rgba(200,169,110,0.15)', fg: '#C8A96E', border: 'rgba(200,169,110,0.55)' },
  platinum: { bg: 'rgba(210,210,220,0.15)', fg: '#D0D0D8', border: 'rgba(208,208,216,0.55)' },
};

function TierBadge({ onClick }) {
  const ctx = useCtxT(window.AppCtx);
  const F = window.TF;
  const tier = window.TD.TIERS[ctx.tier];
  const s = TIER_BADGE_STYLE[ctx.tier] || TIER_BADGE_STYLE.gold;
  return (
    <button className="tiloo-tap" onClick={onClick || (() => ctx.nav('profile'))} style={{
      display: 'inline-flex', alignItems: 'center', height: 22, gap: 6,
      background: s.bg, border: `0.5px solid ${s.border}`, cursor: 'pointer',
      borderRadius: 11, padding: '0 10px', whiteSpace: 'nowrap',
      backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)',
    }}>
      <span style={{
        fontFamily: F.mono, fontWeight: 500, fontSize: 9, letterSpacing: '0.2em',
        color: s.fg, lineHeight: 1,
      }}>WYR {tier.label}</span>
    </button>
  );
}

// ── Tiny inline tier pill — used on the booking pricing confirmation ─────────
function PrestigeBadgePill({ onClick }) {
  const ctx = useCtxT(window.AppCtx);
  const F = window.TF;
  const tier = window.TD.TIERS[ctx.tier];
  const s = TIER_BADGE_STYLE[ctx.tier] || TIER_BADGE_STYLE.gold;
  return (
    <button className="tiloo-tap" onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', height: 20,
      background: s.bg, border: `0.5px solid ${s.border}`, cursor: 'pointer',
      borderRadius: 10, padding: '0 9px', whiteSpace: 'nowrap',
    }}>
      <span style={{
        fontFamily: F.mono, fontWeight: 500, fontSize: 10, letterSpacing: '0.16em',
        color: s.fg, lineHeight: 1,
      }}>WYR {tier.label}</span>
    </button>
  );
}

// ── Two-line progress toward the next tier (home, under the goal bar) ────────
function TierProgress() {
  const ctx = useCtxT(window.AppCtx);
  const C = window.TC, F = window.TF;
  const p = window.TD.tierProgress(ctx.tier);
  if (!p) return null;                                   // Platinum — top tier
  const nextKey = ctx.tier === 'silver' ? 'gold' : 'platinum';
  const nextColor = window.TD.TIERS[nextKey].glow;
  if (p.eligible) {
    return (
      <div style={{ marginTop: 14 }}>
        <window.ProgressBar value={1} fill={nextColor} height={2} track="rgba(255,255,255,0.10)" />
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.goldSoft, fontWeight: 400, marginTop: 8 }}>
          You’re eligible for {p.next} — unlock it now
        </div>
      </div>
    );
  }
  return (
    <div style={{ marginTop: 14 }}>
      <window.ProgressBar value={p.count / p.target} fill={nextColor} height={2} track="rgba(255,255,255,0.10)" />
      <div style={{ marginTop: 8 }}>
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: 'rgba(240,237,230,0.82)', fontWeight: 400 }}>
          {p.count} of {p.target} {p.metric}
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 11, color: 'rgba(240,237,230,0.45)', fontWeight: 300, marginTop: 1 }}>
          toward {p.next}
        </div>
      </div>
    </div>
  );
}

// ── Guest pass module — big gold count + Share CTA, optional sent list ───────
function GuestPassModule({ showList = false }) {
  const ctx = useCtxT(window.AppCtx);
  const C = window.TC, F = window.TF;
  const tier = window.TD.TIERS[ctx.tier];
  if (tier.passes <= 0) return null;
  const avail = ctx.passesAvail;
  const noun = tier.passes === 1 ? 'pass' : 'passes';
  return (
    <window.Card accent={C.gold} pad={0} style={{ overflow: 'hidden' }}>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <window.Icon name="tag" size={16} color={C.gold} />
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.16em', color: C.gold }}>
              GUEST PASSES
            </span>
          </div>
          {!showList && (
            <button onClick={() => ctx.nav('tier')} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              display: 'flex', alignItems: 'center', gap: 2,
              fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300,
            }}>
              Manage <window.Icon name="chevron" size={13} color={C.faint} />
            </button>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 7, marginTop: 12 }}>
          <span style={{ fontFamily: F.serif, fontSize: 46, fontWeight: 600, color: C.gold, lineHeight: 0.82 }}>
            {avail}
          </span>
          <span style={{ fontFamily: F.ui, fontSize: 15, color: C.sub, fontWeight: 300, paddingBottom: 5 }}>
            of {tier.passes} {noun} this month
          </span>
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.faint, fontWeight: 300, marginTop: 8, lineHeight: 1.45 }}>
          Each pass gifts someone a complimentary WYR Detail service — Interior or Exterior, on you. When they book and complete it, you earn 30 ★.
        </div>

        <window.Btn kind="accent" full onClick={() => ctx.openShare()} style={{ marginTop: 14 }}
          accent={avail > 0 ? C.gold : 'rgba(200,169,110,0.3)'}>
          {avail > 0 ? 'Share a pass' : 'No passes left this month'}
        </window.Btn>
      </div>

      {showList && ctx.passLog.length > 0 && (
        <>
          <window.Divider />
          <div style={{ padding: '4px 16px 6px' }}>
            <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', color: C.faint, textTransform: 'uppercase', padding: '12px 0 6px' }}>
              Passes you’ve shared
            </div>
            {ctx.passLog.map((p, i) => (
              <div key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0',
                borderTop: i === 0 ? 'none' : `0.5px solid ${C.line}`,
              }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(200,169,110,0.12)', border: `0.5px solid rgba(200,169,110,0.28)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: F.ui, fontSize: 13, fontWeight: 500, color: C.goldSoft,
                }}>{p.name.slice(0, 1).toUpperCase()}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 500, color: C.cream, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300, marginTop: 1 }}>Sent {p.date}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                  <window.Chip color={window.TD.PASS_STATUS[p.status]}>{p.status}</window.Chip>
                  {p.status === 'Completed' && p.earned && (
                    <window.Stars amount={p.earned} prefix="+" size={10} mono />
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </window.Card>
  );
}

// ── Share sheet — bottom sheet over the phone ────────────────────────────────
function ShareSheet() {
  const ctx = useCtxT(window.AppCtx);
  const C = window.TC, F = window.TF;
  const tier = window.TD.TIERS[ctx.tier];
  const [name, setName] = useStateT('');
  const [contact, setContact] = useStateT('');
  const [note, setNote] = useStateT('');
  const avail = ctx.passesAvail;
  const ready = name.trim() && contact.trim() && avail > 0;

  const field = {
    width: '100%', boxSizing: 'border-box', background: 'rgba(255,255,255,0.05)',
    border: `0.5px solid ${C.line}`, borderRadius: 8, color: C.cream,
    fontFamily: F.ui, fontSize: 14, padding: '12px 13px', outline: 'none',
  };
  const lab = { fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.06em', color: C.faint, textTransform: 'uppercase', marginBottom: 7, display: 'block' };

  return (
    <div onClick={() => ctx.closeShare()} style={{
      position: 'absolute', inset: 0, zIndex: 210,
      background: 'rgba(15,12,11,0.62)', display: 'flex', alignItems: 'flex-end',
      animation: 'tilooFade 200ms ease',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: '100%', background: C.card, borderTopLeftRadius: 20, borderTopRightRadius: 20,
        borderTop: `0.5px solid ${C.lineHi}`, padding: '12px 20px 28px',
        boxShadow: '0 -18px 50px rgba(0,0,0,0.5)', animation: 'tilooSheet 320ms cubic-bezier(.2,.8,.2,1)',
        maxHeight: '88%', overflowY: 'auto',
      }} className="tiloo-scroll">
        <div style={{ width: 38, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.18)', margin: '0 auto 18px' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <TierMark tierKey={ctx.tier} size={40} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F.serif, fontSize: 19, fontWeight: 600, color: C.cream, lineHeight: 1.1 }}>Send a complimentary<br />WYR Detail service</div>
            <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 5 }}>
              Interior or Exterior — a full service, on you.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20 }}>
          <div>
            <label style={lab}>Their name</label>
            <input style={field} value={name} placeholder="e.g. Alex Carter" onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label style={lab}>Phone number or email</label>
            <input style={field} value={contact} placeholder="404 555 0123  ·  alex@email.com" onChange={(e) => setContact(e.target.value)} />
          </div>
          <div>
            <label style={lab}>Add a personal note</label>
            <textarea style={{ ...field, minHeight: 76, resize: 'none', lineHeight: 1.5 }} maxLength={140}
              value={note} placeholder="Thought you’d love this — they treat your car like their own." onChange={(e) => setNote(e.target.value)} />
            <div style={{ fontFamily: F.mono, fontSize: 10.5, color: C.faint, textAlign: 'right', marginTop: 5 }}>{note.length}/140</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18 }}>
          <span style={{ fontFamily: F.ui, fontSize: 12.5, color: C.faint, fontWeight: 300 }}>
            {avail} of {tier.passes} remaining this month
          </span>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <window.Btn kind="ghost" onClick={() => ctx.closeShare()} style={{ flex: '0 0 auto' }}>Cancel</window.Btn>
          <window.Btn kind="primary" onClick={() => ready && ctx.sharePass({ name: name.trim(), contact: contact.trim(), note: note.trim() })}
            style={{ flex: 1, opacity: ready ? 1 : 0.45, cursor: ready ? 'pointer' : 'default' }}>
            Send pass
          </window.Btn>
        </div>

        {ctx.passLog.length > 0 && (
          <div style={{ marginTop: 22 }}>
            <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', color: C.faint, textTransform: 'uppercase', marginBottom: 4 }}>
              Passes you’ve shared
            </div>
            {ctx.passLog.map((p, i) => (
              <div key={p.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0',
                borderTop: i === 0 ? 'none' : `0.5px solid ${C.line}`,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(200,169,110,0.12)', border: '0.5px solid rgba(200,169,110,0.28)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: F.ui, fontSize: 12.5, fontWeight: 500, color: C.goldSoft,
                }}>{p.name.slice(0, 1).toUpperCase()}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: F.ui, fontSize: 13.5, fontWeight: 500, color: C.cream, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 11, color: C.faint, fontWeight: 300, marginTop: 1 }}>Sent {p.date}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                  <window.Chip color={window.TD.PASS_STATUS[p.status]}>{p.status}</window.Chip>
                  {p.status === 'Completed' && p.earned && (
                    <window.Stars amount={p.earned} prefix="+" size={10} mono />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Benefit card ─────────────────────────────────────────────────────────────
function BenefitCard({ b, accent }) {
  const C = window.TC, F = window.TF;
  return (
    <window.Card pad={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 8, flexShrink: 0,
          background: 'rgba(200,169,110,0.10)', border: `0.5px solid ${accent}3a`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <window.Icon name={b.icon} size={20} color={accent} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: F.ui, fontSize: 14.5, fontWeight: 500, color: C.cream }}>{b.title}</div>
          <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2, lineHeight: 1.4 }}>{b.desc}</div>
        </div>
      </div>
    </window.Card>
  );
}

// ── Tier detail screen ───────────────────────────────────────────────────────
function TierScreen() {
  const ctx = useCtxT(window.AppCtx);
  const C = window.TC, F = window.TF;
  const tierKey = ctx.tier;
  const tier = window.TD.TIERS[tierKey];
  const p = window.TD.tierProgress(tierKey);
  const nextKey = tierKey === 'silver' ? 'gold' : tierKey === 'gold' ? 'platinum' : null;

  return (
    <div style={{ padding: '18px 16px 30px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* header */}
      <div className="tiloo-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16, paddingTop: 6 }}>
        <TierMark tierKey={tierKey} size={92} />
        <div>
          <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.28em', color: C.faint, marginBottom: 8 }}>
            WYR PRESTIGE
          </div>
          <div style={{ fontFamily: F.serif, fontSize: 40, fontWeight: 600, color: C.cream, lineHeight: 1 }}>{tier.name}</div>
          <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, marginTop: 10, maxWidth: 280, lineHeight: 1.5 }}>
            {tier.tagline}
          </div>
        </div>
      </div>

      {/* benefits */}
      <div className="tiloo-in" style={{ animationDelay: '60ms' }}>
        <window.Section style={{ marginBottom: 12 }}>{tierKey === 'silver' ? 'Your benefits' : `${tier.name} benefits`}</window.Section>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {tier.benefits.map((b, i) => <BenefitCard key={i} b={b} accent={tier.solid} />)}
        </div>
        {tier.inherits && (
          <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.faint, fontWeight: 300, marginTop: 12, textAlign: 'center' }}>
            Plus everything in {tier.inherits}.
          </div>
        )}
      </div>

      {/* guest passes */}
      {tier.passes > 0 ? (
        <div className="tiloo-in" style={{ animationDelay: '120ms' }}>
          <window.Section style={{ marginBottom: 12 }}>Guest passes</window.Section>
          <GuestPassModule showList />
        </div>
      ) : (
        <div className="tiloo-in" style={{ animationDelay: '120ms' }}>
          <window.Card pad={16} style={{ background: 'rgba(200,169,110,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <window.Icon name="tag" size={20} color={C.faint} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 500, color: C.cream }}>Guest passes unlock at Gold</div>
                <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2 }}>Reach Gold to start gifting WYR Detail services.</div>
              </div>
            </div>
          </window.Card>
        </div>
      )}

      {/* progress to next */}
      {p ? (
        <div className="tiloo-in" style={{ animationDelay: '180ms' }}>
          <window.Section style={{ marginBottom: 12 }}>Progress to {p.next}</window.Section>
          <window.Card pad={16}>
            <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, marginBottom: 16, lineHeight: 1.5 }}>
              {window.TD.TIER_THRESH[nextKey].mode === 'and'
                ? <>Reach {p.next} at <span style={{ color: C.cream }}>{window.TD.TIER_THRESH[nextKey].months} months</span> active <span style={{ color: C.cream }}>and</span> <span style={{ color: C.cream }}>{window.TD.TIER_THRESH[nextKey].services} services</span> logged.</>
                : <>Reach {p.next} at <span style={{ color: C.cream }}>{window.TD.TIER_THRESH[nextKey].months} months</span> active, <span style={{ color: C.cream }}>or</span> <span style={{ color: C.cream }}>{window.TD.TIER_THRESH[nextKey].services} services</span> logged.</>}
            </div>
            {p.both.map((m, i) => (
              <div key={m.label} style={{ marginTop: i === 0 ? 0 : 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 7 }}>
                  <span style={{ fontFamily: F.ui, fontSize: 13, color: C.cream, fontWeight: 400, textTransform: 'capitalize' }}>
                    {m.label === 'months' ? 'Months active' : 'Services logged'}
                  </span>
                  <span style={{ fontFamily: F.mono, fontSize: 13, color: m.ratio >= 1 ? '#5FC79B' : C.goldSoft }}>
                    {Math.min(m.count, m.target)} / {m.target}{m.ratio >= 1 ? ' ✓' : ''}
                  </span>
                </div>
                <window.ProgressBar value={m.ratio} fill={m.ratio >= 1 ? '#5FC79B' : window.TD.TIERS[nextKey].glow} height={3} />
              </div>
            ))}
          </window.Card>
        </div>
      ) : (
        <div className="tiloo-in" style={{ animationDelay: '180ms' }}>
          <window.Card pad={18} style={{ textAlign: 'center', background: 'rgba(207,207,218,0.05)' }}>
            <div style={{ fontFamily: F.serif, fontSize: 19, color: C.cream, fontWeight: 500 }}>You’ve reached the top.</div>
            <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, marginTop: 6, lineHeight: 1.5 }}>
              Platinum is the highest tier TILOO offers. Thank you for treating us like we treat your car.
            </div>
          </window.Card>
        </div>
      )}
    </div>
  );
}

// ── Tier unlock celebration — full-screen, separate from the Stars overlay ───
function TierCelebration({ tierKey, onShare, onDismiss }) {
  const C = window.TC, F = window.TF;
  const tier = window.TD.TIERS[tierKey];
  const isPlat = tierKey === 'platinum';
  const benefits = tier.benefits;
  const stepMs = isPlat ? 600 : 400;
  const startDelay = isPlat ? 1100 : 700;
  const [stage, setStage] = useStateT(0);   // 0: mark+title · 1..n: benefits · n+1: pass+CTA

  useEffT(() => {
    const timers = [];
    benefits.forEach((_, i) => timers.push(setTimeout(() => setStage(i + 1), startDelay + i * stepMs)));
    timers.push(setTimeout(() => setStage(benefits.length + 1), startDelay + benefits.length * stepMs + (isPlat ? 700 : 480)));
    return () => timers.forEach(clearTimeout);
  }, []);

  const bg = isPlat
    ? 'radial-gradient(135% 105% at 50% 16%, #2C2C33 0%, #18181B 46%, #0B0B0D 100%)'
    : 'radial-gradient(135% 105% at 50% 14%, #DCBE7E 0%, #92703D 44%, #281E10 100%)';
  const titleColor = isPlat ? '#ECECF2' : '#F6E7C4';
  const eyebrowColor = isPlat ? 'rgba(207,207,218,0.7)' : 'rgba(246,231,196,0.72)';
  const benefitInk = isPlat ? '#E8E8EE' : '#F4E7C8';
  const benefitSub = isPlat ? 'rgba(232,232,238,0.55)' : 'rgba(244,231,200,0.62)';
  const chipBorder = isPlat ? 'rgba(207,207,218,0.4)' : 'rgba(246,231,196,0.45)';
  const finalShown = stage >= benefits.length + 1;

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 240, background: bg,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '0 30px', overflowY: 'auto', animation: 'tilooFade 360ms ease',
    }} className="tiloo-scroll">
      <div style={{ flex: '0 0 auto', height: isPlat ? 78 : 64 }} />

      {/* mark */}
      <div className="tiloo-ring" style={{ animationDuration: isPlat ? '720ms' : '520ms' }}>
        <TierMark tierKey={tierKey} size={isPlat ? 104 : 100} />
      </div>

      {/* title */}
      <div className="tiloo-pop" style={{ textAlign: 'center', marginTop: isPlat ? 32 : 26, animationDelay: isPlat ? '220ms' : '120ms' }}>
        <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: isPlat ? '0.4em' : '0.32em', color: eyebrowColor, marginBottom: 14 }}>
          {isPlat ? 'THE HIGHEST HONOR' : 'A NEW TIER'}
        </div>
        <div style={{ fontFamily: F.serif, fontSize: isPlat ? 38 : 40, fontWeight: isPlat ? 500 : 600, color: titleColor, lineHeight: 1.05, letterSpacing: isPlat ? '0.01em' : 0 }}>
          You’ve reached<br />{tier.name}
        </div>
      </div>

      {/* new benefits, revealed one at a time */}
      <div style={{ width: '100%', maxWidth: 320, marginTop: isPlat ? 40 : 34, display: 'flex', flexDirection: 'column', gap: isPlat ? 16 : 13 }}>
        {benefits.map((b, i) => {
          const shown = stage >= i + 1;
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              opacity: shown ? 1 : 0,
              transform: shown ? 'none' : 'translateY(10px)',
              transition: `opacity ${isPlat ? 620 : 440}ms ease, transform ${isPlat ? 620 : 440}ms cubic-bezier(.2,.7,.2,1)`,
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
                border: `1px solid ${chipBorder}`,
                background: isPlat ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <window.Icon name={b.icon} size={19} color={benefitInk} />
              </div>
              <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                <div style={{ fontFamily: F.ui, fontSize: 14.5, fontWeight: 500, color: benefitInk }}>{b.title}</div>
                <div style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 300, color: benefitSub, marginTop: 1, lineHeight: 1.35 }}>{b.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* first guest pass credited + share prompt */}
      <div style={{
        width: '100%', maxWidth: 320, marginTop: isPlat ? 36 : 30,
        opacity: finalShown ? 1 : 0, transform: finalShown ? 'none' : 'translateY(12px)',
        transition: 'opacity 600ms ease, transform 600ms cubic-bezier(.2,.7,.2,1)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
        paddingBottom: 40,
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          border: `1px solid ${chipBorder}`, borderRadius: 20, padding: '7px 15px',
        }}>
          <window.Icon name="tag" size={15} color={benefitInk} />
          <span style={{ fontFamily: F.ui, fontSize: 12.5, fontWeight: 400, color: benefitInk, letterSpacing: '0.02em' }}>
            Your first guest pass is credited
          </span>
        </div>
        <button onClick={onShare} className="tiloo-tap" style={{
          width: '100%', background: isPlat ? '#ECECF2' : '#F6E7C4', color: isPlat ? '#1A1A1E' : '#3A2C10',
          border: 'none', borderRadius: 8, padding: '14px 20px', cursor: 'pointer',
          fontFamily: F.ui, fontSize: 15, fontWeight: 600, letterSpacing: '0.01em',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          Share your first pass <window.Icon name="arrow" size={16} color={isPlat ? '#1A1A1E' : '#3A2C10'} />
        </button>
        <button onClick={onDismiss} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0',
          fontFamily: F.ui, fontSize: 13.5, fontWeight: 400, color: isPlat ? 'rgba(232,232,238,0.6)' : 'rgba(244,231,200,0.65)',
        }}>
          Maybe later
        </button>
      </div>
    </div>
  );
}

// ── Tier name treatment (gradient text for Platinum) ─────────────────────────
function tierNameStyle(tierKey) {
  const tier = window.TD.TIERS[tierKey];
  if (tierKey === 'platinum') {
    return { background: tier.grad, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' };
  }
  return { color: tier.solid };
}

// ── UPDATE 2A — "WYR Detail Prestige" card for the member profile ────────────
function WyrPrestigeProfileCard() {
  const ctx = useCtxT(window.AppCtx);
  const C = window.TC, F = window.TF;
  const tierKey = ctx.tier;
  const tier = window.TD.TIERS[tierKey];
  const p = window.TD.tierProgress(tierKey);
  const isPlat = tierKey === 'platinum';
  return (
    <window.Card pad={0} onClick={() => ctx.nav('tier')} style={{ borderLeft: `2px solid ${tier.solid}`, overflow: 'hidden' }}>
      <div style={{ padding: '15px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <TierMark tierKey={tierKey} size={40} glow={false} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: F.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', color: C.faint, textTransform: 'uppercase' }}>
              WYR Detail Prestige
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 16, fontWeight: 600, marginTop: 3, lineHeight: 1, ...tierNameStyle(tierKey) }}>
              {tier.name}
            </div>
          </div>
          <window.Icon name="chevron" size={15} color={C.faint} />
        </div>

        {isPlat ? (
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300, marginTop: 13 }}>
            {tier.stats.services} services · {tier.stats.months} months as a WYR client
          </div>
        ) : p && (
          <div style={{ marginTop: 14 }}>
            <window.ProgressBar value={p.count / p.target} fill={tier.solid} height={3} track="rgba(255,255,255,0.08)" />
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300, marginTop: 8 }}>
              {p.count} of {p.target} {p.metric} toward {p.next}
            </div>
          </div>
        )}
      </div>
    </window.Card>
  );
}

// ── UPDATE 2C — "WYR Prestige" tab inside the Stars redemption catalog ───────
function PrestigeTab() {
  const ctx = useCtxT(window.AppCtx);
  const C = window.TC, F = window.TF;
  const tierKey = ctx.tier;
  const tier = window.TD.TIERS[tierKey];
  const p = window.TD.tierProgress(tierKey);
  const [redeemed, setRedeemed] = useStateT(0);
  useEffT(() => { setRedeemed(0); }, [tierKey]);

  const compTotal = tier.comp ? tier.comp.perYear : 0;
  const compAvail = Math.max(0, compTotal - ((tier.comp ? tier.comp.used : 0) + redeemed));
  const redeem = () => {
    if (compAvail <= 0) return;
    setRedeemed(r => r + 1);
    ctx.info('Complimentary service redeemed — WYR Detail will reach out to schedule.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* tier marker line */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <TierMark tierKey={tierKey} size={44} glow={false} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: F.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', color: C.faint, textTransform: 'uppercase' }}>WYR Detail Prestige</div>
          <div style={{ fontFamily: F.serif, fontSize: 24, fontWeight: 600, lineHeight: 1, marginTop: 4, ...tierNameStyle(tierKey) }}>{tier.name}</div>
        </div>
        <button className="tiloo-tap" onClick={() => ctx.nav('tier')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: 2, fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>
          Details <window.Icon name="chevron" size={13} color={C.faint} />
        </button>
      </div>

      {/* Complimentary services — Gold & Platinum */}
      {tier.comp ? (
        <window.Card pad={16}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 12 }}>
            <window.Icon name="sparkle" size={16} color={C.gold} />
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.16em', color: C.gold }}>COMPLIMENTARY SERVICES</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 7 }}>
            <span style={{ fontFamily: F.serif, fontSize: 42, fontWeight: 600, color: C.gold, lineHeight: 0.82 }}>{compAvail}</span>
            <span style={{ fontFamily: F.ui, fontSize: 14, color: C.sub, fontWeight: 300, paddingBottom: 5 }}>
              of {compTotal} {tier.comp.cadence === 'quarterly' ? 'this year · quarterly' : 'this year'}
            </span>
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.faint, fontWeight: 300, marginTop: 8, lineHeight: 1.45 }}>
            Redeem a complimentary <span style={{ color: C.sub }}>Interior Only</span> or <span style={{ color: C.sub }}>Exterior Only</span> WYR Detail service.
          </div>
          <window.Btn kind="accent" full onClick={redeem} style={{ marginTop: 14, opacity: compAvail > 0 ? 1 : 0.4, cursor: compAvail > 0 ? 'pointer' : 'default' }}>
            {compAvail > 0 ? 'Redeem a service' : 'All redeemed this year'}
          </window.Btn>
        </window.Card>
      ) : (
        <window.Card pad={16} style={{ background: 'rgba(200,169,110,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <window.Icon name="sparkle" size={20} color={C.faint} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 500, color: C.cream }}>Complimentary services unlock at Gold</div>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2 }}>Gold earns 2 a year · Platinum earns 4, quarterly.</div>
            </div>
          </div>
        </window.Card>
      )}

      {/* Guest passes */}
      {tier.passes > 0
        ? <GuestPassModule showList />
        : (
          <window.Card pad={16} style={{ background: 'rgba(200,169,110,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <window.Icon name="tag" size={20} color={C.faint} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 500, color: C.cream }}>Guest passes unlock at Gold</div>
                <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2 }}>Reach Gold to start gifting WYR Detail services.</div>
              </div>
            </div>
          </window.Card>
        )}

      {/* Tier progress */}
      {p ? (
        <window.Card pad={16}>
          <div style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.16em', color: C.faint, marginBottom: 12 }}>
            PROGRESS TO {p.next.toUpperCase()}
          </div>
          {p.both.map((m, i) => (
            <div key={m.label} style={{ marginTop: i === 0 ? 0 : 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 7 }}>
                <span style={{ fontFamily: F.ui, fontSize: 13, color: C.cream, fontWeight: 400 }}>
                  {m.label === 'months' ? 'Months as a client' : 'WYR Detail services'}
                </span>
                <span style={{ fontFamily: F.mono, fontSize: 13, color: m.ratio >= 1 ? '#5FC79B' : C.goldSoft }}>
                  {Math.min(m.count, m.target)} / {m.target}{m.ratio >= 1 ? ' ✓' : ''}
                </span>
              </div>
              <window.ProgressBar value={m.ratio} fill={m.ratio >= 1 ? '#5FC79B' : window.TD.TIERS[p.next.toLowerCase()].glow} height={3} />
            </div>
          ))}
        </window.Card>
      ) : (
        <window.Card pad={18} style={{ textAlign: 'center', background: 'rgba(207,207,218,0.05)' }}>
          <div style={{ fontFamily: F.serif, fontSize: 18, color: C.cream, fontWeight: 500 }}>You’ve reached the top.</div>
          <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 6, lineHeight: 1.5 }}>
            Platinum is the highest WYR Prestige tier.
          </div>
        </window.Card>
      )}
    </div>
  );
}

Object.assign(window, {
  TierMark, TierBadge, PrestigeBadgePill, TierProgress, GuestPassModule, ShareSheet,
  TierScreen, TierCelebration, WyrPrestigeProfileCard, PrestigeTab,
});
