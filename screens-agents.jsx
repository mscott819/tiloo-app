// screens-agents.jsx — Cassandra, Valentina, Raymond, Forrest, Miles
const { useContext: useCtxA, useState: useStA } = React;

function AgentHero({ k }) {
  const a = window.TD.AGENTS[k];
  const C = window.TC, F = window.TF;
  return (
    <div style={{ padding: '20px 16px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
      <window.AgentAvatar agent={k} size={64} />
      <div style={{ flex: 1, paddingTop: 2 }}>
        <div style={{ fontFamily: F.serif, fontSize: 24, color: C.cream, fontWeight: 500, lineHeight: 1 }}>{a.name}</div>
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: a.accent, fontWeight: 500, marginTop: 4, letterSpacing: '0.03em' }}>{a.role}</div>
        <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 3 }}>{a.voice}</div>
      </div>
    </div>
  );
}

function Briefing({ k }) {
  const a = window.TD.AGENTS[k];
  const C = window.TC, F = window.TF;
  return (
    <div style={{ margin: '0 16px 20px', padding: '15px 16px', background: `${a.accent}12`, border: `0.5px solid ${a.accent}33`, borderLeft: `2px solid ${a.accent}`, borderRadius: 6 }}>
      <div style={{ fontFamily: F.ui, fontSize: 15.5, color: C.cream, fontWeight: 300, lineHeight: 1.55, fontStyle: 'italic' }}>“{a.blurb}”</div>
    </div>
  );
}

// ─── PHASE 2 TEASE ──────────────────────────────────────────
// A locked preview card — the same Card vocabulary, muted to 0.65, with a
// gold "Phase 2" badge and a one-tap "Notify me" waitlist that earns 10 ★.
// Proximity is the principle: each tease lives inside its owning agent's screen.
function LockedCard({ id, title, desc }) {
  const ctx = useCtxA(window.AppCtx);
  const C = window.TC, F = window.TF;
  const claimed = ctx.done[id];
  return (
    <div style={{ position: 'relative', opacity: claimed ? 0.82 : 0.65, transition: 'opacity 240ms ease' }}>
      {/* Phase 2 badge — gold, top-right inside the card */}
      <div style={{
        position: 'absolute', top: 12, right: 12, zIndex: 2,
        background: 'rgba(200,169,110,0.12)', border: '0.5px solid rgba(200,169,110,0.35)',
        borderRadius: 4, padding: '3px 7px',
        fontFamily: F.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.14em',
        color: C.gold, textTransform: 'uppercase',
      }}>Phase 2</div>
      <window.Card pad={0}>
        <div style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8, paddingRight: 64 }}>
            <window.Icon name="sparkle" size={14} color={C.goldSoft} />
            <span style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 600, color: C.cream }}>{title}</span>
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.5 }}>{desc}</div>
        </div>
        <window.Divider />
        {claimed ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', color: '#5FC79B' }}>
            <window.Icon name="check" size={16} color="#5FC79B" />
            <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 400 }}>You’re on the list · earned 10 ★</span>
          </div>
        ) : (
          <button className="tiloo-tap" onClick={() => ctx.complete(id, 10, 'You’re on the list — we’ll tell you first.')} style={{
            width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '13px 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            color: C.gold, fontFamily: F.ui, fontSize: 14, fontWeight: 500,
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <window.Icon name="bell" size={15} color={C.gold} />
              Notify me
            </span>
            <window.Stars amount={10} prefix="+" size={12} color={C.gold} />
          </button>
        )}
      </window.Card>
    </div>
  );
}

// ─── CASSANDRA ──────────────────────────────────────────────
function AlertCard({ alert }) {
  const ctx = useCtxA(window.AppCtx);
  const C = window.TC, F = window.TF;
  const tiers = {
    urgent: { col: C.red, label: 'Urgent' },
    soon: { col: C.gold, label: 'Due Soon' },
    monitor: { col: C.inactive, label: 'Monitoring' },
  };
  const t = tiers[alert.tier];
  const done = ctx.done[alert.id];
  return (
    <window.Card pad={0} accent={t.col}>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <window.Chip color={t.col} solid={alert.tier === 'urgent'}>{t.label}</window.Chip>
          {alert.nhtsa && <span style={{ fontFamily: F.mono, fontSize: 12, color: C.faint, marginLeft: 'auto' }}>NHTSA {alert.nhtsa}</span>}
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 16, fontWeight: 500, color: C.cream, marginBottom: 5 }}>{alert.title}</div>
        <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.5 }}>{alert.desc}</div>
      </div>
      <window.Divider />
      {done ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', color: '#5FC79B' }}>
          <window.Icon name="check" size={16} color="#5FC79B" />
          <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 400 }}>Acknowledged · earned {alert.earn} ★</span>
        </div>
      ) : (
        <button className="tiloo-tap" onClick={() => ctx.complete(alert.id, alert.earn, alert.title)} style={{
          width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '13px 16px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          color: t.col === C.inactive ? C.gold : t.col, fontFamily: F.ui, fontSize: 14, fontWeight: 500,
        }}>
          <span>{alert.action}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <window.Stars amount={alert.earn} prefix="+" size={12} color={C.gold} />
            <window.Icon name="arrow" size={16} color={C.gold} />
          </span>
        </button>
      )}
    </window.Card>
  );
}

function CassandraScreen() {
  const C = window.TC, F = window.TF;
  return (
    <div style={{ paddingBottom: 8 }}>
      <AgentHero k="cassandra" />
      <Briefing k="cassandra" />
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <window.Section>Active Alerts</window.Section>
        {window.TD.ALERTS.map(a => <AlertCard key={a.id} alert={a} />)}
        <window.Section style={{ marginTop: 6 }}>Maintenance Roadmap</window.Section>
        {window.TD.ROADMAP.slice(0, 5).map((it, i) => {
          const col = { done: '#5FC79B', due: C.gold, soon: C.gold, upcoming: C.inactive }[it.status];
          return (
            <window.Card key={i} pad={14}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: it.status === 'done' || it.status === 'due' ? col : 'transparent', border: `2px solid ${col}`, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: F.ui, fontSize: 14, color: C.cream, fontWeight: 400 }}>{it.name}</div>
                  <div style={{ fontFamily: F.mono, fontSize: 12, color: C.faint, marginTop: 1 }}>{it.mileage} mi</div>
                </div>
                {it.brief && <window.Chip color={C.blue}>Raymond brief</window.Chip>}
              </div>
            </window.Card>
          );
        })}
        <window.Section style={{ marginTop: 6 }}>What Cassandra is building next</window.Section>
        <LockedCard id="p2_roadlaw" title="Road Law Updates" desc="Georgia traffic rule changes, new enforcement zones, speed camera expansions — before they affect you." />
      </div>
    </div>
  );
}

// ─── VALENTINA ──────────────────────────────────────────────
function Spectrum() {
  const C = window.TC, F = window.TF;
  const q = window.TD.QUOTE;
  const pos = ((q.yourQuote - q.low) / (q.high - q.low)) * 100;
  const fairPos = ((q.fair - q.low) / (q.high - q.low)) * 100;
  return (
    <div style={{ marginTop: 18 }}>
      <div style={{ position: 'relative', marginTop: 28, marginBottom: 8 }}>
        {/* marker */}
        <div style={{ position: 'absolute', top: -26, left: `${pos}%`, transform: 'translateX(-50%)', textAlign: 'center', whiteSpace: 'nowrap' }}>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.cream, fontWeight: 500 }}>Your quote</div>
          <div style={{ width: 2, height: 8, background: C.cream, margin: '2px auto 0' }} />
        </div>
        <div style={{ height: 8, borderRadius: 4, background: `linear-gradient(90deg, #5FC79B 0%, ${C.gold} 55%, ${C.red} 100%)` }} />
        {/* fair tick */}
        <div style={{ position: 'absolute', top: -4, left: `${fairPos}%`, width: 1.5, height: 16, background: 'rgba(240,237,230,0.4)' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: F.mono, fontSize: 12, color: '#5FC79B' }}>${q.low}</span>
        <span style={{ fontFamily: F.mono, fontSize: 12, color: C.faint }}>fair ${q.fair}</span>
        <span style={{ fontFamily: F.mono, fontSize: 12, color: C.red }}>${q.high}</span>
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, textAlign: 'center', marginTop: 6 }}>Atlanta market · {q.service} · 2019 Camry</div>
    </div>
  );
}

function ValentinaScreen() {
  const ctx = useCtxA(window.AppCtx);
  const C = window.TC, F = window.TF;
  const q = window.TD.QUOTE;
  const analyzed = ctx.done.quote;
  return (
    <div style={{ paddingBottom: 8 }}>
      <AgentHero k="valentina" />
      <Briefing k="valentina" />
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {!analyzed ? (
          <button className="tiloo-tap" onClick={() => ctx.complete('quote', 25, 'Analyzed a brake quote')} style={{
            background: 'rgba(255,255,255,0.03)', border: `1px dashed ${C.lineHi}`, borderRadius: 8, padding: '30px 20px',
            cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
          }}>
            <div style={{ width: 52, height: 52, borderRadius: 26, background: 'rgba(239,70,35,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <window.Icon name="camera" size={24} color={C.red} />
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 15, fontWeight: 500, color: C.cream }}>Upload your service quote</div>
            <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, textAlign: 'center', lineHeight: 1.4 }}>
              Analyzed in under 60 seconds · earn <span style={{ color: C.goldSoft }}>25 Stars</span>
            </div>
          </button>
        ) : (
          <>
            <window.Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                <div>
                  <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, letterSpacing: '0.05em' }}>{q.shop}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 15, fontWeight: 500, color: C.cream, marginTop: 2 }}>{q.service}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: F.mono, fontSize: 22, color: C.cream }}>${q.yourQuote}</div>
                  <window.Chip color={C.gold} style={{ marginTop: 3 }}>Upper range</window.Chip>
                </div>
              </div>
              <Spectrum />
            </window.Card>
            <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, lineHeight: 1.55, padding: '0 2px' }}>
              Your quote is in the upper range — not wrong, but worth asking about parts and warranty before you approve.
            </div>
            {/* ask this */}
            <window.Card accent={C.red} style={{ background: 'rgba(239,70,35,0.06)' }}>
              <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', color: C.red, marginBottom: 8 }}>ASK THIS AT THE SHOP</div>
              <div style={{ fontFamily: F.serif, fontSize: 16.5, color: C.cream, fontWeight: 400, lineHeight: 1.4 }}>“{q.ask}”</div>
            </window.Card>
            {/* care fund */}
            <div style={{ background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 6, padding: 15, display: 'flex', alignItems: 'center', gap: 12 }}>
              <window.Icon name="shield" size={20} color="#5FC79B" />
              <span style={{ flex: 1, fontFamily: F.ui, fontSize: 13, color: C.cream, fontWeight: 300 }}>
                You have <span style={{ fontFamily: F.mono, color: C.goldSoft }}>${q.fundAvail}</span> in your Care Fund toward this service.
              </span>
            </div>
            {/* history */}
            <window.Section style={{ marginTop: 4 }}>Recent Analyses</window.Section>
            <window.Card pad={0}>
              {window.TD.QUOTE_HISTORY.map((h, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 15px', borderBottom: i < 2 ? `0.5px solid ${C.line}` : 'none' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.cream }}>{h.service}</div>
                    <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 1 }}>{h.date}</div>
                  </div>
                  <span style={{ fontFamily: F.ui, fontSize: 12, color: h.saved > 0 ? '#5FC79B' : C.sub, fontWeight: 400 }}>{h.verdict}</span>
                </div>
              ))}
            </window.Card>
          </>
        )}
      </div>
    </div>
  );
}

// ─── RAYMOND ────────────────────────────────────────────────
function RaymondScreen() {
  const ctx = useCtxA(window.AppCtx);
  const C = window.TC, F = window.TF;
  const v = window.TD.VISIT;
  const shop = v.shop;
  const briefed = ctx.done.brief;
  return (
    <div style={{ paddingBottom: 8 }}>
      <AgentHero k="raymond" />
      <Briefing k="raymond" />
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* upcoming visit */}
        <window.Card accent={C.blue}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontFamily: F.ui, fontSize: 11, color: C.faint, fontWeight: 300, letterSpacing: '0.05em' }}>UPCOMING VISIT</div>
              <div style={{ fontFamily: F.ui, fontSize: 17, fontWeight: 600, color: C.cream, marginTop: 4 }}>{shop.name}</div>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2 }}>{v.date} · {v.time}</div>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 1 }}>{v.service}</div>
            </div>
            {briefed
              ? <window.Chip color="#5FC79B"><window.Icon name="check" size={11} color="#5FC79B" />Pre-briefed</window.Chip>
              : <window.Chip color={C.blue}>Not briefed</window.Chip>}
          </div>
        </window.Card>

        {/* pre-visit brief */}
        <window.Section>Pre-Visit Brief</window.Section>
        <window.Card pad={0}>
          <div style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <window.Icon name="shield" size={16} color={C.gold} />
              <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.04em', color: C.gold }}>TILOO {shop.tier.toUpperCase()}</span>
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
                <window.Icon name="location" size={13} color={C.faint} />
                <span style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>{shop.area}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {[['ASE Certified', shop.ase ? 'Yes' : 'No'], ['Warranty', shop.warranty], ['Parts', shop.parts]].map(([l, val], i) => (
                <div key={i} style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: 5, padding: '9px 10px' }}>
                  <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>{l}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.cream, marginTop: 3 }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
          <window.Divider />
          <div style={{ padding: 16 }}>
            <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300, letterSpacing: '0.06em', marginBottom: 6 }}>IN THEIR OWN WORDS</div>
            <div style={{ fontFamily: F.serif, fontSize: 15.5, color: C.cream, fontWeight: 400, fontStyle: 'italic', lineHeight: 1.45 }}>“{shop.quote}”</div>
          </div>
        </window.Card>

        {/* market range */}
        <window.Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontFamily: F.ui, fontSize: 13, color: C.cream, fontWeight: 400 }}>{shop.paid.cat} — market range</span>
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 13, color: C.sub }}>${shop.paid.avg - 120} – ${shop.paid.avg + 140} · Atlanta</div>
        </window.Card>

        {/* ask this */}
        <window.Card accent={C.blue} style={{ background: 'rgba(55,138,221,0.06)' }}>
          <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', color: C.blue, marginBottom: 8 }}>ASK THIS</div>
          <div style={{ fontFamily: F.serif, fontSize: 16, color: C.cream, fontWeight: 400, lineHeight: 1.4 }}>“Can you confirm the rotation pattern and check pad thickness while it’s up?”</div>
        </window.Card>

        {/* trust signals */}
        <window.Section style={{ marginTop: 4 }}>Member Trust</window.Section>
        <window.Card>
          <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <window.Icon name="star" size={15} color={C.gold} fill />
                <span style={{ fontFamily: F.mono, fontSize: 17, color: C.cream }}>{shop.rating}</span>
              </div>
              <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 2 }}>Rating</div>
            </div>
            <div style={{ width: 0.5, background: C.line }} />
            <div>
              <div style={{ fontFamily: F.mono, fontSize: 17, color: C.cream }}>{shop.visits}</div>
              <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 2 }}>Member visits</div>
            </div>
            <div style={{ width: 0.5, background: C.line }} />
            <div>
              <div style={{ fontFamily: F.mono, fontSize: 17, color: C.cream }}>{shop.paid.members}</div>
              <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 2 }}>Paid ~${shop.paid.avg}</div>
            </div>
          </div>
          <window.Divider style={{ marginBottom: 12 }} />
          {shop.notes.map((n, i) => (
            <div key={i} style={{ display: 'flex', gap: 9, marginBottom: i < shop.notes.length - 1 ? 9 : 0 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: C.blue, marginTop: 6, flexShrink: 0 }} />
              <span style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, lineHeight: 1.4 }}>{n}</span>
            </div>
          ))}
        </window.Card>

        {!briefed && (
          <window.Btn kind="primary" full onClick={() => ctx.complete('brief', 10, 'Reviewed a pre-visit brief')}>
            I’m briefed — earn 10 ★
          </window.Btn>
        )}

        <window.Section style={{ marginTop: 4 }}>What Raymond is building next</window.Section>
        <LockedCard id="p2_deals" title="Automotive Partner Deals" desc="Exclusive member pricing at TILOO Certified tire shops, car washes, and EV charging partners." />
      </div>
    </div>
  );
}

// ─── FORREST ────────────────────────────────────────────────
function EventCard({ ev }) {
  const ctx = useCtxA(window.AppCtx);
  const C = window.TC, F = window.TF;
  const rsvped = ctx.done['rsvp_' + ev.id];
  const typeColor = { Free: '#5FC79B', Stars: C.gold, Ticket: C.purple }[ev.type];
  return (
    <window.Card pad={0}>
      <window.Placeholder label={ev.name} h={92} style={{ borderRadius: '6px 6px 0 0', borderBottom: 'none' }} />
      <div style={{ padding: 15 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 600, color: C.cream }}>{ev.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
              <window.Icon name="calendar" size={13} color={C.faint} />
              <span style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300 }}>{ev.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
              <window.Icon name="location" size={13} color={C.faint} />
              <span style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300 }}>{ev.loc}</span>
            </div>
          </div>
          <window.Chip color={typeColor}>{ev.type}</window.Chip>
        </div>
        {rsvped ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0 2px', color: '#5FC79B' }}>
            <window.Icon name="check" size={16} color="#5FC79B" />
            <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 400 }}>You’re going · earned {ev.rsvpEarn} ★</span>
          </div>
        ) : (
          <window.Btn kind="secondary" small full onClick={() => ctx.complete('rsvp_' + ev.id, ev.rsvpEarn, 'RSVP’d to ' + ev.name)} style={{ marginTop: 4 }}>
            RSVP · earn {ev.rsvpEarn} ★
          </window.Btn>
        )}
      </div>
    </window.Card>
  );
}

function ForrestScreen() {
  const C = window.TC, F = window.TF;
  return (
    <div style={{ paddingBottom: 8 }}>
      <AgentHero k="forrest" />
      <Briefing k="forrest" />
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <window.Section>This Week</window.Section>
        {window.TD.EVENTS.map(ev => <EventCard key={ev.id} ev={ev} />)}

        {/* WYR Detail showcase — always featured */}
        <div style={{ background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 8, padding: 0, overflow: 'hidden' }}>
          <window.Placeholder label="WYR Detail · Ponce City Market" h={96} style={{ borderRadius: 0, border: 'none' }} />
          <div style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <window.Icon name="sparkle" size={16} color={C.goldSoft} />
              <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.1em', color: 'rgba(216,193,149,0.85)' }}>WYR DETAIL SHOWCASE</span>
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 600, color: C.cream }}>Saturday Pop-Up & Demo Bar</div>
            <div style={{ fontFamily: F.ui, fontSize: 12.5, color: 'rgba(240,237,230,0.65)', fontWeight: 300, marginTop: 4, lineHeight: 1.45 }}>
              Watch a full ceramic application, meet the crew, and members get early-access detailing slots.
            </div>
          </div>
        </div>

        <window.Section style={{ marginTop: 6 }}>From the Community</window.Section>
        {window.TD.COMMUNITY.map(c => (
          <window.Card key={c.id} pad={0}>
            <div style={{ display: 'flex', gap: 0 }}>
              <window.Placeholder label="Photo" h={80} style={{ width: 90, borderRadius: '6px 0 0 6px', borderRight: 'none', flexShrink: 0 }} />
              <div style={{ padding: '12px 14px', flex: 1 }}>
                <window.Chip color={C.forest === '#0F4C35' ? '#5FC79B' : C.gold}>{c.tag}</window.Chip>
                <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400, marginTop: 8, lineHeight: 1.4 }}>{c.cap}</div>
                <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 5 }}>{c.who}</div>
              </div>
            </div>
          </window.Card>
        ))}

        <window.Section style={{ marginTop: 6 }}>What Forrest is building next</window.Section>
        <LockedCard id="p2_driving" title="Daily Driving Tips" desc="A tip from the driving manual every morning. State-specific, season-specific, yours." />
        <LockedCard id="p2_cotw" title="Car of the Week" desc="Submit your car. Members vote. Winner gets featured and earns Stars." />
        <LockedCard id="p2_picks" title="Curated Product Picks" desc="Forrest recommends the right accessory for your specific vehicle. Affiliate pricing, Stars on every purchase." />
      </div>
    </div>
  );
}

// ─── MILES ──────────────────────────────────────────────────
function MilesScreen() {
  const C = window.TC, F = window.TF;
  const m = window.TD.VALUATION;
  return (
    <div style={{ paddingBottom: 8 }}>
      <AgentHero k="miles" />
      <Briefing k="miles" />
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* valuation */}
        <window.Card accent={C.purple}>
          <window.Section style={{ marginBottom: 14 }}>Your Camry Today</window.Section>
          <div style={{ display: 'flex', gap: 14 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F.mono, fontSize: 24, color: C.cream }}>${m.privateSale.toLocaleString()}</div>
              <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 3 }}>Private sale est.</div>
            </div>
            <div style={{ width: 0.5, background: C.line }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F.mono, fontSize: 24, color: C.sub }}>${m.tradeIn.toLocaleString()}</div>
              <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 3 }}>Dealer trade-in</div>
            </div>
          </div>
          <div style={{ marginTop: 14, padding: '11px 13px', background: 'rgba(127,119,221,0.12)', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 10 }}>
            <window.Icon name="chart" size={18} color={C.purple} />
            <span style={{ fontFamily: F.ui, fontSize: 12.5, color: C.cream, fontWeight: 300 }}>
              That’s a <span style={{ fontFamily: F.mono, color: C.goldSoft }}>${m.delta.toLocaleString()}</span> gap — here’s how to close it.
            </span>
          </div>
        </window.Card>

        {/* exit timeline */}
        <window.Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <window.Section>Exit Timeline</window.Section>
            <span style={{ fontFamily: F.ui, fontSize: 12.5, color: C.cream }}>{m.timeline}</span>
          </div>
          <window.ProgressBar value={m.timelineProgress} fill={C.purple} height={3} />
        </window.Card>

        {/* prefs */}
        <window.Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <window.Section>Next Vehicle</window.Section>
            <span style={{ fontFamily: F.ui, fontSize: 12, color: C.purple, display: 'flex', alignItems: 'center', gap: 3 }}>Edit <window.Icon name="chevron" size={12} color={C.purple} /></span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[['Body style', m.prefs.body], ['Budget', m.prefs.budget], ['Powertrain', m.prefs.power], ['Timeline', m.prefs.timeline]].map(([l, val], i) => (
              <div key={i}>
                <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>{l}</div>
                <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.cream, marginTop: 3 }}>{val}</div>
              </div>
            ))}
          </div>
        </window.Card>

        {/* matches */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <window.Section>Matched Inventory</window.Section>
          <window.Chip color={C.faint}>Informational</window.Chip>
        </div>
        {m.matches.map((mt, i) => (
          <window.Card key={i} pad={0}>
            <div style={{ display: 'flex' }}>
              <window.Placeholder label="Vehicle" h={78} style={{ width: 96, borderRadius: '6px 0 0 6px', borderRight: 'none', flexShrink: 0 }} />
              <div style={{ padding: '12px 14px', flex: 1 }}>
                <div style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 500, color: C.cream, lineHeight: 1.25 }}>{mt.name}</div>
                <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, marginTop: 3 }}>{mt.miles} · {mt.dealer}</div>
                <div style={{ fontFamily: F.mono, fontSize: 15, color: C.gold, marginTop: 6 }}>${mt.price.toLocaleString()}</div>
              </div>
            </div>
          </window.Card>
        ))}

        {/* WYR closing loop */}
        <div style={{ background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 6, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <window.Icon name="sparkle" size={17} color={C.goldSoft} />
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.08em', color: 'rgba(216,193,149,0.85)' }}>BEFORE YOU SELL</span>
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 13, color: C.cream, fontWeight: 300, lineHeight: 1.5 }}>
            A WYR pre-sale detail adds about <span style={{ fontFamily: F.mono, color: C.goldSoft }}>+${m.detailAdd}</span> in buyer perception. Present it the way it deserves.
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  AgentHero, AlertCard, LockedCard, CassandraScreen, ValentinaScreen, RaymondScreen, ForrestScreen, MilesScreen,
});
