// icons.jsx — minimal geometric line-icon set for TILOO. Exported to window.Icon
// All single-path/stroke, currentColor-friendly via `color` prop.

function Icon({ name, size = 22, color = 'currentColor', sw = 1.6, fill = false, style = {} }) {
  const p = { fill: 'none', stroke: color, strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    home: <path d="M3 10.5 12 3l9 7.5M5.5 9v11h13V9" {...p} />,
    car: <g {...p}><path d="M3 13.5 4.8 8a2 2 0 0 1 1.9-1.3h10.6A2 2 0 0 1 19.2 8L21 13.5" /><path d="M3 13.5h18V18a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1H6.5v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M6.5 16h.01M17.5 16h.01" /></g>,
    star: fill
      ? <path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17l-5.3 2.9 1.1-6L3.4 9.5l6-.8z" fill={color} stroke="none" />
      : <path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17l-5.3 2.9 1.1-6L3.4 9.5l6-.8z" {...p} />,
    shop: <g {...p}><path d="M4 9.5V20h16V9.5" /><path d="M3 9.5 4.5 4h15L21 9.5a2.5 2.5 0 0 1-4.5 1.5 2.5 2.5 0 0 1-4.5 0 2.5 2.5 0 0 1-4.5 0A2.5 2.5 0 0 1 3 9.5z" /><path d="M10 20v-5h4v5" /></g>,
    profile: <g {...p}><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></g>,
    bell: <g {...p}><path d="M6 9a6 6 0 0 1 12 0c0 5 1.5 6 1.5 6h-15S6 14 6 9z" /><path d="M10.2 19a2 2 0 0 0 3.6 0" /></g>,
    shield: <g {...p}><path d="M12 3l7 2.5v5c0 5-3.2 8-7 9.5-3.8-1.5-7-4.5-7-9.5v-5z" /><path d="M9 11.5l2 2 4-4.5" /></g>,
    calendar: <g {...p}><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 9.5h16M8.5 3.5v4M15.5 3.5v4" /></g>,
    dollar: <g {...p}><path d="M12 4v16M15.5 7.5c-.6-1.4-2-2-3.5-2-2 0-3.5 1-3.5 2.8 0 3.6 7 1.8 7 5.4 0 1.9-1.6 2.9-3.5 2.9-1.7 0-3.2-.7-3.8-2.2" /></g>,
    upload: <g {...p}><path d="M12 15V4M8 7.5 12 3.5l4 4" /><path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" /></g>,
    check: <path d="M5 12.5l4.5 4.5L19 7" {...p} />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" {...p} />,
    chevron: <path d="M9 5l7 7-7 7" {...p} />,
    chevdown: <path d="M5 9l7 7 7-7" {...p} />,
    back: <path d="M15 5l-7 7 7 7" {...p} />,
    sparkle: <g {...p}><path d="M12 3.5c.4 3.8 1.7 5.1 5.5 5.5-3.8.4-5.1 1.7-5.5 5.5-.4-3.8-1.7-5.1-5.5-5.5C10.3 8.6 11.6 7.3 12 3.5z" /><path d="M18 14.5c.2 1.8.8 2.4 2.5 2.6-1.7.2-2.3.8-2.5 2.5-.2-1.7-.8-2.3-2.5-2.5 1.7-.2 2.3-.8 2.5-2.6z" /></g>,
    box: <g {...p}><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" /><path d="M4 8.5 12 13l8-4.5M12 13v7" /></g>,
    bolt: <path d="M13 3 5 13h6l-1 8 8-10h-6z" {...p} />,
    wrench: <path d="M15.5 4.5a4 4 0 0 1-5.2 5.2L5 15l4 4 5.3-5.3a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.3-.4-.4-2.3z" {...p} />,
    chart: <g {...p}><path d="M4 4v16h16" /><path d="M8 15l3-4 3 2 4-6" /></g>,
    gauge: <g {...p}><path d="M4 16a8 8 0 1 1 16 0" /><path d="M12 16l4-4" /><path d="M12 16h.01" /></g>,
    location: <g {...p}><path d="M12 21c4-4.5 6.5-7.7 6.5-11A6.5 6.5 0 0 0 5.5 10c0 3.3 2.5 6.5 6.5 11z" /><circle cx="12" cy="10" r="2.4" /></g>,
    clock: <g {...p}><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 1.8" /></g>,
    tag: <g {...p}><path d="M4 11V4h7l9 9-7 7-9-9z" /><circle cx="8" cy="8" r="1.3" /></g>,
    plus: <path d="M12 5v14M5 12h14" {...p} />,
    swap: <g {...p}><path d="M7 7h11l-3-3M17 17H6l3 3" /></g>,
    camera: <g {...p}><rect x="3.5" y="7" width="17" height="13" rx="2.5" /><circle cx="12" cy="13.5" r="3.5" /><path d="M8 7l1.4-2.5h5.2L16 7" /></g>,
    doc: <g {...p}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></g>,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: 'block', flexShrink: 0, ...style }}>
      {paths[name] || null}
    </svg>
  );
}

window.Icon = Icon;
