// admin-access.jsx — Section 08 · Access & Roles
(function () {
  const AC = window.AC, AF = window.AF;
  const { useState } = React;

  const SECTION_LABELS = {
    command:'Command Center', reporting:'Reporting', members:'Members', providers:'Providers',
    access:'Access & Roles', stars:'Stars & Rewards', revenue:'Revenue & Billing', bookings:'Bookings',
    messaging:'Messaging', agents:'Agent Intelligence', agentic:'Agentic Ops', settings:'Settings',
  };

  function Dot({ level }) {
    const map = { full: AC.green, read: AC.amber, none: AC.surface3 };
    const lbl = { full: 'Full', read: 'Read', none: '—' };
    return <span title={lbl[level]} style={{ display: 'inline-block', width: 11, height: 11, borderRadius: '50%', background: map[level], border: level === 'none' ? `0.5px solid ${AC.borderHi}` : 'none' }} />;
  }

  function Users() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          <window.ABtn kind="primary" icon="plus" onClick={() => ctx.toast('Invite user modal', 'gold')}>Invite user</window.ABtn>
        </div>
        <window.Table cols={[{label:'User'},{label:'Email'},{label:'Role'},{label:'Last active'},{label:'Status'}]}>
          {AD.USERS.map((u, i) => {
            const r = AD.ROLES[u[2]];
            return (
              <window.TR key={i}>
                <window.TD><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><window.Avatar initials={u[0].split(' ').map(w=>w[0]).join('')} size={30} tone={r.tone} /><span style={{ fontFamily: AF.ui, fontSize: 13, fontWeight: 500 }}>{u[0]}</span></div></window.TD>
                <window.TD mono color={AC.text2} style={ctx.role !== 'super' ? { filter: 'blur(4px)' } : {}}>{u[1]}</window.TD>
                <window.TD><window.AChip tone={r.tone}>{r.label}</window.AChip></window.TD>
                <window.TD mono color={AC.text3}>{u[3]}</window.TD>
                <window.TD><window.AChip tone={u[4] === 'Active' ? 'green' : 'amber'} dot>{u[4]}</window.AChip></window.TD>
              </window.TR>
            );
          })}
        </window.Table>
      </div>
    );
  }

  function RoleMatrix() {
    const AD = window.AD;
    const [selRole, setSelRole] = useState('ops');
    const roles = AD.ROLE_MATRIX_ROLES;
    const r = AD.ROLES[selRole];
    const desc = {
      super: 'Full control of the platform. The only role that can modify pricing, roles, and override governance rules.',
      platform: 'Day-to-day platform administration across most sections. Read-only on intelligence and settings.',
      ops: 'Runs member, provider, booking, and messaging operations. No access to finance or intelligence internals.',
      finance: 'Owns revenue, billing, and Stars liability. Read-only on member and provider records.',
      ai: 'Manages agent prompts, A/B tests, and the Agentic Ops Center. No access to member PII or finance.',
      partner: 'Manages provider relationships and onboarding. Can broadcast to shops.',
      analyst: 'Read-only visibility across the platform for reporting. No write or PII access.',
    };
    return (
      <div>
        <window.ACard pad={16} style={{ marginBottom: 16, overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'separate', borderSpacing: 0, width: '100%' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '6px 10px', fontFamily: AF.ui, fontSize: 11, color: AC.text3, fontWeight: 500 }}>Section</th>
                {roles.map(rk => <th key={rk} style={{ padding: '6px 6px', textAlign: 'center' }}><div style={{ fontFamily: AF.ui, fontSize: 10.5, fontWeight: 500, color: AC.text2, whiteSpace: 'nowrap', transform: 'translateY(0)' }}>{AD.ROLES[rk].label}</div></th>)}
              </tr>
            </thead>
            <tbody>
              {AD.ALL.map((sec, i) => (
                <tr key={sec} style={{ background: i % 2 ? AC.surface2 : 'transparent' }}>
                  <td style={{ padding: '8px 10px', fontFamily: AF.ui, fontSize: 12.5, color: AC.text, whiteSpace: 'nowrap' }}>{SECTION_LABELS[sec]}</td>
                  {roles.map(rk => <td key={rk} style={{ textAlign: 'center', padding: '8px 6px' }}><Dot level={(AD.ACCESS[rk] && AD.ACCESS[rk][sec]) || 'none'} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: 'flex', gap: 16, marginTop: 14, paddingTop: 12, borderTop: `0.5px solid ${AC.border}` }}>
            <Legend2 c={AC.green} l="Full access" /><Legend2 c={AC.amber} l="Read only" /><Legend2 c={AC.surface3} l="No access" />
          </div>
        </window.ACard>
        <div style={{ background: AC.amberBg, border: `0.5px solid ${AC.amber}33`, borderRadius: 8, padding: '11px 14px', marginBottom: 16, fontFamily: AF.ui, fontSize: 12.5, color: AC.text2 }}>
          Role permissions are governed by platform policy and cannot be modified without a security review. Contact the platform administrator to request a role structure change.
        </div>
        <window.ACard pad={18}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            {roles.map(rk => <button key={rk} className="adm-tap" onClick={() => setSelRole(rk)} style={{ cursor: 'pointer', background: selRole === rk ? AC.text : AC.surface, color: selRole === rk ? '#fff' : AC.text2, border: `0.5px solid ${selRole === rk ? AC.text : AC.border}`, borderRadius: 20, padding: '6px 12px', fontFamily: AF.ui, fontSize: 12, fontWeight: 500 }}>{AD.ROLES[rk].label}</button>)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: window.A.TONE[r.tone] }} />
            <span style={{ fontFamily: AF.ui, fontSize: 15, fontWeight: 600, color: AC.text }}>{r.label}</span>
          </div>
          <div style={{ fontFamily: AF.ui, fontSize: 13.5, color: AC.text2, lineHeight: 1.6 }}>{desc[selRole]}</div>
        </window.ACard>
      </div>
    );
  }
  function Legend2({ c, l }) { return <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: '50%', background: c }} /><span style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text2 }}>{l}</span></div>; }

  function AuditLog() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 12, flexWrap: 'wrap' }}>
          <div style={{ background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 8, padding: '10px 14px', fontFamily: AF.ui, fontSize: 12, color: AC.text2, flex: 1, minWidth: 280 }}>
            <window.AIcon name="lock" size={13} color={AC.text3} style={{ display: 'inline-block', verticalAlign: '-2px', marginRight: 6 }} />
            This log is immutable. No admin role, including Super Admin, can modify or delete entries. Retained 7 years per platform policy.
          </div>
          <window.ABtn kind="outline" icon="download" onClick={() => ctx.toast('Audit log PDF queued', 'blue')}>Export PDF</window.ABtn>
        </div>
        <window.Table cols={[{label:'Timestamp'},{label:'Admin'},{label:'Role'},{label:'Action'},{label:'Record'},{label:'Change'},{label:'IP'}]}>
          {AD.AUDIT.map((a, i) => (
            <window.TR key={i}>
              <window.TD mono color={AC.text2}>{a[0]}</window.TD>
              <window.TD weight={500}>{a[1]}</window.TD>
              <window.TD><window.AChip tone={AD.ROLES[a[2]].tone}>{AD.ROLES[a[2]].label}</window.AChip></window.TD>
              <window.TD>{a[3]}</window.TD>
              <window.TD mono color={AC.text2}>{a[4]}</window.TD>
              <window.TD mono color={AC.text2}>{a[5]}</window.TD>
              <window.TD mono color={AC.text3}>{a[6]}</window.TD>
            </window.TR>
          ))}
        </window.Table>
      </div>
    );
  }

  function Sessions() {
    const AD = window.AD;
    const ctx = React.useContext(window.AdminCtx);
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          {ctx.role === 'super' && <window.ABtn kind="red" onClick={() => ctx.confirm({ title: 'Revoke all sessions', danger: true, restate: 'Sign out every active admin session immediately, including your own.', confirmLabel: 'Revoke all', onConfirm: () => ctx.toast('All sessions revoked', 'red') })}>Revoke all sessions</window.ABtn>}
        </div>
        <window.Table cols={[{label:'Admin'},{label:'Role'},{label:'Device'},{label:'IP'},{label:'Location'},{label:'Started'},{label:'Last activity'},{label:'',align:'right'}]}>
          {AD.SESSIONS.map((s, i) => (
            <window.TR key={i}>
              <window.TD weight={500}>{s[0]}</window.TD>
              <window.TD><window.AChip tone={AD.ROLES[s[1]].tone}>{AD.ROLES[s[1]].label}</window.AChip></window.TD>
              <window.TD color={AC.text2}>{s[2]}</window.TD>
              <window.TD mono color={AC.text3}>{s[3]}</window.TD>
              <window.TD color={AC.text2}>{s[4]}</window.TD>
              <window.TD mono color={AC.text3}>{s[5]}</window.TD>
              <window.TD mono color={s[6] === 'active now' ? AC.green : AC.text3}>{s[6]}</window.TD>
              <window.TD align="right"><window.ABtn kind="outlineFaint" small onClick={() => ctx.toast('Session revoked', 'red')}>Revoke</window.ABtn></window.TD>
            </window.TR>
          ))}
        </window.Table>
      </div>
    );
  }

  function SAccess() {
    const [tab, setTab] = useState('users');
    return (
      <div>
        <window.SectionHead title="Access & Roles" sub="Admin users, role permissions, the immutable audit log, and active sessions."
          right={<window.TabPills tabs={[{key:'users',label:'Users'},{key:'roles',label:'Role editor'},{key:'audit',label:'Audit log'},{key:'sessions',label:'Sessions'}]} active={tab} onChange={setTab} />} />
        {tab === 'users' && <Users />}
        {tab === 'roles' && <RoleMatrix />}
        {tab === 'audit' && <AuditLog />}
        {tab === 'sessions' && <Sessions />}
      </div>
    );
  }

  window.ADMIN_SECTIONS.access = SAccess;
})();
