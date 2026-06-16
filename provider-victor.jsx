// provider-victor.jsx — VICTOR: the provider-side business-intelligence agent,
// plus the multi-shop switcher bottom sheet. Consumes window.PCtx.
// Victor = #378ADD (the provider counterpart to Raymond). Inbox of intelligence cards.

const { useContext: useVC, useState: useVS } = React;

// ─── Victor category chip — 10px Jost 500 caps, 12% bg, 25% border ──
function VChip({ cat }) {
  const F = window.TF;
  const c = window.PD_VCAT[cat] || window.PD_VCAT.member;
  return (
    <span style={{
      fontFamily: F.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.12em',
      textTransform: 'uppercase', padding: '4px 8px', borderRadius: 4,
      background: `${c.color}1f`, color: c.color, border: `0.5px solid ${c.color}40`,
      whiteSpace: 'nowrap', lineHeight: 1,
    }}>{c.label}</span>
  );
}

// ─── A single Victor intelligence card ──────────────────────
function VictorCard({ card, onDismiss }) {
  const ctx = useVC(window.PCtx);
  const C = window.TC, F = window.TF;
  const cat = window.PD_VCAT[card.category] || window.PD_VCAT.member;

  const onCta = () => {
    const a = card.cta && card.cta.action;
    if (a === 'visits') ctx.nav('visits');
    else if (a === 'profile') ctx.nav('profile');
    else if (a === 'performance') ctx.nav('performance');
    else if (a === 'toast') ctx.toast(card.cta.toast || 'Done');
  };

  return (
    <div style={{
      background: card.pinned ? C.cardHi : C.card, borderRadius: 8,
      border: `0.5px solid ${card.pinned ? `${cat.color}44` : C.line}`,
      borderLeft: `2px solid ${cat.color}`,
      padding: 18, position: 'relative',
      boxShadow: card.pinned ? `0 10px 30px rgba(0,0,0,0.25)` : 'none',
    }}>
      {/* pinned / time-sensitive marker row */}
      {(card.pinned || card.urgent) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: cat.color, boxShadow: `0 0 0 3px ${cat.color}26` }} />
          <span style={{ fontFamily: F.ui, fontSize: 9.5, fontWeight: 600, letterSpacing: '0.16em', color: cat.color, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            {card.urgent ? 'Time-sensitive' : card.shift ? 'Active shift · live' : 'Pinned · live'}
          </span>
        </div>
      )}

      {/* top row: chip + dismiss */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <VChip cat={card.category} />
        {card.dismissible ? (
          <button className="tiloo-tap" onClick={() => onDismiss(card.id)} title="Dismiss" style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 2, lineHeight: 0, marginTop: -2, marginRight: -2,
          }}>
            <svg viewBox="0 0 24 24" width={16} height={16} style={{ display: 'block' }}>
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="rgba(200,169,110,0.5)" strokeWidth={1.6} strokeLinecap="round" />
            </svg>
          </button>
        ) : <span style={{ width: 16 }} />}
      </div>

      {/* headline */}
      <div style={{ fontFamily: F.ui, fontSize: 15, fontWeight: 500, color: C.cream, lineHeight: 1.4, marginTop: 11, textWrap: 'pretty' }}>
        {card.headline}
      </div>

      {/* body */}
      <div style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 300, color: C.sub, lineHeight: 1.55, marginTop: 8, textWrap: 'pretty' }}>
        {card.body}
      </div>

      {/* CTA */}
      {card.actionable && card.cta && (
        <button className="tiloo-tap" onClick={onCta} style={{
          width: '100%', height: 36, marginTop: 16, borderRadius: 8, cursor: 'pointer',
          background: C.forest, color: C.cream, border: `0.5px solid ${C.forestHi}`,
          fontFamily: F.ui, fontSize: 12, fontWeight: 500, letterSpacing: '0.03em',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{card.cta.label}</button>
      )}

      {/* timestamp */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: card.actionable && card.cta ? 10 : 12 }}>
        <span style={{ fontFamily: F.mono, fontSize: 11, color: C.faint }}>{card.time}</span>
      </div>
    </div>
  );
}

// ─── Victor screen — the inbox feed ─────────────────────────
function PVictor() {
  const ctx = useVC(window.PCtx);
  const C = window.TC, F = window.TF;
  const P = window.PD;
  const blue = '#378ADD';
  // dismissed ids tracked per shop, reset when shop changes
  const [dismissed, setDismissed] = useVS({});
  const shopDismissed = dismissed[P.id] || {};
  const dismiss = (id) => setDismissed(d => ({ ...d, [P.id]: { ...(d[P.id] || {}), [id]: true } }));

  const cards = P.VICTOR.filter(c => !shopDismissed[c.id]);
  const pinned = cards.filter(c => c.pinned);
  const rest = cards.filter(c => !c.pinned);
  const actionableCount = rest.filter(c => c.actionable).length + pinned.filter(c => c.actionable).length;

  return (
    <div>
      {/* Victor header — Jost 600 18px, double-O mark to the left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
        <div style={{ flexShrink: 0, lineHeight: 0 }}>
          <window.InterlockOO s={36} ring={blue} sw={5.5} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: F.ui, fontSize: 18, fontWeight: 600, color: C.cream, letterSpacing: '0.02em' }}>VICTOR</div>
          <div style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 300, color: C.faint, marginTop: 1 }}>Business intelligence</div>
        </div>
        {actionableCount > 0 && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 11px', borderRadius: 20, background: `${blue}1f`, border: `0.5px solid ${blue}40` }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: blue }} />
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, color: blue, whiteSpace: 'nowrap' }}>{actionableCount} need{actionableCount === 1 ? 's' : ''} action</span>
          </div>
        )}
      </div>

      <div style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 300, color: C.sub, lineHeight: 1.5, marginBottom: 24, maxWidth: 620 }}>
        {P.SHOP.is24h
          ? 'Rolling shift intelligence for Big A Towing. Most urgent pinned at top — the feed updates every six hours with the current shift status.'
          : `Your morning intelligence for ${P.SHOP.name}. Most urgent pinned at top. I only surface what moves your business.`}
      </div>

      {/* feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {pinned.map(c => <VictorCard key={c.id} card={c} onDismiss={dismiss} />)}
        {rest.map(c => <VictorCard key={c.id} card={c} onDismiss={dismiss} />)}
        {cards.length === 0 && (
          <div style={{ padding: '60px 0', textAlign: 'center', fontFamily: F.ui, fontSize: 13, color: C.faint, fontWeight: 300 }}>
            You’re all caught up. Victor will surface the next thing that matters.
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Shop switcher bottom sheet ─────────────────────────────
function ShopTierBadge({ tierNum }) {
  const C = window.TC, F = window.TF;
  const col = tierNum >= 2 ? C.gold : C.blue;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 9px', borderRadius: 4,
      border: `1px solid ${col}`, background: `${col}14`,
    }}>
      <window.Icon name="shield" size={11} color={col} />
      <span style={{ fontFamily: F.ui, fontSize: 9.5, fontWeight: 500, letterSpacing: '0.08em', color: col, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>Tier {tierNum}</span>
    </span>
  );
}

function PShopSwitcher({ open, onClose }) {
  const ctx = useVC(window.PCtx);
  const C = window.TC, F = window.TF;
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 50, display: 'flex', flexDirection: 'column',
      justifyContent: 'flex-end', background: 'rgba(0,0,0,0.5)',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#1C1A19', borderTop: `0.5px solid ${C.lineHi}`,
        borderTopLeftRadius: 18, borderTopRightRadius: 18, padding: '14px 20px 26px',
        boxShadow: '0 -24px 60px rgba(0,0,0,0.5)',
      }}>
        <div style={{ width: 38, height: 4, borderRadius: 2, background: C.lineHi, margin: '0 auto 18px' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <div style={{ fontFamily: F.ui, fontSize: 16, fontWeight: 600, color: C.cream }}>Switch shop</div>
            <div style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 300, color: C.faint, marginTop: 1 }}>{window.PD_SHOP_LIST.length} founding partner locations</div>
          </div>
          <button className="tiloo-tap" onClick={onClose} style={{ width: 32, height: 32, borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: `0.5px solid ${C.line}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 24 24" width={16} height={16}><path d="M6 6l12 12M18 6L6 18" fill="none" stroke={C.sub} strokeWidth={1.6} strokeLinecap="round" /></svg>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {window.PD_SHOP_LIST.map(s => {
            const active = ctx.shopId === s.id;
            return (
              <button key={s.id} className="tiloo-tap" onClick={() => ctx.setShop(s.id)} style={{
                display: 'flex', alignItems: 'center', gap: 14, width: '100%', textAlign: 'left', cursor: 'pointer',
                background: active ? 'rgba(200,169,110,0.08)' : 'rgba(255,255,255,0.03)',
                border: `0.5px solid ${active ? 'rgba(200,169,110,0.3)' : C.line}`,
                borderLeft: active ? `2px solid ${C.gold}` : `0.5px solid ${C.line}`,
                borderRadius: 10, padding: '15px 16px',
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 4 }}>
                    <span style={{ fontFamily: F.ui, fontSize: 14.5, fontWeight: 500, color: C.cream, whiteSpace: 'nowrap' }}>{s.name}</span>
                    {active && <span style={{ fontFamily: F.ui, fontSize: 9.5, fontWeight: 500, letterSpacing: '0.1em', color: C.gold, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>· Current</span>}
                  </div>
                  <div style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 300, color: C.faint, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.area} · {s.specialty}</div>
                </div>
                <ShopTierBadge tierNum={s.tierNum} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PVictor, PShopSwitcher, VictorCard, ShopTierBadge });
