// screens-wyr.jsx — WYR Detail (TILOO-native) booking flow.
// One route ('wyr') with an internal step machine so booking state persists:
//   list → vehicle → confirm → booked → (home rating prompt via AppCtx)
const { useContext: useCtxW, useState: useStW } = React;

function fmtW(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ─── shared bits ────────────────────────────────────────────
function WyrSegmented({ value, onChange, options }) {
  const C = window.TC, F = window.TF;
  return (
    <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', border: `0.5px solid ${C.line}`, borderRadius: 7, padding: 3 }}>
      {options.map(o => {
        const on = value === o.v;
        return (
          <button key={o.v} className="tiloo-tap" onClick={() => onChange(o.v)} style={{
            flex: 1, border: 'none', cursor: 'pointer', borderRadius: 5, padding: '8px 6px',
            background: on ? C.gold : 'transparent', color: on ? C.charcoal : C.sub,
            fontFamily: F.ui, fontSize: 12.5, fontWeight: on ? 600 : 400, letterSpacing: '0.01em',
            transition: 'background 160ms ease, color 160ms ease', whiteSpace: 'nowrap',
          }}>{o.l}</button>
        );
      })}
    </div>
  );
}

function BonusPill({ text }) {
  const C = window.TC, F = window.TF;
  return (
    <span style={{
      fontFamily: F.ui, fontSize: 10.5, fontWeight: 600, letterSpacing: '0.04em',
      color: C.gold, background: 'rgba(200,169,110,0.12)', border: '0.5px solid rgba(200,169,110,0.35)',
      borderRadius: 4, padding: '3px 8px', display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap',
    }}>{text}</span>
  );
}

// ─── member benefits banner ─────────────────────────────────
function WyrBanner() {
  const C = window.TC, F = window.TF;
  const w = window.TD.WYR;
  return (
    <div style={{ background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 8, padding: '15px 16px 16px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 13 }}>
        <window.InterlockOO s={40} ring={C.goldSoft} sw={6} />
        <span style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 500, letterSpacing: '0.12em', color: C.goldSoft, textTransform: 'uppercase' }}>
          TILOO Member Benefits
        </span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
        {w.benefits.map((b, i) => (
          <span key={i} style={{
            background: 'rgba(200,169,110,0.13)', border: '0.5px solid rgba(200,169,110,0.32)',
            borderRadius: 6, padding: '7px 11px', whiteSpace: 'nowrap',
            fontFamily: F.ui, fontSize: 12.5, fontWeight: 500, color: C.cream,
            display: 'inline-flex', alignItems: 'center', gap: 7,
          }}>
            {b.label}
            {b.sub && <span style={{ fontFamily: F.mono, fontSize: 11, fontWeight: 400, color: C.goldSoft }}>· {b.sub}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── service catalog cards — three tier treatments ──────────
function WyrServiceCard({ s, onSelect }) {
  const ctx = useCtxW(window.AppCtx);
  const C = window.TC, F = window.TF;
  const w = window.TD.WYR;
  const bonusActive = w.bonusDaysLeft > 0;
  const hasStars = ctx.stars >= (s.stars || Infinity);

  // Tier 3 — fixed-benefit treatment (no percentage, range informational)
  if (s.tier === 3) {
    return (
      <window.Card pad={0} onClick={() => onSelect(s)}>
        <div style={{ padding: '15px 16px' }}>
          <div style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 500, color: C.cream, marginBottom: 4 }}>{s.name}</div>
          <div style={{ fontFamily: F.mono, fontSize: 13, color: C.faint, marginBottom: 12 }}>
            {fmtW(s.rangeLow).replace('.00', '')}–{fmtW(s.rangeHigh).replace('.00', '')}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, color: '#7FD3AC', background: 'rgba(95,199,155,0.12)', border: '0.5px solid rgba(95,199,155,0.35)', borderRadius: 4, padding: '4px 9px' }}>
              ${s.benefit} off your service
            </span>
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, color: C.gold, background: 'rgba(200,169,110,0.12)', border: '0.5px solid rgba(200,169,110,0.35)', borderRadius: 4, padding: '4px 9px' }}>
              Priority scheduling included
            </span>
          </div>
        </div>
        <window.Divider />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 16px' }}>
          <span style={{ fontFamily: F.ui, fontSize: 13, color: C.gold, fontWeight: 500 }}>Select</span>
          <window.Icon name="arrow" size={16} color={C.gold} />
        </div>
      </window.Card>
    );
  }

  // Tier 1 & 2 — struck retail + member price; Tier 1 also gets the signing bonus
  const memberPrice = s.retail * (1 - s.memberPct);
  const bonusPrice = s.retail * 0.5;
  const showBonus = s.tier === 1 && bonusActive && s.bonusEligible;
  return (
    <window.Card pad={0} onClick={() => onSelect(s)}>
      <div style={{ padding: '15px 16px' }}>
        <div style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 500, color: C.cream, marginBottom: 8 }}>{s.name}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 9, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: F.mono, fontSize: 13, color: C.faint, textDecoration: 'line-through' }}>{fmtW(s.retail)}</span>
          <span style={{ fontFamily: F.mono, fontSize: 18, color: C.gold, fontWeight: 500 }}>{fmtW(showBonus ? bonusPrice : memberPrice)}</span>
          {showBonus && (
            <span style={{ fontFamily: F.ui, fontSize: 12, color: '#7FD3AC', fontWeight: 400 }}>signing bonus</span>
          )}
        </div>
        {showBonus && (
          <div style={{ marginTop: 10 }}>
            <BonusPill text={`50% signing bonus · ${w.bonusDaysLeft} days remaining`} />
          </div>
        )}
        {hasStars && (
          <div style={{ fontFamily: F.ui, fontSize: 12, color: 'rgba(200,169,110,0.6)', fontWeight: 300, marginTop: 10 }}>
            Or use <span style={{ fontFamily: F.mono }}>{s.stars} ★</span>
          </div>
        )}
      </div>
      <window.Divider />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 16px' }}>
        <span style={{ fontFamily: F.ui, fontSize: 13, color: C.gold, fontWeight: 500 }}>Select</span>
        <window.Icon name="arrow" size={16} color={C.gold} />
      </div>
    </window.Card>
  );
}

// ─── SCREEN 1 + 2 — listing + service selection ─────────────
function WyrListing({ onSelect }) {
  const C = window.TC, F = window.TF;
  const w = window.TD.WYR;
  return (
    <div style={{ padding: '16px 16px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <WyrBanner />

      {/* shop info */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <window.Icon name="shield" size={15} color={C.gold} />
          <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.06em', color: C.gold }}>TILOO NATIVE</span>
        </div>
        <div style={{ fontFamily: F.serif, fontSize: 26, color: C.cream, fontWeight: 500, lineHeight: 1.05, marginTop: 4 }}>{w.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 7, flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <window.Icon name="star" size={14} color={C.gold} fill />
            <span style={{ fontFamily: F.mono, fontSize: 13.5, color: C.cream }}>{w.rating}</span>
            <span style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>({w.reviews})</span>
          </span>
          <span style={{ width: 0.5, height: 13, background: C.line }} />
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <window.Icon name="location" size={13} color={C.faint} />
            <span style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300 }}>{w.area} · {w.cert}</span>
          </span>
        </div>
      </div>

      {/* tiered catalog */}
      {w.sections.map(sec => (
        <div key={sec.tier} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <window.Section>{sec.label}</window.Section>
            <span style={{ fontFamily: F.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.1em', color: C.faint, border: `0.5px solid ${C.line}`, borderRadius: 3, padding: '2px 6px' }}>TIER {sec.tier}</span>
          </div>
          {sec.services.map(s => <WyrServiceCard key={s.id} s={s} onSelect={onSelect} />)}
        </div>
      ))}

      {/* Phase 2 tease */}
      <div style={{ marginTop: 2 }}>
        <window.Section style={{ marginBottom: 11 }}>Coming Phase 2</window.Section>
        <window.LockedCard id="p2_deals" title="Partner Deals" desc="Tire service, car wash, EV charging — exclusive member pricing at TILOO partners across Atlanta." />
      </div>
    </div>
  );
}

// ─── SCREEN 3 — vehicle + date selection ────────────────────
function WyrVehicleStep({ service, vehicles, setVehicles, date, setDate, timeWin, setTimeWin, notes, setNotes, onContinue }) {
  const C = window.TC, F = window.TF;
  const [adding, setAdding] = useStW(false);
  const [form, setForm] = useStW({ year: '', make: '', model: '' });
  const groupUnlocked = vehicles.length >= 4;

  const addVehicle = () => {
    if (!form.year || !form.make || !form.model) return;
    setVehicles(v => [...v, { id: 'g' + Date.now(), label: `${form.year} ${form.make} ${form.model}`, guest: true }]);
    setForm({ year: '', make: '', model: '' });
    setAdding(false);
  };
  const inputStyle = {
    flex: 1, minWidth: 0, background: 'rgba(255,255,255,0.04)', border: `0.5px solid ${C.lineHi}`,
    borderRadius: 6, padding: '10px 11px', color: C.cream, fontFamily: F.ui, fontSize: 13.5, outline: 'none',
  };

  return (
    <div style={{ padding: '16px 16px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* selected service recap */}
      <div style={{ background: 'rgba(255,255,255,0.03)', border: `0.5px solid ${C.line}`, borderRadius: 7, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <window.Icon name="sparkle" size={16} color={C.goldSoft} />
        <span style={{ flex: 1, fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400 }}>{service.name}</span>
        <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.08em', color: C.faint }}>TIER {service.tier}</span>
      </div>

      {/* vehicles */}
      <div>
        <window.Section style={{ marginBottom: 12 }}>Vehicle</window.Section>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {vehicles.map((v, i) => (
            <window.Card key={v.id} pad={0} accent={i === 0 ? C.gold : undefined}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 15px' }}>
                <window.Icon name="car" size={20} color={i === 0 ? C.gold : C.sub} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: F.ui, fontSize: 14, color: C.cream, fontWeight: 500 }}>{v.label}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 1 }}>
                    {v.guest ? 'Guest vehicle' : 'Your primary · VIN on file'}
                  </div>
                </div>
                {i === 0
                  ? <window.Chip color={C.gold}>Primary</window.Chip>
                  : <button className="tiloo-tap" onClick={() => setVehicles(vs => vs.filter(x => x.id !== v.id))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.faint, fontFamily: F.ui, fontSize: 12, padding: 4 }}>Remove</button>}
              </div>
            </window.Card>
          ))}
        </div>

        {adding ? (
          <div style={{ marginTop: 10, background: 'rgba(255,255,255,0.03)', border: `0.5px solid ${C.lineHi}`, borderRadius: 7, padding: 13 }}>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300, marginBottom: 10 }}>Guest vehicle — no VIN required</div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <input value={form.year} onChange={e => setForm(f => ({ ...f, year: e.target.value }))} placeholder="Year" inputMode="numeric" style={{ ...inputStyle, flex: 0.7 }} />
              <input value={form.make} onChange={e => setForm(f => ({ ...f, make: e.target.value }))} placeholder="Make" style={inputStyle} />
              <input value={form.model} onChange={e => setForm(f => ({ ...f, model: e.target.value }))} placeholder="Model" style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <window.Btn kind="accent" small onClick={addVehicle}>Add vehicle</window.Btn>
              <window.Btn kind="ghost" small onClick={() => { setAdding(false); setForm({ year: '', make: '', model: '' }); }}>Cancel</window.Btn>
            </div>
          </div>
        ) : (
          <button className="tiloo-tap" onClick={() => setAdding(true)} style={{
            marginTop: 10, width: '100%', background: 'none', border: `0.5px dashed ${C.lineHi}`, borderRadius: 7,
            padding: '12px', cursor: 'pointer', color: C.gold, fontFamily: F.ui, fontSize: 13.5, fontWeight: 500,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <window.Icon name="plus" size={16} color={C.gold} /> Add another vehicle
          </button>
        )}

        {groupUnlocked && (
          <div style={{ marginTop: 12, background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 7, padding: '13px 14px', display: 'flex', gap: 10 }}>
            <window.InterlockOO s={34} ring={C.goldSoft} sw={6} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, color: C.goldSoft, marginBottom: 3 }}>{vehicles.length} vehicles added · Group booking unlocked</div>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, color: 'rgba(240,237,230,0.7)', fontWeight: 300, lineHeight: 1.45 }}>
                Signing bonus now applies to all services — including Interior Only and Exterior Only.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* date */}
      <div>
        <window.Section style={{ marginBottom: 12 }}>Date</window.Section>
        <div className="tiloo-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '0 -16px', padding: '0 16px' }}>
          {['Thu Jun 12', 'Fri Jun 13', 'Sat Jun 14', 'Mon Jun 16', 'Tue Jun 17'].map(d => {
            const on = date === d;
            return (
              <button key={d} className="tiloo-tap" onClick={() => setDate(d)} style={{
                flex: '0 0 auto', cursor: 'pointer', borderRadius: 8, padding: '11px 15px',
                background: on ? 'rgba(200,169,110,0.14)' : 'rgba(255,255,255,0.03)',
                border: `0.5px solid ${on ? C.gold : C.line}`, color: on ? C.gold : C.sub,
                fontFamily: F.ui, fontSize: 13, fontWeight: on ? 600 : 400, whiteSpace: 'nowrap',
              }}>{d}</button>
            );
          })}
        </div>
      </div>

      {/* time window */}
      <div>
        <window.Section style={{ marginBottom: 12 }}>Time window</window.Section>
        <WyrSegmented value={timeWin} onChange={setTimeWin} options={[{ v: 'morning', l: 'Morning' }, { v: 'afternoon', l: 'Afternoon' }, { v: 'flexible', l: 'Flexible' }]} />
      </div>

      {/* notes — prefilled with vehicle intelligence */}
      <div>
        <window.Section style={{ marginBottom: 12 }}>Notes for the detailer</window.Section>
        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} style={{
          width: '100%', background: 'rgba(255,255,255,0.04)', border: `0.5px solid ${C.lineHi}`, borderRadius: 7,
          padding: '11px 12px', color: C.cream, fontFamily: F.ui, fontSize: 13, lineHeight: 1.5, outline: 'none', resize: 'none',
        }} />
        <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300, marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
          <window.Icon name="sparkle" size={12} color={C.faint} /> Pre-filled from your vehicle intelligence
        </div>
      </div>

      <window.Btn kind="primary" full onClick={onContinue}>Continue to pricing</window.Btn>
    </div>
  );
}

// ─── SCREEN 4 — pricing confirmation (six states) ───────────
function WyrConfirmStep({ service, vehicles, benefitMode, setBenefitMode, starsApplied, setStarsApplied, onConfirm }) {
  const ctx = useCtxW(window.AppCtx);
  const C = window.TC, F = window.TF;
  const w = window.TD.WYR;
  const s = service;
  const bonusActive = w.bonusDaysLeft > 0;
  const groupUnlocked = vehicles.length >= 4;
  const bonusApplies = s.tier === 1 && bonusActive && (s.bonusEligible || groupUnlocked);
  const hasStars = ctx.stars >= (s.stars || Infinity);

  const Row = ({ label, value, color, strike, big }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: big ? '12px 0 0' : '7px 0' }}>
      <span style={{ fontFamily: F.ui, fontSize: big ? 15 : 13, color: big ? C.cream : C.sub, fontWeight: big ? 500 : 300 }}>{label}</span>
      <span style={{ fontFamily: F.mono, fontSize: big ? 22 : 14, color: color || C.cream, fontWeight: big ? 500 : 400, textDecoration: strike ? 'line-through' : 'none' }}>{value}</span>
    </div>
  );

  // earn badge — shared across all states
  const earnBadge = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginTop: 14 }}>
      <span style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>Stars to earn on completion</span>
      <span style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 600, color: C.gold, background: 'rgba(200,169,110,0.12)', border: '0.5px solid rgba(200,169,110,0.35)', borderRadius: 4, padding: '3px 9px', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <window.Icon name="star" size={11} color={C.gold} fill />{s.earn}
      </span>
    </div>
  );

  let finalTotal, body, starsUsed = 0;

  if (s.tier === 3) {
    // STATE F — fixed benefit, no percentage, no stars
    finalTotal = s.quote - s.benefit;
    body = (
      <window.Card>
        <Row label="Service quote" value={fmtW(s.quote)} />
        <Row label="Member benefit" value={'−' + fmtW(s.benefit)} color={C.gold} />
        <window.Divider style={{ margin: '4px 0' }} />
        <Row label="Total" value={fmtW(finalTotal)} big />
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: '#7FD3AC', fontStyle: 'italic', fontWeight: 300, marginTop: 14, lineHeight: 1.45 }}>
          Priority scheduling · your booking goes to the front of the queue.
        </div>
      </window.Card>
    );
  } else {
    const memberPrice = s.retail * (1 - s.memberPct);
    const memberDiscount = s.retail * s.memberPct;
    const bonusPrice = s.retail * 0.5;
    const pctLabel = Math.round(s.memberPct * 100) + '% member discount';

    if (bonusApplies && benefitMode === 'bonus') {
      // STATE A — signing bonus, no stars
      finalTotal = bonusPrice;
      body = (
        <window.Card style={{ textAlign: 'center' }}>
          <span style={{ display: 'inline-block', fontFamily: F.ui, fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', color: C.charcoal, background: C.gold, borderRadius: 5, padding: '6px 14px', whiteSpace: 'nowrap' }}>50% OFF</span>
          <div style={{ fontFamily: F.mono, fontSize: 15, color: C.faint, textDecoration: 'line-through', marginTop: 16 }}>{fmtW(s.retail)}</div>
          <div style={{ fontFamily: F.serif, fontSize: 46, color: C.gold, fontWeight: 600, lineHeight: 1, marginTop: 4 }}>{fmtW(bonusPrice)}</div>
          <div style={{ fontFamily: F.mono, fontSize: 12, color: C.goldSoft, marginTop: 12 }}>Signing bonus · expires in {w.bonusDaysLeft} days</div>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontStyle: 'italic', fontWeight: 300, marginTop: 8 }}>Stars are not available when using your signing bonus</div>
        </window.Card>
      );
    } else if (!starsApplied) {
      // STATE B / C — member discount, stars not yet applied
      finalTotal = memberPrice;
      body = (
        <window.Card style={{ textAlign: 'center' }}>
          <span style={{ display: 'inline-block', fontFamily: F.ui, fontSize: 11.5, fontWeight: 600, letterSpacing: '0.04em', color: '#7FD3AC', background: 'rgba(95,199,155,0.12)', border: '0.5px solid rgba(95,199,155,0.35)', borderRadius: 4, padding: '4px 10px' }}>{pctLabel}</span>
          <div style={{ fontFamily: F.mono, fontSize: 15, color: C.faint, textDecoration: 'line-through', marginTop: 16 }}>{fmtW(s.retail)}</div>
          <div style={{ fontFamily: F.serif, fontSize: 42, color: C.gold, fontWeight: 600, lineHeight: 1, marginTop: 4 }}>{fmtW(memberPrice)}</div>
          {hasStars && (
            <div style={{ marginTop: 18, paddingTop: 16, borderTop: `0.5px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 500 }}>Apply TILOO Stars</div>
                <div style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300, marginTop: 2 }}>
                  Balance <span style={{ fontFamily: F.mono, color: C.goldSoft }}>{ctx.stars} ★</span> · applies <span style={{ fontFamily: F.mono, color: C.goldSoft }}>{s.stars} ★</span>
                </div>
              </div>
              <button className="tiloo-tap" onClick={() => setStarsApplied(true)} role="switch" aria-checked="false" style={{
                width: 46, height: 27, borderRadius: 14, border: `0.5px solid ${C.lineHi}`, background: 'rgba(255,255,255,0.06)',
                cursor: 'pointer', position: 'relative', flexShrink: 0, transition: 'background 180ms ease',
              }}>
                <span style={{ position: 'absolute', top: 2.5, left: 2.5, width: 21, height: 21, borderRadius: '50%', background: C.sub, transition: 'transform 180ms ease' }} />
              </button>
            </div>
          )}
        </window.Card>
      );
    } else {
      // STATE D / E — member discount + stars applied (breakdown to $0)
      finalTotal = 0;
      starsUsed = s.stars;
      body = (
        <window.Card>
          <Row label="Retail" value={fmtW(s.retail)} strike color={C.faint} />
          <Row label={pctLabel} value={'−' + fmtW(memberDiscount)} color="#7FD3AC" />
          <Row label="Stars redemption" value={'−' + fmtW(memberPrice)} color={C.gold} />
          <window.Divider style={{ margin: '4px 0' }} />
          <Row label="Total" value={fmtW(0)} big />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, paddingTop: 14, borderTop: `0.5px solid ${C.line}` }}>
            <span style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300 }}>
              Stars balance after · <span style={{ fontFamily: F.mono, color: C.goldSoft }}>{ctx.stars - s.stars} ★</span>
            </span>
            <button className="tiloo-tap" onClick={() => setStarsApplied(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.faint, fontFamily: F.ui, fontSize: 12, fontWeight: 400, padding: 4 }}>Remove Stars</button>
          </div>
        </window.Card>
      );
    }
  }

  return (
    <div style={{ padding: '16px 16px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* service + vehicle recap */}
      <div>
        <div style={{ fontFamily: F.serif, fontSize: 22, color: C.cream, fontWeight: 500, lineHeight: 1.15 }}>{s.name}</div>
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 4 }}>
          {vehicles.length === 1 ? vehicles[0].label : `${vehicles.length} vehicles · group booking`}
        </div>
      </div>

      {/* benefit-mode switch (only when a signing bonus is on the table) */}
      {bonusApplies && (
        <WyrSegmented value={benefitMode} onChange={(v) => { setBenefitMode(v); setStarsApplied(false); }}
          options={[{ v: 'bonus', l: 'Signing bonus' }, { v: 'member', l: 'Member + Stars' }]} />
      )}

      {body}

      {/* WYR Prestige line — tier recognition on the pricing screen */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '2px 2px 0' }}>
        <span style={{ fontFamily: F.ui, fontSize: 12.5, color: C.faint, fontWeight: 300 }}>WYR Prestige</span>
        <window.PrestigeBadgePill onClick={() => ctx.nav('profile')} />
      </div>

      {earnBadge}

      <window.Btn kind="primary" full onClick={() => onConfirm(finalTotal, starsUsed)} style={{ marginTop: 4 }}>
        Confirm booking
      </window.Btn>
    </div>
  );
}

// ─── SCREEN 5 — booked, with completion (webhook) demo trigger ─
function WyrBookedStep({ service, vehicles, date, timeWin, total, onComplete }) {
  const C = window.TC, F = window.TF;
  const winLabel = { morning: 'Morning', afternoon: 'Afternoon', flexible: 'Flexible' }[timeWin];
  return (
    <div style={{ padding: '28px 16px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 64, height: 64, borderRadius: 32, background: 'rgba(95,199,155,0.12)', border: '0.5px solid rgba(95,199,155,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
          <window.Icon name="check" size={30} color="#5FC79B" />
        </div>
        <div style={{ fontFamily: F.serif, fontSize: 24, color: C.cream, fontWeight: 500 }}>Booking confirmed</div>
        <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, marginTop: 6, lineHeight: 1.45 }}>
          WYR Detail has your booking. You’ll get a reminder the morning of.
        </div>
      </div>

      <window.Card pad={0}>
        {[['Service', service.name], ['Vehicle', vehicles.length === 1 ? vehicles[0].label : `${vehicles.length} vehicles`], ['Date', date], ['Window', winLabel], ['Total', total === 0 ? 'Covered by Stars' : fmtW(total)]].map(([l, v], i, arr) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 15px', borderBottom: i < arr.length - 1 ? `0.5px solid ${C.line}` : 'none' }}>
            <span style={{ fontFamily: F.ui, fontSize: 13, color: C.faint, fontWeight: 300 }}>{l}</span>
            <span style={{ fontFamily: l === 'Total' ? F.mono : F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400, textAlign: 'right', maxWidth: '62%' }}>{v}</span>
          </div>
        ))}
      </window.Card>

      <div style={{ background: 'rgba(200,169,110,0.07)', border: `0.5px dashed rgba(200,169,110,0.35)`, borderRadius: 7, padding: 14 }}>
        <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', color: C.faint, marginBottom: 8 }}>PROTOTYPE · JOB COMPLETION WEBHOOK</div>
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, lineHeight: 1.45, marginBottom: 12 }}>
          In production this fires when WYR marks the job done. Tap to simulate the service completing.
        </div>
        <window.Btn kind="accent" small full onClick={onComplete}>
          Simulate service completion
        </window.Btn>
      </div>
    </div>
  );
}

// ─── home rating prompt (shown after completion) ────────────
function WyrRatingPrompt() {
  const ctx = useCtxW(window.AppCtx);
  const C = window.TC, F = window.TF;
  const [hover, setHover] = useStW(0);
  const pr = ctx.pendingRating;
  if (!pr) return null;
  return (
    <window.Card accent={C.gold} style={{ background: 'rgba(200,169,110,0.06)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <window.Icon name="sparkle" size={16} color={C.goldSoft} />
        <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', color: C.gold }}>WYR DETAIL · COMPLETE</span>
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 500, color: C.cream, lineHeight: 1.35 }}>
        How was your {pr.name}?
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, marginTop: 4 }}>
        Rate it and earn <span style={{ color: C.goldSoft }}>20 ★</span>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        {[1, 2, 3, 4, 5].map(n => (
          <button key={n} className="tiloo-tap" onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)}
            onClick={() => ctx.rateWyrService()} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
            <window.Icon name="star" size={30} color={n <= hover ? C.gold : 'rgba(200,169,110,0.3)'} fill />
          </button>
        ))}
      </div>
    </window.Card>
  );
}

// ─── orchestrator ───────────────────────────────────────────
function WyrDetailScreen() {
  const ctx = useCtxW(window.AppCtx);
  const C = window.TC, F = window.TF;
  const w = window.TD.WYR;
  const v = window.TD.VEHICLE;

  const [step, setStep] = useStW('list');
  const [service, setService] = useStW(null);
  const [vehicles, setVehicles] = useStW([{ id: 'primary', label: `${v.year} ${v.make} ${v.model}`, guest: false }]);
  const [date, setDate] = useStW('Sat Jun 14');
  const [timeWin, setTimeWin] = useStW('morning');
  const [notes, setNotes] = useStW('Celestial Silver — light swirl marks on the hood. Tire rotation window open; please note pad thickness if visible.');
  const [benefitMode, setBenefitMode] = useStW('bonus');
  const [starsApplied, setStarsApplied] = useStW(false);
  const [bookedTotal, setBookedTotal] = useStW(0);

  const titles = { list: 'WYR Detail', vehicle: 'Vehicle & date', confirm: 'Confirm booking', booked: 'Booked' };
  const goBack = () => {
    if (step === 'list') ctx.back();
    else if (step === 'vehicle') setStep('list');
    else if (step === 'confirm') setStep('vehicle');
    else if (step === 'booked') setStep('confirm');
  };

  const selectService = (s) => {
    setService(s);
    setBenefitMode('bonus');
    setStarsApplied(false);
    setStep('vehicle');
  };

  return (
    <div style={{ minHeight: '100%' }}>
      {/* internal header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px 14px', borderBottom: `0.5px solid ${C.line}`, position: 'sticky', top: 0, background: C.charcoal, zIndex: 5 }}>
        <button onClick={goBack} className="tiloo-tap" style={{ width: 36, height: 36, borderRadius: 18, flexShrink: 0, background: 'rgba(255,255,255,0.05)', border: `0.5px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
          <window.Icon name="back" size={18} color={C.cream} />
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: C.gold, flexShrink: 0 }} />
            <span style={{ fontFamily: F.ui, fontSize: 19, fontWeight: 600, color: C.cream }}>{titles[step]}</span>
          </div>
        </div>
        <window.Stars amount={ctx.stars} size={12} mono />
      </div>

      {step === 'list' && <WyrListing onSelect={selectService} />}
      {step === 'vehicle' && service && (
        <WyrVehicleStep service={service} vehicles={vehicles} setVehicles={setVehicles}
          date={date} setDate={setDate} timeWin={timeWin} setTimeWin={setTimeWin}
          notes={notes} setNotes={setNotes} onContinue={() => setStep('confirm')} />
      )}
      {step === 'confirm' && service && (
        <WyrConfirmStep service={service} vehicles={vehicles}
          benefitMode={benefitMode} setBenefitMode={setBenefitMode}
          starsApplied={starsApplied} setStarsApplied={setStarsApplied}
          onConfirm={(total, starsUsed) => { setBookedTotal(total); if (starsUsed) ctx.spendStars(starsUsed, 'WYR Detail · Stars redeemed'); setStep('booked'); }} />
      )}
      {step === 'booked' && service && (
        <WyrBookedStep service={service} vehicles={vehicles} date={date} timeWin={timeWin} total={bookedTotal}
          onComplete={() => ctx.completeWyrService(service, bookedTotal)} />
      )}
    </div>
  );
}

Object.assign(window, {
  WyrDetailScreen, WyrRatingPrompt,
});
