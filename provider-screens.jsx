// provider-screens.jsx — the four TILOO Provider Portal screens.
// Consumes window.PCtx (created in provider-app.jsx). Dark TILOO design system.
const { useContext: usePC, useState: useSP } = React;

function PAvatar({ initials, size = 40, accent }) {
  const C = window.TC, F = window.TF;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: 'rgba(200,169,110,0.14)', border: `1px solid rgba(200,169,110,0.3)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <span style={{ fontFamily: F.ui, fontWeight: 500, color: C.goldSoft, fontSize: size * 0.36, letterSpacing: '0.02em' }}>{initials}</span>
    </div>
  );
}

function Trend({ v }) {
  const C = window.TC, F = window.TF;
  const up = v >= 0;
  const col = up ? '#5FC79B' : C.red;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: col, fontFamily: F.mono, fontSize: 12 }}>
      <span style={{ fontSize: 11 }}>{up ? '▲' : '▼'}</span>{up ? '+' : ''}{v}%
    </span>
  );
}

function prepChip(prep) {
  const C = window.TC;
  const map = { 'Pre-briefed': '#5FC79B', 'Returning': C.blue, 'New member': C.gold };
  return <window.Chip color={map[prep] || C.gold}>{prep}</window.Chip>;
}

// ─── A · Morning Dashboard ──────────────────────────────────
function PHeader({ title, sub }) {
  const C = window.TC, F = window.TF;
  return (
    <div style={{ marginBottom: 26 }}>
      <div style={{ fontFamily: F.serif, fontSize: 30, color: C.cream, fontWeight: 500 }}>{title}</div>
      {sub && <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function PDashboard() {
  const ctx = usePC(window.PCtx);
  const C = window.TC, F = window.TF;
  const P = window.PD;
  const is24 = P.SHOP.is24h;
  return (
    <div>
      <PHeader
        title={is24 ? `Active shift, ${P.SHOP.owner.split(' ')[0]}.` : `Good morning, ${P.SHOP.owner.split(' ')[0]}.`}
        sub={is24 ? `${P.VISITS.length} member dispatches this shift · ${P.SHOP.date}` : `${P.VISITS.length} member visits scheduled · ${P.SHOP.date}`} />

      {/* metrics */}
      <window.Section style={{ marginBottom: 12 }}>This Month at a Glance</window.Section>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 30 }}>
        {P.METRICS.map((m, i) => (
          <window.Card key={i} pad={18}>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300 }}>{m.label}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 10 }}>
              <span style={{ fontFamily: F.ui, fontSize: 28, fontWeight: 600, color: C.cream }}>{m.value}</span>
              <Trend v={m.trend} />
            </div>
            <div style={{ fontFamily: F.ui, fontSize: 11, color: C.faint, fontWeight: 300, marginTop: 6 }}>vs. prior month · {m.sub}</div>
          </window.Card>
        ))}
      </div>

      {/* visits */}
      <window.Section style={{ marginBottom: 12 }}>{is24 ? 'Active & Recent Dispatches' : 'Today’s Member Visits'}</window.Section>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 30 }}>
        {P.VISITS.map(v => (
          <window.Card key={v.id} pad={0} onClick={() => ctx.openVisit(v.id)}>
            <div style={{ display: 'flex', alignItems: 'stretch' }}>
              <div style={{ width: 92, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: `0.5px solid ${C.line}`, padding: '16px 0', gap: 2 }}>
                <div style={{ fontFamily: F.mono, fontSize: 15, color: C.gold }}>{v.time.split(' ')[0]}</div>
                <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300 }}>{v.time.split(' ')[1]}</div>
              </div>
              <div style={{ flex: 1, padding: '14px 18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <PAvatar initials={v.initials} size={38} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 600, color: C.cream, whiteSpace: 'nowrap' }}>{v.member}</span>
                      {prepChip(v.prep)}
                    </div>
                    <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2 }}>{v.vehicle} · {v.service}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: F.mono, fontSize: 13, color: '#5FC79B' }}>${v.careFund}</div>
                    <div style={{ fontFamily: F.ui, fontSize: 10, color: C.faint, fontWeight: 300 }}>Care Fund</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 18, marginTop: 12, paddingTop: 12, borderTop: `0.5px solid ${C.line}` }}>
                  <div style={{ flex: 1, display: 'flex', gap: 8 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.gold, marginTop: 5, flexShrink: 0 }} />
                    <span style={{ fontFamily: F.ui, fontSize: 11.5, color: C.sub, fontWeight: 300, lineHeight: 1.4 }}>
                      <span style={{ color: C.goldSoft }}>Cassandra:</span> {v.cassandra[0]}
                    </span>
                  </div>
                  <div style={{ flex: 1, display: 'flex', gap: 8 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.blue, marginTop: 5, flexShrink: 0 }} />
                    <span style={{ fontFamily: F.ui, fontSize: 11.5, color: C.sub, fontWeight: 300, lineHeight: 1.4 }}>
                      <span style={{ color: C.blue }}>Raymond briefed</span> the member before this visit
                    </span>
                  </div>
                  <window.Icon name="chevron" size={16} color={C.faint} style={{ alignSelf: 'center' }} />
                </div>
              </div>
            </div>
          </window.Card>
        ))}
      </div>

      {/* profile preview */}
      <window.Section style={{ marginBottom: 12 }}>What Members Read Before Every Visit</window.Section>
      <window.Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
              {ctx.profile.ase && <window.Chip color={C.gold}>ASE Certified</window.Chip>}
              {ctx.profile.warrantyMonths > 0
                ? <window.Chip color={C.gold}>{ctx.profile.warrantyMonths}mo / {ctx.profile.warrantyMiles} warranty</window.Chip>
                : <window.Chip color={C.gold}>{P.SHOP.specialty}</window.Chip>}
              {(ctx.profile.specialties || []).slice(0, 1).map((s, i) => <window.Chip key={i} color={C.gold}>{s}</window.Chip>)}
            </div>
            <div style={{ fontFamily: F.serif, fontSize: 15.5, color: C.cream, fontStyle: 'italic', lineHeight: 1.5, maxWidth: 560 }}>“{ctx.profile.words}”</div>
          </div>
          <window.Btn kind="secondary" small onClick={() => ctx.nav('profile')}>Edit profile</window.Btn>
        </div>
      </window.Card>
    </div>
  );
}

// ─── A2 · Member Visits list (sidebar → list → detail) ──────
function PVisitCard({ v }) {
  const ctx = usePC(window.PCtx);
  const C = window.TC, F = window.TF;
  return (
    <window.Card pad={0} onClick={() => ctx.openVisit(v.id)}>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: 92, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: `0.5px solid ${C.line}`, padding: '16px 0', gap: 2 }}>
          <div style={{ fontFamily: F.mono, fontSize: 15, color: C.gold }}>{v.time.split(' ')[0]}</div>
          <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300 }}>{v.time.split(' ')[1]}</div>
        </div>
        <div style={{ flex: 1, padding: '14px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <PAvatar initials={v.initials} size={38} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontFamily: F.ui, fontSize: 15.5, fontWeight: 600, color: C.cream, whiteSpace: 'nowrap' }}>{v.member}</span>
                {prepChip(v.prep)}
              </div>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2 }}>{v.vehicle} · {v.service}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: F.mono, fontSize: 13, color: '#5FC79B' }}>${v.careFund}</div>
              <div style={{ fontFamily: F.ui, fontSize: 10, color: C.faint, fontWeight: 300 }}>Care Fund</div>
            </div>
            <window.Icon name="chevron" size={16} color={C.faint} />
          </div>
        </div>
      </div>
    </window.Card>
  );
}

function PVisits() {
  const C = window.TC, F = window.TF;
  const P = window.PD;
  const is24 = P.SHOP.is24h;
  return (
    <div>
      <PHeader title={is24 ? 'Active & Recent Dispatches' : 'Today’s Member Visits'} sub={`${P.VISITS.length} ${is24 ? 'this shift' : 'scheduled'} · ${P.SHOP.date} · tap any ${is24 ? 'dispatch' : 'visit'} to open the detail`} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {P.VISITS.map(v => <PVisitCard key={v.id} v={v} />)}
      </div>
    </div>
  );
}

// ─── B · Service Profile Editor ─────────────────────────────
function Check({ on, onClick, label, sub }) {
  const C = window.TC, F = window.TF;
  return (
    <button className="tiloo-tap" onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left',
      background: 'none', border: 'none', cursor: 'pointer', padding: '10px 0',
    }}>
      <div style={{
        width: 22, height: 22, borderRadius: 5, flexShrink: 0,
        background: on ? C.forest : 'transparent', border: `1px solid ${on ? C.forestHi : C.lineHi}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {on && <window.Icon name="check" size={14} color={C.gold} />}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: F.ui, fontSize: 14, color: C.cream }}>{label}</div>
        {sub && <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300, marginTop: 1 }}>{sub}</div>}
      </div>
    </button>
  );
}

function PProfile() {
  const ctx = usePC(window.PCtx);
  const C = window.TC, F = window.TF;
  const p = ctx.profile;
  const partsOptions = ['OE-grade', 'OEM', 'Aftermarket'];
  return (
    <div>
      <PHeader title="Your Service Profile" sub="This is exactly what members read in Raymond’s pre-visit brief. Tell your story." />
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 24, alignItems: 'start' }}>
        {/* editor */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <window.Card>
            <window.Section style={{ marginBottom: 6 }}>Certifications & Standards</window.Section>
            <Check on={p.ase} onClick={() => ctx.setProfile({ ase: !p.ase })} label="ASE Certified" sub="Verified annually by TILOO" />
            <window.Divider style={{ margin: '4px 0' }} />
            <div style={{ padding: '12px 0' }}>
              <div style={{ fontFamily: F.ui, fontSize: 14, color: C.cream, marginBottom: 10 }}>Parts policy</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {partsOptions.map(o => (
                  <button key={o} className="tiloo-tap" onClick={() => ctx.setProfile({ parts: o })} style={{
                    flex: 1, padding: '9px 0', borderRadius: 6, cursor: 'pointer', fontFamily: F.ui, fontSize: 13,
                    background: p.parts === o ? C.gold : 'rgba(255,255,255,0.04)', color: p.parts === o ? C.charcoal : C.sub,
                    border: `0.5px solid ${p.parts === o ? C.gold : C.line}`,
                  }}>{o}</button>
                ))}
              </div>
            </div>
            <window.Divider style={{ margin: '4px 0' }} />
            <div style={{ padding: '12px 0' }}>
              <div style={{ fontFamily: F.ui, fontSize: 14, color: C.cream, marginBottom: 10 }}>Warranty</div>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 6, padding: '10px 12px' }}>
                  <div style={{ fontFamily: F.mono, fontSize: 16, color: C.cream }}>{p.warrantyMonths} mo</div>
                  <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300 }}>Months</div>
                </div>
                <div style={{ flex: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 6, padding: '10px 12px' }}>
                  <div style={{ fontFamily: F.mono, fontSize: 16, color: C.cream }}>{p.warrantyMiles}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300 }}>Miles</div>
                </div>
              </div>
            </div>
          </window.Card>

          {/* in your own words */}
          <window.Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
              <window.Section>In Your Own Words</window.Section>
              <span style={{ fontFamily: F.mono, fontSize: 12, color: p.words.length > 280 ? C.red : C.faint }}>{p.words.length}/280</span>
            </div>
            <textarea value={p.words} maxLength={280} onChange={e => ctx.setProfile({ words: e.target.value })} style={{
              width: '100%', minHeight: 90, resize: 'none', background: 'rgba(0,0,0,0.2)',
              border: `0.5px solid ${C.line}`, borderRadius: 6, padding: 12, color: C.cream,
              fontFamily: F.ui, fontSize: 14, fontWeight: 300, lineHeight: 1.5, outline: 'none',
            }} />
          </window.Card>

          {/* photos + response */}
          <window.Card>
            <window.Section style={{ marginBottom: 12 }}>Photos · max 4</window.Section>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
              {p.photos.map((ph, i) => <window.Placeholder key={i} label={ph} h={78} />)}
            </div>
            <window.Divider style={{ margin: '16px 0 12px' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <window.Icon name="clock" size={17} color={C.gold} />
              <span style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300 }}>
                Members expect a response within <span style={{ color: C.cream }}>{p.responseExpect}</span>. Your current average: <span style={{ color: '#5FC79B' }}>{p.responseAvg}</span>.
              </span>
            </div>
          </window.Card>

          <window.Btn kind="primary" onClick={() => ctx.toast('Profile saved — members will see this on their next brief')}>
            Save & preview
          </window.Btn>
        </div>

        {/* live preview — what the member sees */}
        <div style={{ position: 'sticky', top: 0 }}>
          <window.Section style={{ marginBottom: 12 }}>Member Preview · Raymond’s Brief</window.Section>
          <window.Card pad={0} style={{ borderColor: 'rgba(55,138,221,0.35)' }}>
            <div style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <window.Icon name="shield" size={15} color={C.gold} />
                <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.04em', color: C.gold }}>TILOO CERTIFIED PRO</span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {[['ASE', p.ase ? 'Yes' : 'No'], ['Warranty', `${p.warrantyMonths}mo/${p.warrantyMiles}`], ['Parts', p.parts]].map(([l, val], i) => (
                  <div key={i} style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: 5, padding: '9px 10px' }}>
                    <div style={{ fontFamily: F.ui, fontSize: 10, color: C.faint, fontWeight: 300 }}>{l}</div>
                    <div style={{ fontFamily: F.ui, fontSize: 12, color: C.cream, marginTop: 3 }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
            <window.Divider />
            <div style={{ padding: 16 }}>
              <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300, letterSpacing: '0.06em', marginBottom: 6 }}>IN THEIR OWN WORDS</div>
              <div style={{ fontFamily: F.serif, fontSize: 15, color: C.cream, fontStyle: 'italic', lineHeight: 1.5 }}>“{p.words}”</div>
            </div>
          </window.Card>
        </div>
      </div>
    </div>
  );
}

// ─── C · Member Visit Detail (PVisitDetail) ─────────────────
const TIER_STARS = { 1: 30, 2: 20, 3: 50 };

function PVisit() {
  const ctx = usePC(window.PCtx);
  const C = window.TC, F = window.TF;
  const SHOP = window.PD.SHOP;
  const v = window.PD.VISITS.find(x => x.id === ctx.visitId) || window.PD.VISITS[0];
  const submitted = ctx.submitted[v.id];
  const tierNum = SHOP.tierNum || 1;
  const award = TIER_STARS[tierNum] || 30;
  const hasCare = !SHOP.is24h;

  return (
    <div>
      <button onClick={() => ctx.nav('visits')} className="tiloo-tap" style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: C.sub, fontFamily: F.ui, fontSize: 13, marginBottom: 18, padding: 0, whiteSpace: 'nowrap' }}>
        <window.Icon name="back" size={16} color={C.sub} /> Back to {SHOP.visitsLabel.toLowerCase()}
      </button>

      {/* member header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <PAvatar initials={v.initials} size={56} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontFamily: F.serif, fontSize: 26, color: C.cream, fontWeight: 500 }}>{v.member}</span>
            {prepChip(v.prep)}
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, marginTop: 3 }}>{v.time} · {v.service}{v.eta ? ` · ${v.eta}` : ''}</div>
        </div>
      </div>

      {/* vehicle + standing */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 18 }}>
        <window.Card>
          <window.Section style={{ marginBottom: 12 }}>Vehicle</window.Section>
          <div style={{ fontFamily: F.ui, fontSize: 17, fontWeight: 600, color: C.cream }}>{v.vehicle}</div>
          <div style={{ display: 'flex', gap: 22, marginTop: 12 }}>
            <div><div style={{ fontFamily: F.mono, fontSize: 14, color: C.cream }}>{v.mileage.toLocaleString()}</div><div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300, marginTop: 2 }}>Miles</div></div>
            <div style={{ width: 0.5, background: C.line }} />
            <div><div style={{ fontFamily: F.mono, fontSize: 14, color: C.cream }}>···{v.vin}</div><div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300, marginTop: 2 }}>VIN</div></div>
          </div>
        </window.Card>
        {/* Care Fund (forest) + Stars (gold) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ background: 'rgba(15,76,53,0.28)', border: `0.5px solid ${C.forestHi}`, borderRadius: 6, padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontFamily: F.mono, fontSize: 22, color: '#5FC79B' }}>${hasCare ? v.careFund : 0}</div>
            <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300, marginTop: 5, lineHeight: 1.35 }}>{hasCare ? 'Care Fund — available toward today’s service' : 'Care Fund — not applied to roadside dispatch'}</div>
          </div>
          <div style={{ background: 'rgba(200,169,110,0.10)', border: `0.5px solid rgba(200,169,110,0.3)`, borderRadius: 6, padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <window.Stars amount={v.stars} size={18} mono />
            <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.faint, fontWeight: 300, marginTop: 6, lineHeight: 1.35 }}>Stars balance · {v.stars >= 750 ? 'Gold member' : v.stars >= 250 ? 'Silver member' : 'Member'}</div>
          </div>
        </div>
      </div>

      {/* Cassandra + Raymond */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 18 }}>
        <window.Card accent={C.gold}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <window.AgentAvatar agent="cassandra" size={26} />
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 600, color: C.gold, letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>WHAT CASSANDRA FOUND</span>
          </div>
          {v.cassandra.map((c, i) => {
            const isRecall = /recall/i.test(c);
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < v.cassandra.length - 1 ? 10 : 0 }}>
                <window.Chip color={isRecall ? C.red : C.gold}>{isRecall ? 'Recall' : 'Maint'}</window.Chip>
                <span style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.45, flex: 1 }}>{c}</span>
              </div>
            );
          })}
        </window.Card>
        <window.Card accent={C.blue}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <window.AgentAvatar agent="raymond" size={26} />
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 600, color: C.blue, letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>WHAT RAYMOND TOLD THEM</span>
          </div>
          <div style={{ fontFamily: F.serif, fontSize: 14.5, color: C.cream, fontStyle: 'italic', lineHeight: 1.55, borderLeft: `2px solid ${C.blue}`, paddingLeft: 12 }}>“{v.raymond}”</div>
        </window.Card>
      </div>

      {/* visit history at this shop */}
      <window.Section style={{ marginBottom: 12 }}>Visit History at {SHOP.name}</window.Section>
      <window.Card style={{ marginBottom: 24 }}>
        {v.firstVisit || !v.history || v.history.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 0' }}>
            <div style={{ width: 38, height: 38, borderRadius: 19, background: 'rgba(200,169,110,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <window.Icon name="sparkle" size={18} color={C.gold} />
            </div>
            <div style={{ fontFamily: F.serif, fontSize: 16, color: C.cream, fontStyle: 'italic' }}>First visit — make it count.</div>
          </div>
        ) : (
          v.history.slice(0, 3).map((h, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '11px 0', borderBottom: i < Math.min(v.history.length, 3) - 1 ? `0.5px solid ${C.line}` : 'none' }}>
              <div style={{ fontFamily: F.mono, fontSize: 12, color: C.faint, width: 78, flexShrink: 0 }}>{h.date}</div>
              <div style={{ flex: 1, fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 300 }}>{h.service}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                <window.Icon name="star" size={13} color={C.gold} fill />
                <span style={{ fontFamily: F.mono, fontSize: 13, color: C.goldSoft }}>{h.rating.toFixed(1)}</span>
              </div>
            </div>
          ))
        )}
      </window.Card>

      {/* post-visit confirmation */}
      <window.Section style={{ marginBottom: 12 }}>Post-Visit Confirmation</window.Section>
      <window.Card>
        {submitted ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0' }}>
            <div style={{ width: 40, height: 40, borderRadius: 20, background: 'rgba(95,199,155,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <window.Icon name="check" size={20} color="#5FC79B" />
            </div>
            <div>
              <div style={{ fontFamily: F.ui, fontSize: 15, fontWeight: 500, color: C.cream }}>Service complete · webhook sent</div>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2 }}>{submitted.member} awarded {submitted.stars} Stars · rating prompt triggered</div>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
              <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.5, flex: 1 }}>
                Confirming sends the completion webhook, awards Stars, and triggers {v.member.split(' ')[0]}’s rating prompt.
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 6, background: 'rgba(200,169,110,0.12)', border: `0.5px solid rgba(200,169,110,0.3)`, flexShrink: 0, whiteSpace: 'nowrap' }}>
                <window.Icon name="star" size={14} color={C.gold} fill />
                <span style={{ fontFamily: F.mono, fontSize: 13, color: C.goldSoft }}>{award}</span>
                <span style={{ fontFamily: F.ui, fontSize: 11, color: C.faint, fontWeight: 300 }}>· Tier {tierNum}</span>
              </div>
            </div>
            <window.Btn kind="primary" full onClick={() => ctx.submitVisit(v.id, v.member, award)}>
              Confirm service complete
            </window.Btn>
          </div>
        )}
      </window.Card>
    </div>
  );
}

// ─── D · Performance Dashboard ──────────────────────────────
function PPerformance() {
  const C = window.TC, F = window.TF;
  const p = window.PD.PERFORMANCE;
  return (
    <div>
      <PHeader title="Your Performance" sub="Your data only. We never show you competitor or market comparisons." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, marginBottom: 18 }}>
        <window.Card>
          <window.Section style={{ marginBottom: 10 }}>Members Served</window.Section>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontFamily: F.ui, fontSize: 34, fontWeight: 600, color: C.cream }}>{p.served.value}</span>
            <Trend v={p.served.trend} />
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300, marginTop: 6 }}>vs. {p.served.prior} last month</div>
        </window.Card>
        <window.Card>
          <window.Section style={{ marginBottom: 10 }}>Return Visit Rate</window.Section>
          <div style={{ fontFamily: F.ui, fontSize: 34, fontWeight: 600, color: C.cream }}>{p.returnRate}%</div>
          <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300, marginTop: 6 }}>came back within 90 days</div>
        </window.Card>
        <window.Card>
          <window.Section style={{ marginBottom: 10 }}>New via Referral</window.Section>
          <div style={{ fontFamily: F.ui, fontSize: 34, fontWeight: 600, color: C.cream }}>{p.referrals}</div>
          <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300, marginTop: 6 }}>members recommended you</div>
        </window.Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
        {/* satisfaction */}
        <window.Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <window.Section>Satisfaction Breakdown</window.Section>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <window.Icon name="star" size={16} color={C.gold} fill />
              <span style={{ fontFamily: F.mono, fontSize: 18, color: C.cream }}>{p.satisfaction.avg}</span>
            </div>
          </div>
          {p.satisfaction.ratings.map((r, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '9px 0', borderBottom: i < p.satisfaction.ratings.length - 1 ? `0.5px solid ${C.line}` : 'none' }}>
              <window.Icon name="star" size={14} color={C.gold} fill style={{ marginTop: 1, flexShrink: 0 }} />
              <span style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.4 }}>{r}</span>
            </div>
          ))}
        </window.Card>

        {/* brief impact */}
        <window.Card>
          <window.Section style={{ marginBottom: 14 }}>Pre-Visit Brief Impact</window.Section>
          <div style={{ fontFamily: F.serif, fontSize: 21, color: C.cream, lineHeight: 1.3, marginBottom: 6 }}>
            <span style={{ color: C.gold }}>{p.briefImpact.yes} of {p.briefImpact.total}</span> members said the brief helped them feel prepared.
          </div>
          <div style={{ margin: '16px 0 8px' }}>
            <window.ProgressBar value={p.briefImpact.yes / p.briefImpact.total} fill={C.gold} height={4} />
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.faint, fontWeight: 300 }}>{Math.round(p.briefImpact.yes / p.briefImpact.total * 100)}% felt ready walking in</div>
        </window.Card>
      </div>
    </div>
  );
}

Object.assign(window, { PDashboard, PVisits, PProfile, PVisit, PPerformance });
