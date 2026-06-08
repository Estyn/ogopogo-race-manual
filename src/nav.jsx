/* global React, Icon */
const { useState: useStateN, useEffect: useEffectN, useRef: useRefN } = React;

/* ---- Scroll progress bar (scarlet) ---- */
function ScrollProgress() {
  const [w, setW] = useStateN(0);
  useEffectN(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setW(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return <div className="progress" style={{ width: w + "%" }} />;
}

/* ---- Sticky header ---- */
function Header({ onMenu }) {
  return (
    <header className="hdr">
      <a className="hdr__brand" href="#top" aria-label="Top of manual">
        <img className="hdr__mark" src="assets/logo-mark.png" alt="" />
        <span className="hdr__wm">
          <span className="hdr__wm-top">Ogopogo Extreme</span>
          <span className="hdr__wm-bot">2027 Race Manual</span>
        </span>
      </a>
      <button className="hdr__menu" onClick={onMenu} aria-label="Open contents">
        <Icon name="list" size={20} /><span>Contents</span>
      </button>
      <ScrollProgress />
    </header>
  );
}

/* ---- Navigation drawer ---- */
function Drawer({ open, onClose, groups, active }) {
  useEffectN(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    onClose();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: y, behavior: "smooth" });
      history.replaceState(null, "", "#" + id);
    }
  };

  return (
    <>
      <div className={`scrim ${open ? "is-open" : ""}`} onClick={onClose} />
      <nav className={`drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="drawer__head">
          <span className="drawer__title">Contents</span>
          <button className="drawer__close" onClick={onClose} aria-label="Close contents"><Icon name="close" size={22} /></button>
        </div>
        <div className="drawer__scroll">
          {groups.map((g) => (
            <div className="drawer__group" key={g.label}>
              <div className="drawer__glabel">{g.label}</div>
              <ul className="drawer__list">
                {g.items.map((it) => (
                  <li key={it.id}>
                    <a
                      href={"#" + it.id}
                      className={"drawer__link" + (active === it.id ? " is-active" : "")}
                      onClick={(e) => go(e, it.id)}
                    >
                      <span className="drawer__num">{it.num}</span>
                      <span>{it.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="drawer__foot">
            <img src="assets/logo-mark.png" alt="" />
            <p>Face the legend.<br/>Three races, one valley, 19 hours.</p>
          </div>
        </div>
      </nav>
    </>
  );
}

/* ---- Emergency: always-on button + slide-up sheet ---- */
function EmergencyFab({ onOpen }) {
  return (
    <button className="efab" onClick={onOpen} aria-label="Emergency information">
      <Icon name="alert" size={20} />
      <span>Emergency</span>
    </button>
  );
}

function EmergencySheet({ open, onClose }) {
  useEffectN(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      <div className={`scrim ${open ? "is-open" : ""}`} onClick={onClose} style={{ zIndex: 1090 }} />
      <div className={`esheet ${open ? "is-open" : ""}`} role="dialog" aria-label="Emergency information" aria-hidden={!open}>
        <div className="esheet__grab" />
        <div className="esheet__head">
          <span className="esheet__eyebrow"><Icon name="alert" size={16} /> In an emergency</span>
          <button className="esheet__close" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        </div>

        <a className="ecall" href="tel:911">
          <span className="ecall__big">911</span>
          <span className="ecall__sub">Life-threatening — call first</span>
        </a>
        <p className="esheet__note">Call 911 for any emergency, then notify Race HQ immediately after. Support crews are first responders in many situations on this remote course.</p>

        <div className="erow">
          <div className="erow__k">Race Director</div>
          <div className="erow__v">Richie Sheldon</div>
        </div>
        <a className="erow erow--link" href="mailto:ogopogoextremetri@gmail.com">
          <div className="erow__k">Race HQ email</div>
          <div className="erow__v"><Icon name="mail" size={15} /> ogopogoextremetri@gmail.com</div>
        </a>

        <button className="esheet__more" onClick={() => { onClose(); const el = document.getElementById("safety"); if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 64; window.scrollTo({ top: y, behavior: "smooth" }); } }}>
          Full safety information <Icon name="chevR" size={16} />
        </button>
      </div>
    </>
  );
}

/* ---- Back to top ---- */
function BackToTop() {
  const [show, setShow] = useStateN(false);
  useEffectN(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button className="totop" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
      <Icon name="up" size={20} />
    </button>
  );
}

Object.assign(window, { Header, Drawer, EmergencyFab, EmergencySheet, BackToTop, ScrollProgress });
