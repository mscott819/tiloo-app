// LOCKED DECISIONS — do not override without explicit approval
// 1. Stars in TILOO / Prestige in WYR Detail — separate programs, separate products
// 2. Complimentary Prestige services: Interior Only OR Exterior Only only — not full details
// 3. Onboarding Screen 0 uses TILOO brand colors (charcoal/gold/forest/cream)
//    NOT the teal/coral/paper palette from the companion prototype
// See: planning-docs/strategy/decision_log.md

// onboarding.jsx — Member onboarding (8 screens) + reusable bits.
// Screens: 1 Welcome · 2 Add vehicle · 3a Camera · 3b Loading · 4 Confirmed ·
//          5 Intelligence drop · 6 Welcome bonus · 7 First goal · (8 Home = exit)
// Exports window.OnboardingFlow, OBToast, AddPhotoLink.
const { useState: useOB, useRef: useOBRef, useEffect: useOBEff, useContext: useOBCtx } = React;
const FULL_VIN = '4T1B11HK5KU4G7721';

function OBChrome({ children, onSkip }) {
  const C = window.TC;
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: C.charcoal, color: C.cream, position: 'relative', fontFamily: window.TF.ui }}>
      <div style={{ height: 52, flexShrink: 0 }} />
      <window.RedStripe />
      {onSkip && (
        <button onClick={onSkip} style={{
          position: 'absolute', top: 60, right: 16, zIndex: 8, background: 'none', border: 'none',
          cursor: 'pointer', fontFamily: window.TF.ui, fontSize: 13, color: C.faint, fontWeight: 300,
        }}>Skip</button>
      )}
      {children}
    </div>
  );
}

function OBToast({ data, onDone }) {
  const C = window.TC, F = window.TF;
  useOBEff(() => { const t = setTimeout(onDone, 1800); return () => clearTimeout(t); }, []);
  return (
    <div style={{
      position: 'absolute', left: 16, right: 16, bottom: 110, zIndex: 60,
      background: C.cardHi, border: `0.5px solid ${C.lineHi}`, borderLeft: `2px solid ${C.gold}`,
      borderRadius: 6, padding: '12px 15px', textAlign: 'center',
      fontFamily: F.ui, fontSize: 13, color: C.cream, animation: 'tilooToast 260ms cubic-bezier(.2,.7,.2,1)',
      boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
    }}>{data.msg}</div>
  );
}

function AddPhotoLink({ onClick }) {
  const C = window.TC, F = window.TF;
  return (
    <button onClick={onClick} className="tiloo-tap" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', padding: '6px 0' }}>
      <window.Icon name="camera" size={16} color={C.gold} />
      <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 400, color: C.gold }}>Add your photo · earn 10 ★</span>
    </button>
  );
}

function VehiclePhoto({ v, h = 200 }) {
  const C = window.TC, F = window.TF;
  return (
    <div style={{ height: h, borderRadius: 12, overflow: 'hidden', background: C.charcoal, border: `0.5px solid ${C.line}`, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 220 100" width="62%" style={{ position: 'relative', top: -8 }}>
        <g fill="none" stroke="rgba(200,169,110,0.16)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="48" width="180" height="30" rx="13" />
          <path d="M55 48 Q70 26 110 26 L150 26 Q166 30 178 48" />
          <line x1="80" y1="28" x2="80" y2="48" />
          <circle cx="68" cy="80" r="13" /><circle cx="160" cy="80" r="13" />
        </g>
      </svg>
      <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, textAlign: 'center', fontFamily: F.mono, fontSize: 11, letterSpacing: '0.1em', color: 'rgba(240,237,230,0.45)' }}>{v.color.toUpperCase()}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 86, background: 'linear-gradient(to bottom, transparent, rgba(35,31,32,0.95))' }} />
      <div style={{ position: 'absolute', left: 18, bottom: 12, fontFamily: F.serif, fontSize: 48, color: C.gold, fontWeight: 600, lineHeight: 0.9 }}>{v.year}</div>
    </div>
  );
}

// ─── 1 · Welcome (crew carousel) ────────────────────────────
// ─── 1 · Welcome (thumbnail strip + vertical agent detail) ──
const CREW_BENEFIT = {
  cassandra: 'I monitor your VIN against every open recall and service bulletin. If something affects your car, I surface it before you feel it — and I earn you Stars every time you take action.',
  raymond: 'Before every shop visit, I send you a brief — what the shop charges, what members paid, and exactly what to ask. You walk in prepared, not hoping.',
  valentina: 'Upload any repair quote and I will show you exactly where it sits in the Atlanta market range for your vehicle. You will never overpay for a service you could have questioned.',
  forrest: 'I keep you connected to Atlanta car culture — events, showcases, community. Your Stars get you in the door. Your crew gets you connected.',
  miles: 'When it is time to sell or trade, I show you what your car is actually worth and how to close the gap between the dealer’s offer and your real value.',
};

function ScreenWelcome({ onNext, onSkip }) {
  const C = window.TC, F = window.TF;
  const order = ['cassandra', 'raymond', 'valentina', 'forrest', 'miles'];
  const [active, setActive] = useOB(0);
  const key = order[active];
  const a = window.TD.AGENTS[key];
  const last = active === order.length - 1;
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 12, paddingBottom: 4 }}>
        <window.PrimaryLockup ring={C.gold} til={C.cream} oo={C.gold} mark={58} word={19} />
      </div>
      <div style={{ textAlign: 'center', fontFamily: F.serif, fontSize: 25, color: C.cream, fontWeight: 500, padding: '4px 24px 14px' }}>Your crew is ready.</div>

      {/* thumbnail strip */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', height: 64 }}>
        {order.map((k, i) => {
          const ag = window.TD.AGENTS[k];
          const on = i === active;
          return (
            <button key={k} className="tiloo-tap" onClick={() => setActive(i)} style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              width: on ? 60 : 52, height: on ? 60 : 52, borderRadius: '50%',
              boxSizing: 'border-box', border: on ? `2px solid ${C.gold}` : `1px solid ${ag.accent}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: on ? 1 : 0.7, transition: 'all 200ms ease', flexShrink: 0,
            }}>
              <window.AgentAvatar agent={k} size={on ? 50 : 44} />
            </button>
          );
        })}
      </div>

      {/* active agent detail */}
      <div className="tiloo-scroll" style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
        <div key={key} style={{ padding: '16px 20px 8px', animation: 'obCross 220ms ease' }}>
          <div style={{ height: 230, borderRadius: 10, overflow: 'hidden', position: 'relative', border: `0.5px solid ${C.line}` }}>
            <img src={(window.__resources && window.__resources['agent_' + key]) || `assets/agents/${key}.png`} alt={a.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 12%', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 45%, rgba(35,31,32,0.9) 100%)' }} />
          </div>
          <div style={{ fontFamily: F.serif, fontSize: 28, color: C.cream, fontWeight: 500, marginTop: 14, lineHeight: 1 }}>{a.name}</div>
          <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: a.accent, marginTop: 7 }}>{a.role}</div>
          <div style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 300, fontStyle: 'italic', color: C.sub, marginTop: 5 }}>{a.voice}</div>
          <div style={{ height: 0.5, background: 'rgba(200,169,110,0.2)', margin: '14px 0' }} />
          <div style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 400, color: C.cream, lineHeight: 1.55 }}>{CREW_BENEFIT[key]}</div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <button onClick={() => last ? onNext() : setActive(active + 1)} className="tiloo-tap" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 13, fontWeight: 500, color: C.gold, display: 'flex', alignItems: 'center', gap: 5 }}>
              {last ? 'Let’s get started' : 'Next crew member'} <window.Icon name="arrow" size={14} color={C.gold} />
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: '8px 20px 26px', textAlign: 'center' }}>
        <button onClick={onSkip} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 13, fontWeight: 300, color: C.faint }}>Skip — I’ll explore later</button>
      </div>
    </div>
  );
}

// ─── 2 · Add your vehicle ───────────────────────────────────
function MethodCard({ icon, title, sub, primary, onClick }) {
  const C = window.TC, F = window.TF;
  return (
    <button onClick={onClick} className="tiloo-tap" style={{
      width: '100%', textAlign: 'left', cursor: 'pointer', background: C.card,
      border: `0.5px solid ${C.line}`, borderLeft: primary ? `2px solid ${C.forest}` : `0.5px solid ${C.line}`,
      borderRadius: 8, padding: 16, display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <div style={{ width: 42, height: 42, borderRadius: 10, flexShrink: 0, background: 'rgba(200,169,110,0.10)', border: `0.5px solid rgba(200,169,110,0.25)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <window.Icon name={icon} size={21} color={C.gold} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: F.ui, fontSize: 15, fontWeight: 600, color: C.cream }}>{title}</div>
        <div style={{ fontFamily: F.ui, fontSize: 12, color: C.sub, fontWeight: 300, marginTop: 2 }}>{sub}</div>
      </div>
      <window.Icon name="chevron" size={16} color={C.faint} />
    </button>
  );
}

function ScreenAddVehicle({ onScan, onManual, onPlate }) {
  const C = window.TC, F = window.TF;
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, padding: '20px 20px 0' }}>
      <div style={{ fontFamily: F.serif, fontSize: 26, color: C.cream, fontWeight: 500 }}>Add your car.</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 22 }}>
        <MethodCard icon="camera" title="Scan your VIN" sub="Point your camera at the VIN plate — takes 3 seconds" primary onClick={onScan} />
        <MethodCard icon="doc" title="Enter your VIN manually" sub="17-character VIN number" onClick={onManual} />
        <MethodCard icon="location" title="Use your license plate" sub="State + plate number" onClick={onPlate} />
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 12, color: C.faint, fontWeight: 300, lineHeight: 1.5, marginTop: 20 }}>
        Your VIN unlocks recalls, maintenance history, and your crew’s intelligence. Nothing is shared without your permission.
      </div>
    </div>
  );
}

// ─── 3a · Camera scanning ───────────────────────────────────
function ScreenCamera({ onManual, onScanned }) {
  const C = window.TC, F = window.TF;
  useOBEff(() => { const t = setTimeout(onScanned, 2600); return () => clearTimeout(t); }, []);
  const bracket = (pos) => {
    const s = { position: 'absolute', width: 26, height: 26, borderColor: C.gold, borderStyle: 'solid', borderWidth: 0 };
    const m = { tl: { top: -1, left: -1, borderTopWidth: 2, borderLeftWidth: 2, borderTopLeftRadius: 4 }, tr: { top: -1, right: -1, borderTopWidth: 2, borderRightWidth: 2, borderTopRightRadius: 4 }, bl: { bottom: -1, left: -1, borderBottomWidth: 2, borderLeftWidth: 2, borderBottomLeftRadius: 4 }, br: { bottom: -1, right: -1, borderBottomWidth: 2, borderRightWidth: 2, borderBottomRightRadius: 4 } };
    return <span style={{ ...s, ...m[pos] }} />;
  };
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, background: '#161413', position: 'relative' }}>
      {/* viewfinder grain */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 50% 30%, rgba(255,255,255,0.04), transparent 60%)' }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '0 28px' }}>
        <div style={{ fontFamily: F.ui, fontSize: 13.5, fontWeight: 300, color: 'rgba(240,237,230,0.7)', marginBottom: 26 }}>Align your VIN with the frame</div>
        <div style={{ position: 'relative', width: '78%', height: 150, borderRadius: 6, overflow: 'hidden', background: 'rgba(0,0,0,0.35)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
          {bracket('tl')}{bracket('tr')}{bracket('bl')}{bracket('br')}
          <div style={{ position: 'absolute', left: '8%', right: '8%', height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`, boxShadow: `0 0 10px ${C.gold}`, animation: 'obScan 2s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontSize: 13, letterSpacing: '0.18em', color: 'rgba(240,237,230,0.65)' }}>VIN</div>
        </div>
      </div>
      <div style={{ padding: '0 20px 30px', textAlign: 'center' }}>
        <button onClick={onManual} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 13.5, color: C.gold, fontWeight: 400 }}>Or enter manually →</button>
      </div>
    </div>
  );
}

// ─── 3b · Loading ───────────────────────────────────────────
function ScreenLoading({ vin, onDone }) {
  const C = window.TC, F = window.TF;
  useOBEff(() => { const t = setTimeout(onDone, 1500); return () => clearTimeout(t); }, []);
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
      <div style={{ fontFamily: F.mono, fontSize: 22, letterSpacing: '0.12em', color: C.cream, textAlign: 'center', wordBreak: 'break-all' }}>{vin}</div>
      <div style={{ display: 'flex', gap: 8, marginTop: 30 }}>
        {[0, 1, 2].map(i => <span key={i} style={{ width: 9, height: 9, borderRadius: '50%', background: C.gold, animation: 'obDot 1.2s ease-in-out infinite', animationDelay: `${i * 0.18}s` }} />)}
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 300, color: C.sub, marginTop: 24 }}>Reading your vehicle…</div>
    </div>
  );
}

// ─── 4 · Vehicle confirmed ──────────────────────────────────
function SkeletonLine({ label, delay }) {
  const C = window.TC, F = window.TF;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0' }}>
      <span style={{ width: 16, height: 16, borderRadius: '50%', border: `1.5px solid rgba(200,169,110,0.4)`, animation: 'obShimmer 1.4s ease-in-out infinite', animationDelay: `${delay}s`, flexShrink: 0 }} />
      <span style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, flex: 1 }}>{label}</span>
      <span style={{ width: 70, height: 7, borderRadius: 4, background: 'rgba(240,237,230,0.10)', animation: 'obShimmer 1.4s ease-in-out infinite', animationDelay: `${delay + 0.2}s` }} />
    </div>
  );
}

function ScreenConfirmed({ onConfirm, onRetry, showToast }) {
  const C = window.TC, F = window.TF;
  const v = window.TD.VEHICLE;
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <div className="tiloo-scroll" style={{ flex: 1, overflowY: 'auto', padding: '18px 20px 12px' }}>
        <VehiclePhoto v={v} />
        <div style={{ marginTop: 14 }}>
          <div style={{ fontFamily: F.ui, fontSize: 23, fontWeight: 600, color: C.cream }}>{v.make} {v.model}</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {[v.color, '2.5L I4', `${v.mileage.toLocaleString()} mi`].map((c, i) => <window.Chip key={i} color={C.gold}>{c}</window.Chip>)}
        </div>
        <div style={{ marginTop: 10 }}>
          <AddPhotoLink onClick={() => showToast('Photo upload coming in the full app.')} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 16, marginBottom: 6 }}>
          <window.AgentAvatar agent="cassandra" size={22} />
          <span style={{ fontFamily: F.ui, fontSize: 13, color: C.sub, fontWeight: 300, lineHeight: 1.4 }}>Cassandra is reading<br />your vehicle history now.</span>
        </div>
        <window.Card pad={14}>
          <SkeletonLine label="Checking for open recalls" delay={0} />
          <window.Divider />
          <SkeletonLine label="Pulling maintenance history" delay={0.3} />
          <window.Divider />
          <SkeletonLine label="Loading service records" delay={0.6} />
        </window.Card>
      </div>
      <div style={{ padding: '8px 20px 24px' }}>
        <window.Btn kind="primary" full onClick={onConfirm}>This is my car →</window.Btn>
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <button onClick={onRetry} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 13, color: C.faint, fontWeight: 300 }}>Not my car — try again</button>
        </div>
      </div>
    </div>
  );
}

// ─── 5 · First intelligence drop ────────────────────────────
// ─── 5 · Intelligence drop (ScreenDrop) ─────────────────────
function ScreenDrop({ onAck, onSkip }) {
  const ctx = useOBCtx(window.AppCtx);
  const C = window.TC, F = window.TF;
  const recall = window.TD.ALERTS[0];
  // override complete so the alert's acknowledge CTA drives the onboarding flow
  const obCtx = { ...ctx, done: {}, complete: () => onAck() };
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <div className="tiloo-scroll" style={{ flex: 1, overflowY: 'auto', padding: '20px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, padding: '0 4px' }}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <window.AgentAvatar agent="cassandra" size={46} />
          </div>
          <div>
            <div style={{ fontFamily: F.serif, fontSize: 21, color: C.cream, fontWeight: 500 }}>Cassandra</div>
            <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.gold, fontWeight: 500, letterSpacing: '0.03em' }}>Vehicle Intelligence</div>
          </div>
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 15.5, color: C.cream, fontWeight: 300, fontStyle: 'italic', lineHeight: 1.5, padding: '0 4px 18px' }}>
          “I found something on your 2019 Camry. Here’s what you should know.”
        </div>
        <window.AppCtx.Provider value={obCtx}>
          <window.AlertCard alert={recall} />
        </window.AppCtx.Provider>
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <button onClick={onSkip} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: F.ui, fontSize: 13, fontWeight: 300, color: C.faint }}>Skip for now →</button>
        </div>
      </div>
    </div>
  );
}

// ─── 6 · Welcome bonus (ScreenBonus) ────────────────────────
// Full Stars celebration overlay reused from overlays.jsx, granted via grant()
// (not earn) so it never double-triggers. Auto-advances after 3.5s.
function ScreenBonus({ onDone }) {
  const ctx = useOBCtx(window.AppCtx);
  useOBEff(() => { ctx.grant(200, 'Welcome to TILOO'); }, []);
  return (
    <window.Celebration
      data={{ amount: 200, reason: 'Welcome to TILOO — your crew is ready.', balanceLine: '200 ★ · your crew is already watching.', dismissLabel: 'Set my first goal', autoMs: 3500 }}
      onDismiss={onDone}
    />
  );
}

// ─── 0 · The Door (full-screen cinematic opening) ───────────
// TILOO brand system only — charcoal/gold/forest/cream. No status bar, no
// red stripe, no nav, no skip. The WYR Red stripe begins on Screen 1, the
// moment the member crosses the threshold. ~3.2s before the CTA is live.
// A single sleek car profile — tone-on-tone silhouette with a gold rim-light.
// Renders to fill its container; placed off-center, bleeding off the edge.
function CarSilhouette() {
  const body = '#302A2B', wheel = '#241F20', gold = 'rgba(200,169,110,0.55)';
  const top = 'M 8 100 C 26 95 58 88 96 84 C 120 81 138 80 156 79 C 178 77 188 66 206 56 C 226 45 258 43 292 47 C 332 51 360 68 388 90 C 398 97 404 99 412 102';
  return (
    <svg viewBox="0 0 420 150" width="100%" style={{ display: 'block' }} aria-hidden="true">
      <path d="M 10 114 L 8 100 C 26 95 58 88 96 84 C 120 81 138 80 156 79 C 178 77 188 66 206 56 C 226 45 258 43 292 47 C 332 51 360 68 388 90 C 398 97 404 99 412 102 L 412 114 L 356 114 A 30 30 0 0 0 296 114 L 132 114 A 30 30 0 0 0 72 114 Z"
        fill={body} />
      <circle cx="326" cy="116" r="23" fill={wheel} />
      <circle cx="102" cy="116" r="23" fill={wheel} />
      <circle cx="326" cy="116" r="9" fill="none" stroke="rgba(200,169,110,0.18)" strokeWidth="1" />
      <circle cx="102" cy="116" r="9" fill="none" stroke="rgba(200,169,110,0.18)" strokeWidth="1" />
      <path d={top} fill="none" stroke={gold} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// The full door composition — charcoal, car, gold glow, signature line.
// Rendered inside each elevator panel so the two halves stay seamless.
function DoorBackdrop({ ph, C }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: C.charcoal }} />
      {/* car silhouette — off-center, partial, bleeding off the right edge */}
      <div style={{
        position: 'absolute', right: '-30%', bottom: '12%', width: '124%',
        opacity: ph >= 2 ? 1 : 0, transition: 'opacity 1500ms ease', pointerEvents: 'none',
      }}>
        <CarSilhouette />
      </div>
      {/* radial gold glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at 50% 50%, rgba(200,169,110,0.18) 0%, rgba(200,169,110,0.05) 36%, transparent 66%)',
        opacity: ph >= 2 ? 1 : 0, transition: 'opacity 1400ms ease-in-out',
      }} />
      {/* horizontal signature line */}
      <div style={{
        position: 'absolute', top: '50%', left: 0, right: 0, height: 1.5,
        transform: `translateY(-50%) scaleX(${ph >= 1 ? 1 : 0})`, transformOrigin: 'center',
        background: C.gold, opacity: ph >= 2 ? 0 : 1,
        transition: 'transform 400ms ease-in-out, opacity 1400ms ease-in-out',
      }} />
    </div>
  );
}

function OnboardingDoor({ onOpen, doorState, reduce }) {
  const C = window.TC, F = window.TF;
  const [ph, setPh] = useOB(0);
  const [ready, setReady] = useOB(false);
  const opening = doorState === 'opening';

  useOBEff(() => {
    if (reduce) { setPh(4); setReady(true); return; }
    const t = [];
    t.push(setTimeout(() => setPh(1), 60));     // line grows horizontally
    t.push(setTimeout(() => setPh(2), 460));    // line expands → glow
    t.push(setTimeout(() => setPh(3), 1860));   // mark · word · tagline
    t.push(setTimeout(() => setPh(4), 2820));   // CTA appears
    t.push(setTimeout(() => setReady(true), 3220));
    return () => t.forEach(clearTimeout);
  }, []);

  const leftRef = useOBRef(null), rightRef = useOBRef(null), overlayRef = useOBRef(null);
  // Drive the elevator parting imperatively (WAAPI) so React re-renders can't
  // reset it. Runs once when `opening` flips true.
  useOBEff(() => {
    if (!opening) return;
    const e = 'cubic-bezier(0.76,0,0.24,1)';
    const opt = { duration: 950, delay: 150, easing: e, fill: 'both' };
    leftRef.current && leftRef.current.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-100%)' }], opt);
    rightRef.current && rightRef.current.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], opt);
    overlayRef.current && overlayRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease', fill: 'both' });
  }, [opening]);

  const panel = { position: 'absolute', top: 0, height: '100%', width: '50%', overflow: 'hidden', willChange: 'transform' };
  const innerWrap = { position: 'absolute', top: 0, width: '200%', height: '100%' };
  const seam = (side) => ({
    position: 'absolute', top: 0, [side]: 0, width: 1.5, height: '100%',
    background: 'linear-gradient(to bottom, transparent 6%, rgba(200,169,110,0.75) 50%, transparent 94%)',
    opacity: opening ? 1 : (ph >= 3 ? 0.42 : 0), transition: 'opacity 600ms ease',
  });

  return (
    <div data-door="root" style={{ position: 'absolute', inset: 0, zIndex: 60, overflow: 'hidden', background: 'transparent' }}>
      {/* LEFT elevator door */}
      <div ref={leftRef} style={{ ...panel, left: 0 }}>
        <div style={{ ...innerWrap, left: 0 }}><DoorBackdrop ph={ph} C={C} /></div>
        <div style={seam('right')} />
      </div>
      {/* RIGHT elevator door */}
      <div ref={rightRef} style={{ ...panel, left: '50%' }}>
        <div style={{ ...innerWrap, left: '-100%' }}><DoorBackdrop ph={ph} C={C} /></div>
        <div style={seam('left')} />
      </div>

      {/* centered mark · wordmark · tagline · CTA — fades out as the doors part */}
      <div ref={overlayRef} style={{ position: 'absolute', inset: 0, opacity: 1, pointerEvents: opening ? 'none' : 'auto' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', pointerEvents: 'none' }}>
          <div style={{ opacity: ph >= 3 ? 1 : 0, transform: ph >= 3 ? 'none' : 'translateY(6px)', transition: 'opacity 500ms ease, transform 500ms ease' }}>
            <window.InterlockOO s={52} ring={C.cream} sw={5.5} />
          </div>
          <div style={{ marginTop: 8, opacity: ph >= 3 ? 1 : 0, transition: 'opacity 400ms ease 200ms' }}>
            <window.SansWord size={34} til={C.cream} oo={C.cream} weight={600} tracking="0.16em" />
          </div>
          <div style={{
            marginTop: 10, opacity: ph >= 3 ? 1 : 0, transition: 'opacity 400ms ease 400ms',
            fontFamily: F.ui, fontWeight: 300, fontSize: 11, letterSpacing: '0.22em',
            textTransform: 'uppercase', color: C.gold,
          }}>Treat It Like Our Own</div>
        </div>
        {/* CTA — not tappable until fully present */}
        <div style={{ position: 'absolute', left: 30, right: 30, bottom: 30, opacity: ph >= 4 ? 1 : 0, transform: ph >= 4 ? 'none' : 'translateY(8px)', transition: 'opacity 400ms ease, transform 400ms ease' }}>
          <button onClick={() => ready && !opening && onOpen()} style={{
            width: '100%', background: C.forest, color: C.cream, border: 'none', borderRadius: 14,
            padding: '16px 20px', cursor: ready ? 'pointer' : 'default',
            fontFamily: F.ui, fontWeight: 500, fontSize: 16, letterSpacing: '0.01em',
          }}>Open the door</button>
        </div>
      </div>
    </div>
  );
}

// ─── Flow controller ────────────────────────────────────────
function OnboardingFlow({ onDone }) {
  const ctx = useOBCtx(window.AppCtx);
  const [step, setStep] = useOB('welcome');
  const [vin, setVin] = useOB(FULL_VIN);
  const [toast, setToast] = useOB(null);
  const [doorState, setDoorState] = useOB('shut');
  const showToast = (msg) => setToast({ msg, id: Date.now() });

  // Elevator open: doors part to reveal Screen 1 (welcome), already mounted behind.
  const reduceMo = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const openDoor = () => {
    if (reduceMo) { setDoorState('gone'); return; }
    setDoorState('opening');
    setTimeout(() => setDoorState('gone'), 1320);
  };

  let content;
  if (step === 'welcome') content = <ScreenWelcome onNext={() => setStep('vehicle')} onSkip={onDone} />;
  else if (step === 'vehicle') content = <ScreenAddVehicle onScan={() => setStep('camera')} onManual={() => setStep('loading')} onPlate={() => setStep('loading')} />;
  else if (step === 'camera') content = <ScreenCamera onManual={() => setStep('loading')} onScanned={() => setStep('loading')} />;
  else if (step === 'loading') content = <ScreenLoading vin={vin} onDone={() => setStep('confirmed')} />;
  else if (step === 'confirmed') content = <ScreenConfirmed onConfirm={() => setStep('drop')} onRetry={() => setStep('vehicle')} showToast={showToast} />;
  else if (step === 'drop') content = <ScreenDrop onAck={() => { ctx.grant(50, 'Recall acknowledged · Cassandra'); setStep('bonus'); }} onSkip={() => setStep('bonus')} />;
  else if (step === 'bonus') content = <ScreenBonus onDone={() => setStep('goal')} />;
  else if (step === 'goal') content = <window.GoalScreen obMode onPick={onDone} onSkip={onDone} />;

  // skip target depends on step
  const onSkip = step === 'goal' ? onDone : onDone;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
    <OBChrome onSkip={step === 'vehicle' ? onDone : null}>
      {step === 'goal' && (
        <div style={{ padding: '14px 20px 0', flexShrink: 0 }}>
          <div style={{ fontFamily: window.TF.serif, fontSize: 15, color: window.TC.faint, fontWeight: 400, fontStyle: 'italic' }}>One last thing…</div>
        </div>
      )}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflowY: step === 'goal' ? 'auto' : 'visible' }} className={step === 'goal' ? 'tiloo-scroll' : ''}>
        {content}
      </div>
      {toast && <OBToast key={toast.id} data={toast} onDone={() => setToast(null)} />}
    </OBChrome>
    {doorState !== 'gone' && <OnboardingDoor doorState={doorState} onOpen={openDoor} reduce={reduceMo} />}
    </div>
  );
}

window.OnboardingFlow = OnboardingFlow;
window.OBToast = OBToast;
window.AddPhotoLink = AddPhotoLink;
