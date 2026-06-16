// admin-ui.jsx — TILOO Admin Portal light-theme tokens + shared UI primitives.
// Exported to window. Design language: Stripe Dashboard × Linear × Vercel.
window.ADMIN_SECTIONS = window.ADMIN_SECTIONS || {};

const AC = {
  bg: '#FAFAF8', surface: '#FFFFFF', surface2: '#F5F3EF', surface3: '#EDEAE3',
  border: 'rgba(35,31,32,0.10)', borderHi: 'rgba(35,31,32,0.16)',
  text: '#231F20', text2: '#6B6865', text3: '#9B9590',
  gold: '#C8A96E', goldText: '#8A6F3E', goldBg: 'rgba(200,169,110,0.12)',
  forest: '#0F4C35', forestText: '#0F4C35', forestBg: 'rgba(15,76,53,0.10)',
  red: '#EF4623', redBg: 'rgba(239,70,35,0.10)',
  blue: '#378ADD', blueBg: 'rgba(55,138,221,0.10)',
  amber: '#BA7517', amberBg: 'rgba(186,117,23,0.10)',
  purple: '#7F77DD', purpleBg: 'rgba(127,119,221,0.10)',
  green: '#1F8A5B', greenBg: 'rgba(31,138,91,0.10)',
  ink: '#231F20',
};
const AF = {
  ui: "'Jost', system-ui, sans-serif",
  serif: "'Playfair Display', Georgia, serif",
  mono: "'DM Mono', ui-monospace, 'SF Mono', monospace",
};

// semantic color lookup
const TONE = {
  gold: AC.gold, goldText: AC.goldText, forest: AC.forest, red: AC.red,
  blue: AC.blue, amber: AC.amber, purple: AC.purple, green: AC.green, grey: AC.text3,
};
const TONE_BG = { gold: AC.goldBg, forest: AC.forestBg, red: AC.redBg, blue: AC.blueBg, amber: AC.amberBg, purple: AC.purpleBg, green: AC.greenBg, grey: 'rgba(35,31,32,0.06)' };
const TONE_TXT = { gold: AC.goldText, forest: AC.forest, red: AC.red, blue: AC.blue, amber: AC.amber, purple: AC.purple, green: AC.green, grey: AC.text2 };

// ─── double-O mark (charcoal on light) ──────────────────────
function Mark({ s = 22, color = AC.ink, sw = 5.5 }) {
  return <window.InterlockOO s={s} ring={color} sw={sw} />;
}

// ─── Card ───────────────────────────────────────────────────
function Card({ children, style = {}, pad = 16, topAccent, leftAccent, onClick, hover = false }) {
  return (
    <div onClick={onClick} className={onClick || hover ? 'adm-tap' : ''} style={{
      background: AC.surface, border: `0.5px solid ${AC.border}`, borderRadius: 10,
      borderTop: topAccent ? `2px solid ${TONE[topAccent] || topAccent}` : `0.5px solid ${AC.border}`,
      borderLeft: leftAccent ? `3px solid ${TONE[leftAccent] || leftAccent}` : `0.5px solid ${AC.border}`,
      padding: pad, cursor: onClick ? 'pointer' : 'default',
      boxShadow: '0 1px 2px rgba(35,31,32,0.03)', ...style,
    }}>{children}</div>
  );
}

// ─── caps label ─────────────────────────────────────────────
function Caps({ children, style = {}, color = AC.text3 }) {
  return <div style={{ fontFamily: AF.ui, fontSize: 10, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color, ...style }}>{children}</div>;
}

// ─── Chip (status / category) ───────────────────────────────
function Chip({ children, tone = 'grey', solid = false, dot = false, style = {} }) {
  const c = TONE_TXT[tone] || tone;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap',
      fontFamily: AF.ui, fontSize: 10.5, fontWeight: 500, letterSpacing: '0.04em',
      textTransform: 'uppercase', padding: '3px 8px', borderRadius: 5,
      background: solid ? c : (TONE_BG[tone] || 'rgba(35,31,32,0.06)'),
      color: solid ? '#fff' : c, border: solid ? 'none' : `0.5px solid ${c}33`, ...style,
    }}>
      {dot && <span style={{ width: 5, height: 5, borderRadius: '50%', background: solid ? '#fff' : c }} />}
      {children}
    </span>
  );
}

// ─── Trend indicator ────────────────────────────────────────
function Trend({ v, unit = '%', flat = false, size = 12, good = 'up' }) {
  if (flat || v === 0) return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: AC.text3, fontFamily: AF.mono, fontSize: size }}><window.AIcon name="flat" size={size} color={AC.text3} /></span>;
  const up = v > 0;
  const positive = good === 'up' ? up : !up;
  const col = positive ? AC.green : AC.red;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, color: col, fontFamily: AF.mono, fontSize: size, whiteSpace: 'nowrap' }}>
      <window.AIcon name={up ? 'arctop' : 'arcbot'} size={size + 1} color={col} />{up ? '+' : ''}{v}{unit}
    </span>
  );
}

// ─── Buttons ────────────────────────────────────────────────
function Btn({ children, kind = 'primary', tone, onClick, full = false, small = false, disabled = false, icon, style = {} }) {
  const base = {
    fontFamily: AF.ui, fontWeight: 500, fontSize: small ? 12.5 : 13.5, letterSpacing: '0.01em',
    borderRadius: 8, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1,
    padding: small ? '7px 12px' : '9px 16px', width: full ? '100%' : undefined,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7, whiteSpace: 'nowrap',
  };
  const accent = tone ? TONE[tone] : null;
  const kinds = {
    primary: { background: AC.gold, color: '#fff', border: 'none' },
    green: { background: AC.forest, color: '#fff', border: 'none' },
    blue: { background: AC.blue, color: '#fff', border: 'none' },
    red: { background: AC.red, color: '#fff', border: 'none' },
    outline: { background: AC.surface, color: AC.text, border: `0.5px solid ${AC.borderHi}` },
    outlineFaint: { background: 'transparent', color: AC.text2, border: `0.5px solid ${AC.border}` },
    outlineTone: { background: 'transparent', color: accent, border: `0.5px solid ${accent}55` },
    ghost: { background: 'transparent', color: AC.text2, border: 'none' },
  };
  return (
    <button className="adm-tap" disabled={disabled} onClick={onClick} style={{ ...base, ...kinds[kind] }}>
      {icon && <window.AIcon name={icon} size={small ? 14 : 15} color={(kinds[kind].color)} />}
      {children}
    </button>
  );
}

// ─── Pill (dropdown trigger) ────────────────────────────────
function Pill({ children, icon, onClick, active = false, chev = true, style = {} }) {
  return (
    <button className="adm-tap" onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer',
      background: active ? AC.goldBg : AC.surface, border: `0.5px solid ${active ? AC.gold + '66' : AC.borderHi}`,
      borderRadius: 8, padding: '6px 11px', fontFamily: AF.ui, fontSize: 13, fontWeight: 500,
      color: active ? AC.goldText : AC.text, whiteSpace: 'nowrap', ...style,
    }}>
      {icon && <window.AIcon name={icon} size={14} color={active ? AC.goldText : AC.text2} />}
      {children}
      {chev && <window.AIcon name="chevdown" size={13} color={AC.text3} />}
    </button>
  );
}

// ─── Avatar ─────────────────────────────────────────────────
function Avatar({ initials, size = 40, tone = 'gold', img }) {
  const c = TONE[tone] || tone;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0, overflow: 'hidden',
      background: TONE_BG[tone] || `${c}1f`, border: `1px solid ${c}55`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {img ? <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <span style={{ fontFamily: AF.ui, fontWeight: 500, color: TONE_TXT[tone] || c, fontSize: size * 0.36, letterSpacing: '0.02em' }}>{initials}</span>}
    </div>
  );
}

// ─── Section header (title + sub + right slot) ──────────────
function SectionHead({ title, sub, right, mb = 22 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20, marginBottom: mb }}>
      <div>
        <div style={{ fontFamily: AF.ui, fontSize: 20, fontWeight: 600, color: AC.text, letterSpacing: '0.01em' }}>{title}</div>
        {sub && <div style={{ fontFamily: AF.ui, fontSize: 13, fontWeight: 300, color: AC.text2, marginTop: 4, maxWidth: 720, lineHeight: 1.5 }}>{sub}</div>}
      </div>
      {right && <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>{right}</div>}
    </div>
  );
}

function SubHead({ children, right, style = {} }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, ...style }}>
      <div style={{ fontFamily: AF.ui, fontSize: 15, fontWeight: 500, color: AC.text }}>{children}</div>
      {right}
    </div>
  );
}

// ─── Metric card ────────────────────────────────────────────
function MetricCard({ label, value, trend, trendUnit = '%', flat = false, topAccent, spark, sparkColor, sub, good = 'up', big = false }) {
  return (
    <Card topAccent={topAccent} pad={16}>
      <Caps>{label}</Caps>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10, marginTop: 10 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: AF.ui, fontSize: big ? 34 : 27, fontWeight: 500, color: AC.text, lineHeight: 1 }}>{value}</span>
          {(trend !== undefined) && <Trend v={trend} unit={trendUnit} flat={flat} good={good} />}
        </div>
        {spark && <div style={{ flexShrink: 0 }}>{window.Sparkline ? window.Sparkline({ data: spark, color: sparkColor || (TONE[topAccent] || AC.gold), w: 84, h: 30 }) : null}</div>}
      </div>
      {sub && <div style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text3, fontWeight: 300, marginTop: 8 }}>{sub}</div>}
    </Card>
  );
}

// ─── Tab pills (horizontal) ─────────────────────────────────
function TabPills({ tabs, active, onChange, style = {} }) {
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', ...style }}>
      {tabs.map(t => {
        const key = t.key || t;
        const label = t.label || t;
        const on = active === key;
        return (
          <button key={key} className="adm-tap" onClick={() => onChange(key)} style={{
            display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer',
            background: on ? AC.text : AC.surface, color: on ? '#fff' : AC.text2,
            border: `0.5px solid ${on ? AC.text : AC.border}`, borderRadius: 20,
            padding: '7px 14px', fontFamily: AF.ui, fontSize: 12.5, fontWeight: 500, whiteSpace: 'nowrap',
          }}>
            {label}
            {t.badge != null && <span style={{ fontFamily: AF.mono, fontSize: 11, color: on ? 'rgba(255,255,255,0.7)' : AC.text3 }}>{t.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}

// ─── Date range segmented control ───────────────────────────
function DateRange({ value = '30d', onChange = () => {} }) {
  const opts = [['7d', '7 days'], ['30d', '30 days'], ['90d', '90 days'], ['custom', 'Custom']];
  return (
    <div style={{ display: 'inline-flex', background: AC.surface2, border: `0.5px solid ${AC.border}`, borderRadius: 8, padding: 2 }}>
      {opts.map(([k, l]) => {
        const on = value === k;
        return (
          <button key={k} className="adm-tap" onClick={() => onChange(k)} style={{
            background: on ? AC.surface : 'transparent', color: on ? AC.text : AC.text2,
            border: on ? `0.5px solid ${AC.border}` : '0.5px solid transparent', borderRadius: 6,
            padding: '5px 11px', fontFamily: AF.ui, fontSize: 12, fontWeight: on ? 500 : 400, cursor: 'pointer',
            boxShadow: on ? '0 1px 2px rgba(35,31,32,0.05)' : 'none', whiteSpace: 'nowrap',
          }}>{l}</button>
        );
      })}
    </div>
  );
}

// ─── Table primitives ───────────────────────────────────────
function Table({ cols, children, style = {} }) {
  return (
    <div style={{ border: `0.5px solid ${AC.border}`, borderRadius: 10, overflow: 'hidden', background: AC.surface, ...style }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'auto' }}>
        <thead>
          <tr style={{ background: AC.surface2 }}>
            {cols.map((c, i) => (
              <th key={i} style={{
                textAlign: c.align || 'left', padding: '10px 14px', fontFamily: AF.ui, fontSize: 10.5,
                fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: AC.text3,
                borderBottom: `0.5px solid ${AC.border}`, whiteSpace: 'nowrap', width: c.w,
              }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
function TD({ children, align = 'left', mono = false, color, weight = 400, style = {}, nowrap = true }) {
  return (
    <td style={{
      padding: '11px 14px', fontFamily: mono ? AF.mono : AF.ui, fontSize: mono ? 11.5 : 13,
      fontWeight: weight, color: color || AC.text, textAlign: align, borderBottom: `0.5px solid ${AC.border}`,
      whiteSpace: nowrap ? 'nowrap' : 'normal', verticalAlign: 'middle', ...style,
    }}>{children}</td>
  );
}
function TR({ children, onClick, style = {} }) {
  return <tr className={onClick ? 'adm-row' : ''} onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default', ...style }}>{children}</tr>;
}

// ─── Modal ──────────────────────────────────────────────────
function Modal({ open, onClose, children, width = 480, title, danger = false }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(35,31,32,0.4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: AC.surface, borderRadius: 14, width, maxWidth: '100%', maxHeight: '88vh', overflow: 'auto',
        boxShadow: '0 30px 80px rgba(35,31,32,0.30)', border: `0.5px solid ${AC.border}`,
      }} className="adm-scroll">
        {title && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: `0.5px solid ${AC.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {danger && <span style={{ width: 8, height: 8, borderRadius: 2, background: AC.red }} />}
              <span style={{ fontFamily: AF.ui, fontSize: 17, fontWeight: 600, color: AC.text }}>{title}</span>
            </div>
            <button className="adm-tap" onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, background: AC.surface2, border: `0.5px solid ${AC.border}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <window.AIcon name="close" size={15} color={AC.text2} />
            </button>
          </div>
        )}
        <div style={{ padding: 22 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── Empty state ────────────────────────────────────────────
function EmptyState({ icon = 'check', tone = 'green', title, sub }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', gap: 10, textAlign: 'center' }}>
      <div style={{ width: 44, height: 44, borderRadius: 22, background: TONE_BG[tone], display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <window.AIcon name={icon} size={22} color={TONE[tone]} />
      </div>
      <div style={{ fontFamily: AF.ui, fontSize: 14, fontWeight: 500, color: AC.text }}>{title}</div>
      {sub && <div style={{ fontFamily: AF.ui, fontSize: 12.5, color: AC.text3, fontWeight: 300, maxWidth: 360 }}>{sub}</div>}
    </div>
  );
}

// ─── Field (label + input/textarea) ─────────────────────────
function Field({ label, children, hint }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <Caps style={{ marginBottom: 6, color: AC.text2 }}>{label}</Caps>}
      {children}
      {hint && <div style={{ fontFamily: AF.ui, fontSize: 11, color: AC.text3, fontWeight: 300, marginTop: 5 }}>{hint}</div>}
    </div>
  );
}
const inputStyle = {
  width: '100%', background: AC.surface, border: `0.5px solid ${AC.borderHi}`, borderRadius: 8,
  padding: '9px 12px', fontFamily: AF.ui, fontSize: 13.5, color: AC.text, outline: 'none',
};

// ─── Progress bar ───────────────────────────────────────────
function Progress({ value, fill = AC.gold, track = AC.surface3, h = 6, radius = 3 }) {
  return (
    <div style={{ height: h, background: track, borderRadius: radius, overflow: 'hidden', width: '100%' }}>
      <div style={{ height: '100%', width: `${Math.max(0, Math.min(1, value)) * 100}%`, background: fill, borderRadius: radius }} />
    </div>
  );
}

// ─── Placeholder (image slot) ───────────────────────────────
function Placeholder({ label, h = 110, style = {} }) {
  return (
    <div style={{
      height: h, borderRadius: 8, overflow: 'hidden',
      background: `repeating-linear-gradient(135deg, ${AC.surface2} 0 11px, ${AC.surface3} 11px 22px)`,
      border: `0.5px solid ${AC.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style,
    }}>
      <span style={{ fontFamily: AF.mono, fontSize: 10.5, letterSpacing: '0.12em', color: AC.text3, textTransform: 'uppercase' }}>{label}</span>
    </div>
  );
}

window.A = { AC, AF, TONE, TONE_BG, TONE_TXT, inputStyle };
Object.assign(window, {
  AC, AF, Mark, ACard: Card, Caps, AChip: Chip, Trend, ABtn: Btn, Pill, Avatar,
  SectionHead, SubHead, MetricCard, TabPills, DateRange, Table, TD, TR, Modal,
  EmptyState, Field, Progress, Placeholder,
});
