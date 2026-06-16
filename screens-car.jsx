// screens-car.jsx — My Car (vehicle intelligence center) + Shops + Profile
const { useContext: useCtxC } = React;

function RecallBanner() {
  const ctx = useCtxC(window.AppCtx);
  const C = window.TC, F = window.TF;
  const acked = ctx.done.recall;
  if (acked) {
    return (
      <div style={{ background: 'rgba(95,199,155,0.08)', border: `0.5px solid rgba(95,199,155,0.35)`, borderLeft: `2px solid #5FC79B`, borderRadius: 6, padding: '13px 15px', display: 'flex', alignItems: 'center', gap: 11 }}>
        <window.Icon name="check" size={18} color="#5FC79B" />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: F.ui, fontSize: 13.5, fontWeight: 500, color: C.cream }}>Recall acknowledged</div>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300 }}>Schedule the free repair at any Toyota dealer.</div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ background: 'rgba(239,70,35,0.09)', border: `0.5px solid rgba(239,70,35,0.4)`, borderLeft: `2px solid ${C.red}`, borderRadius: 6, padding: 15 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
        <window.Icon name="bell" size={17} color={C.red} />
        <span style={{ fontFamily: F.ui, fontSize: 12, fontWeight: 600, letterSpacing: '0.04em', color: C.red }}>OPEN RECALL</span>
        <span style={{ fontFamily: F.mono, fontSize: 12, color: C.sub, marginLeft: 'auto' }}>NHTSA 19V-060</span>
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 14.5, fontWeight: 500, color: C.cream, marginBottom: 4 }}>Front airbag inflator</div>
      <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, lineHeight: 1.45, marginBottom: 12 }}>
        Free repair at any Toyota dealer. Acknowledge to log it on your record.
      </div>
      <window.Btn kind="accent" accent={C.red} small style={{ color: '#fff' }} onClick={() => ctx.complete('recall', 50, 'Acknowledged airbag recall')}>
        Acknowledge & earn 50 ★
      </window.Btn>
    </div>
  );
}

function Roadmap() {
  const C = window.TC, F = window.TF;
  const items = window.TD.ROADMAP.slice(0, 5);
  const colorFor = { done: '#5FC79B', due: C.gold, soon: C.gold, upcoming: C.inactive };
  const labelFor = { done: 'Done', due: 'Due now', soon: 'Soon', upcoming: 'Upcoming' };
  return (
    <div className="tiloo-scroll" style={{ display: 'flex', overflowX: 'auto', margin: '0 -16px', padding: '4px 16px 6px' }}>
      {items.map((it, i) => {
        const col = colorFor[it.status];
        const solid = it.status === 'done' || it.status === 'due';
        return (
          <div key={i} style={{ flex: '0 0 auto', width: 116, position: 'relative' }}>
            {/* connector */}
            {i < items.length - 1 && <div style={{ position: 'absolute', top: 7, left: '50%', right: -8, height: 1.5, background: C.line }} />}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <span style={{
                width: 15, height: 15, borderRadius: '50%', position: 'relative', zIndex: 1,
                background: solid ? col : C.charcoal, border: `2px solid ${col}`,
                boxShadow: it.status === 'due' ? `0 0 0 4px ${C.gold}22` : 'none',
              }} />
            </div>
            <div style={{ paddingRight: 10 }}>
              <div style={{ fontFamily: F.ui, fontSize: 12, color: col, fontWeight: 500, letterSpacing: '0.03em' }}>{labelFor[it.status]}</div>
              <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400, marginTop: 3, lineHeight: 1.2 }}>{it.name}</div>
              <div style={{ fontFamily: F.mono, fontSize: 12, color: C.faint, marginTop: 3 }}>{it.mileage} mi</div>
              {it.brief && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 7, padding: '3px 7px', borderRadius: 4, background: 'rgba(55,138,221,0.12)' }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: C.blue }} />
                  <span style={{ fontFamily: F.ui, fontSize: 12, color: C.blue, fontWeight: 500 }}>Brief</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MyCarScreen() {
  const ctx = useCtxC(window.AppCtx);
  const C = window.TC, F = window.TF;
  const v = window.TD.VEHICLE;
  const fundPct = ctx.careFund / window.TD.CARE_FUND.goal;
  return (
    <div style={{ padding: '16px 16px 28px', display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* vehicle header */}
      <div className="tiloo-in">
        <window.Section style={{ marginBottom: 12 }}>My Car</window.Section>
        <window.Placeholder label="Vehicle photo · 2019 Camry XSE" h={140} style={{ marginBottom: 8 }} />
        <div style={{ marginBottom: 14 }}>
          <window.AddPhotoLink onClick={() => ctx.info('Photo upload coming in the full app.')} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontFamily: F.ui, fontSize: 21, fontWeight: 600, color: C.cream }}>{v.year} {v.make} {v.model}</div>
            <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2 }}>{v.color} · {v.plate}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 22, marginTop: 14 }}>
          <div>
            <div style={{ fontFamily: F.mono, fontSize: 15, color: C.cream }}>{v.mileage.toLocaleString()}</div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 2 }}>Miles</div>
          </div>
          <div style={{ width: 0.5, background: C.line }} />
          <div>
            <div style={{ fontFamily: F.mono, fontSize: 15, color: C.cream }}>···{v.vin}</div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 2 }}>VIN</div>
          </div>
        </div>
      </div>

      <div className="tiloo-in"><RecallBanner /></div>

      {/* roadmap */}
      <div className="tiloo-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <window.Section>Maintenance Roadmap</window.Section>
          <button onClick={() => ctx.nav('cassandra')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 12, color: C.gold, display: 'flex', alignItems: 'center', gap: 2 }}>
            Cassandra <window.Icon name="chevron" size={13} color={C.gold} />
          </button>
        </div>
        <Roadmap />
      </div>

      {/* service log */}
      <div className="tiloo-in">
        <window.Section style={{ marginBottom: 12 }}>Verified Service Log</window.Section>
        <window.Card pad={0}>
          {[...ctx.wyrLog, ...window.TD.SERVICE_LOG].map((s, i, arr) => (
            <div key={i} style={{ padding: '13px 15px', borderBottom: i < arr.length - 1 ? `0.5px solid ${C.line}` : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
              <window.Icon name="check" size={16} color="#5FC79B" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400 }}>{s.service}</div>
                <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 1 }}>{s.shop} · {s.date}</div>
              </div>
              <window.Money amount={s.cost} size={13} color={C.sub} />
            </div>
          ))}
        </window.Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 11, padding: '0 2px' }}>
          <window.Icon name="doc" size={15} color={C.gold} />
          <span style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300, lineHeight: 1.4 }}>
            This record is <span style={{ color: C.goldSoft }}>yours</span> — portable and verified. It follows you, not the shop.
          </span>
        </div>
      </div>

      {/* care fund */}
      <div className="tiloo-in" style={{ background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 8, padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', color: 'rgba(216,193,149,0.75)' }}>CARE FUND</span>
          <span style={{ fontFamily: F.ui, fontSize: 12, color: 'rgba(240,237,230,0.55)', fontWeight: 300 }}>+${window.TD.CARE_FUND.monthly}/mo</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontFamily: F.mono, fontSize: 34, color: C.cream, fontWeight: 500 }}>${ctx.careFund}</span>
          <span style={{ fontFamily: F.ui, fontSize: 12.5, color: 'rgba(240,237,230,0.55)', fontWeight: 300 }}>of ${window.TD.CARE_FUND.goal} goal</span>
        </div>
        <div style={{ margin: '14px 0 10px' }}>
          <window.ProgressBar value={fundPct} fill={C.gold} track="rgba(255,255,255,0.10)" height={3} />
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 12, color: 'rgba(240,237,230,0.6)', fontWeight: 300, marginBottom: 14, lineHeight: 1.45 }}>
          A growing pool that belongs to you — ready when your car needs it.
        </div>
        <window.Btn kind="secondary" small full onClick={() => ctx.nav('valentina')} style={{ borderColor: C.goldSoft, color: C.goldSoft }}>
          Use your fund
        </window.Btn>
      </div>
    </div>
  );
}

function ShopCard({ shop }) {
  const ctx = useCtxC(window.AppCtx);
  const C = window.TC, F = window.TF;
  return (
    <window.Card pad={0} onClick={() => ctx.nav('raymond')}>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
              <window.Icon name="shield" size={15} color={C.gold} />
              <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.04em', color: C.gold }}>{shop.tier.toUpperCase()}</span>
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 16, fontWeight: 600, color: C.cream }}>{shop.name}</div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 1 }}>{shop.area} · {shop.specialty}</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
              <window.Icon name="star" size={14} color={C.gold} fill />
              <span style={{ fontFamily: F.mono, fontSize: 15, color: C.cream }}>{shop.rating}</span>
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 2 }}>{shop.visits} visits</div>
          </div>
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, fontStyle: 'italic', lineHeight: 1.45, borderLeft: `2px solid ${C.line}`, paddingLeft: 11 }}>
          “{shop.quote}”
        </div>
      </div>
      <window.Divider />
      <div style={{ display: 'flex', padding: '11px 16px', gap: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>Warranty</div>
          <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.cream, marginTop: 2 }}>{shop.warranty}</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>Parts</div>
          <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.cream, marginTop: 2 }}>{shop.parts}</div>
        </div>
        <div style={{ flex: 1.2 }}>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>{shop.paid.cat}</div>
          <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.cream, marginTop: 2 }}>~<span style={{ fontFamily: F.mono }}>${shop.paid.avg}</span> avg</div>
        </div>
      </div>
    </window.Card>
  );
}

function WyrFeaturedCard() {
  const ctx = useCtxC(window.AppCtx);
  const C = window.TC, F = window.TF;
  const w = window.TD.WYR;
  return (
    <window.Card pad={0} onClick={() => ctx.nav('wyr')} style={{ overflow: 'hidden' }}>
      {/* member benefits banner */}
      <div style={{ background: C.forest, padding: '12px 15px', display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
        <window.InterlockOO s={34} ring={C.goldSoft} sw={6} />
        <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.1em', color: C.goldSoft, textTransform: 'uppercase' }}>TILOO Member Benefits</span>
        <span style={{ marginLeft: 'auto', fontFamily: F.mono, fontSize: 11, color: 'rgba(216,193,149,0.85)' }}>⏱ {w.bonusDaysLeft} days left</span>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
              <window.Icon name="shield" size={15} color={C.gold} />
              <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.04em', color: C.gold }}>TILOO NATIVE</span>
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 16, fontWeight: 600, color: C.cream }}>{w.name}</div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 1 }}>{w.area} · {w.cert}</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
              <window.Icon name="star" size={14} color={C.gold} fill />
              <span style={{ fontFamily: F.mono, fontSize: 15, color: C.cream }}>{w.rating}</span>
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 2 }}>{w.reviews} reviews</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {w.benefits.map((b, i) => (
            <span key={i} style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, color: C.goldSoft, background: 'rgba(200,169,110,0.1)', border: '0.5px solid rgba(200,169,110,0.3)', borderRadius: 4, padding: '4px 8px' }}>{b.label}</span>
          ))}
        </div>
      </div>
      <window.Divider />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', color: C.gold }}>
        <span style={{ fontFamily: F.ui, fontSize: 13.5, fontWeight: 500 }}>Book a service</span>
        <window.Icon name="arrow" size={16} color={C.gold} />
      </div>
    </window.Card>
  );
}

// UPDATE 4 — Phase 2 tease appended to the WYR Detail featured listing.
function WyrPrestigeTease() {
  const ctx = useCtxC(window.AppCtx);
  const C = window.TC, F = window.TF;
  const claimed = ctx.done['p2_wyr_prestige'];
  return (
    <div style={{ position: 'relative', opacity: claimed ? 0.82 : 0.65, transition: 'opacity 240ms ease' }}>
      <div style={{
        position: 'absolute', top: 12, right: 12, zIndex: 2,
        background: 'rgba(200,169,110,0.12)', border: '0.5px solid rgba(200,169,110,0.35)',
        borderRadius: 4, padding: '3px 7px',
        fontFamily: F.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.14em',
        color: C.gold, textTransform: 'uppercase',
      }}>Coming Phase 2</div>
      <window.Card pad={0} style={{ borderLeft: `2px solid ${C.forest}` }}>
        <div style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8, paddingRight: 96 }}>
            <window.Icon name="sparkle" size={14} color={C.goldSoft} />
            <span style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 600, color: C.cream }}>WYR Detail Prestige</span>
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.5 }}>
            Silver, Gold, and Platinum — earn your tier through service. Complimentary washes, guest passes, and priority booking.
          </div>
        </div>
        <window.Divider />
        {claimed ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', color: '#5FC79B' }}>
            <window.Icon name="check" size={16} color="#5FC79B" />
            <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 400 }}>You’re on the list · earned 10 ★</span>
          </div>
        ) : (
          <button className="tiloo-tap" onClick={() => ctx.complete('p2_wyr_prestige', 10, 'You’re on the list. We’ll tell you first.')} style={{
            width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '13px 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            color: C.gold, fontFamily: F.ui, fontSize: 14, fontWeight: 500,
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <window.Icon name="bell" size={15} color={C.gold} /> Notify me
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              earn <window.Stars amount={10} prefix="+" size={12} color={C.gold} />
            </span>
          </button>
        )}
      </window.Card>
    </div>
  );
}

function ShopsScreen() {
  const C = window.TC, F = window.TF;
  return (
    <div style={{ padding: '16px 16px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="tiloo-in" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <window.Section style={{ marginBottom: -4 }}>Featured · TILOO Native</window.Section>
        <WyrFeaturedCard />
        <WyrPrestigeTease />
      </div>
      <div className="tiloo-in">
        <window.Section style={{ marginBottom: 8 }}>TILOO Certified Shops</window.Section>
        <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, lineHeight: 1.5 }}>
          Every shop here meets the standard. Walk in knowing what they stand for — before you ever shake a hand.
        </div>
      </div>
      {window.TD.SHOPS.map(s => <div className="tiloo-in" key={s.id}><ShopCard shop={s} /></div>)}
    </div>
  );
}

function ProfileScreen() {
  const ctx = useCtxC(window.AppCtx);
  const C = window.TC, F = window.TF;
  const { LuxuryWord } = window;
  const rows = [
    { icon: 'car', label: 'Vehicle & VIN', detail: '2019 Camry XSE' },
    { icon: 'shield', label: 'Care Fund & billing', detail: '$25/mo' },
    { icon: 'bell', label: 'Notifications', detail: 'On' },
    { icon: 'doc', label: 'Your portable record', detail: 'Export' },
  ];
  return (
    <div style={{ padding: '16px 16px 28px', display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* member card */}
      <div className="tiloo-in" style={{ background: C.charcoal, border: `0.5px solid rgba(200,169,110,0.3)`, borderRadius: 10, padding: '26px 20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 90% at 80% -10%, rgba(200,169,110,0.07), transparent 60%)' }} />
        <LuxuryWord size={42} />
        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative' }}>
          <div>
            <div style={{ fontFamily: F.ui, fontSize: 16, fontWeight: 500, color: C.cream }}>{window.TD.MEMBER.name}</div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 2 }}>Member since {window.TD.MEMBER.since}</div>
          </div>
          <window.Stars amount={ctx.stars} size={13} mono />
        </div>
      </div>

      {/* stats */}
      <div style={{ display: 'flex', gap: 10 }} className="tiloo-in">
        {[['Lifetime Stars', window.TD.STARS.lifetime.toLocaleString()], ['Services logged', String(window.TD.SERVICE_LOG.length)], ['Care Fund', '$' + ctx.careFund]].map(([l, v], i) => (
          <window.Card key={i} pad={13} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontFamily: F.mono, fontSize: 16, color: C.gold }}>{v}</div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 4 }}>{l}</div>
          </window.Card>
        ))}
      </div>

      <div className="tiloo-in"><window.WyrPrestigeProfileCard /></div>

      <window.Card className="tiloo-in" pad={0}>
        {rows.map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '14px 15px', borderBottom: i < rows.length - 1 ? `0.5px solid ${C.line}` : 'none' }}>
            <window.Icon name={r.icon} size={19} color={C.sub} />
            <span style={{ flex: 1, fontFamily: F.ui, fontSize: 14, color: C.cream }}>{r.label}</span>
            <span style={{ fontFamily: F.ui, fontSize: 12.5, color: C.faint, fontWeight: 300 }}>{r.detail}</span>
            <window.Icon name="chevron" size={15} color={C.faint} />
          </div>
        ))}
      </window.Card>

      <window.Card className="tiloo-in" pad={0} onClick={() => ctx.nav('help')} style={{ borderLeft: `2px solid ${C.gold}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '15px 16px' }}>
          <window.Icon name="bolt" size={19} color={C.gold} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F.ui, fontSize: 14, color: C.cream, fontWeight: 500 }}>Help & Tour</div>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 1 }}>Restart the tour, learn how it all works</div>
          </div>
          <window.Icon name="chevron" size={15} color={C.faint} />
        </div>
      </window.Card>

      <window.Btn kind="ghost" full className="tiloo-in" onClick={() => ctx.exit && ctx.exit()}>
        Switch experience
      </window.Btn>
      <div style={{ textAlign: 'center', fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, letterSpacing: '0.04em' }}>
        TILOO by WYR Detail · Treat it like our own
      </div>
    </div>
  );
}

window.MyCarScreen = MyCarScreen;
window.ShopsScreen = ShopsScreen;
window.ProfileScreen = ProfileScreen;
