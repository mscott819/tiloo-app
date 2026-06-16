// help.jsx — Help & Resources center: home + four sub-screens.
// Rendered inside the app shell (TopBar provided by app.jsx). Exports to window.
const { useContext: useHC } = React;

function HelpRow({ icon, accent, title, onClick }) {
  const C = window.TC, F = window.TF;
  return (
    <window.Card pad={0} accent={accent} onClick={onClick}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 16px' }}>
        <div style={{ width: 38, height: 38, borderRadius: 9, flexShrink: 0, background: `${accent}1a`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <window.Icon name={icon} size={19} color={accent} />
        </div>
        <span style={{ flex: 1, fontFamily: F.ui, fontSize: 14.5, fontWeight: 500, color: C.cream }}>{title}</span>
        <window.Icon name="chevron" size={16} color={C.faint} />
      </div>
    </window.Card>
  );
}

function HelpHome() {
  const ctx = useHC(window.AppCtx);
  const C = window.TC, F = window.TF;
  return (
    <div style={{ padding: '18px 16px 28px', display: 'flex', flexDirection: 'column', gap: 11 }}>
      <window.Section style={{ marginBottom: 4 }}>Help & Resources</window.Section>
      <HelpRow icon="bolt" accent={C.gold} title="Restart the tour" onClick={() => { ctx.nav('home'); ctx.startTour(); }} />
      <HelpRow icon="star" accent={C.gold} title="How Stars work" onClick={() => ctx.nav('help-stars')} />
      <HelpRow icon="profile" accent={C.gold} title="Your crew, explained" onClick={() => ctx.nav('help-crew')} />
      <HelpRow icon="shield" accent="#5FC79B" title="About the Care Fund" onClick={() => ctx.nav('help-fund')} />
      <HelpRow icon="shop" accent={C.blue} title="TILOO Certified shops" onClick={() => ctx.nav('help-certified')} />
      <HelpRow icon="arrow" accent={C.faint} title="Contact support" onClick={() => ctx.info('Reach us anytime at hello@tiloo.app')} />
    </div>
  );
}

// ─── How Stars work ─────────────────────────────────────────
function HelpStars() {
  const C = window.TC, F = window.TF;
  const earn = [
    ['Acknowledge a recall', 50], ['Analyze a service quote', 25], ['RSVP to an event', 20],
    ['Acknowledge a maintenance reminder', 15], ['Review a pre-visit brief', 10], ['Read your weekly digest', 10],
  ];
  const redeem = [
    ['WYR Signature Wash', 680], ['Reserved Cars & Coffee spot', 150], ['$25 into your Care Fund', 500], ['WYR Ceramic Spray', 360],
  ];
  return (
    <div style={{ padding: '18px 16px 28px', display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <window.Section style={{ marginBottom: 12 }}>How you earn</window.Section>
        <window.Card pad={0}>
          {earn.map(([a, n], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 15px', borderBottom: i < earn.length - 1 ? `0.5px solid ${C.line}` : 'none' }}>
              <span style={{ flex: 1, fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400 }}>{a}</span>
              <window.Stars amount={n} prefix="+" size={12} mono />
            </div>
          ))}
        </window.Card>
      </div>
      <div>
        <window.Section style={{ marginBottom: 12 }}>How you redeem</window.Section>
        <window.Card pad={0}>
          {redeem.map(([a, n], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 15px', borderBottom: i < redeem.length - 1 ? `0.5px solid ${C.line}` : 'none' }}>
              <span style={{ flex: 1, fontFamily: F.ui, fontSize: 13.5, color: C.cream, fontWeight: 400 }}>{a}</span>
              <window.Stars amount={n} size={12} mono />
            </div>
          ))}
        </window.Card>
      </div>
      <div>
        <window.Section style={{ marginBottom: 12 }}>The two-balance system</window.Section>
        <window.Card>
          <div style={{ display: 'flex', gap: 14 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <window.Icon name="star" size={15} color={C.gold} fill />
                <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, color: C.gold }}>Stars</span>
              </div>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, lineHeight: 1.5 }}>You earn them by engaging your crew. Spend them on washes, events, and products.</div>
            </div>
            <div style={{ width: 0.5, background: C.line }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <window.Icon name="shield" size={15} color="#5FC79B" />
                <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, color: '#5FC79B' }}>Care Fund</span>
              </div>
              <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, lineHeight: 1.5 }}>Real dollars that grow automatically every month — ready when your car needs work.</div>
            </div>
          </div>
        </window.Card>
      </div>
    </div>
  );
}

// ─── Your crew, explained ───────────────────────────────────
function HelpCrew() {
  const ctx = useHC(window.AppCtx);
  const C = window.TC, F = window.TF;
  return (
    <div style={{ padding: '18px 16px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {window.TD.AGENT_ORDER.map(key => {
        const a = window.TD.AGENTS[key];
        return (
          <window.Card key={key} accent={a.accent} onClick={() => ctx.nav(key)}>
            <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
              <window.AgentAvatar agent={key} size={46} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: F.serif, fontSize: 19, color: C.cream, fontWeight: 500 }}>{a.name}</span>
                  <window.Icon name="chevron" size={15} color={C.faint} />
                </div>
                <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: a.accent, marginTop: 2 }}>{a.role}</div>
                <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, fontStyle: 'italic', marginTop: 5 }}>{a.voice}</div>
                <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.sub, fontWeight: 300, lineHeight: 1.45, marginTop: 7 }}>{a.blurb}</div>
              </div>
            </div>
          </window.Card>
        );
      })}
    </div>
  );
}

// ─── About the Care Fund ────────────────────────────────────
function HelpFund() {
  const C = window.TC, F = window.TF;
  const blocks = [
    ['What it is', 'A pool of real dollars set aside for your car — not points, not credit. It belongs to you.'],
    ['How it grows', 'A small amount is added automatically every month, plus you can move Stars into it anytime.'],
    ['When to use it', 'Apply it toward any service at a TILOO Certified shop. Valentina shows you how much is available before you approve a quote.'],
  ];
  return (
    <div style={{ padding: '18px 16px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ background: C.forest, border: `0.5px solid ${C.forestHi}`, borderRadius: 8, padding: 18 }}>
        <window.Icon name="shield" size={22} color="#5FC79B" />
        <div style={{ fontFamily: F.serif, fontSize: 19, color: C.cream, fontWeight: 500, marginTop: 10, lineHeight: 1.3 }}>A growing pool of protection that belongs to you.</div>
      </div>
      {blocks.map(([t, d], i) => (
        <window.Card key={i} accent="#5FC79B">
          <div style={{ fontFamily: F.ui, fontSize: 13.5, fontWeight: 600, color: C.cream, marginBottom: 5 }}>{t}</div>
          <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.5 }}>{d}</div>
        </window.Card>
      ))}
    </div>
  );
}

// ─── TILOO Certified shops ──────────────────────────────────
function HelpCertified() {
  const C = window.TC, F = window.TF;
  const blocks = [
    ['What the badge means', 'Certified shops meet TILOO’s standards on certifications, warranty, and parts — verified, not self-reported.'],
    ['Why it matters', 'Before you walk in, Raymond briefs you on exactly what the shop stands for and what to ask. You arrive prepared.'],
    ['Your record travels with you', 'Every verified service is logged to your portable record — it follows you, not the shop.'],
  ];
  return (
    <div style={{ padding: '18px 16px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <window.Card accent={C.blue}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <window.AgentAvatar agent="raymond" size={34} />
          <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, fontStyle: 'italic', lineHeight: 1.45 }}>“You’re going in prepared. Here’s what to know and what to ask.”</div>
        </div>
      </window.Card>
      {blocks.map(([t, d], i) => (
        <window.Card key={i} accent={C.blue}>
          <div style={{ fontFamily: F.ui, fontSize: 13.5, fontWeight: 600, color: C.cream, marginBottom: 5 }}>{t}</div>
          <div style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.5 }}>{d}</div>
        </window.Card>
      ))}
    </div>
  );
}

Object.assign(window, { HelpHome, HelpStars, HelpCrew, HelpFund, HelpCertified });
