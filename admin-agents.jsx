// admin-agents.jsx — Section 07 · Agent Intelligence
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;

  function Health() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {AD.AGENTS.map(a => (
          <window.ACard key={a.key} pad={18}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 14 }}>
              <window.Avatar initials={a.name.slice(0,2)} size={40} tone={a.tone} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: AF.ui, fontSize: 15, fontWeight: 600, color: AC.text }}>{a.name}</div>
                <div style={{ fontFamily: AF.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: AC.text3, marginTop: 1 }}>{a.role}</div>
              </div>
              <window.AChip tone={a.status === 'Operational' ? 'green' : a.status === 'Degraded' ? 'amber' : 'red'} dot>{a.status}</window.AChip>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              <KV label="Model" v={a.model} />
              <KV label="Interactions today" v={a.interactions.toLocaleString()} />
              <KV label="Cost today" v={a.cost} />
              <KV label="Error rate" v={a.err + '%'} c={a.err > 1 ? AC.red : AC.text} />
            </div>
            <window.ABtn kind="outline" small full onClick={() => ctx.toast(`Configuring ${a.name}`, a.tone)}>Configure</window.ABtn>
          </window.ACard>
        ))}
      </div>
    );
  }
  function KV({ label, v, c }) { return <div><div style={{ fontFamily: AF.ui, fontSize: 10, color: AC.text3 }}>{label}</div><div style={{ fontFamily: AF.mono, fontSize: 12, color: c || AC.text, marginTop: 2 }}>{v}</div></div>; }

  function PromptEditor() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    const [agent, setAgent] = useState('cassandra');
    const [ab, setAb] = useState(false);
    const a = AD.AGENTS.find(x => x.key === agent);
    const prompt = `You are ${a.name}, TILOO's ${a.role.toLowerCase()} specialist.\n\nVOICE: ${a.name === 'Cassandra' ? 'Calm, precise, safety-first.' : 'Helpful and direct.'}\nNEVER fabricate recall data. Cross-check NHTSA before surfacing.\nAlways explain WHY before WHAT.\n\nWhen a member asks about ${a.name === 'Cassandra' ? 'a recall' : 'their vehicle'}:\n  1. Acknowledge the concern\n  2. State the finding plainly\n  3. Offer the next action and the Stars reward`;
    const versions = [['v12','Today','Kenji W.','Tightened recall phrasing',true],['v11','3d ago','Kenji W.','Added Stars framing',false],['v10','1w ago','Dana O.','Voice refinement',false]];
    return (
      <div>
        <div style={{ background: AC.amberBg, border: `0.5px solid ${AC.amber}33`, borderRadius: 8, padding: '11px 14px', marginBottom: 14, display: 'flex', gap: 10 }}>
          <window.AIcon name="alert" size={16} color={AC.amber} style={{ flexShrink: 0, marginTop: 1 }} />
          <span style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text2, lineHeight: 1.5 }}>System prompt changes affect all member interactions immediately. Changes to Cassandra and Valentina require Super Admin approval due to safety-critical and financial impact. Always test before deploying.</span>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
          {AD.AGENTS.map(x => <button key={x.key} className="adm-tap" onClick={() => setAgent(x.key)} style={{ cursor: 'pointer', background: agent === x.key ? window.A.TONE_BG[x.tone] : AC.surface, color: agent === x.key ? window.A.TONE_TXT[x.tone] : AC.text2, border: `0.5px solid ${agent === x.key ? window.A.TONE[x.tone] + '55' : AC.border}`, borderRadius: 20, padding: '6px 12px', fontFamily: AF.ui, fontSize: 12, fontWeight: 500 }}>{x.name}</button>)}
          <div style={{ flex: 1 }} />
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: AF.ui, fontSize: 12.5, color: AC.text2, cursor: 'pointer' }}>
            <span onClick={() => setAb(v => !v)} style={{ width: 36, height: 20, borderRadius: 10, background: ab ? AC.green : AC.surface3, position: 'relative', transition: 'background 150ms', cursor: 'pointer' }}><span style={{ position: 'absolute', top: 2, left: ab ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', transition: 'left 150ms', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} /></span>
            A/B test
          </label>
        </div>
        {ab && (
          <window.ACard pad={14} style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ flex: 1 }}><window.Caps style={{ marginBottom: 6 }}>Draft prompt traffic split · 20%</window.Caps><window.Progress value={0.2} fill={AC.blue} h={6} /></div>
              <window.ABtn kind="blue" small onClick={() => ctx.toast('A/B test launched · tracking outcomes', 'blue')}>Launch A/B test</window.ABtn>
            </div>
          </window.ACard>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.9fr', gap: 14, alignItems: 'start' }}>
          <window.ACard pad={0}>
            <div style={{ padding: '10px 14px', borderBottom: `0.5px solid ${AC.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><window.Caps>Active system prompt · {a.name}</window.Caps><window.AChip tone="gold">Active</window.AChip></div>
            <pre style={{ margin: 0, padding: 16, fontFamily: AF.mono, fontSize: 11.5, color: AC.text, lineHeight: 1.7, whiteSpace: 'pre-wrap', background: '#FBFAF7' }}>{prompt}</pre>
          </window.ACard>
          <window.ACard pad={14}>
            <window.Caps style={{ marginBottom: 10 }}>Test interface</window.Caps>
            <textarea placeholder="Enter a sample member message…" style={{ ...window.A.inputStyle, minHeight: 60, resize: 'none', marginBottom: 10 }} />
            <window.ABtn kind="primary" small full onClick={() => ctx.toast('Running test against current prompt…', a.tone)}>Test response</window.ABtn>
            <div style={{ marginTop: 12, background: AC.surface2, borderRadius: 8, padding: 12, fontFamily: AF.ui, fontSize: 12.5, color: AC.text2, lineHeight: 1.55, fontStyle: 'italic' }}>“Your 2019 Camry has an open airbag recall. It’s free to fix at any dealer — want me to find the nearest one and add 50 Stars when you confirm?”</div>
          </window.ACard>
          <window.ACard pad={14}>
            <window.Caps style={{ marginBottom: 10 }}>Version history</window.Caps>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {versions.map((v, i) => (
                <div key={i} style={{ padding: '9px 0', borderBottom: i < versions.length - 1 ? `0.5px solid ${AC.border}` : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontFamily: AF.mono, fontSize: 12, color: AC.text, fontWeight: 500 }}>{v[0]}</span>{v[4] && <window.AChip tone="gold">Active</window.AChip>}<span style={{ flex: 1 }} /><span style={{ fontFamily: AF.mono, fontSize: 10, color: AC.text3 }}>{v[1]}</span></div>
                  <div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text2, marginTop: 3 }}>{v[3]} · {v[2]}</div>
                  {!v[4] && <button className="adm-tap" onClick={() => ctx.toast(`Restoring ${v[0]}`, 'gold')} style={{ marginTop: 5, background: 'none', border: 'none', color: AC.blue, fontFamily: AF.ui, fontSize: 11.5, cursor: 'pointer', padding: 0 }}>Restore this version</button>}
                </div>
              ))}
            </div>
          </window.ACard>
        </div>
      </div>
    );
  }

  function Usage() {
    const AD = window.AD, C = AD.AGENT_COST;
    return (
      <div>
        <window.Table cols={[{label:'Agent'},{label:'Interactions',align:'right'},{label:'Per member/wk',align:'right'},{label:'Bedrock cost',align:'right'},{label:'Cost/interaction',align:'right'},{label:'Quality',align:'right'},{label:'vs last mo',align:'right'}]} style={{ marginBottom: 16 }}>
          {AD.AGENTS.map(a => (
            <window.TR key={a.key}>
              <window.TD><div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: window.A.TONE[a.tone] }} /><span style={{ fontWeight: 500 }}>{a.name}</span></div></window.TD>
              <window.TD mono align="right">{a.interactions.toLocaleString()}</window.TD>
              <window.TD mono align="right" color={AC.text2}>{a.perWk}</window.TD>
              <window.TD mono align="right">{a.cost}</window.TD>
              <window.TD mono align="right" color={AC.text2}>{a.costPer}</window.TD>
              <window.TD mono align="right" color={AC.goldText}>{a.rating}★</window.TD>
              <window.TD align="right"><window.Trend v={a.key==='valentina'?-3:8} /></window.TD>
            </window.TR>
          ))}
        </window.Table>
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
          <window.ACard pad={18}>
            <window.SubHead>Bedrock spend by agent · 90 days</window.SubHead>
            <window.LineChart series={C.spendSeries} labels={['','','','','','','','','','','','now']} yFmt={v => '$' + v} h={200} />
          </window.ACard>
          <window.ACard pad={18}>
            <window.SubHead>This month</window.SubHead>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Big label="Total Bedrock spend" v={C.total} c={AC.text} />
              <Big label="Cost per interaction" v={C.perInt} c={AC.green} />
            </div>
            <div style={{ marginTop: 14, background: AC.surface2, borderRadius: 8, padding: 12, fontFamily: AF.ui, fontSize: 12, color: AC.text2, lineHeight: 1.55 }}>At current growth, total Bedrock spend reaches <b>$4,200/mo</b> in 90 days. Cost per interaction is declining — down 12% this month.</div>
          </window.ACard>
        </div>
      </div>
    );
  }
  function Big({ label, v, c }) { return <div style={{ background: AC.surface2, borderRadius: 8, padding: 14 }}><div style={{ fontFamily: AF.serif, fontSize: 26, color: c }}>{v}</div><div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginTop: 3 }}>{label}</div></div>; }

  function Feedback() {
    const AD = window.AD;
    return (
      <div>
        <window.ACard leftAccent="purple" pad={14} style={{ marginBottom: 14 }}>
          <window.Caps style={{ color: AC.purple, marginBottom: 6 }}>Agentic insight · quality pattern this week</window.Caps>
          <div style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text, lineHeight: 1.55 }}>Valentina’s transmission service analyses average 2.1★ vs 4.3★ for brake service. Transmission pricing varies more by vehicle age than the prompt accounts for — a draft update is in the Prompt Editor.</div>
        </window.ACard>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}><window.Pill icon="filter">Agent</window.Pill><window.Pill icon="filter">Rating</window.Pill><window.Pill icon="filter">Type</window.Pill></div>
        <window.Table cols={[{label:'Timestamp'},{label:'Agent'},{label:'Type'},{label:'Rating'},{label:'Feedback (summarized)'}]}>
          {AD.FEEDBACK.map((f, i) => (
            <window.TR key={i}>
              <window.TD mono color={AC.text2}>{f[0]}</window.TD>
              <window.TD weight={500}>{f[1]}</window.TD>
              <window.TD color={AC.text2}>{f[2]}</window.TD>
              <window.TD><span style={{ display: 'inline-flex', gap: 1 }}>{[1,2,3,4,5].map(n => <window.AIcon key={n} name="star" size={12} color={n <= f[3] ? AC.gold : AC.surface3} fill />)}</span></window.TD>
              <window.TD color={AC.text2} nowrap={false} style={{ maxWidth: 360, whiteSpace: 'normal' }}>{f[4]}</window.TD>
            </window.TR>
          ))}
        </window.Table>
      </div>
    );
  }

  function SAgents() {
    const [tab, setTab] = useState('health');
    return (
      <div>
        <window.SectionHead title="Agent Intelligence" sub="12,840 interactions this month · $1,842 Bedrock cost · $0.143 per interaction"
          right={<window.TabPills tabs={[{key:'health',label:'Agent health'},{key:'prompt',label:'Prompt editor'},{key:'usage',label:'Usage & cost'},{key:'feedback',label:'Feedback log'}]} active={tab} onChange={setTab} />} />
        {tab === 'health' && <Health />}
        {tab === 'prompt' && <PromptEditor />}
        {tab === 'usage' && <Usage />}
        {tab === 'feedback' && <Feedback />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.agents = SAgents;
})();
