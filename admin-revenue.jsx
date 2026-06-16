// admin-revenue.jsx — Section 05 · Revenue & Billing
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;
  const evTone = { new:'green', renewal:'blue', payment_failed:'red', cancellation:'red', reactivation:'gold' };

  function MRR() {
    const AD = window.AD, R = AD.REVENUE;
    return (
      <div>
        <window.ACard pad={20} style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div><window.Caps>Monthly Recurring Revenue</window.Caps><div style={{ fontFamily: AF.serif, fontSize: 44, fontWeight: 500, color: AC.text, marginTop: 6 }}>${R.mrr.toLocaleString()}</div></div>
            <div style={{ flex: 1, minWidth: 320, maxWidth: 520 }}><window.Waterfall steps={R.waterfall} h={180} /></div>
          </div>
        </window.ACard>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
          {R.cards.map((c, i) => (
            <window.ACard key={i} pad={16}><window.Caps>{c[0]}</window.Caps><div style={{ fontFamily: AF.ui, fontSize: 24, fontWeight: 500, color: window.A.TONE_TXT[c[2]] || AC.text, marginTop: 8 }}>{c[1]}</div></window.ACard>
          ))}
        </div>
      </div>
    );
  }

  function Subs() {
    const AD = window.AD, R = AD.REVENUE;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <window.Table cols={[{label:'Timestamp'},{label:'Member'},{label:'Event'},{label:'Amount',align:'right'},{label:'Stripe ID'},{label:'',align:'right'}]}>
        {R.subEvents.map((e, i) => (
          <window.TR key={i}>
            <window.TD mono color={AC.text2}>{e[0]}</window.TD>
            <window.TD weight={500}>{e[1]}</window.TD>
            <window.TD><window.AChip tone={evTone[e[2]]}>{e[2].replace('_',' ')}</window.AChip></window.TD>
            <window.TD mono align="right" color={e[3].startsWith('+') ? AC.green : e[3]==='—' ? AC.text3 : AC.red}>{e[3]}</window.TD>
            <window.TD mono color={AC.text3}>{e[4]}</window.TD>
            <window.TD align="right"><window.ABtn kind="outlineFaint" small icon="external" onClick={() => ctx.toast('Opening Stripe dashboard…', 'blue')}>Stripe</window.ABtn></window.TD>
          </window.TR>
        ))}
      </window.Table>
    );
  }

  function Churn() {
    const AD = window.AD, R = AD.REVENUE;
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <window.ACard pad={18}>
          <window.SubHead>Monthly churn rate · 12 months</window.SubHead>
          <window.LineChart series={[{ name: 'Churn', color: AC.red, data: R.churnRate }]} labels={['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun']} yMin={0} yMax={5} target={3} targetLabel="3% target" yFmt={v => v + '%'} h={200} area />
        </window.ACard>
        <window.ACard pad={18}>
          <window.SubHead>Exit reason attribution</window.SubHead>
          <window.HBar data={R.churnReasons} valueFmt={v => v + '%'} labelW={120} />
        </window.ACard>
        <window.ACard pad={18} style={{ gridColumn: '1 / -1' }}>
          <window.SubHead>Cohort churn rates</window.SubHead>
          <window.Table cols={[{label:'Cohort'},{label:'Members',align:'right'},{label:'Churn rate',align:'right'},{label:'Note'}]}>
            {[['Founding · Dec',82,'1.2%','Lowest churn on platform'],['Standard · Jan',96,'2.8%','Tracking to target'],['Standard · Apr',88,'3.4%','Above target — monitor'],['Standard · Jun',72,'4.1%','New cohort, early']].map((r,i) => (
              <window.TR key={i}><window.TD weight={500}>{r[0]}</window.TD><window.TD mono align="right">{r[1]}</window.TD><window.TD mono align="right" color={parseFloat(r[2])<3?AC.green:AC.red}>{r[2]}</window.TD><window.TD color={AC.text2} nowrap={false}>{r[3]}</window.TD></window.TR>
            ))}
          </window.Table>
        </window.ACard>
      </div>
    );
  }

  function Pricing() {
    const AD = window.AD, R = AD.REVENUE, P = R.pricing, F = R.careFloat;
    const ctx = React.useContext(window.AdminCtx);
    const rows = [['Signing bonus rate',P.signingBonus],['Tier 1 ongoing',P.tier1],['Tier 2 ongoing',P.tier2],['Tier 3 fixed',P.tier3],['Signing bonus duration',P.duration],['Eligible services',P.eligible],['4-or-more vehicle rule',P.fourPlus]];
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignItems: 'start' }}>
        <window.ACard pad={18}>
          <window.SubHead right={ctx.role === 'super' ? <window.ABtn kind="outline" small icon="edit" onClick={() => ctx.confirm({ title: 'Edit pricing rules', danger: true, restate: 'Open the WYR Detail pricing rules engine for editing. Changes affect all member bookings.', confirmLabel: 'Open editor', onConfirm: () => ctx.toast('Pricing editor opened · changes are logged', 'gold') })}>Edit pricing rules</window.ABtn> : null}>Pricing rules engine</window.SubHead>
          {rows.map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < rows.length - 1 ? `0.5px solid ${AC.border}` : 'none' }}>
              <span style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text2 }}>{r[0]}</span>
              <span style={{ fontFamily: AF.mono, fontSize: 13, color: AC.text, fontWeight: 500 }}>{r[1]}</span>
            </div>
          ))}
        </window.ACard>
        <window.ACard pad={18}>
          <window.SubHead>Care Fund float</window.SubHead>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Stat label="Aggregate balance" v={F.total} c={AC.forest} />
            <Stat label="Yield rate" v={F.yield} c={AC.green} />
            <Stat label="Monthly yield" v={F.monthly} c={AC.text} />
            <Stat label="Year-to-date yield" v={F.ytd} c={AC.text} />
          </div>
          <div style={{ marginTop: 14, background: AC.amberBg, border: `0.5px solid ${AC.amber}33`, borderRadius: 8, padding: '11px 14px', fontFamily: AF.ui, fontSize: 12, color: AC.text2, lineHeight: 1.5 }}>
            Float yield is currently accruing to the platform. HYSA pass-through to members is a Phase 2 feature pending legal review.
          </div>
        </window.ACard>
      </div>
    );
  }
  function Stat({ label, v, c }) { return <div style={{ background: AC.surface2, borderRadius: 8, padding: 12 }}><div style={{ fontFamily: AF.ui, fontSize: 18, fontWeight: 500, color: c }}>{v}</div><div style={{ fontFamily: AF.ui, fontSize: 11, color: AC.text3, marginTop: 3 }}>{label}</div></div>; }

  function SRevenue() {
    const [tab, setTab] = useState('mrr');
    return (
      <div>
        <window.SectionHead title="Revenue & Billing" sub="MRR movement, Stripe subscription events, churn, and the pricing engine."
          right={<window.TabPills tabs={[{key:'mrr',label:'MRR'},{key:'subs',label:'Subscriptions'},{key:'churn',label:'Churn analysis'},{key:'pricing',label:'Pricing rules'}]} active={tab} onChange={setTab} />} />
        {tab === 'mrr' && <MRR />}
        {tab === 'subs' && <Subs />}
        {tab === 'churn' && <Churn />}
        {tab === 'pricing' && <Pricing />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.revenue = SRevenue;
})();
