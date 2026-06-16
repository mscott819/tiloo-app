// admin-bookings.jsx — Section 06 · Bookings & Dispatch
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;
  const statusTone = { Completed:'green', 'In Progress':'blue', Confirmed:'amber', Cancelled:'grey', Disputed:'red' };
  const zTone = v => v === 'Received' || v === 'Sent' || v === 'Yes' ? 'green' : v === 'Awaiting' || v === 'Pending' ? 'amber' : v === '—' ? 'grey' : 'red';
  const rowTint = s => s === 'Completed' ? 'transparent' : s === 'Disputed' ? AC.redBg : (s === 'Confirmed' ? 'rgba(186,117,23,0.05)' : 'transparent');

  function BookingList() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
          <window.Pill icon="filter">Status</window.Pill><window.Pill icon="filter">Shop</window.Pill><window.Pill icon="filter">Tier</window.Pill><window.Pill icon="filter">Zapier status</window.Pill>
          <div style={{ flex: 1 }} />
          <window.ABtn kind="outline" icon="download">Export</window.ABtn>
        </div>
        <div style={{ overflowX: 'auto', border: `0.5px solid ${AC.border}`, borderRadius: 10 }} className="adm-scroll">
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 1100 }}>
            <thead><tr style={{ background: AC.surface2 }}>{['Booking ID','Member','Shop','Service','Tier','Retail','Member','Discount','★','Status','Outbound','Inbound','Awarded'].map((h,i) => <th key={i} style={{ textAlign: i>4&&i<9?'right':'left', padding: '10px 12px', fontFamily: AF.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', color: AC.text3, borderBottom: `0.5px solid ${AC.border}`, whiteSpace: 'nowrap' }}>{h}</th>)}</tr></thead>
            <tbody>
              {AD.BOOKINGS.map((b, i) => (
                <tr key={i} className="adm-row" style={{ background: rowTint(b[9]) }}>
                  <td style={td(AC, true, AC.text2)}>{b[0]}</td>
                  <td style={td(AC, false, AC.text, 500)}>{b[1]}</td>
                  <td style={td(AC, false, AC.text2)}>{b[2]}</td>
                  <td style={td(AC, false, AC.text2)}>{b[3]}</td>
                  <td style={td(AC, false, AC.text2)}>T{b[4]}</td>
                  <td style={td(AC, true, AC.text3, 400, 'right')}>{b[5]}</td>
                  <td style={td(AC, true, AC.text, 500, 'right')}>{b[6]}</td>
                  <td style={td(AC, false, AC.text3, 400)}><span style={{ fontFamily: AF.ui, fontSize: 10.5 }}>{b[7]}</span></td>
                  <td style={td(AC, true, AC.goldText, 500, 'right')}>{b[8]}</td>
                  <td style={td(AC)}><window.AChip tone={statusTone[b[9]]} dot>{b[9]}</window.AChip></td>
                  <td style={td(AC)}><window.AChip tone={zTone(b[10])}>{b[10]}</window.AChip></td>
                  <td style={td(AC)}><window.AChip tone={zTone(b[11])}>{b[11]}</window.AChip></td>
                  <td style={td(AC)}><window.AChip tone={zTone(b[12])}>{b[12]}</window.AChip></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
  function td(AC, mono, color, weight = 400, align = 'left') { return { padding: '10px 12px', fontFamily: mono ? AF.mono : AF.ui, fontSize: mono ? 11 : 12.5, color: color || AC.text, fontWeight: weight, textAlign: align, borderBottom: `0.5px solid ${AC.border}`, whiteSpace: 'nowrap' }; }

  function WebhookPanel({ title, d, dir }) {
    return (
      <window.ACard pad={18}>
        <window.SubHead>{title}</window.SubHead>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
          <span style={{ fontFamily: AF.serif, fontSize: 36, fontWeight: 500, color: d.success > 99 ? AC.green : AC.amber }}>{d.success}%</span>
          <span style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text3 }}>success · 24h</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
          <Mini label="Sent" v={d.sent} /><Mini label="Failed" v={d.failed} c={d.failed ? AC.red : AC.text} /><Mini label="Retry queue" v={d.retry} c={d.retry ? AC.amber : AC.text} /><Mini label="Avg ms" v={d.avgMs} />
        </div>
      </window.ACard>
    );
  }
  function Mini({ label, v, c }) { return <div style={{ background: AC.surface2, borderRadius: 8, padding: '10px 12px' }}><div style={{ fontFamily: AF.mono, fontSize: 16, color: c || AC.text }}>{v}</div><div style={{ fontFamily: AF.ui, fontSize: 10.5, color: AC.text3, marginTop: 2 }}>{label}</div></div>; }

  function Webhooks() {
    const AD = window.AD, W = AD.WEBHOOK;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <WebhookPanel title="Outbound · TILOO → shops" d={W.outbound} />
          <WebhookPanel title="Inbound · shops → TILOO" d={W.inbound} />
        </div>
        <window.ACard pad={0}>
          <div style={{ padding: '14px 16px', borderBottom: `0.5px solid ${AC.border}` }}><window.SubHead style={{ marginBottom: 0 }}>Recent webhook events</window.SubHead></div>
          {W.log.map((e, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', borderBottom: i < W.log.length - 1 ? `0.5px solid ${AC.border}` : 'none', background: e[6] === 'error' ? AC.redBg : 'transparent' }}>
              <window.AChip tone={e[0] === 'out' ? 'blue' : 'purple'}>{e[0] === 'out' ? 'OUT' : 'IN'}</window.AChip>
              <span style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text, fontWeight: 500, width: 130 }}>{e[1]}</span>
              <span style={{ fontFamily: AF.mono, fontSize: 12, color: e[2] === '200' ? AC.green : AC.red, width: 44 }}>{e[2]}</span>
              <span style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3 }}>retry {e[3]}/5</span>
              <span style={{ fontFamily: AF.mono, fontSize: 11, color: AC.text3 }}>{e[4]}</span>
              <span style={{ flex: 1 }} />
              <span style={{ fontFamily: AF.mono, fontSize: 10.5, color: AC.text3 }}>{e[5]}</span>
              {e[6] === 'error' && <window.ABtn kind="green" small onClick={() => ctx.confirm({ title: 'Force retry', restate: `Re-send the failed webhook for ${e[1]}.`, confirmLabel: 'Force retry', onConfirm: () => ctx.toast('Retry queued · ' + e[1], 'green') })}>Force retry</window.ABtn>}
            </div>
          ))}
        </window.ACard>
      </div>
    );
  }

  function Disputes() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    const dTone = { Open:'red', 'Under Review':'amber', Resolved:'green' };
    return (
      <window.Table cols={[{label:'Booking ID'},{label:'Member'},{label:'Shop'},{label:'Reason'},{label:'Status'},{label:'Assignee'},{label:'Open',align:'right'},{label:'',align:'right'}]}>
        {AD.DISPUTES.map((d, i) => (
          <window.TR key={i}>
            <window.TD mono color={AC.text2}>{d.id}</window.TD>
            <window.TD weight={500}>{d.member}</window.TD>
            <window.TD color={AC.text2}>{d.shop}</window.TD>
            <window.TD color={AC.text2}>{d.reason}</window.TD>
            <window.TD><window.AChip tone={dTone[d.status]} dot>{d.status}</window.AChip></window.TD>
            <window.TD color={AC.text2}>{d.assignee}</window.TD>
            <window.TD mono align="right" color={d.days > 2 ? AC.red : AC.text2}>{d.days}d</window.TD>
            <window.TD align="right"><window.ABtn kind="outline" small onClick={() => ctx.toast(`Opening dispute ${d.id}`, 'blue')}>Review</window.ABtn></window.TD>
          </window.TR>
        ))}
      </window.Table>
    );
  }

  function SBookings() {
    const [tab, setTab] = useState('list');
    const AD = window.AD;
    return (
      <div>
        <window.SectionHead title="Bookings & Dispatch" sub="312 WYR Detail bookings this month · 97.8% Zapier success · 4 in failure queue"
          right={<window.TabPills tabs={[{key:'list',label:'Booking list'},{key:'webhooks',label:'Webhook monitor',badge:4},{key:'disputes',label:'Dispute queue',badge:2}]} active={tab} onChange={setTab} />} />
        {tab === 'list' && <BookingList />}
        {tab === 'webhooks' && <Webhooks />}
        {tab === 'disputes' && <Disputes />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.bookings = SBookings;
})();
