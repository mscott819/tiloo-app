// system.jsx — TILOO refined logo system (from approved 03 / 09 / 10)
// The double-O is the only mark element: two equal-stroke interlocking rings.

const T = {
  charcoal: '#231F20',
  gold: '#C8A96E',
  goldSoft: '#D8C195',
  forest: '#0F4C35',
  cream: '#F0EDE6',
  creamDim: '#E4DFD4',
};
const SERIF = "'Playfair Display', Georgia, serif";
const GEO = "'Jost', system-ui, sans-serif";

// Two equal-stroke interlocking rings. Left ring passes OVER at the top
// crossing, right ring over at the bottom — a precise chain-link interlock
// that reads as the two O's of TILOO, never an infinity loop.
function InterlockOO({ s = 120, ring = T.gold, sw = 5 }) {
  const r = 24, cy = 30, cx1 = 33, cx2 = 71;
  // top crossing ≈ (52, 15.34); redraw a short arc of the LEFT ring there,
  // on top of the right ring, to create the over/under interlock.
  return (
    <svg viewBox="0 0 104 60" width={s} height={s * 60 / 104}
         style={{ display: 'block', overflow: 'visible' }}>
      <circle cx={cx1} cy={cy} r={r} fill="none" stroke={ring} strokeWidth={sw} />
      <circle cx={cx2} cy={cy} r={r} fill="none" stroke={ring} strokeWidth={sw} />
      <path d="M46.9,10.44 A24,24 0 0 1 55.46,21.55"
            fill="none" stroke={ring} strokeWidth={sw} strokeLinecap="butt" />
    </svg>
  );
}

// Sans wordmark (Jost). TIL in `til` color, OO in `oo` color.
function SansWord({ size = 40, til, oo, weight = 500, tracking = '0.3em' }) {
  return (
    <div style={{
      fontFamily: GEO, fontWeight: weight, fontSize: size,
      letterSpacing: tracking, lineHeight: 1, whiteSpace: 'nowrap',
      color: til,
    }}>TIL<span style={{ color: oo }}>OO</span></div>
  );
}

// ---- lockups -----------------------------------------------------

// Primary vertical lockup: interlocking mark over the wordmark.
function PrimaryLockup({ ring, til, oo, mark = 132, word = 38 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
      <InterlockOO s={mark} ring={ring} sw={5} />
      <SansWord size={word} til={til} oo={oo} tracking="0.34em" weight={400} />
    </div>
  );
}

// Horizontal lockup: wordmark + lighter "by WYR Detail" on one line.
function HorizontalLockup({ til, oo, byline, size = 38 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
      <SansWord size={size} til={til} oo={oo} tracking="0.3em" weight={500} />
      <span style={{
        width: 1, height: size * 0.92, background: byline, opacity: 0.4,
      }} />
      <span style={{
        fontFamily: GEO, fontWeight: 300, fontSize: size * 0.4,
        letterSpacing: '0.2em', color: byline, whiteSpace: 'nowrap',
      }}>by WYR&nbsp;Detail</span>
    </div>
  );
}

// Certificate badge — serif, gold on charcoal. OO matches the other caps.
function Badge() {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: SERIF, fontWeight: 500, fontSize: 76,
        letterSpacing: '0.07em', color: T.gold, lineHeight: 1,
      }}>TILOO</div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 16,
        margin: '24px auto 0', width: 320,
      }}>
        <span style={{ flex: 1, height: 1, background: T.gold, opacity: 0.5 }} />
        <span style={{
          fontFamily: GEO, fontSize: 12.5, fontWeight: 400,
          letterSpacing: '0.36em', color: T.goldSoft, whiteSpace: 'nowrap',
        }}>EST. ATLANTA</span>
        <span style={{ flex: 1, height: 1, background: T.gold, opacity: 0.5 }} />
      </div>
      <div style={{
        fontFamily: GEO, fontSize: 13.5, fontWeight: 300,
        letterSpacing: '0.32em', color: 'rgba(216,193,149,0.85)', marginTop: 14,
      }}>TREAT IT LIKE OUR OWN</div>
    </div>
  );
}

// Dark-luxury wordmark (concept 09, approved).
function LuxuryWord({ size = 70 }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: SERIF, fontWeight: 500, fontSize: size,
        letterSpacing: '0.08em', color: T.gold, lineHeight: 1,
      }}>TILOO</div>
      <div style={{ width: 70, height: 1, background: T.gold, opacity: 0.5, margin: '22px auto' }} />
      <div style={{
        fontFamily: GEO, fontSize: size * 0.16, fontWeight: 300,
        letterSpacing: '0.42em', color: 'rgba(200,169,110,0.7)',
      }}>BY WYR DETAIL</div>
    </div>
  );
}

// App icon (concept 10, approved) — charcoal squircle, gold interlock.
function AppIcon({ d = 168 }) {
  return (
    <div style={{
      width: d, height: d, borderRadius: d * 0.225, background: T.charcoal,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: d > 100 ? '0 16px 38px rgba(35,31,32,0.30)' : 'none',
      flex: '0 0 auto',
    }}>
      <InterlockOO s={d * 0.64} ring={T.gold} sw={5.5} />
    </div>
  );
}

Object.assign(window, {
  TILOO_T: T, InterlockOO, SansWord, PrimaryLockup, HorizontalLockup,
  Badge, LuxuryWord, AppIcon,
});
