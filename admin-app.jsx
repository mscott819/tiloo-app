// admin-app.jsx — TILOO Admin Portal shell: header, sidebar, routing, role gating,
// market selector, global confirm modal + toast. Mounts the app.
const { useState: uAS, useCallback: uAC, createContext: uCtx, useContext: uUse } = React;
const AdminCtx = uCtx({});
window.AdminCtx = AdminCtx;
window.ADMIN_SECTIONS = window.ADMIN_SECTIONS || {};

const NAV = [
  { group: 'Platform', items: [
    { key: 'command', label: 'Command Center', icon: 'home' },
    { key: 'reporting', label: 'Reporting & Analytics', icon: 'chart' },
  ]},
  { group: 'People', items: [
    { key: 'members', label: 'Member Management', icon: 'users' },
    { key: 'providers', label: 'Provider Management', icon: 'store' },
    { key: 'access', label: 'Access & Roles', icon: 'lock' },
  ]},
  { group: 'Operations', items: [
    { key: 'stars', label: 'Stars & Rewards', icon: 'star' },
    { key: 'revenue', label: 'Revenue & Billing', icon: 'card' },
    { key: 'bookings', label: 'Bookings & Dispatch', icon: 'truck' },
    { key: 'messaging', label: 'Messaging & Comms', icon: 'message' },
  ]},
  { group: 'Intelligence', items: [
    { key: 'agents', label: 'Agent Intelligence', icon: 'brain' },
    { key: 'agentic', label: 'Agentic Ops Center', icon: 'radar', badge: { n: 22, tone: 'amber' } },
    { key: 'settings', label: 'Platform Settings', icon: 'settings' },
  ]},
];

function Popover({ open, onClose, children, style = {} }) {
  if (!open) return null;
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 90 }} />
      <div style={{ position: 'absolute', zIndex: 91, top: '100%', marginTop: 8, background: window.AC.surface, border: `0.5px solid ${window.AC.border}`, borderRadius: 10, boxShadow: '0 16px 44px rgba(35,31,32,0.18)', padding: 6, ...style }}>
        {children}
      </div>
    </>
  );
}

function Header() {
  const ctx = uUse(AdminCtx);
  const AC = window.AC, AF = window.AF, AD = window.AD;
  const [mOpen, setMOpen] = uAS(false);
  const [rOpen, setROpen] = uAS(false);
  const role = AD.ROLES[ctx.role];
  return (
    <div style={{ height: 48, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', borderBottom: `0.5px solid ${AC.border}`, background: AC.surface, position: 'relative', zIndex: 50 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <Mark s={22} />
        <span style={{ fontFamily: AF.ui, fontSize: 14, fontWeight: 500, color: AC.text }}>TILOO Admin</span>
      </div>
      <div style={{ height: 20, width: 0.5, background: AC.border }} />
      {/* market selector */}
      <div style={{ position: 'relative' }}>
        <Pill icon="pin" active onClick={() => setMOpen(o => !o)}>{ctx.market}</Pill>
        <Popover open={mOpen} onClose={() => setMOpen(false)} style={{ left: 0, width: 200 }}>
          {AD.MARKETS.map(m => (
            <button key={m.name} className="adm-tap" onClick={() => { ctx.setMarket(m.name); setMOpen(false); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: ctx.market === m.name ? AC.goldBg : 'transparent', border: 'none', borderRadius: 7, padding: '8px 10px', cursor: 'pointer' }}>
              <span style={{ fontFamily: AF.ui, fontSize: 13, color: AC.text }}>{m.name}</span>
              <window.AChip tone={m.tone}>{m.status}</window.AChip>
            </button>
          ))}
        </Popover>
      </div>

      <div style={{ flex: 1 }} />

      {/* search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 8, padding: '6px 11px', width: 248 }}>
        <window.AIcon name="search" size={15} color={AC.text3} />
        <input placeholder="Search members, shops, bookings, Stars…" style={{ border: 'none', background: 'transparent', outline: 'none', fontFamily: AF.ui, fontSize: 12.5, color: AC.text, width: '100%' }} />
      </div>

      {/* bell */}
      <button className="adm-tap" style={{ position: 'relative', width: 34, height: 34, borderRadius: 8, background: AC.surface2, border: `0.5px solid ${AC.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <window.AIcon name="bell" size={16} color={AC.text2} />
        <span style={{ position: 'absolute', top: 6, right: 7, width: 7, height: 7, borderRadius: '50%', background: AC.red, border: `1.5px solid ${AC.surface}` }} />
      </button>

      {/* role / admin */}
      <div style={{ position: 'relative' }}>
        <button className="adm-tap" onClick={() => setROpen(o => !o)} style={{ display: 'flex', alignItems: 'center', gap: 9, background: AC.surface, border: `0.5px solid ${AC.borderHi}`, borderRadius: 8, padding: '4px 8px 4px 4px', cursor: 'pointer' }} title={`${role.name} · ${role.label}`}>
          <Avatar initials={role.name.split(' ').map(w => w[0]).join('')} size={26} tone={role.tone} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontFamily: AF.ui, fontSize: 12, fontWeight: 500, color: AC.text, lineHeight: 1.1 }}>{role.name.split(' ')[0]}</div>
            <div style={{ fontFamily: AF.ui, fontSize: 9.5, color: window.A.TONE_TXT[role.tone], lineHeight: 1.1 }}>{role.label}</div>
          </div>
          <window.AIcon name="chevdown" size={13} color={AC.text3} />
        </button>
        <Popover open={rOpen} onClose={() => setROpen(false)} style={{ right: 0, width: 230 }}>
          <div style={{ fontFamily: AF.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: AC.text3, padding: '6px 10px 4px' }}>Switch role · prototype</div>
          {Object.keys(AD.ROLES).map(k => {
            const r = AD.ROLES[k]; const on = ctx.role === k;
            return (
              <button key={k} className="adm-tap" onClick={() => { ctx.setRole(k); setROpen(false); ctx.nav('command'); }} style={{ display: 'flex', alignItems: 'center', gap: 9, width: '100%', background: on ? AC.goldBg : 'transparent', border: 'none', borderRadius: 7, padding: '7px 10px', cursor: 'pointer' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: window.A.TONE[r.tone] }} />
                <span style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text, flex: 1, textAlign: 'left' }}>{r.label}</span>
                {on && <window.AIcon name="check" size={14} color={AC.goldText} />}
              </button>
            );
          })}
        </Popover>
      </div>
    </div>
  );
}

function Sidebar() {
  const ctx = uUse(AdminCtx);
  const AC = window.AC, AF = window.AF, AD = window.AD;
  const access = AD.ACCESS[ctx.role];
  return (
    <div className="adm-scroll" style={{ width: 220, flexShrink: 0, background: AC.surface2, borderRight: `0.5px solid ${AC.border}`, padding: '14px 12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {NAV.map(grp => (
        <div key={grp.group}>
          <div style={{ fontFamily: AF.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: AC.text3, padding: '0 8px', marginBottom: 6 }}>{grp.group}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {grp.items.map(it => {
              const acc = access && access[it.key];
              const allowed = !!acc;
              const on = ctx.section === it.key;
              return (
                <button key={it.key} className="adm-tap" onClick={() => allowed ? ctx.nav(it.key) : ctx.toast('You don’t have access to this section. Contact your platform administrator.', 'red')} style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left', cursor: allowed ? 'pointer' : 'not-allowed',
                  background: on ? AC.goldBg : 'transparent', border: 'none', borderRadius: 7, padding: '8px 9px',
                  borderLeft: on ? `2px solid ${AC.gold}` : '2px solid transparent', opacity: allowed ? 1 : 0.4,
                }}>
                  <window.AIcon name={it.icon} size={17} color={on ? AC.goldText : AC.text2} />
                  <span style={{ fontFamily: AF.ui, fontSize: 13, fontWeight: on ? 500 : 400, color: on ? AC.goldText : (allowed ? AC.text : AC.text3), flex: 1 }}>{it.label}</span>
                  {it.badge && allowed && <span style={{ fontFamily: AF.mono, fontSize: 10, fontWeight: 500, color: '#fff', background: window.A.TONE[it.badge.tone], borderRadius: 9, padding: '1px 6px', minWidth: 18, textAlign: 'center' }}>{it.badge.n}</span>}
                  {acc === 'read' && !it.badge && <span style={{ fontFamily: AF.ui, fontSize: 9, color: AC.text3, letterSpacing: '0.04em' }}>RO</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div style={{ flex: 1 }} />
      <div style={{ padding: '10px 8px', borderTop: `0.5px solid ${AC.border}` }}>
        <div style={{ fontFamily: AF.mono, fontSize: 10, color: AC.text3 }}>TILOO · v1.0 · Atlanta</div>
        <div style={{ fontFamily: AF.ui, fontSize: 10.5, color: AC.text3, marginTop: 3 }}>WYR Enterprises, LLC</div>
      </div>
    </div>
  );
}

function NoAccess() {
  return <window.EmptyState icon="lock" tone="grey" title="You don’t have access to this section" sub="Contact your platform administrator to request access." />;
}
function Placeholder({ name }) {
  return <window.EmptyState icon="grid" tone="grey" title={name} sub="This section is part of the admin portal." />;
}

function AdminApp() {
  const AC = window.AC, AF = window.AF, AD = window.AD;
  const [role, setRole] = uAS('super');
  const [section, setSection] = uAS('command');
  const [market, setMarket] = uAS('Atlanta');
  const [toastMsg, setToastMsg] = uAS(null);
  const [confirmState, setConfirmState] = uAS(null);

  const nav = uAC(s => { setSection(s); const el = document.getElementById('adm-content'); if (el) el.scrollTop = 0; }, []);
  const toast = uAC((msg, tone = 'gold') => { setToastMsg({ msg, tone, id: Date.now() }); setTimeout(() => setToastMsg(null), 2800); }, []);
  const confirm = uAC(cfg => setConfirmState(cfg), []);

  const ctx = { role, setRole, section, nav, market, setMarket, toast, confirm };
  const access = AD.ACCESS[role];
  const allowed = access && access[section];
  const Comp = window.ADMIN_SECTIONS[section];
  const navMeta = NAV.flatMap(g => g.items).find(i => i.key === section);

  return (
    <AdminCtx.Provider value={ctx}>
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: AC.bg }}>
        <Header />
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <Sidebar />
          <div id="adm-content" key={section + role} className="adm-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: 24 }}>
            {!allowed ? <NoAccess /> : (Comp ? <Comp ctx={ctx} /> : <Placeholder name={navMeta ? navMeta.label : section} />)}
          </div>
        </div>

        {/* toast */}
        {toastMsg && (
          <div key={toastMsg.id} style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 300, background: AC.text, color: '#fff', borderRadius: 10, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 18px 44px rgba(35,31,32,0.3)', maxWidth: 460 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: window.A.TONE[toastMsg.tone], flexShrink: 0 }} />
            <span style={{ fontFamily: AF.ui, fontSize: 13, lineHeight: 1.4 }}>{toastMsg.msg}</span>
          </div>
        )}

        {/* global confirm modal */}
        <window.Modal open={!!confirmState} onClose={() => setConfirmState(null)} title={confirmState ? confirmState.title : ''} danger={confirmState && confirmState.danger} width={confirmState ? (confirmState.width || 460) : 460}>
          {confirmState && (
            <div>
              {confirmState.restate && (
                <div style={{ background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 8, padding: 14, marginBottom: 16 }}>
                  <window.Caps style={{ marginBottom: 6 }}>{confirmState.restateLabel || 'This action'}</window.Caps>
                  <div style={{ fontFamily: AF.ui, fontSize: 13.5, color: AC.text, lineHeight: 1.5 }}>{confirmState.restate}</div>
                </div>
              )}
              {confirmState.body && <div style={{ fontFamily: AF.ui, fontSize: 13.5, color: AC.text2, lineHeight: 1.55, marginBottom: 16 }}>{confirmState.body}</div>}
              <div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, fontWeight: 300, marginBottom: 18, display: 'flex', gap: 7, alignItems: 'center' }}>
                <window.AIcon name="lock" size={13} color={AC.text3} />
                Logged to the audit trail under {AD.ROLES[role].name} · {AD.ROLES[role].label}.
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <window.ABtn kind="outline" onClick={() => setConfirmState(null)}>Cancel</window.ABtn>
                <window.ABtn kind={confirmState.danger ? 'red' : 'green'} onClick={() => { const fn = confirmState.onConfirm; setConfirmState(null); fn && fn(); }}>{confirmState.confirmLabel || 'Confirm'}</window.ABtn>
              </div>
            </div>
          )}
        </window.Modal>
      </div>
    </AdminCtx.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AdminApp />);
