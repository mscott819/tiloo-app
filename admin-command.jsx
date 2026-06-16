// admin-command.jsx — Section 01 · Command Center
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;

  function HealthScore() {
    const AD = window.AD, P = AD.PLATFORM;
    const col = P.healthScore >= 80 ? AC.green : P.healthScore >= 60 ? AC.amber : AC.red;
    return (
      <window.ACard pad={22} style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <span style={{ fontFamily: AF.serif, fontSize: 72, fontWeight: 500, color: col, lineHeight: 0.9 }}>{P.healthScore}</span>
            <div>
              <window.Caps>Platform Health</window.Caps>
              <div style={{ fontFamily: AF.ui, fontSize: 18, fontWeight: 500, color: col, marginTop: 4 }}>{P.healthLabel}</div>
            </div>
          </div>
          <div style={{ width: 0.5, alignSelf: 'stretch', background: AC.border }} />
          <div style={{ flex: 1, minWidth: 280, fontFamily: AF.serif, fontStyle: 'italic', fontWeight: 400, fontSize: 17, color: AC.text2, lineHeight: 1.5 }}>
            {P.narrative}
          </div>
        </div>
      </window.ACard>
    );
  }

  function Narrative() {
    const AD = window.AD;
    return (
      <window.ACard leftAccent="purple" pad={18} style={{ marginBottom: 16 }}>
        <window.Caps style={{ color: AC.purple, marginBottom: 12 }}>Platform intelligence · today</window.Caps>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {AD.NARRATIVE.map((n, i) => (
            <div key={i} style={{ display: 'flex', gap: 10 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: AC.purple, marginTop: 7, flexShrink: 0 }} />
              <span style={{ fontFamily: AF.ui, fontSize: 13.5, fontWeight: 400, color: AC.text, lineHeight: 1.55 }}>{n}</span>
            </div>
          ))}
        </div>
      </window.ACard>
    );
  }

  function RiskFlags() {
    const ctx = React.useContext(window.AdminCtx);
    const AD = window.AD;
    return (
      <window.ACard pad={18}>
        <window.SubHead right={<span style={{ fontFamily: AF.mono, fontSize: 11, color: AC.text3 }}>last 24h</span>}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <window.AIcon name="flag" size={16} color={AC.red} /> Watch list
          </span>
        </window.SubHead>
        {AD.RISK.length === 0 ? (
          <window.EmptyState icon="check" tone="green" title="No flags" sub="Every monitored metric is within threshold." />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {AD.RISK.map((r, i) => (
              <div key={i} className="adm-tap" onClick={() => ctx.nav(r.link)} style={{ display: 'flex', alignItems: 'center', gap: 14, background: AC.redBg, border: `0.5px solid ${AC.red}33`, borderRadius: 8, padding: '12px 14px', cursor: 'pointer' }}>
                <window.AIcon name="alert" size={18} color={AC.red} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: AF.ui, fontSize: 13.5, fontWeight: 500, color: AC.text }}>{r.metric}</div>
                  <div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text2, marginTop: 2 }}>Currently <b style={{ color: AC.red }}>{r.value}</b> · {r.threshold} · in warning {r.days} days</div>
                </div>
                <window.AIcon name="chevright" size={16} color={AC.text3} />
              </div>
            ))}
          </div>
        )}
      </window.ACard>
    );
  }

  function ActivityFeed() {
    const AD = window.AD;
    return (
      <window.ACard pad={0} style={{ position: 'sticky', top: 0 }}>
        <div style={{ padding: '14px 16px', borderBottom: `0.5px solid ${AC.border}` }}>
          <window.SubHead style={{ marginBottom: 0 }} right={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: AF.mono, fontSize: 10.5, color: AC.green }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: AC.green }} />live</span>}>Activity</window.SubHead>
        </div>
        <div style={{ maxHeight: 560, overflowY: 'auto' }} className="adm-scroll">
          {AD.ACTIVITY.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 11, padding: '11px 16px', borderBottom: i < AD.ACTIVITY.length - 1 ? `0.5px solid ${AC.border}` : 'none' }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, flexShrink: 0, background: window.A.TONE_BG[a.tone], display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <window.AIcon name={a.icon} size={15} color={window.A.TONE[a.tone]} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text, lineHeight: 1.35 }}>{a.text}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                  <span style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text2 }}>{a.who}</span>
                  <span style={{ fontFamily: AF.mono, fontSize: 10, color: AC.text3 }}>· {a.t}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '11px 16px', textAlign: 'center', borderTop: `0.5px solid ${AC.border}` }}>
          <span style={{ fontFamily: AF.ui, fontSize: 12, color: AC.blue, cursor: 'pointer' }}>View all activity →</span>
        </div>
      </window.ACard>
    );
  }

  function SCommand() {
    const AD = window.AD;
    return (
      <div>
        <window.SectionHead title="Command Center" sub="The first screen every morning. Live platform health, intelligence, and risk." right={<window.DateRange value="30d" />} />
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: 16, alignItems: 'start' }}>
          <div>
            <HealthScore />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
              {AD.METRICS.map(m => (
                <window.MetricCard key={m.key} label={m.label} value={m.value} trend={m.trend} trendUnit={m.trendUnit} flat={m.flat} topAccent={m.accent} spark={m.spark} sub={m.sub} good={m.key === 'churn' ? 'down' : 'up'} />
              ))}
            </div>
            <Narrative />
            <RiskFlags />
          </div>
          <ActivityFeed />
        </div>
      </div>
    );
  }

  window.ADMIN_SECTIONS.command = SCommand;
})();
