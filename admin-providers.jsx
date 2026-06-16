// admin-providers.jsx — Section 03 · Provider Management
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;
  const tierTone = t => t >= 3 ? 'forest' : t === 2 ? 'gold' : 'blue';

  function Stars({ v, size = 13 }) {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
        {[1,2,3,4,5].map(i => <window.AIcon key={i} name="star" size={size} color={i <= Math.round(v) ? AC.gold : AC.surface3} fill />)}
        <span style={{ fontFamily: AF.mono, fontSize: 11.5, color: AC.text2, marginLeft: 4 }}>{v.toFixed(1)}</span>
      </span>
    );
  }

  function ShopDetail({ s, onBack }) {
    const ctx = React.useContext(window.AdminCtx);
    const AD = window.AD;
    return (
      <div>
        <button className="adm-tap" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: AC.text2, fontFamily: AF.ui, fontSize: 13, marginBottom: 16, padding: 0 }}><window.AIcon name="chevleft" size={16} color={AC.text2} /> All shops</button>
        <div style={{ display: 'grid', gridTemplateColumns: '360px minmax(0,1fr)', gap: 20, alignItems: 'start' }}>
          {/* left identity */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <window.ACard pad={18}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span style={{ fontFamily: AF.ui, fontSize: 20, fontWeight: 600, color: AC.text }}>{s.name}</span>
                <window.AChip tone={tierTone(s.tier)}>Tier {s.tier}</window.AChip>
              </div>
              <div style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text2, marginBottom: 12 }}>{s.area} · onboarded {s.onboard}</div>
              <window.Placeholder label="Shop photo" />
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>{s.specialty.map(t => <window.AChip key={t} tone="grey">{t}</window.AChip>)}</div>
            </window.ACard>
            <window.ACard pad={18}>
              <window.Caps style={{ marginBottom: 10 }}>Certification checklist</window.Caps>
              {s.cert.map(([label, ok], i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '6px 0' }}>
                  <window.AIcon name="check" size={15} color={ok ? AC.green : AC.text3} />
                  <span style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text }}>{label}</span>
                </div>
              ))}
            </window.ACard>
            <window.ACard pad={18}>
              <window.Caps style={{ marginBottom: 10 }}>Upgrade pathway → {s.upgrade.to}</window.Caps>
              {s.upgrade.items.map(([label, val, ok], i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0', borderBottom: i < s.upgrade.items.length - 1 ? `0.5px solid ${AC.border}` : 'none' }}>
                  <span style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text2 }}>{label}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}><span style={{ fontFamily: AF.mono, fontSize: 12, color: AC.text }}>{val}</span><window.AIcon name={ok === 'ok' ? 'check' : 'close'} size={14} color={ok === 'ok' ? AC.green : AC.red} /></span>
                </div>
              ))}
            </window.ACard>
          </div>
          {/* right metrics */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
              <window.MetricCard label="Members served" value={s.visits} topAccent="blue" sub="this month" />
              <window.MetricCard label="Satisfaction" value={s.sat} topAccent="gold" sub="avg rating" />
              <window.MetricCard label="Booking volume" value={s.visits} topAccent="forest" sub="this month" />
              <window.MetricCard label="Victor engagement" value={s.victorEng + '%'} topAccent="purple" sub="cards opened" />
            </div>
            <window.ACard pad={18} style={{ marginBottom: 16 }}>
              <window.SubHead>Satisfaction · 90 days</window.SubHead>
              <window.LineChart series={[{ name: 'Satisfaction', color: AC.gold, data: s.satTrend }]} labels={['W1','','W3','','W5','','W7','','W9','','W11','']} yMin={4} yMax={5} yFmt={v => v.toFixed(1)} h={150} area />
            </window.ACard>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <window.ACard pad={18}>
                <window.SubHead>Recent member visits</window.SubHead>
                {[['Jun 6','5.0'],['Jun 5','4.8'],['Jun 4','5.0'],['Jun 2','4.6']].map((v, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 3 ? `0.5px solid ${AC.border}` : 'none' }}>
                    <span style={{ fontFamily: AF.mono, fontSize: 12, color: AC.text2 }}>{v[0]}</span>
                    <Stars v={parseFloat(v[1])} size={12} />
                  </div>
                ))}
              </window.ACard>
              <window.ACard pad={18}>
                <window.SubHead>Victor card engagement</window.SubHead>
                {[['Morning briefing','Opened','green'],['Revenue insight','Opened','green'],['Compliance flag','Dismissed','amber'],['Growth card','Acted on','blue']].map((v, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 3 ? `0.5px solid ${AC.border}` : 'none' }}>
                    <span style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text }}>{v[0]}</span>
                    <window.AChip tone={v[2]}>{v[1]}</window.AChip>
                  </div>
                ))}
              </window.ACard>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
              <window.ABtn kind="outline" small onClick={() => ctx.confirm({ title: 'Change tier', danger: true, restate: `Change ${s.name}'s TILOO Certified tier. This affects member pricing and is logged.`, confirmLabel: 'Change tier', onConfirm: () => ctx.toast(`Tier change queued for ${s.name}`, 'gold') })}>Change tier</window.ABtn>
              <window.ABtn kind="outlineFaint" small onClick={() => ctx.confirm({ title: 'Suspend shop', danger: true, restate: `Suspend ${s.name}. Members will no longer see this shop.`, confirmLabel: 'Suspend', onConfirm: () => ctx.toast(`${s.name} suspended · logged`, 'red') })}>Suspend</window.ABtn>
              <window.ABtn kind="outlineFaint" small onClick={() => ctx.toast('Victor message composer opened', 'blue')}>Send Victor message</window.ABtn>
              <window.ABtn kind="outlineFaint" small icon="external" onClick={() => ctx.toast('Opening Provider Portal as observer…', 'blue')}>View in portal</window.ABtn>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function TierKanban() {
    const AD = window.AD;
    const cols = [1, 2, 3];
    const labels = { 1: 'Tier 1', 2: 'Tier 2', 3: 'Tier 3 — first partner is the goal' };
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {cols.map(t => {
          const shops = AD.SHOPS.filter(s => s.tier === t);
          return (
            <div key={t} style={{ background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 10, padding: 12, minHeight: 240 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontFamily: AF.ui, fontSize: 13, fontWeight: 500, color: AC.text }}>{labels[t]}</span>
                <window.AChip tone={tierTone(t)}>{shops.length}</window.AChip>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {shops.map(s => {
                  const eligible = s.upgrade && s.upgrade.items.every(i => i[2] === 'ok') && t < 3;
                  return (
                    <window.ACard key={s.id} pad={12}>
                      {eligible && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: AC.goldBg, borderRadius: 5, padding: '2px 7px', marginBottom: 7 }}><window.AIcon name="up" size={11} color={AC.goldText} /><span style={{ fontFamily: AF.ui, fontSize: 9.5, fontWeight: 500, color: AC.goldText, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Upgrade eligible</span></div>}
                      <div style={{ fontFamily: AF.ui, fontSize: 13.5, fontWeight: 500, color: AC.text }}>{s.name}</div>
                      <div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginTop: 2 }}>{s.area}</div>
                      <div style={{ marginTop: 8 }}><Stars v={s.sat} size={11} /></div>
                    </window.ACard>
                  );
                })}
                {shops.length === 0 && <div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text3, fontStyle: 'italic', padding: '12px 4px' }}>No shops yet.</div>}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  function OnboardingQueue() {
    const ctx = React.useContext(window.AdminCtx);
    const AD = window.AD;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {AD.ONBOARDING.map((o, i) => (
          <window.ACard key={i} pad={16}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div><span style={{ fontFamily: AF.ui, fontSize: 15, fontWeight: 500, color: AC.text }}>{o.name}</span><span style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text3, marginLeft: 10 }}>Partner manager: {o.mgr}</span></div>
              <div style={{ display: 'flex', gap: 8 }}><window.ABtn kind="outlineFaint" small onClick={() => ctx.toast('Assigned', 'blue')}>Assign</window.ABtn><window.ABtn kind="outline" small onClick={() => ctx.toast('Reminder sent', 'gold')}>Send reminder</window.ABtn></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {o.steps.map((st, si) => (
                <React.Fragment key={si}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flex: 1 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: si < o.step ? AC.forest : si === o.step ? AC.goldBg : AC.surface2, border: `1px solid ${si <= o.step ? (si < o.step ? AC.forest : AC.gold) : AC.border}` }}>
                      {si < o.step ? <window.AIcon name="check" size={12} color="#fff" /> : <span style={{ fontFamily: AF.mono, fontSize: 10, color: si === o.step ? AC.goldText : AC.text3 }}>{si + 1}</span>}
                    </div>
                    <span style={{ fontFamily: AF.ui, fontSize: 9.5, color: AC.text3, textAlign: 'center', lineHeight: 1.2 }}>{st}</span>
                  </div>
                  {si < o.steps.length - 1 && <div style={{ height: 1.5, flex: 0.4, background: si < o.step ? AC.forest : AC.border, marginBottom: 18 }} />}
                </React.Fragment>
              ))}
            </div>
          </window.ACard>
        ))}
      </div>
    );
  }

  function SProviders() {
    const AD = window.AD;
    const [view, setView] = useState('grid');
    const [sel, setSel] = useState(null);
    if (sel) return <div><window.SectionHead title="Provider Management" sub="Shop network · Atlanta" /><ShopDetail s={sel} onBack={() => setSel(null)} /></div>;
    return (
      <div>
        <window.SectionHead title="Provider Management" sub={`${AD.SHOPS.length} TILOO Certified shops in Atlanta`}
          right={<window.TabPills tabs={[{key:'grid',label:'Shops'},{key:'tiers',label:'Tier management'},{key:'onboarding',label:'Onboarding queue',badge:3}]} active={view} onChange={setView} />} />
        {view === 'grid' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
            {AD.SHOPS.map(s => (
              <window.ACard key={s.id} pad={18} onClick={() => setSel(s)} hover>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontFamily: AF.ui, fontSize: 16, fontWeight: 600, color: AC.text }}>{s.name}</span>
                  <window.AChip tone={tierTone(s.tier)}>Tier {s.tier}</window.AChip>
                </div>
                <div style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text3, marginBottom: 12 }}>{s.area}</div>
                <div style={{ marginBottom: 12 }}><Stars v={s.sat} /></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `0.5px solid ${AC.border}`, paddingTop: 12 }}>
                  <div><div style={{ fontFamily: AF.ui, fontSize: 17, fontWeight: 500, color: AC.text }}>{s.visits}</div><div style={{ fontFamily: AF.ui, fontSize: 10.5, color: AC.text3 }}>visits / mo</div></div>
                  <div><div style={{ fontFamily: AF.ui, fontSize: 17, fontWeight: 500, color: AC.purple }}>{s.victorEng}%</div><div style={{ fontFamily: AF.ui, fontSize: 10.5, color: AC.text3 }}>Victor opens</div></div>
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}><window.AChip tone="green" dot>{s.status}</window.AChip></div>
                </div>
              </window.ACard>
            ))}
          </div>
        )}
        {view === 'tiers' && <TierKanban />}
        {view === 'onboarding' && <OnboardingQueue />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.providers = SProviders;
})();
