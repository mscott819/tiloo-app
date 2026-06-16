// ui.jsx — TILOO shared primitives. Exported to window.
// Dark charcoal app surface, gold accent, forest reserved for protection/fund.

const C = {
  charcoal: '#231F20',
  card: '#2C2A28',
  cardHi: '#34312E',
  line: 'rgba(255,255,255,0.07)',
  lineHi: 'rgba(255,255,255,0.12)',
  gold: '#C8A96E',
  goldSoft: '#D8C195',
  forest: '#0F4C35',
  forestHi: '#156143',
  red: '#EF4623',
  blue: '#378ADD',
  purple: '#7F77DD',
  cream: '#F0EDE6',
  text: '#F0EDE6',
  sub: 'rgba(240,237,230,0.58)',
  faint: 'rgba(240,237,230,0.36)',
  inactive: '#555555',
};

const F = {
  ui: "'Jost', system-ui, sans-serif",
  serif: "'Playfair Display', Georgia, serif",
  mono: "'DM Mono', ui-monospace, 'SF Mono', monospace",
};

function RedStripe() {
  return <div style={{ height: 1.5, background: C.red, width: '100%', flexShrink: 0 }} />;
}

// Full screen chrome: status-bar clearance + red stripe + optional fixed top bar + scroll body + optional nav.
function Screen({ topBar, nav, children, bg = C.charcoal }) {
  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: bg, color: C.text, fontFamily: F.ui, position: 'relative',
      WebkitFontSmoothing: 'antialiased',
    }}>
      <div style={{ height: 52, flexShrink: 0 }} />
      <RedStripe />
      {topBar}
      <div className="tiloo-scroll" style={{
        flex: 1, overflowY: 'auto', overflowX: 'hidden',
        paddingBottom: nav ? 0 : 40,
      }}>
        {children}
      </div>
      {nav}
    </div>
  );
}

// Fixed top bar for pushed screens (back + title + accent + optional right slot).
function TopBar({ title, sub, onBack, accent = C.gold, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 16px 14px', flexShrink: 0,
      borderBottom: `0.5px solid ${C.line}`, background: C.charcoal,
    }}>
      {onBack && (
        <button onClick={onBack} style={{
          width: 36, height: 36, borderRadius: 18, flexShrink: 0,
          background: 'rgba(255,255,255,0.05)', border: `0.5px solid ${C.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: C.cream, padding: 0,
        }}>
          <Icon name="back" size={18} color={C.cream} />
        </button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: accent, flexShrink: 0 }} />
          <span style={{ fontSize: 19, fontWeight: 600, letterSpacing: '0.01em' }}>{title}</span>
        </div>
        {sub && <div style={{ fontSize: 12.5, color: C.sub, fontWeight: 300, marginTop: 2, marginLeft: 16 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

function Card({ children, style = {}, accent, onClick, pad = 16, hi = false }) {
  return (
    <div onClick={onClick} className={onClick ? 'tiloo-tap' : ''} style={{
      background: hi ? C.cardHi : C.card, borderRadius: 6,
      border: `0.5px solid ${C.line}`,
      borderLeft: accent ? `2px solid ${accent}` : `0.5px solid ${C.line}`,
      padding: pad, position: 'relative',
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}>
      {children}
    </div>
  );
}

function Section({ children, style = {} }) {
  return (
    <div style={{
      fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.18em',
      textTransform: 'uppercase', color: C.faint, ...style,
    }}>{children}</div>
  );
}

function ProgressBar({ value, track = 'rgba(255,255,255,0.07)', fill = C.gold, height = 2, gradient = false }) {
  return (
    <div style={{ height, background: track, width: '100%', overflow: 'hidden' }}>
      <div style={{
        height: '100%', width: `${Math.max(0, Math.min(1, value)) * 100}%`,
        background: gradient ? `linear-gradient(90deg, ${C.red}, ${C.gold})` : fill,
        transition: 'width 600ms cubic-bezier(.2,.7,.2,1)',
      }} />
    </div>
  );
}

// Star icon + amount, gold.
function Stars({ amount, size = 14, color = C.gold, weight = 500, prefix = '', mono = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color, whiteSpace: 'nowrap' }}>
      <Icon name="star" size={size} color={color} fill />
      <span style={{ fontFamily: mono ? F.mono : F.ui, fontWeight: weight, fontSize: size + 2, letterSpacing: mono ? 0 : '0.01em' }}>
        {prefix}{typeof amount === 'number' ? amount.toLocaleString() : amount}
      </span>
    </span>
  );
}

function Money({ amount, size = 15, color = C.cream, weight = 400, prefix = '$' }) {
  return (
    <span style={{ fontFamily: F.mono, fontSize: size, color, fontWeight: weight, letterSpacing: 0 }}>
      {prefix}{typeof amount === 'number' ? amount.toLocaleString() : amount}
    </span>
  );
}

function Btn({ children, kind = 'primary', onClick, full = false, small = false, style = {}, accent }) {
  const base = {
    fontFamily: F.ui, fontWeight: 500, fontSize: small ? 13.5 : 15,
    letterSpacing: '0.02em', borderRadius: 6, cursor: 'pointer',
    padding: small ? '9px 16px' : '13px 20px', width: full ? '100%' : undefined,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    transition: 'transform 100ms ease', textAlign: 'center',
  };
  const kinds = {
    primary: { background: C.forest, color: C.gold, border: `0.5px solid ${C.forestHi}` },
    accent: { background: accent || C.gold, color: C.charcoal, border: 'none' },
    secondary: { background: 'transparent', color: C.gold, border: `0.5px solid ${C.gold}` },
    ghost: { background: 'rgba(255,255,255,0.05)', color: C.cream, border: `0.5px solid ${C.line}` },
  };
  return (
    <button className="tiloo-tap" onClick={onClick} style={{ ...base, ...kinds[kind], ...style }}>
      {children}
    </button>
  );
}

function Chip({ children, color = C.gold, solid = false, style = {} }) {
  return (
    <span style={{
      fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.08em',
      textTransform: 'uppercase', padding: '4px 9px', borderRadius: 4,
      background: solid ? color : `${color}1a`, color: solid ? C.charcoal : color,
      border: solid ? 'none' : `0.5px solid ${color}44`,
      display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap',
      ...style,
    }}>{children}</span>
  );
}

// Agent avatar — solid accent disc with two-letter monogram (white Jost 500).
// Deterministic, no external assets — safe for dev handoff.
// Agent avatar — portrait photo (circular) with a two-letter monogram fallback.
function AgentAvatar({ agent, size = 44, active = true, dim = false }) {
  const a = window.TD.AGENTS[agent];
  const initials = a.name.slice(0, 2).toUpperCase();
  const src = (window.__resources && window.__resources['agent_' + agent]) || `assets/agents/${agent}.png`;
  const [err, setErr] = React.useState(false);
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0, overflow: 'hidden',
      background: a.accent, display: 'flex', alignItems: 'center', justifyContent: 'center',
      opacity: dim ? 0.4 : 1, transition: 'opacity 200ms ease',
    }}>
      {err ? (
        <span style={{ fontFamily: F.ui, fontWeight: 500, color: '#fff', fontSize: size * 0.4, letterSpacing: '0.02em', lineHeight: 1 }}>{initials}</span>
      ) : (
        <img src={src} alt={a.name} onError={() => setErr(true)} style={{
          width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%',
          display: 'block', filter: dim ? 'grayscale(0.4)' : 'none',
        }} />
      )}
    </div>
  );
}

function Placeholder({ label, h = 120, style = {}, tone = 'dark' }) {
  const stripe = tone === 'dark' ? 'rgba(240,237,230,0.05)' : 'rgba(35,31,32,0.05)';
  const base = tone === 'dark' ? 'rgba(240,237,230,0.025)' : 'rgba(35,31,32,0.025)';
  const txt = tone === 'dark' ? 'rgba(240,237,230,0.32)' : 'rgba(35,31,32,0.4)';
  return (
    <div style={{
      height: h, borderRadius: 6, overflow: 'hidden',
      background: `repeating-linear-gradient(135deg, ${base} 0 11px, ${stripe} 11px 22px)`,
      border: `0.5px solid ${C.line}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...style,
    }}>
      <span style={{ fontFamily: F.mono, fontSize: 10.5, letterSpacing: '0.12em', color: txt, textTransform: 'uppercase' }}>
        {label}
      </span>
    </div>
  );
}

function Divider({ style = {} }) {
  return <div style={{ height: 0.5, background: C.line, ...style }} />;
}

// Bottom tab bar — Home, My Car, Stars, Shops, Profile.
function NavBar({ active, onNav, starsBalance }) {
  const tabs = [
    { key: 'home', label: 'Home', icon: 'home' },
    { key: 'car', label: 'My Car', icon: 'car' },
    { key: 'stars', label: 'Stars', icon: 'star' },
    { key: 'shops', label: 'Shops', icon: 'shop' },
    { key: 'profile', label: 'Profile', icon: 'profile' },
  ];
  return (
    <div style={{
      display: 'flex', flexShrink: 0,
      borderTop: `0.5px solid ${C.line}`, background: 'rgba(28,25,24,0.96)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      padding: '8px 6px 24px',
    }}>
      {tabs.map(t => {
        const on = active === t.key;
        const col = on ? C.gold : C.inactive;
        return (
          <button key={t.key} data-tour={t.key === 'stars' ? 'stars' : t.key === 'shops' ? 'shops' : undefined} className="tiloo-tap" onClick={() => onNav(t.key)} style={{
            flex: 1, background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '4px 0',
            position: 'relative',
          }}>
            <div style={{ position: 'relative' }}>
              <Icon name={t.icon} size={23} color={col} fill={t.key === 'star' && on} sw={1.7} />
              {t.key === 'stars' && starsBalance != null && (
                <span style={{
                  position: 'absolute', top: -7, right: -14, minWidth: 16, height: 15,
                  padding: '0 4px', borderRadius: 8, background: C.gold, color: C.charcoal,
                  fontFamily: F.ui, fontSize: 9.5, fontWeight: 600, lineHeight: '15px',
                  textAlign: 'center', border: `1.5px solid ${C.charcoal}`, fontVariantNumeric: 'tabular-nums',
                }}>{starsBalance}</span>
              )}
            </div>
            <span style={{ fontFamily: F.ui, fontSize: 12, fontWeight: on ? 500 : 400, color: col, letterSpacing: '0.02em' }}>
              {t.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

Object.assign(window, {
  TC: C, TF: F, RedStripe, Screen, TopBar, Card, Section, ProgressBar,
  Stars, Money, Btn, Chip, AgentAvatar, Placeholder, Divider, NavBar,
});
