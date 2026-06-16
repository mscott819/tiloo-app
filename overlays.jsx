// overlays.jsx — Stars earning celebration (forest overlay + gold burst) + toast
const { useEffect: useEffO } = React;

function Celebration({ data, onDismiss }) {
  const C = window.TC, F = window.TF;
  useEffO(() => {
    const t = setTimeout(onDismiss, (data && data.autoMs) || 3200);
    return () => clearTimeout(t);
  }, []);
  // gold particle burst — precomputed angles
  const parts = Array.from({ length: 16 }, (_, i) => {
    const ang = (i / 16) * Math.PI * 2;
    const dist = 70 + (i % 3) * 26;
    return { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist, d: (i % 4) * 40, s: 3 + (i % 3) };
  });
  return (
    <div onClick={onDismiss} style={{
      position: 'absolute', inset: 0, zIndex: 200,
      background: 'rgba(15,76,53,0.97)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '0 36px', textAlign: 'center', cursor: 'pointer',
    }}>
      {/* ring + burst */}
      <div style={{ position: 'relative', width: 130, height: 130, marginBottom: 34 }}>
        {parts.map((p, i) => (
          <span key={i} className="tiloo-burst" style={{
            position: 'absolute', left: '50%', top: '50%', width: p.s, height: p.s, borderRadius: '50%',
            background: C.gold, '--tx': p.x + 'px', '--ty': p.y + 'px', animationDelay: p.d + 'ms',
          }} />
        ))}
        <div className="tiloo-ring" style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 0 0 6px rgba(200,169,110,0.10), inset 0 0 30px rgba(200,169,110,0.15)`,
        }}>
          <window.Icon name="star" size={52} color={C.gold} fill />
        </div>
      </div>

      <div className="tiloo-pop" style={{ fontFamily: F.serif, fontSize: 76, fontWeight: 600, color: C.gold, lineHeight: 1 }}>
        +{data.amount}
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 500, letterSpacing: '0.32em', color: 'rgba(216,193,149,0.8)', marginTop: 12 }}>
        STARS EARNED
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 15, color: C.cream, fontWeight: 300, marginTop: 18, lineHeight: 1.4 }}>
        {data.reason}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 22 }}>
        <span style={{ fontFamily: F.ui, fontSize: 13, color: 'rgba(240,237,230,0.7)', fontWeight: 300 }}>
          {data.balanceLine
            ? data.balanceLine
            : <>Balance now <span style={{ fontFamily: F.mono, color: C.goldSoft }}>{data.balanceAfter.toLocaleString()} ★</span></>}
        </span>
      </div>
      {data.goalAway != null && !data.balanceLine && (
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: 'rgba(240,237,230,0.55)', fontWeight: 300, marginTop: 6 }}>
          {data.goalAway > 0
            ? <>{data.goalAway} Stars from your {data.goalName} →</>
            : <>You can redeem your {data.goalName} now →</>}
        </div>
      )}

      <button onClick={onDismiss} style={{
        marginTop: 40, background: 'transparent', border: `0.5px solid rgba(200,169,110,0.5)`,
        color: C.goldSoft, borderRadius: 6, padding: '11px 28px', cursor: 'pointer',
        fontFamily: F.ui, fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap',
      }}>
        {data.dismissLabel
          ? <>{data.dismissLabel} <window.Icon name="arrow" size={15} color={C.goldSoft} /></>
          : <>Got it <window.Icon name="check" size={15} color={C.goldSoft} /></>}
      </button>
    </div>
  );
}

function Toast({ data, onDone }) {
  const C = window.TC, F = window.TF;
  useEffO(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      position: 'absolute', left: 16, right: 16, bottom: 96, zIndex: 180,
      background: C.cardHi, border: `0.5px solid ${C.lineHi}`, borderLeft: `2px solid ${C.gold}`,
      borderRadius: 6, padding: '12px 15px', display: 'flex', alignItems: 'center', gap: 11,
      animation: 'tilooToast 260ms cubic-bezier(.2,.7,.2,1)',
      boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
    }}>
      <window.Icon name="star" size={17} color={C.gold} fill />
      <span style={{ flex: 1, fontFamily: F.ui, fontSize: 13, color: C.cream, fontWeight: 400 }}>{data.reason}</span>
      <window.Stars amount={data.amount} prefix="+" size={12} mono />
    </div>
  );
}

window.Celebration = Celebration;
window.TilooToast = Toast;
