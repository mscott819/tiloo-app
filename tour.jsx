// tour.jsx — first-run 5-step spotlight tour over the Home screen.
// Highlights elements tagged with [data-tour] and shows a coach card.
// Exports window.Tour.
const { useState: useTr, useLayoutEffect: useTrLayout, useRef: useTrRef } = React;

const TOUR_STEPS = [
  { target: 'protection', title: 'Your protection, always visible.', copy: 'Stars grow when you engage your crew. Care Fund grows automatically every month. Both are yours to keep.' },
  { target: 'crew', title: 'Your crew.', copy: 'Five AI specialists watching your car around the clock. Gold badges mean they have something for you right now.' },
  { target: 'earn', title: 'Earn Stars for taking action.', copy: 'Every time you engage with your crew, you earn Stars toward rewards. Cassandra has 50 Stars ready for you.' },
  { target: 'stars', title: 'Track your Stars.', copy: 'Your balance, your goal, and your redemption catalog live here. Set a goal and your progress bar updates in real time.' },
  { target: 'shops', title: 'TILOO Certified shops.', copy: 'Shops that earned the TILOO badge know you’re coming prepared. Raymond will brief you before every visit.' },
];

function Tour({ onDone }) {
  const C = window.TC, F = window.TF;
  const rootRef = useTrRef(null);
  const [i, setI] = useTr(0);
  const [rect, setRect] = useTr(null);
  const [dims, setDims] = useTr({ w: 402, h: 800 });

  const measure = () => {
    const root = rootRef.current; if (!root) return;
    const rr = root.getBoundingClientRect();
    // The device + tour overlay live inside #stage, which is scaled via CSS
    // transform to fit the viewport. getBoundingClientRect returns SCALED
    // viewport pixels, but the spotlight is positioned in the root's own
    // (un-scaled) layout space — so convert measured deltas back to layout px
    // by dividing out the scale. This keeps the spotlight aligned for targets
    // anywhere on screen (including the bottom nav tabs), regardless of scale.
    const scale = rr.width / root.offsetWidth || 1;
    setDims({ w: root.offsetWidth, h: root.offsetHeight });
    const el = document.querySelector(`[data-tour="${TOUR_STEPS[i].target}"]`);
    if (!el) { setRect(null); return; }
    const tr = el.getBoundingClientRect();
    const pad = 6;
    setRect({
      top: (tr.top - rr.top) / scale - pad,
      left: (tr.left - rr.left) / scale - pad,
      width: tr.width / scale + pad * 2,
      height: tr.height / scale + pad * 2,
    });
  };

  useTrLayout(() => {
    measure();
    const r = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(r);
  }, [i]);

  const step = TOUR_STEPS[i];
  const last = i === TOUR_STEPS.length - 1;
  const next = () => { if (last) onDone(); else setI(i + 1); };

  // coach card placement. Tabs at the bottom of the screen must always get the
  // card placed ABOVE them; otherwise place below if the target sits in the
  // upper half, above if it sits lower.
  let cardStyle = { left: 16, right: 16 };
  if (rect) {
    if (rect.top > dims.h * 0.7) {
      // target is in the bottom 30% (e.g. the nav tabs) — always above
      cardStyle.bottom = dims.h - rect.top + 16;
    } else {
      const below = rect.top + rect.height / 2 < dims.h * 0.48;
      if (below) cardStyle.top = rect.top + rect.height + 12;
      else cardStyle.bottom = dims.h - rect.top + 12;
    }
  } else { cardStyle.top = dims.h * 0.4; }

  return (
    <div ref={rootRef} style={{ position: 'absolute', inset: 0, zIndex: 150 }}>
      {/* tap catcher (blocks interaction with the app beneath) */}
      <div style={{ position: 'absolute', inset: 0 }} />
      {/* spotlight */}
      {rect && (
        <div style={{
          position: 'absolute', top: rect.top, left: rect.left, width: rect.width, height: rect.height,
          borderRadius: 8, border: `1px solid rgba(200,169,110,0.6)`, pointerEvents: 'none',
          boxShadow: `0 0 0 9999px rgba(35,31,32,0.82), 0 0 0 4px rgba(200,169,110,0.12)`,
          animation: 'obSpot 200ms ease',
        }} />
      )}
      {/* coach card */}
      <div style={{ position: 'absolute', ...cardStyle, background: C.card, border: `0.5px solid ${C.lineHi}`, borderRadius: 16, padding: 18, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', animation: 'obSpot 200ms ease' }}>
        <div style={{ fontFamily: F.ui, fontSize: 16, fontWeight: 600, color: C.cream }}>{step.title}</div>
        <div style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 300, color: C.sub, lineHeight: 1.5, marginTop: 7 }}>{step.copy}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {TOUR_STEPS.map((s, k) => <span key={k} style={{ width: k === i ? 14 : 6, height: 6, borderRadius: 3, background: k === i ? C.gold : 'rgba(240,237,230,0.22)', transition: 'all 200ms ease' }} />)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button onClick={onDone} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 12.5, color: C.faint, fontWeight: 300 }}>Skip tour</button>
            <button onClick={next} className="tiloo-tap" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 14, fontWeight: 600, color: C.gold, display: 'flex', alignItems: 'center', gap: 5 }}>
              {last ? 'Done' : 'Got it'} <window.Icon name="arrow" size={15} color={C.gold} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

window.Tour = Tour;
