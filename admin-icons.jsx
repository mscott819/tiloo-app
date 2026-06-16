// admin-icons.jsx — geometric line-icon set for the TILOO Admin Portal.
// window.AIcon — single-stroke, currentColor-friendly. Names map to the ti-* spec.

function AIcon({ name, size = 18, color = 'currentColor', sw = 1.6, fill = false, style = {} }) {
  const p = { fill: 'none', stroke: color, strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const P = {
    home: <path d="M3 10.5 12 3l9 7.5M5.5 9v11h13V9" {...p} />,
    chart: <g {...p}><path d="M4 4v16h16" /><rect x="7" y="11" width="2.6" height="5" /><rect x="12" y="7" width="2.6" height="9" /><rect x="17" y="13" width="2.6" height="3" /></g>,
    users: <g {...p}><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.7-3 3-4.5 5.5-4.5s4.8 1.5 5.5 4.5" /><path d="M16 5.2a3.2 3.2 0 0 1 0 6M18 19c-.3-1.7-1-3-2-3.9" /></g>,
    store: <g {...p}><path d="M4 9.5V20h16V9.5" /><path d="M3 9.5 4.5 4h15L21 9.5a2.4 2.4 0 0 1-4.5 1.4 2.4 2.4 0 0 1-4.5 0 2.4 2.4 0 0 1-4.5 0A2.4 2.4 0 0 1 3 9.5z" /><path d="M10 20v-5h4v5" /></g>,
    lock: <g {...p}><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /><circle cx="12" cy="15" r="1.1" fill={color} stroke="none" /></g>,
    star: fill
      ? <path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17l-5.3 2.9 1.1-6L3.4 9.5l6-.8z" fill={color} stroke="none" />
      : <path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17l-5.3 2.9 1.1-6L3.4 9.5l6-.8z" {...p} />,
    card: <g {...p}><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /><path d="M7 14.5h3" /></g>,
    truck: <g {...p}><path d="M3 6.5h11v8H3z" /><path d="M14 9h3.5l2.5 3v2.5H14z" /><circle cx="7" cy="16.5" r="1.6" /><circle cx="17" cy="16.5" r="1.6" /></g>,
    message: <g {...p}><path d="M4 5.5h16v11H9l-4 3.5v-3.5H4z" /><path d="M8 9.5h8M8 12.5h5" /></g>,
    brain: <g {...p}><path d="M9.5 4.5A2.5 2.5 0 0 0 7 7a2.4 2.4 0 0 0-1.4 4.3A2.6 2.6 0 0 0 7 16a2.4 2.4 0 0 0 2.5 2.3V4.5z" /><path d="M14.5 4.5A2.5 2.5 0 0 1 17 7a2.4 2.4 0 0 1 1.4 4.3A2.6 2.6 0 0 1 17 16a2.4 2.4 0 0 1-2.5 2.3V4.5z" /><path d="M12 4v15" /></g>,
    radar: <g {...p}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><path d="M12 12 19 7" /><circle cx="12" cy="12" r="1" fill={color} stroke="none" /></g>,
    settings: <g {...p}><circle cx="12" cy="12" r="3" /><path d="M12 3v2.5M12 18.5V21M4.2 7l2.2 1.3M17.6 15.7 19.8 17M4.2 17l2.2-1.3M17.6 8.3 19.8 7" /></g>,
    shieldcheck: <g {...p}><path d="M12 3l7 2.5v5c0 5-3.2 8-7 9.5-3.8-1.5-7-4.5-7-9.5v-5z" /><path d="M9 11.5l2 2 4-4.5" /></g>,
    eye: <g {...p}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.6" /></g>,
    pin: <g {...p}><path d="M12 21c4-4.5 6.5-7.7 6.5-11A6.5 6.5 0 0 0 5.5 10c0 3.3 2.5 6.5 6.5 11z" /><circle cx="12" cy="10" r="2.3" /></g>,
    bell: <g {...p}><path d="M6 9a6 6 0 0 1 12 0c0 5 1.5 6 1.5 6h-15S6 14 6 9z" /><path d="M10.2 19a2 2 0 0 0 3.6 0" /></g>,
    search: <g {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></g>,
    chevdown: <path d="M5 9l7 7 7-7" {...p} />,
    chevright: <path d="M9 5l7 7-7 7" {...p} />,
    chevleft: <path d="M15 5l-7 7 7 7" {...p} />,
    close: <path d="M6 6l12 12M18 6L6 18" {...p} />,
    check: <path d="M5 12.5l4.5 4.5L19 7" {...p} />,
    plus: <path d="M12 5v14M5 12h14" {...p} />,
    up: <path d="M12 19V5M6 11l6-6 6 6" {...p} />,
    down: <path d="M12 5v14M6 13l6 6 6-6" {...p} />,
    right: <path d="M5 12h14M13 6l6 6-6 6" {...p} />,
    arctop: <path d="M5 15l7-7 7 7" {...p} />,
    arcbot: <path d="M5 9l7 7 7-7" {...p} />,
    flat: <path d="M5 12h14" {...p} />,
    filter: <path d="M4 5h16l-6 7v6l-4 2v-8z" {...p} />,
    download: <g {...p}><path d="M12 4v11M8 11l4 4 4-4" /><path d="M5 19h14" /></g>,
    external: <g {...p}><path d="M14 4h6v6" /><path d="M20 4l-8 8" /><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" /></g>,
    flag: <g {...p}><path d="M6 21V4" /><path d="M6 4.5h11l-2 3.5 2 3.5H6" /></g>,
    alert: <g {...p}><path d="M12 4 2.5 20h19z" /><path d="M12 10v4.5M12 17.4h.01" /></g>,
    dollar: <g {...p}><path d="M12 4v16M15.5 7.5c-.6-1.4-2-2-3.5-2-2 0-3.5 1-3.5 2.8 0 3.6 7 1.8 7 5.4 0 1.9-1.6 2.9-3.5 2.9-1.7 0-3.2-.7-3.8-2.2" /></g>,
    calendar: <g {...p}><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 9.5h16M8.5 3.5v4M15.5 3.5v4" /></g>,
    clock: <g {...p}><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 1.8" /></g>,
    retry: <g {...p}><path d="M20 6v5h-5" /><path d="M19.4 11a8 8 0 1 0 .2 5" /></g>,
    edit: <g {...p}><path d="M5 19h4l9.5-9.5a2 2 0 0 0-2.8-2.8L6 16z" /><path d="M14 7l3 3" /></g>,
    trash: <g {...p}><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13" /></g>,
    more: <g fill={color} stroke="none"><circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" /></g>,
    activity: <path d="M3 12h4l2.5-7 5 14 2.5-7h4" {...p} />,
    sparkle: <g {...p}><path d="M12 3.5c.4 3.8 1.7 5.1 5.5 5.5-3.8.4-5.1 1.7-5.5 5.5-.4-3.8-1.7-5.1-5.5-5.5C10.3 8.6 11.6 7.3 12 3.5z" /><path d="M18 14.5c.2 1.8.8 2.4 2.5 2.6-1.7.2-2.3.8-2.5 2.5-.2-1.7-.8-2.3-2.5-2.5 1.7-.2 2.3-.8 2.5-2.6z" /></g>,
    user: <g {...p}><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></g>,
    wrench: <path d="M15.5 4.5a4 4 0 0 1-5.2 5.2L5 15l4 4 5.3-5.3a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.3-.4-.4-2.3z" {...p} />,
    car: <g {...p}><path d="M3 13.5 4.8 8a2 2 0 0 1 1.9-1.3h10.6A2 2 0 0 1 19.2 8L21 13.5" /><path d="M3 13.5h18V18h-2v-1H5v1H3z" /><path d="M6.5 16h.01M17.5 16h.01" /></g>,
    bolt: <path d="M13 3 5 13h6l-1 8 8-10h-6z" {...p} />,
    doc: <g {...p}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></g>,
    key: <g {...p}><circle cx="8" cy="8" r="3.5" /><path d="M10.5 10.5 19 19M16 16l2-2M18.5 18.5l1.5-1.5" /></g>,
    grid: <g {...p}><rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" /><rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" /></g>,
    send: <path d="M4 12 20 4l-6 16-2.5-6.5z" {...p} />,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: 'block', flexShrink: 0, ...style }}>
      {P[name] || null}
    </svg>
  );
}

window.AIcon = AIcon;
