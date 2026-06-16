// admin-settings.jsx — Section 09 · Platform Settings
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;

  function Toggle({ on, onClick }) {
    return <span onClick={onClick} style={{ width: 36, height: 20, borderRadius: 10, background: on ? AC.green : AC.surface3, position: 'relative', cursor: 'pointer', flexShrink: 0, display: 'inline-block' }}><span style={{ position: 'absolute', top: 2, left: on ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)', transition: 'left 150ms' }} /></span>;
  }

  function Flags() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    const [state, setState] = useState(() => Object.fromEntries(AD.FLAGS.map(f => [f[0], f[2].startsWith('Live')])));
    const toggle = (f) => {
      const live = f[2].startsWith('Live');
      ctx.confirm({ title: (state[f[0]] ? 'Disable' : 'Enable') + ' feature flag', danger: live, restate: `${f[0]} — affects ${f[1]}. ${live ? 'This is a LIVE feature.' : ''}`, confirmLabel: state[f[0]] ? 'Disable' : 'Enable', onConfirm: () => { setState(s => ({ ...s, [f[0]]: !s[f[0]] })); ctx.toast(`${f[0]} ${state[f[0]] ? 'disabled' : 'enabled'} · logged`, 'gold'); } });
    };
    return (
      <window.ACard pad={0}>
        {AD.FLAGS.map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderBottom: i < AD.FLAGS.length - 1 ? `0.5px solid ${AC.border}` : 'none' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ fontFamily: AF.ui, fontSize: 13.5, fontWeight: 500, color: AC.text }}>{f[0]}</span><window.AChip tone={f[3] === 'green' ? 'green' : 'grey'} dot>{f[2]}</window.AChip></div>
              <div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginTop: 3 }}>Affects: {f[1]} · Atlanta</div>
            </div>
            <Toggle on={state[f[0]]} onClick={() => toggle(f)} />
          </div>
        ))}
      </window.ACard>
    );
  }

  function Markets() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>{ctx.role === 'super' && <window.ABtn kind="primary" icon="plus" onClick={() => ctx.toast('Add market configuration checklist', 'gold')}>Add market</window.ABtn>}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
          {AD.MARKETS.map((m, i) => (
            <window.ACard key={i} pad={18}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontFamily: AF.ui, fontSize: 17, fontWeight: 600, color: AC.text }}>{m.name}</span>
                <window.AChip tone={m.tone} dot>{m.status}</window.AChip>
              </div>
              <div style={{ display: 'flex', gap: 22, marginBottom: 12 }}>
                <div><div style={{ fontFamily: AF.ui, fontSize: 20, fontWeight: 500, color: AC.text }}>{m.members}</div><div style={{ fontFamily: AF.ui, fontSize: 10.5, color: AC.text3 }}>members</div></div>
                <div><div style={{ fontFamily: AF.ui, fontSize: 20, fontWeight: 500, color: AC.text }}>{m.shops}</div><div style={{ fontFamily: AF.ui, fontSize: 10.5, color: AC.text3 }}>shops</div></div>
              </div>
              <div style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text2, lineHeight: 1.5, paddingTop: 12, borderTop: `0.5px solid ${AC.border}` }}>{m.note}</div>
            </window.ACard>
          ))}
        </div>
      </div>
    );
  }

  function Integrations() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <window.ACard pad={0}>
        {AD.INTEGRATIONS.map((g, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderBottom: i < AD.INTEGRATIONS.length - 1 ? `0.5px solid ${AC.border}` : 'none', background: g[1] === 'Error' ? AC.redBg : 'transparent' }}>
            <window.AChip tone={g[2]} dot>{g[1]}</window.AChip>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: AF.ui, fontSize: 13.5, fontWeight: 500, color: AC.text }}>{g[0]}</div>
              <div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, marginTop: 2 }}>{g[3]} · last sync {g[4]}{g[5] ? ` · ${g[5]} errors 24h` : ''}</div>
            </div>
            <window.ABtn kind="outlineFaint" small onClick={() => ctx.toast('Testing ' + g[0] + '…', 'blue')}>Test connection</window.ABtn>
            <button className="adm-tap" onClick={() => ctx.toast('Opening logs…', 'blue')} style={{ background: 'none', border: 'none', color: AC.blue, fontFamily: AF.ui, fontSize: 12, cursor: 'pointer' }}>View logs</button>
          </div>
        ))}
      </window.ACard>
    );
  }

  function Keys() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}><window.ABtn kind="primary" icon="plus" onClick={() => ctx.toast('Generate new key', 'gold')}>Generate new key</window.ABtn></div>
        <window.Table cols={[{label:'Key'},{label:'Created'},{label:'By'},{label:'Last used'},{label:'Scope'},{label:'Expires'},{label:'Value'},{label:'',align:'right'}]}>
          {AD.APIKEYS.map((k, i) => (
            <window.TR key={i}>
              <window.TD mono weight={500}>{k[0]}</window.TD>
              <window.TD color={AC.text2}>{k[1]}</window.TD>
              <window.TD color={AC.text2}>{k[2]}</window.TD>
              <window.TD mono color={AC.text3}>{k[3]}</window.TD>
              <window.TD color={AC.text2}>{k[4]}</window.TD>
              <window.TD mono color={AC.text2}>{k[5]}</window.TD>
              <window.TD mono color={AC.text3}>sk_••••{i}{i}{i}{i} {ctx.role === 'super' && <span style={{ color: AC.blue, cursor: 'pointer' }} onClick={() => ctx.toast('Key revealed', 'amber')}>Reveal</span>}</window.TD>
              <window.TD align="right"><window.ABtn kind="outlineFaint" small icon="retry" onClick={() => ctx.confirm({ title: 'Rotate API key', danger: true, restate: `Rotate ${k[0]}. The old key stops working immediately.`, confirmLabel: 'Rotate key', onConfirm: () => ctx.toast(`${k[0]} rotated · logged`, 'gold') })}>Rotate</window.ABtn></window.TD>
            </window.TR>
          ))}
        </window.Table>
      </div>
    );
  }

  function SSettings() {
    const [tab, setTab] = useState('flags');
    return (
      <div>
        <window.SectionHead title="Platform Settings" sub="Feature flags, markets, integrations, and API keys."
          right={<window.TabPills tabs={[{key:'flags',label:'Feature flags'},{key:'markets',label:'Markets'},{key:'integrations',label:'Integrations'},{key:'keys',label:'API keys'}]} active={tab} onChange={setTab} />} />
        {tab === 'flags' && <Flags />}
        {tab === 'markets' && <Markets />}
        {tab === 'integrations' && <Integrations />}
        {tab === 'keys' && <Keys />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.settings = SSettings;
})();
