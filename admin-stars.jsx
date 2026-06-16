// admin-stars.jsx — Section 04 · Stars & Rewards
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;
  const tierTone = t => t >= 3 ? 'forest' : t === 2 ? 'gold' : 'blue';
  const evTone = { earned: 'green', redeemed: 'forest', adjusted: 'gold', expired: 'red' };

  function Ledger() {
    const AD = window.AD;
    return (
      <div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
          <window.Pill icon="filter">Event type</window.Pill><window.Pill icon="filter">Member</window.Pill><window.Pill icon="filter">Date range</window.Pill><window.Pill icon="filter">Stars range</window.Pill>
          <div style={{ flex: 1 }} />
          <window.ABtn kind="outline" icon="download">Export</window.ABtn>
        </div>
        <window.Table cols={[{label:'Timestamp'},{label:'Member'},{label:'Event'},{label:'Action'},{label:'Stars',align:'right'},{label:'Balance',align:'right'}]}>
          {AD.LEDGER.map((l, i) => (
            <window.TR key={i}>
              <window.TD mono color={AC.text2}>{l[0]}</window.TD>
              <window.TD weight={500}>{l[1]}</window.TD>
              <window.TD><window.AChip tone={evTone[l[2]]}>{l[2]}</window.AChip></window.TD>
              <window.TD color={AC.text2} nowrap={false}>{l[3]}</window.TD>
              <window.TD mono align="right" color={l[4].startsWith('+') ? AC.green : AC.red} weight={500}>{l[4]}</window.TD>
              <window.TD mono align="right" color={AC.text2}>{l[5].toLocaleString()}</window.TD>
            </window.TR>
          ))}
        </window.Table>
      </div>
    );
  }

  function Catalog() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    const [adding, setAdding] = useState(false);
    return (
      <div>
        <div style={{ background: AC.amberBg, border: `0.5px solid ${AC.amber}33`, borderRadius: 8, padding: '11px 14px', marginBottom: 16, display: 'flex', gap: 10 }}>
          <window.AIcon name="alert" size={16} color={AC.amber} style={{ flexShrink: 0, marginTop: 1 }} />
          <span style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text2, lineHeight: 1.5 }}>Catalog changes take effect immediately. Stars costs can only increase, never decrease per program governance. Decreasing a cost requires Super Admin approval and an audit log entry.</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          <window.ABtn kind="primary" icon="plus" onClick={() => setAdding(true)}>Add catalog item</window.ABtn>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
          {AD.CATALOG.map((c, i) => (
            <window.ACard key={i} pad={16}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <window.AChip tone={tierTone(c.tier)}>Tier {c.tier}</window.AChip>
                <window.AChip tone={c.status ? 'green' : 'grey'} dot>{c.status ? 'Active' : 'Inactive'}</window.AChip>
              </div>
              <div style={{ fontFamily: AF.ui, fontSize: 14.5, fontWeight: 500, color: AC.text }}>{c.name}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
                <span style={{ fontFamily: AF.ui, fontSize: 20, fontWeight: 500, color: AC.goldText }}>{c.cost.toLocaleString()}★</span>
                <span style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text3 }}>retail {c.retail}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTop: `0.5px solid ${AC.border}` }}>
                <span style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3 }}>{c.count} redeemed / mo</span>
                <window.ABtn kind="outlineFaint" small icon="edit" onClick={() => ctx.toast(`Editing ${c.name}`, 'gold')}>Edit</window.ABtn>
              </div>
            </window.ACard>
          ))}
        </div>
        <window.Modal open={adding} onClose={() => setAdding(false)} title="Add catalog item" width={460}>
          <window.Field label="Item name"><input style={window.A.inputStyle} placeholder="e.g. Express wax" /></window.Field>
          <div style={{ display: 'flex', gap: 10 }}>
            <window.Field label="Tier"><select style={{ ...window.A.inputStyle, appearance: 'none' }}><option>Tier 1</option><option>Tier 2</option><option>Tier 3</option></select></window.Field>
            <window.Field label="Supply type"><select style={{ ...window.A.inputStyle, appearance: 'none' }}><option>WYR Detail service</option><option>Event</option><option>Fund deposit</option><option>Product</option></select></window.Field>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <window.Field label="Stars cost"><input style={window.A.inputStyle} placeholder="880" /></window.Field>
            <window.Field label="Retail value"><input style={window.A.inputStyle} placeholder="$45" /></window.Field>
            <window.Field label="WYR Detail cost"><input style={window.A.inputStyle} placeholder="$22" /></window.Field>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <window.ABtn kind="outline" onClick={() => setAdding(false)}>Cancel</window.ABtn>
            <window.ABtn kind="primary" onClick={() => { setAdding(false); ctx.toast('Catalog item added · live immediately', 'gold'); }}>Add item</window.ABtn>
          </div>
        </window.Modal>
      </div>
    );
  }

  function Liability() {
    const AD = window.AD, L = AD.LIABILITY, S = AD.STARS;
    return (
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 16 }}>
          <window.ACard topAccent="purple" pad={18}><window.Caps>Outstanding liability</window.Caps><div style={{ fontFamily: AF.serif, fontSize: 30, color: AC.purple, marginTop: 8 }}>{(S.liability/1000000).toFixed(2)}M★</div><div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text3, marginTop: 4 }}>≈ ${S.liabilityValue.toLocaleString()} redemption value</div></window.ACard>
          <window.ACard topAccent="gold" pad={18}><window.Caps>Stars cost · % of net MRR</window.Caps><div style={{ fontFamily: AF.serif, fontSize: 30, color: AC.goldText, marginTop: 8 }}>{S.costPct}%</div><div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text3, marginTop: 4 }}>Starbucks benchmark 1.5–2%</div></window.ACard>
          <window.ACard topAccent="green" pad={18}><window.Caps>Breakage rate</window.Caps><div style={{ fontFamily: AF.serif, fontSize: 30, color: AC.green, marginTop: 8 }}>{S.breakage}%</div><div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text3, marginTop: 4 }}>rising toward 35–40% maturity</div></window.ACard>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
          <window.ACard pad={18}>
            <window.SubHead>Liability projections · three scenarios</window.SubHead>
            <window.GroupedBar groups={L.horizons} series={L.series} h={200} />
          </window.ACard>
          <window.ACard pad={18}>
            <window.SubHead>Breakage rate trend · 6 months</window.SubHead>
            <window.LineChart series={[{ name: 'Breakage', color: AC.green, data: L.breakageTrend }]} labels={['M1','M2','M3','M4','M5','M6']} yMin={10} yMax={42} target={37} targetLabel="maturity 35–40%" yFmt={v => v + '%'} h={170} area />
            <div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginTop: 10, lineHeight: 1.5 }}>Breakage is expected to reach the Starbucks benchmark range as the platform matures. Current trajectory is healthy.</div>
          </window.ACard>
        </div>
      </div>
    );
  }

  function SStars() {
    const AD = window.AD, S = AD.STARS;
    const [tab, setTab] = useState('ledger');
    return (
      <div>
        <window.SectionHead title="Stars & Rewards" sub={`${(S.issued/1000).toFixed(0)}k issued · ${(S.redeemed/1000).toFixed(0)}k redeemed this month · ${((S.redeemed/S.issued)*100).toFixed(1)}% redemption rate`}
          right={<window.TabPills tabs={[{key:'ledger',label:'Stars ledger'},{key:'catalog',label:'Redemption catalog'},{key:'liability',label:'Liability model'}]} active={tab} onChange={setTab} />} />
        {/* economy strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 16 }}>
          <window.ACard pad={16}><window.Caps>Issued · this month</window.Caps><div style={{ fontFamily: AF.ui, fontSize: 22, fontWeight: 500, color: AC.goldText, margin: '8px 0 10px' }}>{S.issued.toLocaleString()}★</div><window.Donut data={S.issuanceMix} size={104} thickness={16} /></window.ACard>
          <window.ACard pad={16}><window.Caps>Redeemed · this month</window.Caps><div style={{ fontFamily: AF.ui, fontSize: 22, fontWeight: 500, color: AC.forest, margin: '8px 0 10px' }}>{S.redeemed.toLocaleString()}★</div><window.Donut data={S.redemptionMix} size={104} thickness={16} /></window.ACard>
          <window.ACard pad={16}><window.Caps>Outstanding liability</window.Caps><div style={{ fontFamily: AF.ui, fontSize: 22, fontWeight: 500, color: AC.purple, margin: '8px 0 6px' }}>{(S.liability/1000000).toFixed(2)}M★</div><div style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text2 }}>≈ ${S.liabilityValue.toLocaleString()} redemption value</div><div style={{ marginTop: 12, padding: '10px 12px', background: AC.surface2, borderRadius: 8 }}><div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text2 }}>Cost as % of net MRR: <b style={{ color: AC.goldText }}>{S.costPct}%</b></div><div style={{ fontFamily: AF.ui, fontSize: 11, color: AC.text3, marginTop: 3 }}>Above benchmark — expected at early stage. Projected to converge in 18 months.</div></div></window.ACard>
        </div>
        {tab === 'ledger' && <Ledger />}
        {tab === 'catalog' && <Catalog />}
        {tab === 'liability' && <Liability />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.stars = SStars;
})();
