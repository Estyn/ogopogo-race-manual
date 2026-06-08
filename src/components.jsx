/* global React */
const { useState, useEffect, useRef } = React;

/* ============================================================
   Inline icon set (stroke, currentColor) — kept local for offline.
   ============================================================ */
function Icon({ name, size = 24, stroke = 2, ...rest }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round", ...rest };
  const paths = {
    menu: <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    close: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    chevR: <polyline points="9 18 15 12 9 6"/>,
    chevD: <polyline points="6 9 12 15 18 9"/>,
    up: <polyline points="18 15 12 9 6 15"/>,
    alert: <><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    info: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
    check: <polyline points="20 6 9 17 4 12"/>,
    waves: <><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></>,
    bike: <><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3.5 11.5L9 9l3 1 2 4h-5"/><path d="M9 9l1.5-3H8"/></>,
    run: <><circle cx="13" cy="4" r="2"/><path d="m9 21 2-4-3-3 1-5 4 3 3 1"/><path d="m5 13 2-1 2 1"/><path d="m18 8-3 1-2-2"/></>,
    mountain: <path d="m8 3 4 8 5-5 5 14H2L8 3z"/>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    map: <><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></>,
    pin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></>,
    truck: <><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></>,
    gps: <><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="8"/></>,
    bear: <><circle cx="12" cy="13" r="6"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="10" cy="12" r=".6" fill="currentColor"/><circle cx="14" cy="12" r=".6" fill="currentColor"/><path d="M10.5 15.5a2 2 0 0 0 3 0"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></>,
    award: <><circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    plane: <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>,
    camera: <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></>,
    leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    flag: <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></>,
    pkg: <><path d="M16.5 9.4 7.5 4.21M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>,
    swap: <><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></>,
    home: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>,
    list: <><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></>,
    expand: <><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></>,
    ban: <><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></>,
  };
  return <svg {...p} aria-hidden="true">{paths[name] || null}</svg>;
}

/* ============================================================
   Section primitives
   ============================================================ */
function Section({ id, eyebrow, num, title, sub, children }) {
  return (
    <section className="section" id={id} data-screen-label={title}>
      <header className="sh">
        {(eyebrow || num) && (
          <div className="sh__eyebrow">
            {num && <span className="n">{num}</span>}
            {num && eyebrow && <span>·</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}
        <h2 className="sh__title">{title}</h2>
        {sub && <p className="sh__sub">{sub}</p>}
      </header>
      {children}
    </section>
  );
}

function GroupBand({ label }) {
  return (
    <div className="group-band" data-band={label}>
      <span className="group-band__label">{label}</span>
      <span className="group-band__rule" />
    </div>
  );
}

function Callout({ kind = "note", title, icon, children }) {
  const ico = icon || { warn: "alert", danger: "alert", info: "info", note: "check" }[kind];
  return (
    <div className={`callout callout--${kind}`}>
      <span className="callout__ico"><Icon name={ico} size={22} /></span>
      <div className="callout__body">
        {title && <span className="callout__title">{title}</span>}
        {children}
      </div>
    </div>
  );
}

function Facts({ rows }) {
  return (
    <div className="facts">
      {rows.map((r, i) => (
        <div className="fact" key={i}>
          <span className="fact__k">{r.k}</span>
          <span className={`fact__v ${r.tone || ""}`}>{r.v}</span>
        </div>
      ))}
    </div>
  );
}

function BulletList({ items, red }) {
  return (
    <ul className={`blist ${red ? "blist--red" : ""}`}>
      {items.map((it, i) => <li key={i}>{it}</li>)}
    </ul>
  );
}

function CheckList({ items }) {
  return (
    <ul className="checklist">
      {items.map((it, i) => (
        <li key={i}><span className="ck"><Icon name="check" size={18} /></span><span>{it}</span></li>
      ))}
    </ul>
  );
}

/* Map figure with lightbox */
function MapFigure({ src, alt, caption }) {
  const { setLightbox } = React.useContext(UIContext);
  const PRINT = typeof window !== "undefined" && window.__PRINT__;
  return (
    <figure className="mapfig" onClick={PRINT ? undefined : () => setLightbox(src)}>
      <img src={src} alt={alt} loading={PRINT ? "eager" : "lazy"} />
      <figcaption className="mapfig__cap">
        <span>{caption}</span>
        {!PRINT && <span className="z"><Icon name="expand" size={14} /> Tap to zoom</span>}
      </figcaption>
    </figure>
  );
}

function LegHead({ discipline, title }) {
  const ico = { swim: "waves", bike: "bike", run: "run" }[discipline];
  return (
    <div className={`leg-head leg-head--${discipline}`}>
      <span className="leg-head__ico"><Icon name={ico} size={26} /></span>
      <span className="leg-head__t">{title}</span>
    </div>
  );
}

/* Shared UI context (lightbox, active section) */
const UIContext = React.createContext({ setLightbox: () => {} });

Object.assign(window, {
  Icon, Section, GroupBand, Callout, Facts, BulletList, CheckList, MapFigure, LegHead, UIContext,
});
