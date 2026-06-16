// admin-members.jsx — Section 02 · Member Management
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;

  const bonusTone = b => b.startsWith('Active') ? 'green' : b === 'Used' ? 'grey' : b === 'Expired' ? 'red' : 'grey';
  const statusTone = s => s === 'Active' ? 'green' : s === 'Lapsed' ? 'amber' : 'red';

  function Eng({ v }) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <div style={{ width: 44 }}><window.Progress value={v / 10} fill={v >= 7 ? AC.green : v >= 4 ? AC.amber : AC.red} h={5} /></div>
        <span style={{ fontFamily: AF.mono, fontSize: 11, color: AC.text2 }}>{v}</span>
      </div>
    );
  }

  function DetailPanel({ m, onClose }) {
    const ctx = React.useContext(window.AdminCtx);
    const [tab, setTab] = useState('overview');
    const AD = window.AD;
    if (!m) return null;
    const tone = AD.TIERS[m.tier].tone;
    const activity = [
      ['star', 'purple', 'Earned 50★ · Cassandra recall ack', '2h ago'],
      ['truck', 'blue', 'Booking confirmed · Wolfpen', '1d ago'],
      ['brain', 'amber', 'Raymond pre-visit brief opened', '1d ago'],
      ['star', 'forest', 'Redeemed 880★ · hand wash', '3d ago'],
      ['home', 'gold', 'App opened', '3d ago'],
    ];
    const bookings = [
      ['Jun 6', 'Stage 1 consult', 'T2', '$340', '$306', '+34', 'Received'],
      ['Mar 2', 'Annual inspection', 'T2', '$210', '$189', '+20', 'Received'],
    ];
    const adminRole = ['super', 'ops', 'platform'].includes(ctx.role);
    return (
      <>
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 99, background: 'rgba(35,31,32,0.4)' }} />
        <div onClick={e => e.stopPropagation()} className="adm-scroll" style={{ position: 'fixed', right: 0, top: 48, height: 'calc(100vh - 48px)', width: 480, maxWidth: '94vw', background: AC.surface, overflowY: 'auto', boxShadow: '-4px 0 24px rgba(35,31,32,0.12)', zIndex: 100 }}>
          <div style={{ padding: '18px 22px', borderBottom: `0.5px solid ${AC.border}`, display: 'flex', alignItems: 'center', gap: 14, position: 'sticky', top: 0, background: AC.surface, zIndex: 2 }}>
            <window.Avatar initials={m.initials} size={48} tone={tone} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: AF.ui, fontSize: 18, fontWeight: 600, color: AC.text }}>{m.name}</div>
              <div style={{ fontFamily: AF.mono, fontSize: 11, color: AC.text3, marginTop: 2 }}>{m.id} · {m.joined} · {m.market}</div>
            </div>
            <button className="adm-tap" onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, background: AC.surface2, border: `0.5px solid ${AC.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><window.AIcon name="close" size={15} color={AC.text2} /></button>
          </div>
          <div style={{ padding: '14px 22px 0' }}>
            <window.TabPills tabs={[{key:'overview',label:'Overview'},{key:'activity',label:'Activity'},{key:'bookings',label:'Bookings'},{key:'admin',label:'Admin'}]} active={tab} onChange={setTab} />
          </div>
          <div style={{ padding: 22 }}>
            {tab === 'overview' && (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                  <window.ACard pad={14}><window.Caps>Stars balance</window.Caps><div style={{ fontFamily: AF.ui, fontSize: 26, fontWeight: 500, color: AC.goldText, marginTop: 6 }}>{m.stars.toLocaleString()}★</div></window.ACard>
                  <window.ACard pad={14}><window.Caps>Care Fund</window.Caps><div style={{ fontFamily: AF.ui, fontSize: 26, fontWeight: 500, color: AC.forest, marginTop: 6 }}>${m.care}</div></window.ACard>
                </div>
                <window.ACard pad={14} style={{ marginBottom: 12 }}>
                  <Row label="Membership tier"><window.AChip tone={tone}>{AD.TIERS[m.tier].label}</window.AChip></Row>
                  <Row label="Signing bonus"><window.AChip tone={bonusTone(m.bonus)}>{m.bonus}</window.AChip></Row>
                  <Row label="Status"><window.AChip tone={statusTone(m.status)} dot>{m.status}</window.AChip></Row>
                  <Row label="Referral source"><span style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text }}>{m.ref}</span></Row>
                </window.ACard>
                <window.ACard pad={14}>
                  <window.Caps style={{ marginBottom: 8 }}>Vehicle & subscription</window.Caps>
                  <div style={{ fontFamily: AF.ui, fontSize: 14, fontWeight: 500, color: AC.text }}>{m.vehicle}</div>
                  <div style={{ fontFamily: AF.mono, fontSize: 11.5, color: AC.text3, marginTop: 4 }}>VIN ···{m.vin} · Stripe {m.sub}</div>
                </window.ACard>
              </div>
            )}
            {tab === 'activity' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {activity.map((a, i) => (
                  <div key={i} style={{ display: 'flex', gap: 11, padding: '11px 0', borderBottom: i < activity.length - 1 ? `0.5px solid ${AC.border}` : 'none' }}>
                    <div style={{ width: 28, height: 28, borderRadius: 7, background: window.A.TONE_BG[a[1]], display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><window.AIcon name={a[0]} size={15} color={window.A.TONE[a[1]]} /></div>
                    <div style={{ flex: 1 }}><div style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text }}>{a[2]}</div><div style={{ fontFamily: AF.mono, fontSize: 10.5, color: AC.text3, marginTop: 2 }}>{a[3]}</div></div>
                  </div>
                ))}
              </div>
            )}
            {tab === 'bookings' && (
              <window.Table cols={[{label:'Date'},{label:'Service'},{label:'Tier'},{label:'Retail'},{label:'Member'},{label:'★'},{label:'Webhook'}]}>
                {bookings.map((b, i) => <window.TR key={i}><window.TD mono>{b[0]}</window.TD><window.TD>{b[1]}</window.TD><window.TD>{b[2]}</window.TD><window.TD mono color={AC.text3}>{b[3]}</window.TD><window.TD mono>{b[4]}</window.TD><window.TD mono color={AC.goldText}>{b[5]}</window.TD><window.TD><window.AChip tone="green">{b[6]}</window.AChip></window.TD></window.TR>)}
              </window.Table>
            )}
            {tab === 'admin' && (
              adminRole ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <window.ACard pad={14}>
                    <window.Caps style={{ marginBottom: 8 }}>Manual Stars adjustment</window.Caps>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input placeholder="±Stars" style={{ ...window.A.inputStyle, width: 100 }} />
                      <input placeholder="Reason (required)" style={{ ...window.A.inputStyle, flex: 1 }} />
                    </div>
                    <div style={{ marginTop: 10 }}><window.ABtn kind="primary" small onClick={() => ctx.confirm({ title: 'Manual Stars adjustment', danger: true, restate: `Adjust ${m.name}'s Stars balance. A reason is required and this writes to the audit log.`, confirmLabel: 'Apply adjustment', onConfirm: () => ctx.toast(`Stars adjusted for ${m.name} · logged`, 'gold') })}>Apply adjustment</window.ABtn></div>
                  </window.ACard>
                  {ctx.role === 'super' && <window.ACard pad={14}><window.Caps style={{ marginBottom: 8 }}>Signing bonus override</window.Caps><div style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text2, marginBottom: 10 }}>Super Admin only. Requires reason.</div><window.ABtn kind="outline" small onClick={() => ctx.confirm({ title: 'Signing bonus override', danger: true, restate: `Override the signing bonus state for ${m.name}.`, confirmLabel: 'Override', onConfirm: () => ctx.toast('Signing bonus overridden · logged', 'gold') })}>Override bonus</window.ABtn></window.ACard>}
                  <window.ACard pad={14}>
                    <window.Caps style={{ marginBottom: 8 }}>Subscription</window.Caps>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <window.ABtn kind="outlineFaint" small onClick={() => ctx.confirm({ title: 'Cancel membership', danger: true, restate: `Cancel ${m.name}'s TILOO membership.`, confirmLabel: 'Cancel membership', onConfirm: () => ctx.toast('Membership cancelled · logged', 'red') })}>Cancel</window.ABtn>
                      <window.ABtn kind="outlineFaint" small onClick={() => ctx.toast('Notification sent to ' + m.name, 'blue')}>Send notification</window.ABtn>
                    </div>
                  </window.ACard>
                </div>
              ) : <window.EmptyState icon="lock" tone="grey" title="Operations role required" sub="Admin actions are available to Operations role and above." />
            )}
          </div>
        </div>
      </>
    );
  }
  function Row({ label, children }) {
    return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: `0.5px solid ${AC.border}` }}><span style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text2 }}>{label}</span>{children}</div>;
  }

  function SMembers() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    const [view, setView] = useState('list');
    const [sel, setSel] = useState(null);
    const [q, setQ] = useState('');
    const analyst = ctx.role === 'analyst';
    const rows = AD.MEMBERS.filter(m => !q || m.name.toLowerCase().includes(q.toLowerCase()) || m.id.toLowerCase().includes(q.toLowerCase()));
    return (
      <div>
        <window.SectionHead title="Member Management" sub={`${AD.PLATFORM.members} active members · ${AD.PLATFORM.founding} founding · ${AD.PLATFORM.standard} standard`}
          right={<><window.TabPills tabs={[{key:'list',label:'List'},{key:'cohort',label:'Cohorts'}]} active={view} onChange={setView} /><window.ABtn kind="outline" icon="download" onClick={() => ctx.toast('Member CSV queued for export', 'blue')}>Export CSV</window.ABtn></>} />
        {view === 'list' ? (
          <>
            <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: AC.surface, border: `0.5px solid ${AC.borderHi}`, borderRadius: 8, padding: '7px 11px', width: 260 }}>
                <window.AIcon name="search" size={15} color={AC.text3} />
                <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name or member ID…" style={{ border: 'none', outline: 'none', background: 'transparent', fontFamily: AF.ui, fontSize: 13, width: '100%' }} />
              </div>
              <window.Pill icon="filter">Tier</window.Pill>
              <window.Pill icon="filter">Status</window.Pill>
              <window.Pill icon="filter">Signing bonus</window.Pill>
              <window.Pill icon="filter">Stars range</window.Pill>
            </div>
            <window.Table cols={[{label:'Member'},{label:'Email'},{label:'Joined'},{label:'Tier'},{label:'Stars',align:'right'},{label:'Care Fund',align:'right'},{label:'Engagement'},{label:'Signing bonus'},{label:'Status'}]}>
              {rows.map(m => (
                <window.TR key={m.id} onClick={() => setSel(m)}>
                  <window.TD>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <window.Avatar initials={m.initials} size={32} tone={AD.TIERS[m.tier].tone} />
                      <div><div style={{ fontFamily: AF.ui, fontSize: 13, fontWeight: 500, color: AC.text }}>{m.name}</div><div style={{ fontFamily: AF.mono, fontSize: 10, color: AC.text3 }}>{m.id}</div></div>
                    </div>
                  </window.TD>
                  <window.TD mono color={AC.text2} style={analyst ? { filter: 'blur(4px)' } : {}}>{m.email}</window.TD>
                  <window.TD color={AC.text2}>{m.joined}</window.TD>
                  <window.TD><window.AChip tone={AD.TIERS[m.tier].tone}>{AD.TIERS[m.tier].label}</window.AChip></window.TD>
                  <window.TD mono align="right" color={AC.goldText}>{m.stars.toLocaleString()}</window.TD>
                  <window.TD mono align="right" color={AC.forest}>${m.care}</window.TD>
                  <window.TD><Eng v={m.eng} /></window.TD>
                  <window.TD><window.AChip tone={bonusTone(m.bonus)}>{m.bonus}</window.AChip></window.TD>
                  <window.TD><window.AChip tone={statusTone(m.status)} dot>{m.status}</window.AChip></window.TD>
                </window.TR>
              ))}
            </window.Table>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
              <span style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text3 }}>Showing {rows.length} of {AD.PLATFORM.members} · 50 per page</span>
              <div style={{ display: 'flex', gap: 6 }}><window.ABtn kind="outlineFaint" small>Previous</window.ABtn><window.ABtn kind="outline" small>Next</window.ABtn></div>
            </div>
          </>
        ) : (
          <window.ACard>
            <window.SubHead right={<window.ABtn kind="outline" icon="download" small onClick={() => ctx.toast('Cohort PDF queued', 'blue')}>Export PDF</window.ABtn>}>Acquisition cohort retention</window.SubHead>
            <window.CohortGrid colLabels={AD.COHORT_COLS} rows={AD.COHORTS} />
            <div style={{ marginTop: 16 }}>
              <window.ACard leftAccent="purple" pad={14}>
                <window.Caps style={{ color: AC.purple, marginBottom: 6 }}>Agentic insight</window.Caps>
                <div style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text, lineHeight: 1.55 }}>Founding members retain 12 points higher than standard members at 90 days. The signing bonus got them in — the Stars program is keeping them.</div>
              </window.ACard>
            </div>
          </window.ACard>
        )}
        <DetailPanel m={sel} onClose={() => setSel(null)} />
      </div>
    );
  }

  window.ADMIN_SECTIONS.members = SMembers;
})();
