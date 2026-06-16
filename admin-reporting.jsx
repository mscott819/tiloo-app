// admin-reporting.jsx — Section 10 · Reporting & Analytics
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;

  function Insight({ children, label = 'Agentic insight' }) {
    return (
      <window.ACard leftAccent="purple" pad={14} style={{ marginTop: 14 }}>
        <window.Caps style={{ color: AC.purple, marginBottom: 6 }}>{label}</window.Caps>
        <div style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text, lineHeight: 1.55 }}>{children}</div>
      </window.ACard>
    );
  }

  // ── Platform Health ───────────────────────────────────────
  function PlatformHealth() {
    const AD = window.AD, P = AD.PLATFORM;
    const ctx = React.useContext(window.AdminCtx);
    const col = P.healthScore >= 80 ? AC.green : P.healthScore >= 60 ? AC.amber : AC.red;
    return (
      <div>
        <window.ACard pad={20} style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}><span style={{ fontFamily: AF.serif, fontSize: 60, fontWeight: 500, color: col, lineHeight: 0.9 }}>{P.healthScore}</span><div><window.Caps>Platform Health</window.Caps><div style={{ fontFamily: AF.ui, fontSize: 16, fontWeight: 500, color: col }}>{P.healthLabel}</div></div></div>
            <div style={{ width: 0.5, alignSelf: 'stretch', background: AC.border }} />
            <div style={{ flex: 1, minWidth: 260, fontFamily: AF.serif, fontStyle: 'italic', fontSize: 16, color: AC.text2, lineHeight: 1.5 }}>{P.narrative}</div>
            <window.ABtn kind="primary" icon="doc" onClick={() => ctx.toast('Generating board report PDF…', 'gold')}>Generate report</window.ABtn>
          </div>
        </window.ACard>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 16 }}>
          {AD.METRICS.map(m => <window.MetricCard key={m.key} label={m.label} value={m.value} trend={m.trend} trendUnit={m.trendUnit} flat={m.flat} topAccent={m.accent} spark={m.spark} sub={m.sub} />)}
        </div>
        <window.ACard leftAccent="purple" pad={18} style={{ marginBottom: 16 }}>
          <window.Caps style={{ color: AC.purple, marginBottom: 12 }}>Platform intelligence · narrative</window.Caps>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {AD.NARRATIVE.map((n, i) => <div key={i} style={{ display: 'flex', gap: 10 }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: AC.purple, marginTop: 7, flexShrink: 0 }} /><span style={{ fontFamily: AF.ui, fontSize: 13.5, color: AC.text, lineHeight: 1.55 }}>{n}</span></div>)}
          </div>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: `0.5px solid ${AC.border}` }}>
            <window.Caps style={{ marginBottom: 6 }}>Admin notes</window.Caps>
            <input placeholder="Add context to this narrative… (timestamped + attributed)" style={window.A.inputStyle} />
          </div>
        </window.ACard>
      </div>
    );
  }

  // ── Member Analytics ──────────────────────────────────────
  function MemberAnalytics() {
    const AD = window.AD;
    const [t, setT] = useState('cohorts');
    return (
      <div>
        <window.TabPills tabs={[{key:'cohorts',label:'Retention Cohorts'},{key:'funnel',label:'Onboarding Funnel'},{key:'engage',label:'Engagement Depth'},{key:'churn',label:'Churn Attribution'},{key:'segments',label:'Member Segments'}]} active={t} onChange={setT} style={{ marginBottom: 16 }} />
        {t === 'cohorts' && <window.ACard pad={18}><window.SubHead>Acquisition cohort retention</window.SubHead><window.CohortGrid colLabels={AD.COHORT_COLS} rows={AD.COHORTS} /><Insight>Founding members retain 12 points higher than standard members at 90 days. The signing bonus is not the primary driver — founding members also have 2.3× higher Stars engagement. The signing bonus got them in. The Stars program is keeping them.</Insight></window.ACard>}
        {t === 'funnel' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16 }}>
            <window.ACard pad={18}><window.SubHead>Onboarding funnel · 8 steps</window.SubHead><window.Funnel steps={AD.FUNNEL} /></window.ACard>
            <window.ACard pad={18}><window.SubHead>Steps completed vs 30-day retention</window.SubHead><window.Scatter points={AD.FUNNEL_SCATTER} xMax={8} yMax={100} xLabel="steps completed →" trend={[[1,20],[8,86]]} h={210} /><Insight>Members who complete the Intelligence Drop (step 5) retain at 71% vs 34% for those who exit before it. An inline Cassandra alert after VIN confirmation is pending approval in the Agentic Ops Center.</Insight></window.ACard>
          </div>
        )}
        {t === 'engage' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16 }}>
            <window.ACard pad={18}><window.SubHead>Engagement depth · 90 days</window.SubHead><window.StackedArea layers={AD.ENGAGE_LAYERS} labels={Array(12).fill('')} h={210} /></window.ACard>
            <window.ACard pad={18}><window.SubHead>Earning actions × engagement segment</window.SubHead><window.Heatmap rowLabels={AD.EARN_ACTIONS.slice(0,8).map(a=>a[0])} colLabels={['Dormant','Light','Moderate','Active']} matrix={AD.EARN_ACTIONS.slice(0,8).map((a,i)=>[i>6?6:1, 3+i%3, 5+i%4, 8+i%3])} /></window.ACard>
          </div>
        )}
        {t === 'churn' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <window.ACard pad={18}><window.SubHead>Self-reported exit reasons</window.SubHead><window.Donut data={AD.REVENUE.churnReasons} size={150} thickness={22} /></window.ACard>
            <window.ACard pad={18}><window.SubHead>App opens · 4 weeks before churn</window.SubHead><window.LineChart series={[AD.CHURN_BEHAVIOR.churned, AD.CHURN_BEHAVIOR.retained]} labels={['W1','W2','W3','W4']} yMax={10} yFmt={v=>v} h={190} /><Insight>Members who churn citing Price had an average Stars balance of 120 at cancellation. Members with 400+ Stars at the equivalent point are 3× less likely to cancel.</Insight></window.ACard>
          </div>
        )}
        {t === 'segments' && (
          <window.ACard pad={18}>
            <window.SubHead right={<window.ABtn kind="outline" small icon="download">Export CSV</window.ABtn>}>Member segments</window.SubHead>
            <window.Table cols={[{label:'Segment'},{label:'Members',align:'right'},{label:'Retention',align:'right'},{label:'Avg Stars',align:'right'}]}>
              {AD.SEGMENTS.map((s,i)=>(<window.TR key={i}><window.TD weight={500}>{s[0]}</window.TD><window.TD mono align="right">{s[1]}</window.TD><window.TD mono align="right" color={s[2]>=90?AC.green:s[2]>=60?AC.amber:AC.red}>{s[2]}%</window.TD><window.TD mono align="right" color={AC.goldText}>{s[3]}</window.TD></window.TR>))}
            </window.Table>
          </window.ACard>
        )}
      </div>
    );
  }

  // ── Stars Analytics ───────────────────────────────────────
  function StarsAnalytics() {
    const AD = window.AD, S = AD.STARS;
    const [t, setT] = useState('economy');
    return (
      <div>
        <window.TabPills tabs={[{key:'economy',label:'Stars Economy'},{key:'earning',label:'Earning Actions'},{key:'redemption',label:'Redemption Catalog'},{key:'liability',label:'Liability Model'}]} active={t} onChange={setT} style={{ marginBottom: 16 }} />
        {t === 'economy' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
            <window.ACard pad={18}><window.Caps>Issuance · {S.issued.toLocaleString()}★</window.Caps><div style={{ marginTop: 12 }}><window.Donut data={S.issuanceMix} size={130} thickness={20} center="284k" /></div></window.ACard>
            <window.ACard pad={18}><window.Caps>Redemption · {S.redeemed.toLocaleString()}★</window.Caps><div style={{ marginTop: 12 }}><window.Donut data={S.redemptionMix} size={130} thickness={20} center="71k" /></div></window.ACard>
            <window.ACard pad={18}><window.Caps>Outstanding liability</window.Caps><div style={{ fontFamily: AF.serif, fontSize: 30, color: AC.purple, marginTop: 10 }}>{(S.liability/1000000).toFixed(2)}M★</div><div style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text2, marginTop: 4 }}>≈ ${S.liabilityValue.toLocaleString()} value</div><div style={{ marginTop: 12, padding: '10px 12px', background: AC.surface2, borderRadius: 8, fontFamily: AF.ui, fontSize: 11.5, color: AC.text2, lineHeight: 1.5 }}>Cost as % of net MRR: <b style={{ color: AC.goldText }}>3.2%</b>. Benchmark 1.5–2%. Projected to converge within 18 months.</div></window.ACard>
          </div>
        )}
        {t === 'earning' && (
          <window.ACard pad={18}>
            <window.SubHead>Earning actions · ranked by retention correlation</window.SubHead>
            <window.Table cols={[{label:'Action'},{label:'Stars issued',align:'right'},{label:'Members',align:'right'},{label:'Freq/mo',align:'right'},{label:'Retention (did)',align:'right'},{label:'Retention (didn’t)',align:'right'}]}>
              {[...AD.EARN_ACTIONS].sort((a,b)=>b[4]-a[4]).map((a,i)=>(<window.TR key={i}><window.TD weight={500} nowrap={false} style={{maxWidth:200,whiteSpace:'normal'}}>{a[0]}</window.TD><window.TD mono align="right" color={AC.text2}>{a[1].toLocaleString()}</window.TD><window.TD mono align="right" color={AC.text2}>{a[2]}</window.TD><window.TD mono align="right" color={AC.text2}>{a[3]}</window.TD><window.TD mono align="right" color={AC.green}>{a[4]}%</window.TD><window.TD mono align="right" color={AC.text3}>{a[5]}%</window.TD></window.TR>))}
            </window.Table>
            <Insight>Valentina quote upload shows the highest retention correlation of any earning action. Parking-location save is high-frequency but a weak retention signal — frequency is not engagement.</Insight>
          </window.ACard>
        )}
        {t === 'redemption' && (
          <window.ACard pad={18}>
            <window.SubHead>Redemption catalog · ranked by redemptions</window.SubHead>
            <window.HBar data={[...AD.CATALOG].sort((a,b)=>b.count-a.count).map(c=>({label:c.name, value:c.count, color: c.tier>=3?AC.forest:c.tier===2?AC.gold:AC.blue}))} valueFmt={v=>v} labelW={170} />
            <Insight>WYR Detail hand wash is the most-redeemed item with a 71% goal-conversion rate (healthy). The 1,000★ ceramic coating has low conversion — expected, it is aspirational.</Insight>
          </window.ACard>
        )}
        {t === 'liability' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
            <window.ACard pad={18}><window.SubHead>Liability projections · three scenarios</window.SubHead><window.GroupedBar groups={AD.LIABILITY.horizons} series={AD.LIABILITY.series} h={210} /><div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginTop: 8 }}>90-day stress: $124k · 12-month stress: $640k outstanding liability.</div></window.ACard>
            <window.ACard pad={18}><window.SubHead>Breakage rate · 6 months</window.SubHead><window.LineChart series={[{name:'Breakage',color:AC.green,data:AD.LIABILITY.breakageTrend}]} labels={['M1','M2','M3','M4','M5','M6']} yMin={10} yMax={42} target={37} targetLabel="35–40%" yFmt={v=>v+'%'} h={180} area /></window.ACard>
          </div>
        )}
      </div>
    );
  }

  // ── Provider Analytics ────────────────────────────────────
  function ProviderAnalytics() {
    const AD = window.AD;
    const [t, setT] = useState('network');
    const [hover, setHover] = useState(null);
    return (
      <div>
        <window.TabPills tabs={[{key:'network',label:'Shop Network'},{key:'categories',label:'Service Categories'},{key:'tiers',label:'Tier Distribution'}]} active={t} onChange={setT} style={{ marginBottom: 16 }} />
        {t === 'network' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 16, alignItems: 'start' }}>
            <window.ACard pad={16}><window.SubHead>Atlanta metro network</window.SubHead><window.AtlantaMap shops={AD.SHOPS} onHover={setHover} />{hover && <div style={{ marginTop: 10, background: AC.surface2, borderRadius: 8, padding: 10, fontFamily: AF.ui, fontSize: 12, color: AC.text2 }}><b style={{ color: AC.text }}>{hover.name}</b> · {hover.visits} visits · {hover.sat}★ · {hover.victorEng}% Victor</div>}</window.ACard>
            <window.ACard pad={18}><window.SubHead>Shop performance ranking</window.SubHead>
              <window.Table cols={[{label:'Shop'},{label:'Tier'},{label:'Sat',align:'right'},{label:'Visits',align:'right'},{label:'Victor',align:'right'}]}>
                {AD.SHOPS.map(s=>(<window.TR key={s.id}><window.TD weight={500}>{s.name}</window.TD><window.TD><window.AChip tone={s.tier>=2?'gold':'blue'}>T{s.tier}</window.AChip></window.TD><window.TD mono align="right" color={AC.goldText}>{s.sat}</window.TD><window.TD mono align="right">{s.visits}</window.TD><window.TD mono align="right" color={AC.purple}>{s.victorEng}%</window.TD></window.TR>))}
              </window.Table>
            </window.ACard>
          </div>
        )}
        {t === 'categories' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16 }}>
            <window.ACard pad={18}><window.SubHead>Booking volume by service category</window.SubHead><window.HBar data={AD.SVC_CATEGORIES} valueFmt={v=>v+'%'} labelW={150} /></window.ACard>
            <window.ACard pad={18}><window.SubHead>Top 5 booked services</window.SubHead><window.Table cols={[{label:'Service'},{label:'Avg ticket',align:'right'},{label:'Sat',align:'right'}]}>{AD.TOP_SERVICES.map((s,i)=>(<window.TR key={i}><window.TD nowrap={false}>{s[0]}</window.TD><window.TD mono align="right" color={AC.text2}>{s[1]}</window.TD><window.TD mono align="right" color={AC.goldText}>{s[2]}</window.TD></window.TR>))}</window.Table></window.ACard>
          </div>
        )}
        {t === 'tiers' && (
          <window.ACard pad={18}>
            <window.SubHead>Tier distribution & upgrade pathway</window.SubHead>
            <window.Funnel steps={[{label:'Tier 1',value:2,pct:100,tone:AC.blue},{label:'Tier 2',value:1,pct:50,tone:AC.gold},{label:'Tier 3',value:0.05,pct:0,tone:AC.forest}]} />
            <div style={{ marginTop: 16 }}>
              <window.Caps style={{ marginBottom: 8 }}>Defyne Cars → Tier 2 eligibility</window.Caps>
              <window.Table cols={[{label:'Criterion'},{label:'Current',align:'right'},{label:'Required',align:'right'},{label:'',align:'center'}]}>
                {[['Satisfaction','4.6','4.5','ok'],['Certified months','4','3','ok'],['Member visits/mo','22','20','ok'],['Victor engagement','61%','60%','ok']].map((r,i)=>(<window.TR key={i}><window.TD>{r[0]}</window.TD><window.TD mono align="right">{r[1]}</window.TD><window.TD mono align="right" color={AC.text3}>{r[2]}</window.TD><window.TD align="center"><window.AIcon name="check" size={15} color={AC.green} style={{display:'inline-block'}} /></window.TD></window.TR>))}
              </window.Table>
              <Insight label="Status">Defyne Cars is eligible for a Tier 2 upgrade. Partner manager review required.</Insight>
            </div>
          </window.ACard>
        )}
      </div>
    );
  }

  // ── Agent Analytics ───────────────────────────────────────
  function AgentAnalytics() {
    const AD = window.AD;
    const [t, setT] = useState('usage');
    return (
      <div>
        <window.TabPills tabs={[{key:'usage',label:'Usage & Cost'},{key:'outcome',label:'Outcome Correlation'},{key:'quality',label:'Feedback & Quality'},{key:'ab',label:'A/B Testing'}]} active={t} onChange={setT} style={{ marginBottom: 16 }} />
        {t === 'usage' && (
          <div>
            <window.Table cols={[{label:'Agent'},{label:'Interactions',align:'right'},{label:'Cost',align:'right'},{label:'Cost/int',align:'right'},{label:'Quality',align:'right'}]} style={{ marginBottom: 16 }}>
              {AD.AGENTS.map(a=>(<window.TR key={a.key}><window.TD weight={500}><span style={{display:'inline-flex',alignItems:'center',gap:8}}><span style={{width:8,height:8,borderRadius:'50%',background:window.A.TONE[a.tone]}} />{a.name}</span></window.TD><window.TD mono align="right">{a.interactions.toLocaleString()}</window.TD><window.TD mono align="right">{a.cost}</window.TD><window.TD mono align="right" color={AC.text2}>{a.costPer}</window.TD><window.TD mono align="right" color={AC.goldText}>{a.rating}★</window.TD></window.TR>))}
            </window.Table>
            <window.ACard pad={18}><window.SubHead>Bedrock spend by agent · 90 days</window.SubHead><window.LineChart series={AD.AGENT_COST.spendSeries} labels={Array(12).fill('').map((_,i)=>i===11?'now':'')} yFmt={v=>'$'+v} h={200} /><div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text2, marginTop: 10, lineHeight: 1.5 }}>At current growth, total Bedrock spend reaches <b>$4,200/mo</b> in 90 days. Cassandra leads by volume; Valentina by cost per interaction. Cost per interaction is down 12% this month.</div></window.ACard>
          </div>
        )}
        {t === 'outcome' && <window.ACard pad={18}><window.SubHead>Interaction type × outcome correlation</window.SubHead><window.CorrMatrix rowLabels={AD.OUTCOME_ROWS} colLabels={AD.OUTCOME_COLS} matrix={AD.OUTCOME_MATRIX} /><Insight>Cassandra recall acknowledgment and Valentina quote upload are the hottest interactions across every outcome metric — they predict return, booking, and referral better than any other agent action.</Insight></window.ACard>}
        {t === 'quality' && <window.ACard pad={18}><window.SubHead>Feedback & quality</window.SubHead><Insight label="Agentic insight">Valentina’s transmission service analyses average 2.1★ vs 4.3★ for brake service. Transmission pricing varies more by vehicle age than the current prompt accounts for. A prompt update is recommended — a draft is in the Prompt Editor.</Insight><div style={{ marginTop: 14 }}><window.Table cols={[{label:'Timestamp'},{label:'Agent'},{label:'Type'},{label:'Rating'}]}>{AD.FEEDBACK.map((f,i)=>(<window.TR key={i}><window.TD mono color={AC.text2}>{f[0]}</window.TD><window.TD weight={500}>{f[1]}</window.TD><window.TD color={AC.text2}>{f[2]}</window.TD><window.TD><span style={{display:'inline-flex',gap:1}}>{[1,2,3,4,5].map(n=><window.AIcon key={n} name="star" size={12} color={n<=f[3]?AC.gold:AC.surface3} fill />)}</span></window.TD></window.TR>))}</window.Table></div></window.ACard>}
        {t === 'ab' && (
          <window.ACard pad={18}>
            <window.SubHead>Active A/B test</window.SubHead>
            <div style={{ fontFamily: AF.ui, fontSize: 15, fontWeight: 500, color: AC.text, marginBottom: 4 }}>Cassandra — Inline alert in onboarding</div>
            <div style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text3, marginBottom: 16 }}>Draft v2 vs Current v1 · 20% Draft split · running 4 days</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
              <window.ACard pad={16} topAccent="green"><window.Caps>Draft v2 · day-2 return</window.Caps><div style={{ fontFamily: AF.serif, fontSize: 30, color: AC.green, marginTop: 6 }}>67%</div><div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginTop: 4 }}>84 members</div></window.ACard>
              <window.ACard pad={16}><window.Caps>Current v1 · day-2 return</window.Caps><div style={{ fontFamily: AF.serif, fontSize: 30, color: AC.text, marginTop: 6 }}>48%</div><div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginTop: 4 }}>336 members</div></window.ACard>
            </div>
            <div style={{ background: AC.greenBg, border: `0.5px solid ${AC.green}33`, borderRadius: 8, padding: '11px 14px', fontFamily: AF.ui, fontSize: 12.5, color: AC.text2, marginBottom: 14 }}>Early results positive — statistically significant at p &lt; 0.05 at current sample size.</div>
            <div style={{ display: 'flex', gap: 8 }}><window.ABtn kind="green" small>Approve to deploy</window.ABtn><window.ABtn kind="outlineFaint" small>End test</window.ABtn><window.ABtn kind="outline" small>Expand split</window.ABtn></div>
          </window.ACard>
        )}
      </div>
    );
  }

  function SReporting() {
    const [tab, setTab] = useState('health');
    const [persona, setPersona] = useState('Executive');
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div>
        <window.SectionHead title="Reporting & Analytics" sub="Cross-platform analytics. Every chart states the conclusion, not just the metric."
          right={<>
            <div style={{ display: 'inline-flex', background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 8, padding: 2 }}>
              {['Executive','Finance','Engineer'].map(p => <button key={p} className="adm-tap" onClick={() => setPersona(p)} style={{ background: persona === p ? AC.surface : 'transparent', color: persona === p ? AC.text : AC.text2, border: persona === p ? `0.5px solid ${AC.border}` : '0.5px solid transparent', borderRadius: 6, padding: '5px 10px', fontFamily: AF.ui, fontSize: 12, fontWeight: persona === p ? 500 : 400, cursor: 'pointer' }}>{p}</button>)}
            </div>
            <window.DateRange value="30d" />
            <window.ABtn kind="outline" icon="download" onClick={() => ctx.toast('Export queued for all views', 'blue')}>Export all</window.ABtn>
          </>} />
        <window.TabPills tabs={[{key:'health',label:'Platform Health'},{key:'members',label:'Member Analytics'},{key:'stars',label:'Stars Analytics'},{key:'providers',label:'Provider Analytics'},{key:'agents',label:'Agent Analytics'}]} active={tab} onChange={setTab} style={{ marginBottom: 18 }} />
        {tab === 'health' && <PlatformHealth />}
        {tab === 'members' && <MemberAnalytics />}
        {tab === 'stars' && <StarsAnalytics />}
        {tab === 'providers' && <ProviderAnalytics />}
        {tab === 'agents' && <AgentAnalytics />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.reporting = SReporting;
})();
