// admin-agentic.jsx — Section 12 · Agentic Ops Center (the most important section)
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;

  const OPS_NAV = [
    { group: 'Agentic Ops', items: [
      { key: 'all', label: 'All Items', n: 22, tone: 'grey' },
      { key: 'errors', label: 'Error Surface', n: 3, tone: 'red' },
      { key: 'findings', label: 'Findings Feed', n: 7, tone: 'amber' },
      { key: 'recs', label: 'Recommendations', n: 12, tone: 'blue' },
      { key: 'approved', label: 'Approved', n: 4, tone: 'green' },
      { key: 'log', label: 'Improvement Log' },
    ]},
  ];

  function OpsSidebar({ filter, setFilter }) {
    const AD = window.AD;
    return (
      <div style={{ width: 200, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {OPS_NAV.map(grp => (
          <div key={grp.group}>
            <window.Caps style={{ padding: '0 8px', marginBottom: 6 }}>{grp.group}</window.Caps>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {grp.items.map(it => {
                const on = filter === it.key;
                return (
                  <button key={it.key} className="adm-tap" onClick={() => setFilter(it.key)} style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', textAlign: 'left', cursor: 'pointer', background: on ? AC.surface : 'transparent', border: `0.5px solid ${on ? AC.border : 'transparent'}`, borderRadius: 7, padding: '7px 9px', boxShadow: on ? '0 1px 2px rgba(35,31,32,0.04)' : 'none' }}>
                    <span style={{ fontFamily: AF.ui, fontSize: 12.5, fontWeight: on ? 500 : 400, color: AC.text, flex: 1 }}>{it.label}</span>
                    {it.n != null && <span style={{ fontFamily: AF.mono, fontSize: 10.5, color: it.tone === 'grey' ? AC.text3 : '#fff', background: it.tone === 'grey' ? AC.surface2 : window.A.TONE[it.tone], borderRadius: 9, padding: '1px 6px', minWidth: 18, textAlign: 'center' }}>{it.n}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div>
          <window.Caps style={{ padding: '0 8px', marginBottom: 6 }}>By Agent</window.Caps>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {AD.OPS_AGENTS.map(([name, label, tone]) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 9px' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: tone === 'grey' ? AC.text3 : window.A.TONE[tone], flexShrink: 0 }} />
                <span style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text, flex: 1 }}>{name}</span>
                <span style={{ fontFamily: AF.ui, fontSize: 10.5, color: tone === 'grey' ? AC.text3 : window.A.TONE_TXT[tone] }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  function StatBlock({ label, value }) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{ fontFamily: AF.mono, fontSize: 13, color: AC.text, fontWeight: 500 }}>{value}</span>
        <span style={{ fontFamily: AF.ui, fontSize: 10.5, color: AC.text3 }}>{label}</span>
      </div>
    );
  }

  function Panel({ label, body, stat }) {
    return (
      <div style={{ background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 9, padding: 14 }}>
        <window.Caps style={{ marginBottom: 8 }}>{label}</window.Caps>
        <div style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text2, lineHeight: 1.55 }}>{body}</div>
        {stat && (
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: AF.ui, fontSize: 18, fontWeight: 500, color: stat[2] ? window.A.TONE[stat[2]] : AC.text }}>{stat[0]}</span>
            <span style={{ fontFamily: AF.ui, fontSize: 11, color: AC.text3 }}>{stat[1]}</span>
          </div>
        )}
      </div>
    );
  }

  function OpsCard({ c, onApprove }) {
    const ctx = React.useContext(window.AdminCtx);
    const agentTone = (window.AD.AGENTS.find(a => a.name === c.agent) || {}).tone || 'grey';
    const doAction = (label) => {
      if (label === 'Approve → Sprint') { onApprove(c); return; }
      if (label === 'Force retry now') { ctx.confirm({ title: 'Force webhook retry', danger: false, restate: 'Re-send the failed Zapier outbound webhook for BIG A Towing for bookings TIL-2026-004821 through 004824.', confirmLabel: 'Force retry now', onConfirm: () => ctx.toast('Retry queued for 4 bookings · BIG A Towing webhook', 'green') }); return; }
      ctx.toast(`${label} · ${c.agent}`, c.tone);
    };
    return (
      <window.ACard leftAccent={c.tone} pad={0} style={{ opacity: c.kind === 'approved' ? 0.78 : 1 }}>
        {/* header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '14px 16px', borderBottom: c.footerOnly ? 'none' : `0.5px solid ${AC.border}` }}>
          <window.AChip tone={c.tone} solid={c.kind === 'error'} dot={c.kind !== 'error'}>{c.chip}</window.AChip>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: AF.ui, fontSize: 13.5, fontWeight: 500, color: AC.text, lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{c.title}</div>
          </div>
          {c.confidence && <window.AChip tone={c.confidence[1]}>{c.confidence[0]}</window.AChip>}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: window.A.TONE_BG[agentTone], borderRadius: 6, padding: '3px 7px' }}>
              <window.AIcon name={c.agentIcon} size={12} color={window.A.TONE[agentTone]} />
              <span style={{ fontFamily: AF.ui, fontSize: 10.5, fontWeight: 500, color: window.A.TONE_TXT[agentTone] }}>{c.agent}</span>
            </div>
          </div>
        </div>

        {/* body */}
        {!c.footerOnly && (
          <div style={{ padding: '14px 16px' }}>
            {c.code && (
              <div style={{ background: '#231F20', borderRadius: 8, padding: 14, marginBottom: 12, overflowX: 'auto' }} className="adm-scroll">
                <pre style={{ margin: 0, fontFamily: AF.mono, fontSize: 11, color: '#D8C195', lineHeight: 1.6, whiteSpace: 'pre' }}>{c.code}</pre>
              </div>
            )}
            {c.stats && (
              <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', marginBottom: 4 }}>
                {c.stats.map((s, i) => <StatBlock key={i} value={s[1]} label={s[0]} />)}
              </div>
            )}
            {(c.observed || c.proposed) && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Panel label={c.observedLabel || 'What the platform observed'} body={c.observed} stat={c.observedStat} />
                <Panel label={c.proposedLabel || 'What the platform proposes'} body={c.proposed} stat={c.proposedStat} />
              </div>
            )}
          </div>
        )}

        {/* footer */}
        <div style={{ background: AC.surface2, borderTop: c.footerOnly ? 'none' : `0.5px solid ${AC.border}`, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', borderRadius: c.footerOnly ? 9 : '0 0 9px 9px' }}>
          <div style={{ flex: 1, minWidth: 240, display: 'flex', alignItems: 'center', gap: 10 }}>
            {c.kind === 'error' && <window.AIcon name="alert" size={15} color={AC.red} />}
            <span style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text2, lineHeight: 1.45 }}>{c.impact}</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: AF.mono, fontSize: 10.5, color: AC.text3, marginRight: 4 }}>{c.t}</span>
            {c.actions.map(([label, kind], i) => (
              <window.ABtn key={i} kind={kind} small onClick={() => doAction(label)}>{label}</window.ABtn>
            ))}
          </div>
        </div>
      </window.ACard>
    );
  }

  function ApprovalModal({ card, onClose }) {
    const ctx = React.useContext(window.AdminCtx);
    const [notes, setNotes] = useState('');
    const AD = window.AD;
    const role = AD.ROLES[ctx.role];
    if (!card) return null;
    return (
      <window.Modal open={!!card} onClose={onClose} title="Approve recommendation" width={520}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text2, marginBottom: 8 }}>You are approving the following change:</div>
          <div style={{ background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 8, padding: 14, fontFamily: AF.ui, fontSize: 13.5, color: AC.text, lineHeight: 1.55 }}>{card.proposed || card.title}</div>
        </div>
        <window.Field label="Add to sprint">
          <select style={{ ...window.A.inputStyle, appearance: 'none' }}>
            <option>TILOO-Sprint-2 (active)</option>
            <option>TILOO-Sprint-3 (planning)</option>
            <option>Backlog</option>
          </select>
        </window.Field>
        <window.Field label="Add context for engineering (optional)">
          <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Notes…" style={{ ...window.A.inputStyle, minHeight: 70, resize: 'none' }} />
        </window.Field>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, margin: '4px 0 18px' }}>
          <window.AIcon name="lock" size={13} color={AC.text3} />
          This action will be logged to the audit trail under {role.name} · {role.label}.
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <window.ABtn kind="outline" onClick={onClose}>Cancel</window.ABtn>
          <window.ABtn kind="green" onClick={() => { onClose(); ctx.toast('Approved → TILOO-Sprint-2 · logged to audit trail', 'green'); }}>Confirm approval</window.ABtn>
        </div>
      </window.Modal>
    );
  }

  function ImprovementLog() {
    const AD = window.AD;
    const matchTone = { Confirmed: 'green', Partial: 'amber', Missed: 'red' };
    const confTone = { up: 'green', flat: 'grey', down: 'amber' };
    const confLabel = { up: '↑ improved', flat: '→ unchanged', down: '↓ adjusted' };
    return (
      <div>
        <window.SubHead>Improvement Log · the learning loop</window.SubHead>
        <window.Table cols={[{label:'Recommendation'},{label:'Approved by'},{label:'Shipped'},{label:'Projected'},{label:'Actual'},{label:'Match',align:'center'},{label:'Confidence model',align:'center'}]}>
          {AD.IMPROVEMENT_LOG.map((r, i) => (
            <window.TR key={i}>
              <window.TD weight={500} nowrap={false} style={{ maxWidth: 260, whiteSpace: 'normal' }}>{r[0]}</window.TD>
              <window.TD color={AC.text2}>{r[1]}</window.TD>
              <window.TD mono color={AC.text2}>{r[2]}</window.TD>
              <window.TD color={AC.text2}>{r[3]}</window.TD>
              <window.TD color={AC.text}>{r[4]}</window.TD>
              <window.TD align="center"><window.AChip tone={matchTone[r[5]]}>{r[5]}</window.AChip></window.TD>
              <window.TD align="center"><window.AChip tone={confTone[r[6]]}>{confLabel[r[6]]}</window.AChip></window.TD>
            </window.TR>
          ))}
        </window.Table>
      </div>
    );
  }

  function SAgentic() {
    const AD = window.AD;
    const [filter, setFilter] = useState('all');
    const [tab, setTab] = useState('all');
    const [approveCard, setApproveCard] = useState(null);

    const kindOf = { errors: 'error', findings: 'finding', recs: 'rec', approved: 'approved' };
    let cards = AD.OPS_CARDS;
    const activeKind = kindOf[filter] || kindOf[tab];
    if (activeKind) cards = cards.filter(c => c.kind === activeKind);

    const tabs = [{key:'all',label:'All',badge:22},{key:'errors',label:'Errors',badge:3},{key:'findings',label:'Findings',badge:7},{key:'recs',label:'Recommendations',badge:12},{key:'approved',label:'Approved',badge:4},{key:'rejected',label:'Rejected',badge:2}];

    return (
      <div>
        <window.SectionHead title="Agentic Ops Center" sub="Where the platform’s autonomous intelligence surfaces to human operators. The human is always in control. The platform always asks." />
        <div style={{ display: 'flex', gap: 22, alignItems: 'flex-start' }}>
          <OpsSidebar filter={filter} setFilter={setFilter} />
          <div style={{ flex: 1, minWidth: 0 }}>
            {filter === 'log' ? <ImprovementLog /> : (
              <>
                {/* summary bar */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 16 }}>
                  {AD.OPS_SUMMARY.map(s => (
                    <window.ACard key={s.label} topAccent={s.accent} pad={14}>
                      <window.Caps>{s.label}</window.Caps>
                      <div style={{ fontFamily: AF.ui, fontSize: 26, fontWeight: 500, color: AC.text, marginTop: 8 }}>{s.value}</div>
                      <div style={{ fontFamily: AF.ui, fontSize: 11, color: AC.text3, marginTop: 4 }}>{s.sub}</div>
                    </window.ACard>
                  ))}
                </div>
                <window.TabPills tabs={tabs} active={tab} onChange={(k) => { setTab(k); setFilter('all'); }} style={{ marginBottom: 16 }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {cards.map(c => <OpsCard key={c.id} c={c} onApprove={setApproveCard} />)}
                  {cards.length === 0 && <window.EmptyState icon="check" tone="green" title="Nothing here" sub="No items match this filter." />}
                </div>
              </>
            )}
          </div>
        </div>
        <ApprovalModal card={approveCard} onClose={() => setApproveCard(null)} />
      </div>
    );
  }

  window.ADMIN_SECTIONS.agentic = SAgentic;
})();
