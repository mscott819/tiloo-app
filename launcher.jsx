// launcher.jsx — TILOO role picker. Two cards, each a real <a href> to a
// SEPARATE app file. No in-app role state — the member and provider products
// are independent builds reached by navigation.

function LaunchCard({ href, icon, title, tagline, accent }) {
  const C = window.TC, F = window.TF;
  return (
    <a href={href} className="launch-card" style={{
      display: 'flex', alignItems: 'center', gap: 18, textDecoration: 'none',
      background: C.card, border: `0.5px solid ${C.line}`, borderLeft: `2px solid ${accent}`,
      borderRadius: 10, padding: '22px 22px',
    }}>
      <div style={{
        width: 54, height: 54, borderRadius: 27, flexShrink: 0,
        background: `${accent}1c`, border: `1px solid ${accent}44`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <window.Icon name={icon} size={26} color={accent} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: F.ui, fontSize: 18, fontWeight: 600, color: C.cream, letterSpacing: '0.01em' }}>{title}</div>
        <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.sub, fontWeight: 300, marginTop: 3 }}>{tagline}</div>
      </div>
      <window.Icon name="arrow" size={20} color={accent} />
    </a>
  );
}

function LauncherPage() {
  const C = window.TC, F = window.TF;
  const { PrimaryLockup } = window;
  return (
    <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 24px' }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <PrimaryLockup ring={C.gold} til={C.cream} oo={C.gold} mark={110} word={32} />
        </div>
        <div style={{ textAlign: 'center', fontFamily: F.serif, fontSize: 18, color: 'rgba(240,237,230,0.62)', fontStyle: 'italic', lineHeight: 1.5, marginBottom: 8 }}>
          The machines that carry us<br />deserve more than to be throwaways.
        </div>
        <div style={{ textAlign: 'center', fontFamily: F.ui, fontSize: 12.5, color: C.faint, fontWeight: 300, marginBottom: 44 }}>
          Choose your experience.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <LaunchCard href="TILOO Member App.html" icon="profile" title="Member" tagline="Your car. Your crew." accent={C.gold} />
          <LaunchCard href="TILOO Provider Portal.html" icon="shop" title="Service Provider" tagline="Your members. Your morning." accent={C.blue} />
        </div>
        <div style={{ textAlign: 'center', marginTop: 44, fontFamily: F.ui, fontSize: 10.5, letterSpacing: '0.24em', color: C.faint, fontWeight: 300 }}>
          EST. ATLANTA · BY WYR DETAIL
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<LauncherPage />);
