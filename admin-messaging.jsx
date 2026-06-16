// admin-messaging.jsx — Section 11 · Messaging & Comms
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;

  const AUDIENCE = ['All Members','Founding Members','Standard Members','Market: Atlanta','Stars > 500','Last active > 14d','Signing bonus: Active','Bonus: Expiring soon','No WYR booking yet','High engagement','Low engagement'];

  function Composer({ provider }) {
    const ctx = React.useContext(window.AdminCtx);
    const AD = window.AD;
    const [chips, setChips] = useState(provider ? ['All Shops'] : ['Founding Members','Stars > 500']);
    const [channel, setChannel] = useState('In-app');
    const [tplOpen, setTplOpen] = useState(false);
    const [confirmTyped, setConfirmTyped] = useState('');
    const [sending, setSending] = useState(false);
    const size = provider ? 3 : 427;
    const provAudience = ['All Shops','By Tier','By Market','Satisfaction quartile','Victor engagement: Low'];
    const pool = provider ? provAudience : AUDIENCE;
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '40% 60%', gap: 18, alignItems: 'start' }}>
        {/* history */}
        <window.ACard pad={0}>
          <div style={{ padding: '12px 16px', borderBottom: `0.5px solid ${AC.border}` }}><window.SubHead style={{ marginBottom: 0 }}>Campaign history</window.SubHead></div>
          {AD.CAMPAIGNS.map((c, i) => (
            <div key={i} className="adm-row" style={{ padding: '12px 16px', borderBottom: i < AD.CAMPAIGNS.length - 1 ? `0.5px solid ${AC.border}` : 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ fontFamily: AF.ui, fontSize: 13, fontWeight: 500, color: AC.text }}>{c.name}</span><span style={{ fontFamily: AF.mono, fontSize: 10.5, color: AC.text3 }}>{c.date}</span></div>
              <div style={{ display: 'flex', gap: 14, marginTop: 6 }}><Meta l="Audience" v={c.size} /><Meta l="Open" v={c.open} /><Meta l="Action" v={c.action} /></div>
            </div>
          ))}
        </window.ACard>
        {/* composer */}
        <window.ACard pad={18}>
          <window.SubHead right={<window.ABtn kind="outlineFaint" small icon="doc" onClick={() => setTplOpen(true)}>Templates</window.ABtn>}>{provider ? 'Provider broadcast' : 'Campaign composer'}</window.SubHead>
          <window.Field label="Campaign name"><input style={window.A.inputStyle} placeholder="e.g. June Stars milestone" /></window.Field>
          <window.Field label="Audience">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
              {chips.map(c => <span key={c} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: AC.goldBg, border: `0.5px solid ${AC.gold}55`, borderRadius: 6, padding: '4px 8px', fontFamily: AF.ui, fontSize: 11.5, color: AC.goldText }}>{c}<span onClick={() => setChips(ch => ch.filter(x => x !== c))} style={{ cursor: 'pointer' }}><window.AIcon name="close" size={11} color={AC.goldText} /></span></span>)}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {pool.filter(a => !chips.includes(a)).slice(0, 6).map(a => <button key={a} className="adm-tap" onClick={() => setChips(ch => [...ch, a])} style={{ cursor: 'pointer', background: AC.surface, border: `0.5px dashed ${AC.borderHi}`, borderRadius: 6, padding: '4px 8px', fontFamily: AF.ui, fontSize: 11.5, color: AC.text2 }}>+ {a}</button>)}
            </div>
            <div style={{ marginTop: 10, fontFamily: AF.ui, fontSize: 12.5, color: AC.text }}><b style={{ color: AC.goldText }}>{size}{provider ? ' shops' : ' members'}</b> match this audience</div>
          </window.Field>
          <div style={{ display: 'flex', gap: 10 }}>
            <window.Field label="Channel"><select value={channel} onChange={e => setChannel(e.target.value)} style={{ ...window.A.inputStyle, appearance: 'none' }}><option>In-app</option><option>Push</option><option>Email</option><option>All three</option></select></window.Field>
            <window.Field label="Message type"><select style={{ ...window.A.inputStyle, appearance: 'none' }}><option>Informational</option><option>Promotional</option><option>Alert</option><option>Phase 2 tease</option></select></window.Field>
          </div>
          {!provider && <window.Field label="Subject (email)"><input style={window.A.inputStyle} placeholder="Subject line…" /></window.Field>}
          <window.Field label="Message body" hint={!provider ? 'Variables: {{member_name}} · {{stars_balance}} · {{signing_bonus_days}} · {{care_fund_balance}}' : 'Arrives in the shop’s Victor inbox with a “From TILOO” badge.'}>
            <textarea defaultValue={provider ? 'Team — a quick note from TILOO HQ…' : 'Hi {{member_name}}, you’re at {{stars_balance}}★ — that’s a hand wash away!'} style={{ ...window.A.inputStyle, minHeight: 80, resize: 'none' }} />
          </window.Field>
          <div style={{ display: 'flex', gap: 10 }}>
            <window.Field label="CTA (optional)"><select style={{ ...window.A.inputStyle, appearance: 'none' }}><option>None</option><option>Open app</option><option>Open Stars</option><option>Open WYR booking</option><option>Open Forrest events</option></select></window.Field>
            <window.Field label="Schedule"><select style={{ ...window.A.inputStyle, appearance: 'none' }}><option>Send now</option><option>Schedule…</option></select></window.Field>
          </div>
          <window.ABtn kind="primary" full onClick={() => setSending(true)}>Send broadcast</window.ABtn>
        </window.ACard>

        <window.Modal open={tplOpen} onClose={() => setTplOpen(false)} title="Template library" width={420}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {AD.TEMPLATES.map(t => <button key={t} className="adm-tap" onClick={() => { setTplOpen(false); ctx.toast(`Loaded template: ${t}`, 'gold'); }} style={{ textAlign: 'left', background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 8, padding: '11px 14px', cursor: 'pointer', fontFamily: AF.ui, fontSize: 13, color: AC.text }}>{t}</button>)}
          </div>
        </window.Modal>

        <window.Modal open={sending} onClose={() => { setSending(false); setConfirmTyped(''); }} title="Confirm broadcast" danger width={440}>
          <div style={{ fontFamily: AF.ui, fontSize: 13.5, color: AC.text2, lineHeight: 1.6, marginBottom: 14 }}>Sending to <b style={{ color: AC.text }}>{size} {provider ? 'shops' : 'members'}</b> via <b style={{ color: AC.text }}>{channel}</b>, now.</div>
          {size > 100 && <window.Field label='Type "SEND" to confirm a broadcast over 100 members'><input value={confirmTyped} onChange={e => setConfirmTyped(e.target.value)} style={window.A.inputStyle} placeholder="SEND" /></window.Field>}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <window.ABtn kind="outline" onClick={() => { setSending(false); setConfirmTyped(''); }}>Cancel</window.ABtn>
            <window.ABtn kind="green" disabled={size > 100 && confirmTyped !== 'SEND'} onClick={() => { setSending(false); setConfirmTyped(''); ctx.toast(`Broadcast sent to ${size} ${provider ? 'shops' : 'members'} · logged`, 'green'); }}>Send now</window.ABtn>
          </div>
        </window.Modal>
      </div>
    );
  }
  function Meta({ l, v }) { return <div><div style={{ fontFamily: AF.ui, fontSize: 9.5, color: AC.text3, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{l}</div><div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text2, marginTop: 1 }}>{v}</div></div>; }

  function Support() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    const [sel, setSel] = useState(AD.TICKETS[0]);
    const slaTone = { 'On track':'green', 'At risk':'amber', 'Breached':'red' };
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '40% 60%', gap: 18, alignItems: 'start' }}>
        <window.ACard pad={0}>
          <div style={{ padding: '12px 16px', borderBottom: `0.5px solid ${AC.border}`, display: 'flex', justifyContent: 'space-between' }}><window.SubHead style={{ marginBottom: 0 }}>Open tickets</window.SubHead><span style={{ fontFamily: AF.mono, fontSize: 11, color: AC.text3 }}>SLA 4h</span></div>
          {AD.TICKETS.map(t => (
            <div key={t.id} className="adm-row" onClick={() => setSel(t)} style={{ padding: '12px 16px', borderBottom: `0.5px solid ${AC.border}`, cursor: 'pointer', background: sel.id === t.id ? AC.surface2 : 'transparent', borderLeft: sel.id === t.id ? `2px solid ${AC.gold}` : '2px solid transparent' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}><span style={{ fontFamily: AF.ui, fontSize: 13, fontWeight: 500, color: AC.text }}>{t.who}</span><window.AChip tone={t.tone}>{t.cat}</window.AChip><span style={{ flex: 1 }} /><window.AChip tone={slaTone[t.sla]}>{t.sla}</window.AChip></div>
              <div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.preview}</div>
              <div style={{ fontFamily: AF.mono, fontSize: 10, color: AC.text3, marginTop: 4 }}>{t.id} · open {t.open} · {t.assignee}</div>
            </div>
          ))}
        </window.ACard>
        <window.ACard pad={0}>
          <div style={{ padding: '14px 18px', borderBottom: `0.5px solid ${AC.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div><div style={{ fontFamily: AF.ui, fontSize: 15, fontWeight: 600, color: AC.text }}>{sel.who}</div><div style={{ fontFamily: AF.mono, fontSize: 10.5, color: AC.text3, marginTop: 2 }}>{sel.id} · {sel.cat} · SLA {sel.sla}</div></div>
            <window.AChip tone={slaTone[sel.sla]} dot>{sel.sla}</window.AChip>
          </div>
          <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, minHeight: 180 }}>
            {sel.msgs.map((m, i) => (
              <div key={i} style={{ alignSelf: m[0] === 'm' ? 'flex-end' : 'flex-start', maxWidth: '78%', background: m[0] === 'm' ? AC.blueBg : AC.surface2, border: `0.5px solid ${m[0] === 'm' ? AC.blue + '33' : AC.border}`, borderRadius: 10, padding: '10px 13px', fontFamily: AF.ui, fontSize: 13, color: AC.text, lineHeight: 1.5 }}>{m[1]}</div>
            ))}
          </div>
          <div style={{ padding: 14, borderTop: `0.5px solid ${AC.border}` }}>
            <div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginBottom: 8, fontStyle: 'italic' }}>Suggested: “I’ve checked the ledger and re-applied the deduction — your balance is corrected. 50★ added for the trouble.”</div>
            <textarea placeholder="Type a response…" style={{ ...window.A.inputStyle, minHeight: 50, resize: 'none', marginBottom: 10 }} />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <window.ABtn kind="green" small onClick={() => ctx.toast('Ticket resolved', 'green')}>Mark resolved</window.ABtn>
              <window.ABtn kind="outlineFaint" small onClick={() => ctx.toast('Escalated to Super Admin', 'red')}>Escalate</window.ABtn>
              <window.ABtn kind="outlineFaint" small onClick={() => ctx.confirm({ title: 'Manual Stars adjustment', danger: true, restate: `Issue a Stars adjustment for ${sel.who}. Reason required, logged to audit.`, confirmLabel: 'Issue adjustment', onConfirm: () => ctx.toast('Stars adjustment issued · logged', 'gold') })}>Issue Stars</window.ABtn>
            </div>
          </div>
        </window.ACard>
      </div>
    );
  }

  function SMessaging() {
    const [tab, setTab] = useState('member');
    return (
      <div>
        <window.SectionHead title="Messaging & Comms" sub="Member and provider broadcasts, and the support queue."
          right={<window.TabPills tabs={[{key:'member',label:'Member broadcast'},{key:'provider',label:'Provider broadcast'},{key:'support',label:'Support queue',badge:4}]} active={tab} onChange={setTab} />} />
        {tab === 'member' && <Composer />}
        {tab === 'provider' && <Composer provider />}
        {tab === 'support' && <Support />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.messaging = SMessaging;
})();
