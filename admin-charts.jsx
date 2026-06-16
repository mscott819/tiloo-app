// admin-charts.jsx — lightweight hand-built SVG charts for the Admin Portal.
// All pure SVG, no external libs. Exported to window.
(function () {
  const AC = window.AC, AF = window.AF;
  const axisTxt = { fontFamily: AF.mono, fontSize: 9, fill: AC.text3 };
  const lblTxt = { fontFamily: AF.ui, fontSize: 10, fill: AC.text2 };

  function path(points) { return points.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' '); }

  // ── Sparkline (callable as function) ──────────────────────
  function Sparkline({ data, color = AC.gold, w = 84, h = 30, fillOpacity = 0.10 }) {
    const min = Math.min(...data), max = Math.max(...data), rng = max - min || 1;
    const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 3 - ((v - min) / rng) * (h - 6)]);
    const area = `${path(pts)} L ${w} ${h} L 0 ${h} Z`;
    return (
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', overflow: 'visible' }}>
        <path d={area} fill={color} opacity={fillOpacity} />
        <path d={path(pts)} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={2} fill={color} />
      </svg>
    );
  }

  // ── Vertical bar chart ────────────────────────────────────
  function BarChart({ data, color = AC.gold, h = 160, valueFmt = v => v, showVals = true }) {
    const max = Math.max(...data.map(d => d.value)) || 1;
    const n = data.length; const bw = 100 / n;
    return (
      <div style={{ width: '100%' }}>
        <svg width="100%" height={h} viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" style={{ display: 'block', overflow: 'visible' }}>
          {data.map((d, i) => {
            const bh = (d.value / max) * (h - 26);
            return (
              <g key={i}>
                <rect x={i * bw + bw * 0.18} y={h - 18 - bh} width={bw * 0.64} height={bh} rx={1.5} fill={d.color || color} />
                {showVals && <text x={i * bw + bw * 0.5} y={h - 22 - bh} textAnchor="middle" style={axisTxt}>{valueFmt(d.value)}</text>}
              </g>
            );
          })}
        </svg>
        <div style={{ display: 'flex', marginTop: 4 }}>
          {data.map((d, i) => <div key={i} style={{ flex: 1, textAlign: 'center', fontFamily: AF.ui, fontSize: 10, color: AC.text3, whiteSpace: 'nowrap' }}>{d.label}</div>)}
        </div>
      </div>
    );
  }

  // ── Horizontal bars (ranked) ──────────────────────────────
  function HBar({ data, color = AC.gold, valueFmt = v => v, barH = 26, labelW = 150, line }) {
    const max = Math.max(...data.map(d => d.value)) || 1;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: labelW, flexShrink: 0, fontFamily: AF.ui, fontSize: 12.5, color: AC.text, textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.label}</div>
            <div style={{ flex: 1, position: 'relative', height: barH, background: AC.surface2, borderRadius: 5, overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, width: `${(d.value / max) * 100}%`, background: d.color || color, borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 8 }}>
              </div>
              {line && line[i] != null && <div style={{ position: 'absolute', top: -3, bottom: -3, left: `${(line[i].at) * 100}%`, width: 2, background: AC.forest }} title={line[i].label} />}
            </div>
            <div style={{ width: 64, flexShrink: 0, fontFamily: AF.mono, fontSize: 11.5, color: AC.text2, textAlign: 'right' }}>{valueFmt(d.value)}</div>
          </div>
        ))}
      </div>
    );
  }

  // ── Grouped bars (scenarios per horizon) ──────────────────
  function GroupedBar({ groups, series, h = 200, valueFmt = v => v }) {
    const all = groups.flatMap(g => series.map(s => g.values[s.key]));
    const max = Math.max(...all) || 1;
    const gw = 100 / groups.length;
    return (
      <div style={{ width: '100%' }}>
        <svg width="100%" height={h} viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" style={{ display: 'block', overflow: 'visible' }}>
          {groups.map((g, gi) => {
            const inner = gw * 0.7; const bw = inner / series.length; const x0 = gi * gw + gw * 0.15;
            return series.map((s, si) => {
              const v = g.values[s.key]; const bh = (v / max) * (h - 30);
              return <g key={gi + '-' + si}>
                <rect x={x0 + si * bw + 0.6} y={h - 20 - bh} width={bw - 1.2} height={bh} rx={1} fill={s.color} />
              </g>;
            });
          })}
        </svg>
        <div style={{ display: 'flex', marginTop: 4 }}>
          {groups.map((g, i) => <div key={i} style={{ flex: 1, textAlign: 'center', fontFamily: AF.ui, fontSize: 11, color: AC.text2 }}>{g.label}</div>)}
        </div>
        <Legend items={series.map(s => ({ label: s.label, color: s.color }))} style={{ marginTop: 8 }} />
      </div>
    );
  }

  // ── Line chart (multi-series, target line) ────────────────
  function LineChart({ series, labels, h = 200, yMax, yMin = 0, target, targetLabel, yFmt = v => v, area = false }) {
    const W = 320, H = h, padL = 30, padB = 20, padT = 8, padR = 8;
    const allV = series.flatMap(s => s.data);
    const max = yMax != null ? yMax : Math.max(...allV) * 1.1;
    const min = yMin;
    const xx = i => padL + (i / (labels.length - 1)) * (W - padL - padR);
    const yy = v => padT + (1 - (v - min) / (max - min)) * (H - padT - padB);
    const grid = [0, 0.25, 0.5, 0.75, 1].map(t => min + t * (max - min));
    return (
      <div style={{ width: '100%' }}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible' }}>
          {grid.map((g, i) => (
            <g key={i}>
              <line x1={padL} y1={yy(g)} x2={W - padR} y2={yy(g)} stroke={AC.border} strokeWidth={0.5} />
              <text x={padL - 5} y={yy(g) + 3} textAnchor="end" style={axisTxt}>{yFmt(Math.round(g))}</text>
            </g>
          ))}
          {target != null && (
            <g>
              <line x1={padL} y1={yy(target)} x2={W - padR} y2={yy(target)} stroke={AC.red} strokeWidth={1} strokeDasharray="3 3" />
              {targetLabel && <text x={W - padR} y={yy(target) - 4} textAnchor="end" style={{ ...axisTxt, fill: AC.red }}>{targetLabel}</text>}
            </g>
          )}
          {series.map((s, si) => {
            const pts = s.data.map((v, i) => [xx(i), yy(v)]);
            return <g key={si}>
              {area && <path d={`${path(pts)} L ${xx(labels.length - 1)} ${yy(min)} L ${xx(0)} ${yy(min)} Z`} fill={s.color} opacity={0.08} />}
              <path d={path(pts)} fill="none" stroke={s.color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={1.8} fill={s.color} />)}
            </g>;
          })}
          {labels.map((l, i) => (i % Math.ceil(labels.length / 7) === 0 || i === labels.length - 1) && (
            <text key={i} x={xx(i)} y={H - 6} textAnchor="middle" style={axisTxt}>{l}</text>
          ))}
        </svg>
        {series.length > 1 && <Legend items={series.map(s => ({ label: s.name, color: s.color }))} style={{ marginTop: 6 }} />}
      </div>
    );
  }

  // ── Stacked area ──────────────────────────────────────────
  function StackedArea({ layers, labels, h = 200 }) {
    const W = 320, H = h, padB = 18, padT = 6;
    const n = labels.length;
    const totals = labels.map((_, i) => layers.reduce((s, L) => s + L.data[i], 0));
    const max = Math.max(...totals) || 1;
    const xx = i => (i / (n - 1)) * W;
    const yy = v => padT + (1 - v / max) * (H - padT - padB);
    let base = labels.map(() => 0);
    return (
      <div style={{ width: '100%' }}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: 'block', overflow: 'visible' }}>
          {layers.map((L, li) => {
            const top = base.map((b, i) => b + L.data[i]);
            const upper = top.map((v, i) => [xx(i), yy(v)]);
            const lower = base.map((v, i) => [xx(i), yy(v)]).reverse();
            const d = `${path(upper)} L ${path(lower).slice(1)} Z`;
            base = top;
            return <path key={li} d={d} fill={L.color} opacity={0.85} />;
          })}
        </svg>
        <Legend items={layers.map(L => ({ label: L.name, color: L.color }))} style={{ marginTop: 8 }} />
      </div>
    );
  }

  // ── Donut ─────────────────────────────────────────────────
  function Donut({ data, size = 150, thickness = 22, center }) {
    const total = data.reduce((s, d) => s + d.value, 0) || 1;
    const r = (size - thickness) / 2, cx = size / 2, cy = size / 2;
    let a0 = -Math.PI / 2;
    const arcs = data.map(d => {
      const frac = d.value / total; const a1 = a0 + frac * Math.PI * 2;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      a0 = a1;
      return { d: `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`, color: d.color };
    });
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <svg width={size} height={size} style={{ flexShrink: 0 }}>
          {arcs.map((a, i) => <path key={i} d={a.d} fill="none" stroke={a.color} strokeWidth={thickness} />)}
          {center && <text x={cx} y={cy + 5} textAnchor="middle" style={{ fontFamily: AF.ui, fontSize: 16, fontWeight: 600, fill: AC.text }}>{center}</text>}
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {data.map((d, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: d.color, flexShrink: 0 }} />
              <span style={{ fontFamily: AF.ui, fontSize: 12, color: AC.text2 }}>{d.label}</span>
              <span style={{ fontFamily: AF.mono, fontSize: 11.5, color: AC.text, marginLeft: 'auto' }}>{Math.round(d.value / total * 100)}%</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── Funnel (horizontal stages) ────────────────────────────
  function Funnel({ steps }) {
    const max = steps[0].value || 1;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {steps.map((s, i) => {
          const w = (s.value / max) * 100;
          const tone = s.tone || (s.pct >= 80 ? AC.green : s.pct >= 60 ? AC.amber : AC.red);
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 150, flexShrink: 0, fontFamily: AF.ui, fontSize: 12.5, color: AC.text, textAlign: 'right' }}>{s.label}</div>
              <div style={{ flex: 1, height: 30, background: AC.surface2, borderRadius: 6, overflow: 'hidden', position: 'relative' }}>
                <div style={{ width: `${w}%`, height: '100%', background: tone, opacity: 0.9, borderRadius: 6, display: 'flex', alignItems: 'center', paddingLeft: 10 }}>
                  <span style={{ fontFamily: AF.mono, fontSize: 11, color: '#fff' }}>{s.value.toLocaleString()}</span>
                </div>
              </div>
              <div style={{ width: 92, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end' }}>
                <span style={{ fontFamily: AF.mono, fontSize: 12, color: tone, fontWeight: 500 }}>{s.pct}%</span>
                {s.drop != null && <span style={{ fontFamily: AF.ui, fontSize: 10, color: AC.text3 }}>−{s.drop}%</span>}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // ── Cohort grid ───────────────────────────────────────────
  function cellColor(v) {
    if (v == null) return AC.surface2;
    if (v >= 90) return 'rgba(31,138,91,0.85)';
    if (v >= 80) return 'rgba(31,138,91,0.55)';
    if (v >= 70) return 'rgba(186,117,23,0.45)';
    if (v >= 60) return 'rgba(186,117,23,0.65)';
    return 'rgba(239,70,35,0.55)';
  }
  function CohortGrid({ colLabels, rows, firstColW = 130 }) {
    return (
      <div style={{ overflowX: 'auto' }} className="adm-scroll">
        <table style={{ borderCollapse: 'separate', borderSpacing: 4, minWidth: 520 }}>
          <thead>
            <tr>
              <th style={{ width: firstColW }}></th>
              {colLabels.map((c, i) => <th key={i} style={{ fontFamily: AF.ui, fontSize: 10.5, color: AC.text3, fontWeight: 500, padding: '0 0 4px' }}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>
                <td style={{ width: firstColW, fontFamily: AF.ui, fontSize: 12, color: AC.text, fontWeight: r.highlight ? 600 : 400, paddingRight: 8, whiteSpace: 'nowrap' }}>
                  {r.highlight && <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: AC.gold, marginRight: 6 }} />}{r.label}
                </td>
                {r.cells.map((v, ci) => (
                  <td key={ci} style={{
                    width: 52, height: 34, textAlign: 'center', borderRadius: 5, background: cellColor(v),
                    fontFamily: AF.mono, fontSize: 11.5, color: v != null && v >= 70 ? '#fff' : (v == null ? AC.text3 : '#fff'),
                    textShadow: v != null ? '0 1px 2px rgba(0,0,0,0.4)' : 'none',
                  }}>{v != null ? v + '%' : '·'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // ── Heatmap ───────────────────────────────────────────────
  function Heatmap({ rowLabels, colLabels, matrix, base = AC.gold, cellH = 26 }) {
    const flat = matrix.flat(); const max = Math.max(...flat) || 1;
    return (
      <div style={{ overflowX: 'auto' }} className="adm-scroll">
        <table style={{ borderCollapse: 'separate', borderSpacing: 3 }}>
          <thead><tr><th style={{ width: 170 }}></th>{colLabels.map((c, i) => <th key={i} style={{ fontFamily: AF.ui, fontSize: 10, color: AC.text3, fontWeight: 500, padding: '0 4px 4px', whiteSpace: 'nowrap' }}>{c}</th>)}</tr></thead>
          <tbody>
            {rowLabels.map((rl, ri) => (
              <tr key={ri}>
                <td style={{ fontFamily: AF.ui, fontSize: 11.5, color: AC.text2, paddingRight: 8, whiteSpace: 'nowrap', textAlign: 'right' }}>{rl}</td>
                {matrix[ri].map((v, ci) => {
                  const op = 0.08 + (v / max) * 0.85;
                  return <td key={ci} title={String(v)} style={{ width: 54, height: cellH, borderRadius: 4, background: base, opacity: op }}></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // ── Correlation matrix (labeled cells) ────────────────────
  function CorrMatrix({ rowLabels, colLabels, matrix, base = AC.red }) {
    return (
      <div style={{ overflowX: 'auto' }} className="adm-scroll">
        <table style={{ borderCollapse: 'separate', borderSpacing: 3, minWidth: 560 }}>
          <thead><tr><th style={{ width: 200 }}></th>{colLabels.map((c, i) => <th key={i} style={{ fontFamily: AF.ui, fontSize: 9.5, color: AC.text3, fontWeight: 500, padding: '0 3px 5px', whiteSpace: 'nowrap', maxWidth: 70 }}>{c}</th>)}</tr></thead>
          <tbody>
            {rowLabels.map((rl, ri) => (
              <tr key={ri}>
                <td style={{ fontFamily: AF.ui, fontSize: 11, color: AC.text2, paddingRight: 8, whiteSpace: 'nowrap', textAlign: 'right' }}>{rl}</td>
                {matrix[ri].map((v, ci) => (
                  <td key={ci} style={{ width: 64, height: 30, borderRadius: 4, background: base, opacity: 0.12 + v * 0.8, textAlign: 'center', fontFamily: AF.mono, fontSize: 10, color: v > 0.55 ? '#fff' : 'rgba(35,31,32,0.55)' }}>{v.toFixed(2)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // ── Scatter (steps vs retention) ──────────────────────────
  function Scatter({ points, xMax, yMax = 100, xLabel, yLabel, h = 200, trend }) {
    const W = 320, H = h, padL = 28, padB = 22, padT = 8, padR = 8;
    const xx = x => padL + (x / xMax) * (W - padL - padR);
    const yy = y => padT + (1 - y / yMax) * (H - padT - padB);
    return (
      <div style={{ width: '100%' }}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible' }}>
          {[0, 25, 50, 75, 100].map((g, i) => <g key={i}><line x1={padL} y1={yy(g)} x2={W - padR} y2={yy(g)} stroke={AC.border} strokeWidth={0.5} /><text x={padL - 4} y={yy(g) + 3} textAnchor="end" style={axisTxt}>{g}</text></g>)}
          {trend && <line x1={xx(trend[0][0])} y1={yy(trend[0][1])} x2={xx(trend[1][0])} y2={yy(trend[1][1])} stroke={AC.gold} strokeWidth={1.5} strokeDasharray="4 3" />}
          {points.map((p, i) => <circle key={i} cx={xx(p.x)} cy={yy(p.y)} r={3.4} fill={AC.blue} opacity={0.75} />)}
          {xLabel && <text x={(W) / 2} y={H - 2} textAnchor="middle" style={{ ...lblTxt }}>{xLabel}</text>}
        </svg>
      </div>
    );
  }

  // ── Waterfall (MRR) ───────────────────────────────────────
  function Waterfall({ steps, h = 200, yFmt = v => '$' + v.toLocaleString() }) {
    const W = 360, H = h, padB = 26, padT = 10;
    let cum = 0; const vals = [];
    steps.forEach(s => { if (s.type === 'start' || s.type === 'end') { vals.push({ from: 0, to: s.value, ...s }); cum = s.value; } else if (s.type === 'add') { vals.push({ from: cum, to: cum + s.value, ...s }); cum += s.value; } else { vals.push({ from: cum, to: cum - s.value, ...s }); cum -= s.value; } });
    const max = Math.max(...vals.map(v => Math.max(v.from, v.to))) * 1.05;
    const n = steps.length; const bw = (W / n) * 0.6;
    const yy = v => padT + (1 - v / max) * (H - padT - padB);
    return (
      <div style={{ width: '100%' }}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: 'block', overflow: 'visible' }}>
          {vals.map((v, i) => {
            const x = (i + 0.5) * (W / n) - bw / 2;
            const top = yy(Math.max(v.from, v.to)); const bot = yy(Math.min(v.from, v.to));
            const col = v.type === 'add' ? AC.green : v.type === 'sub' ? AC.red : AC.gold;
            return <g key={i}>
              <rect x={x} y={top} width={bw} height={Math.max(2, bot - top)} rx={1.5} fill={col} />
              <text x={x + bw / 2} y={top - 4} textAnchor="middle" style={{ ...axisTxt, fontSize: 8.5 }}>{(v.type === 'sub' ? '−' : v.type === 'add' ? '+' : '') + '$' + (v.value / 1000).toFixed(1) + 'k'}</text>
            </g>;
          })}
        </svg>
        <div style={{ display: 'flex' }}>
          {steps.map((s, i) => <div key={i} style={{ flex: 1, textAlign: 'center', fontFamily: AF.ui, fontSize: 9.5, color: AC.text3, lineHeight: 1.2 }}>{s.label}</div>)}
        </div>
      </div>
    );
  }

  // ── Atlanta metro map (stylized) ──────────────────────────
  function AtlantaMap({ shops, h = 300, onHover }) {
    const W = 360, H = h;
    return (
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', background: AC.surface2, borderRadius: 10 }}>
        {/* I-285 perimeter */}
        <ellipse cx={180} cy={150} rx={120} ry={110} fill="none" stroke={AC.borderHi} strokeWidth={2} strokeDasharray="2 4" />
        {/* major roads */}
        <line x1={180} y1={20} x2={180} y2={280} stroke={AC.border} strokeWidth={1.4} />
        <line x1={40} y1={150} x2={320} y2={150} stroke={AC.border} strokeWidth={1.4} />
        <line x1={80} y1={50} x2={290} y2={250} stroke={AC.border} strokeWidth={1} />
        <text x={186} y={34} style={{ fontFamily: AF.mono, fontSize: 8, fill: AC.text3 }}>I-75/85</text>
        <text x={300} y={146} style={{ fontFamily: AF.mono, fontSize: 8, fill: AC.text3 }}>I-20</text>
        <text x={200} y={150 - 6} style={{ fontFamily: AF.mono, fontSize: 8, fill: AC.text3 }}>285</text>
        {shops.map((s, i) => (
          <g key={i} style={{ cursor: 'pointer' }} onMouseEnter={() => onHover && onHover(s)} onMouseLeave={() => onHover && onHover(null)}>
            <circle cx={s.x} cy={s.y} r={s.r + 6} fill={AC.green} opacity={0.12} />
            <circle cx={s.x} cy={s.y} r={s.r} fill={AC.green} />
            <text x={s.x} y={s.y - s.r - 5} textAnchor="middle" style={{ fontFamily: AF.ui, fontSize: 10, fontWeight: 500, fill: AC.text }}>{s.name}</text>
          </g>
        ))}
      </svg>
    );
  }

  // ── Legend ────────────────────────────────────────────────
  function Legend({ items, style = {} }) {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, ...style }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: it.color, flexShrink: 0 }} />
            <span style={{ fontFamily: AF.ui, fontSize: 11, color: AC.text2 }}>{it.label}</span>
          </div>
        ))}
      </div>
    );
  }

  Object.assign(window, {
    Sparkline, BarChart, HBar, GroupedBar, LineChart, StackedArea, Donut, Funnel,
    CohortGrid, Heatmap, CorrMatrix, Scatter, Waterfall, AtlantaMap, Legend,
  });
})();
