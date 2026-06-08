/* @ds-bundle: {"format":3,"namespace":"OgopogoExtremeDesignSystem_e17ba4","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Countdown","sourcePath":"components/race/Countdown.jsx"},{"name":"DisciplineTag","sourcePath":"components/race/DisciplineTag.jsx"},{"name":"RaceCard","sourcePath":"components/race/RaceCard.jsx"},{"name":"StatBlock","sourcePath":"components/race/StatBlock.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"7806b142577a","components/core/Button.jsx":"67a6b4f7855c","components/core/Card.jsx":"df02e2db9f36","components/core/Input.jsx":"6858bf118aca","components/race/Countdown.jsx":"4e893bf7e6ee","components/race/DisciplineTag.jsx":"fc562dfd5158","components/race/RaceCard.jsx":"d753f7f63f52","components/race/StatBlock.jsx":"5ba4814b5fc6","ui_kits/website/AboutSection.jsx":"6c86c48185a9","ui_kits/website/App.jsx":"ec9547edaf59","ui_kits/website/CoursePanel.jsx":"8d7199419022","ui_kits/website/Footer.jsx":"7f4d5528435e","ui_kits/website/Header.jsx":"d5d2785b70e1","ui_kits/website/Hero.jsx":"c6f125976fe7","ui_kits/website/RacesSection.jsx":"322a32d0f6fb","ui_kits/website/RegisterSection.jsx":"acbf3255e5f2","ui_kits/website/boot.js":"cbb612b5e4e7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.OgopogoExtremeDesignSystem_e17ba4 = window.OgopogoExtremeDesignSystem_e17ba4 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ogoBadgeCSS = `
.ogo-badge {
  display: inline-flex; align-items: center; gap: 0.4em;
  font-family: var(--font-body);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 10.5px;
  line-height: 1;
  padding: 5px 9px 4px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  white-space: nowrap;
}
.ogo-badge__dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.ogo-badge--solid   { background: var(--green-600); color: #fff; }
.ogo-badge--accent  { background: var(--red-600); color: #fff; }
.ogo-badge--outline { background: transparent; color: var(--bone); border-color: var(--border-strong); }
.ogo-badge--muted   { background: var(--surface-raised); color: var(--text-muted); border-color: var(--border); }
.ogo-badge--success { background: rgba(46,139,67,0.16); color: var(--green-300); border-color: rgba(46,139,67,0.4); }
.ogo-badge--warning { background: rgba(224,146,43,0.16); color: #F0B566; border-color: rgba(224,146,43,0.4); }
.ogo-badge--danger  { background: rgba(209,18,18,0.16); color: var(--red-300); border-color: rgba(209,18,18,0.42); }
.ogo-badge--info    { background: rgba(30,111,148,0.18); color: #76B8D6; border-color: rgba(30,111,148,0.45); }
`;
function injectCSS(id, css) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Ogopogo Extreme — Badge
 * Compact uppercase status / category label.
 */
function Badge({
  variant = 'muted',
  dot = false,
  className = '',
  children,
  ...rest
}) {
  injectCSS('ogo-badge-css', ogoBadgeCSS);
  const cls = ['ogo-badge', `ogo-badge--${variant}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    className: "ogo-badge__dot"
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ogoButtonCSS = `
.ogo-btn {
  --_bg: var(--green-600);
  --_bgh: var(--green-500);
  --_bga: var(--green-700);
  --_fg: #fff;
  --_bd: transparent;
  display: inline-flex; align-items: center; justify-content: center; gap: 0.6em;
  font-family: var(--font-body);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  line-height: 1;
  white-space: nowrap;
  border: var(--border-width-bold) solid var(--_bd);
  background: var(--_bg);
  color: var(--_fg);
  border-radius: var(--radius-md);
  cursor: pointer;
  text-decoration: none;
  transition: background var(--dur-fast) var(--ease-out),
              transform var(--dur-fast) var(--ease-out),
              border-color var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-fast) var(--ease-out);
}
.ogo-btn:hover { background: var(--_bgh); }
.ogo-btn:active { background: var(--_bga); transform: translateY(1px); }
.ogo-btn:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
.ogo-btn[disabled] { opacity: 0.42; cursor: not-allowed; pointer-events: none; }

.ogo-btn--accent { --_bg: var(--red-600); --_bgh: var(--red-500); --_bga: var(--red-700); }
.ogo-btn--accent:hover { box-shadow: var(--glow-red); }
.ogo-btn--primary:hover { box-shadow: var(--glow-green); }

.ogo-btn--secondary {
  --_bg: transparent; --_bgh: rgba(244,236,214,0.09); --_bga: rgba(244,236,214,0.16);
  --_fg: var(--bone); --_bd: var(--border-strong);
}
.ogo-btn--secondary:hover { border-color: var(--bone-300); box-shadow: none; }

.ogo-btn--ghost {
  --_bg: transparent; --_bgh: var(--surface-raised); --_bga: var(--surface-card);
  --_fg: var(--text-body); --_bd: transparent;
}
.ogo-btn--ghost:hover { color: var(--text-strong); box-shadow: none; }

.ogo-btn--sm { font-size: 12px; padding: 8px 14px; letter-spacing: 0.06em; }
.ogo-btn--md { font-size: 13.5px; padding: 12px 20px; }
.ogo-btn--lg { font-size: 16px; padding: 16px 30px; }
.ogo-btn--block { display: flex; width: 100%; }
.ogo-btn__ico { display: inline-flex; font-size: 1.05em; }
`;
function injectCSS(id, css) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Ogopogo Extreme — Button
 * Athletic, uppercase action control. The scarlet `accent` variant is the
 * registration / high-energy CTA; `primary` green for standard actions.
 */
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  iconLeft = null,
  iconRight = null,
  as,
  className = '',
  children,
  ...rest
}) {
  injectCSS('ogo-button-css', ogoButtonCSS);
  const Tag = as || (rest.href ? 'a' : 'button');
  const cls = ['ogo-btn', `ogo-btn--${variant}`, `ogo-btn--${size}`, fullWidth ? 'ogo-btn--block' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), iconLeft ? /*#__PURE__*/React.createElement("span", {
    className: "ogo-btn__ico"
  }, iconLeft) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    className: "ogo-btn__ico"
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ogoCardCSS = `
.ogo-card {
  position: relative;
  background: var(--surface-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: border-color var(--dur-base) var(--ease-out),
              transform var(--dur-base) var(--ease-out),
              box-shadow var(--dur-base) var(--ease-out);
}
.ogo-card--raised { box-shadow: var(--shadow-md); }
.ogo-card--interactive { cursor: pointer; }
.ogo-card--interactive:hover {
  border-color: var(--border-strong);
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}
.ogo-card--accent { border-top: var(--border-width-heavy) solid var(--red-600); }
.ogo-card--primary { border-top: var(--border-width-heavy) solid var(--green-500); }
.ogo-card__media { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
.ogo-card__body { padding: var(--space-5); }
`;
function injectCSS(id, css) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Ogopogo Extreme — Card
 * Surface container. Optional top accent stripe + cover media.
 */
function Card({
  variant = 'plain',
  raised = false,
  interactive = false,
  media = null,
  mediaAlt = '',
  className = '',
  children,
  ...rest
}) {
  injectCSS('ogo-card-css', ogoCardCSS);
  const cls = ['ogo-card', variant !== 'plain' ? `ogo-card--${variant}` : '', raised ? 'ogo-card--raised' : '', interactive ? 'ogo-card--interactive' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), media ? /*#__PURE__*/React.createElement("img", {
    className: "ogo-card__media",
    src: media,
    alt: mediaAlt
  }) : null, /*#__PURE__*/React.createElement("div", {
    className: "ogo-card__body"
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ogoInputCSS = `
.ogo-field { display: flex; flex-direction: column; gap: 7px; }
.ogo-field__label {
  font-family: var(--font-body); font-weight: 700; font-size: 11px;
  letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-muted);
}
.ogo-field__label .ogo-req { color: var(--red-500); margin-left: 2px; }
.ogo-input {
  font-family: var(--font-body); font-size: 15px; font-weight: 500;
  color: var(--text-strong);
  background: var(--surface-sunk);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  width: 100%;
  transition: border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.ogo-input::placeholder { color: var(--text-faint); }
.ogo-input:hover { border-color: var(--ink-500); }
.ogo-input:focus { outline: none; border-color: var(--green-500); box-shadow: 0 0 0 3px rgba(46,139,67,0.25); }
.ogo-input[disabled] { opacity: 0.5; cursor: not-allowed; }
.ogo-field--invalid .ogo-input { border-color: var(--red-500); }
.ogo-field--invalid .ogo-input:focus { box-shadow: 0 0 0 3px rgba(229,37,31,0.25); }
.ogo-field__hint { font-family: var(--font-body); font-size: 12px; color: var(--text-faint); }
.ogo-field--invalid .ogo-field__hint { color: var(--red-300); }
textarea.ogo-input { resize: vertical; min-height: 96px; line-height: 1.5; }
`;
function injectCSS(id, css) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Ogopogo Extreme — Input
 * Labelled text field with hint / invalid states. Set multiline for a textarea.
 */
function Input({
  label,
  hint,
  required = false,
  invalid = false,
  multiline = false,
  className = '',
  id,
  ...rest
}) {
  injectCSS('ogo-input-css', ogoInputCSS);
  const fieldId = id || (label ? 'ogo-' + String(label).toLowerCase().replace(/\s+/g, '-') : undefined);
  const cls = ['ogo-field', invalid ? 'ogo-field--invalid' : '', className].filter(Boolean).join(' ');
  const Tag = multiline ? 'textarea' : 'input';
  return /*#__PURE__*/React.createElement("div", {
    className: cls
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "ogo-field__label",
    htmlFor: fieldId
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "ogo-req"
  }, "*") : null) : null, /*#__PURE__*/React.createElement(Tag, _extends({
    className: "ogo-input",
    id: fieldId,
    "aria-invalid": invalid || undefined
  }, rest)), hint ? /*#__PURE__*/React.createElement("span", {
    className: "ogo-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/race/Countdown.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ogoCountCSS = `
.ogo-count { display: inline-flex; gap: 10px; }
.ogo-count__unit {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  background: var(--surface-raised); border: 1px solid var(--border);
  border-radius: var(--radius-md); padding: 12px 6px 9px; min-width: 70px;
}
.ogo-count__num {
  font-family: var(--font-impact); font-size: 40px; line-height: 0.9;
  color: var(--bone); font-variant-numeric: tabular-nums; letter-spacing: 0.01em;
}
.ogo-count__lab {
  font-family: var(--font-body); font-weight: 700; font-size: 9.5px;
  letter-spacing: 0.16em; text-transform: uppercase; color: var(--text-faint);
}
.ogo-count--accent .ogo-count__num { color: var(--red-500); }
`;
function injectCSS(id, css) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}
function diff(target) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor(s % 86400 / 3600),
    mins: Math.floor(s % 3600 / 60),
    secs: s % 60
  };
}
const pad = n => String(n).padStart(2, '0');

/**
 * Ogopogo Extreme — Countdown
 * Ticking days/hours/mins/secs to a target date (gun time, entries open, …).
 */
function Countdown({
  target,
  tone = 'primary',
  className = '',
  ...rest
}) {
  injectCSS('ogo-count-css', ogoCountCSS);
  const [t, setT] = React.useState(() => diff(target));
  React.useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  const cls = ['ogo-count', `ogo-count--${tone}`, className].filter(Boolean).join(' ');
  const units = [['Days', t.days], ['Hrs', pad(t.hours)], ['Min', pad(t.mins)], ['Sec', pad(t.secs)]];
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), units.map(([lab, val]) => /*#__PURE__*/React.createElement("div", {
    className: "ogo-count__unit",
    key: lab
  }, /*#__PURE__*/React.createElement("span", {
    className: "ogo-count__num"
  }, val), /*#__PURE__*/React.createElement("span", {
    className: "ogo-count__lab"
  }, lab))));
}
Object.assign(__ds_scope, { Countdown });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/race/Countdown.jsx", error: String((e && e.message) || e) }); }

// components/race/DisciplineTag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ogoDiscCSS = `
.ogo-disc {
  display: inline-flex; align-items: center; gap: 0.5em;
  font-family: var(--font-body); font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.08em;
  border-radius: var(--radius-pill);
  border: 1.5px solid transparent;
  line-height: 1; white-space: nowrap;
}
.ogo-disc--sm { font-size: 11px; padding: 5px 11px 4px; }
.ogo-disc--md { font-size: 13px; padding: 8px 15px 7px; }
.ogo-disc__ico { display: inline-flex; width: 1.15em; height: 1.15em; }
.ogo-disc__ico svg { width: 100%; height: 100%; }
.ogo-disc__val { font-family: var(--font-mono); font-weight: 600; letter-spacing: -0.01em; opacity: 0.92; }
.ogo-disc--swim { background: rgba(30,111,148,0.18); color: #7FC0DE; border-color: rgba(30,111,148,0.5); }
.ogo-disc--bike { background: rgba(224,146,43,0.16); color: #F0B566; border-color: rgba(224,146,43,0.5); }
.ogo-disc--run  { background: rgba(46,139,67,0.18); color: var(--green-300); border-color: rgba(46,139,67,0.5); }
.ogo-disc--solid.ogo-disc--swim { background: var(--swim); color: #fff; border-color: transparent; }
.ogo-disc--solid.ogo-disc--bike { background: var(--bike); color: var(--ink-950); border-color: transparent; }
.ogo-disc--solid.ogo-disc--run  { background: var(--run); color: #fff; border-color: transparent; }
`;
function injectCSS(id, css) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}
const LABELS = {
  swim: 'Swim',
  bike: 'Bike',
  run: 'Run'
};

/**
 * Ogopogo Extreme — DisciplineTag
 * Colour-coded pill for the three legs. Pass `icon` (e.g. a Lucide node)
 * to lead with a glyph; otherwise a colour dot stands in.
 */
function DisciplineTag({
  discipline = 'swim',
  value,
  icon,
  solid = false,
  size = 'md',
  label,
  className = '',
  ...rest
}) {
  injectCSS('ogo-disc-css', ogoDiscCSS);
  const cls = ['ogo-disc', `ogo-disc--${discipline}`, `ogo-disc--${size}`, solid ? 'ogo-disc--solid' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "ogo-disc__ico",
    "aria-hidden": "true"
  }, icon || /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 12 12"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "5",
    fill: "currentColor"
  }))), /*#__PURE__*/React.createElement("span", null, label || LABELS[discipline] || discipline), value ? /*#__PURE__*/React.createElement("span", {
    className: "ogo-disc__val"
  }, value) : null);
}
Object.assign(__ds_scope, { DisciplineTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/race/DisciplineTag.jsx", error: String((e && e.message) || e) }); }

// components/race/RaceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ogoRaceCSS = `
.ogo-race {
  position: relative; display: flex; flex-direction: column;
  background: var(--surface-card); border: 1px solid var(--border);
  border-radius: var(--radius-lg); overflow: hidden;
  transition: border-color var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out);
}
.ogo-race:hover { border-color: var(--border-strong); transform: translateY(-3px); box-shadow: var(--shadow-lg); }
.ogo-race__media { position: relative; aspect-ratio: 16 / 9; overflow: hidden; }
.ogo-race__media img { width: 100%; height: 100%; object-fit: cover; }
.ogo-race__media::after { content: ""; position: absolute; inset: 0; background: var(--scrim-bottom); }
.ogo-race__badge { position: absolute; top: 14px; left: 14px; z-index: 2; }
.ogo-race__name {
  position: absolute; left: 16px; bottom: 12px; z-index: 2;
  font-family: var(--font-display); font-weight: 900; font-style: italic;
  text-transform: uppercase; color: var(--bone); font-size: 28px;
  line-height: 0.95; letter-spacing: -0.015em; margin: 0;
}
.ogo-race__name em { font-style: normal; color: var(--green-300); }
.ogo-race__body { padding: var(--space-5); display: flex; flex-direction: column; gap: var(--space-4); flex: 1; }
.ogo-race__blurb { font-family: var(--font-body); font-size: 14px; line-height: 1.55; color: var(--text-body); margin: 0; }
.ogo-race__discs { display: flex; flex-wrap: wrap; gap: 7px; }
.ogo-race__stats { display: flex; gap: 22px; padding: 14px 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
.ogo-race__stat { display: flex; flex-direction: column; gap: 2px; }
.ogo-race__stat b { font-family: var(--font-impact); font-size: 30px; line-height: 1; color: var(--bone); }
.ogo-race__stat b em { font-style: normal; font-size: 0.5em; color: var(--green-400); margin-left: 1px; }
.ogo-race__stat span { font-family: var(--font-body); font-weight: 700; font-size: 9.5px; letter-spacing: 0.13em; text-transform: uppercase; color: var(--text-faint); }
.ogo-race__foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; margin-top: auto; }
.ogo-race__price small { display: block; font-family: var(--font-body); font-weight: 700; font-size: 9.5px; letter-spacing: 0.13em; text-transform: uppercase; color: var(--text-faint); margin-bottom: 3px; }
.ogo-race__price b { font-family: var(--font-mono); font-weight: 600; font-size: 22px; color: var(--text-strong); }
.ogo-race__price s { font-family: var(--font-mono); font-size: 13px; color: var(--text-faint); margin-left: 6px; }
.ogo-race--accent .ogo-race__media { border-bottom: var(--border-width-heavy) solid var(--red-600); }
`;
function injectCSS(id, css) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Ogopogo Extreme — RaceCard
 * The marquee unit: a selectable race option with media, disciplines,
 * headline stats, pricing and a CTA. Composes Badge, DisciplineTag, Button.
 */
function RaceCard({
  name,
  image,
  imageAlt = '',
  blurb,
  badge,
  badgeVariant = 'accent',
  disciplines = [],
  stats = [],
  price,
  priceWas,
  priceLabel = 'Entry from',
  ctaLabel = 'Register',
  ctaProps = {},
  accent = false,
  className = '',
  ...rest
}) {
  injectCSS('ogo-race-css', ogoRaceCSS);
  const cls = ['ogo-race', accent ? 'ogo-race--accent' : '', className].filter(Boolean).join(' ');
  const renderName = () => typeof name === 'string' ? name.split(' ').map((w, i) => i === 0 ? /*#__PURE__*/React.createElement("em", {
    key: i
  }, w, " ") : w + ' ') : name;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ogo-race__media"
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt
  }) : null, badge ? /*#__PURE__*/React.createElement("span", {
    className: "ogo-race__badge"
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: badgeVariant
  }, badge)) : null, /*#__PURE__*/React.createElement("h3", {
    className: "ogo-race__name"
  }, renderName())), /*#__PURE__*/React.createElement("div", {
    className: "ogo-race__body"
  }, disciplines.length ? /*#__PURE__*/React.createElement("div", {
    className: "ogo-race__discs"
  }, disciplines.map((d, i) => /*#__PURE__*/React.createElement(__ds_scope.DisciplineTag, {
    key: i,
    discipline: d.discipline,
    value: d.value,
    size: "sm"
  }))) : null, blurb ? /*#__PURE__*/React.createElement("p", {
    className: "ogo-race__blurb"
  }, blurb) : null, stats.length ? /*#__PURE__*/React.createElement("div", {
    className: "ogo-race__stats"
  }, stats.map((s, i) => /*#__PURE__*/React.createElement("div", {
    className: "ogo-race__stat",
    key: i
  }, /*#__PURE__*/React.createElement("b", null, s.value, s.unit ? /*#__PURE__*/React.createElement("em", null, s.unit) : null), /*#__PURE__*/React.createElement("span", null, s.label)))) : null, /*#__PURE__*/React.createElement("div", {
    className: "ogo-race__foot"
  }, price ? /*#__PURE__*/React.createElement("div", {
    className: "ogo-race__price"
  }, /*#__PURE__*/React.createElement("small", null, priceLabel), /*#__PURE__*/React.createElement("b", null, price), priceWas ? /*#__PURE__*/React.createElement("s", null, priceWas) : null) : /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement(__ds_scope.Button, _extends({
    variant: accent ? 'accent' : 'primary'
  }, ctaProps), ctaLabel))));
}
Object.assign(__ds_scope, { RaceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/race/RaceCard.jsx", error: String((e && e.message) || e) }); }

// components/race/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ogoStatCSS = `
.ogo-stat { display: inline-flex; flex-direction: column; gap: 4px; }
.ogo-stat__val {
  font-family: var(--font-impact);
  text-transform: uppercase;
  line-height: 0.86;
  color: var(--bone);
  letter-spacing: -0.01em;
  display: flex; align-items: baseline; gap: 0.08em;
}
.ogo-stat__unit { font-size: 0.4em; color: var(--green-400); font-style: normal; }
.ogo-stat__label {
  font-family: var(--font-body); font-weight: 700;
  font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--text-muted);
}
.ogo-stat--sm .ogo-stat__val { font-size: 38px; }
.ogo-stat--md .ogo-stat__val { font-size: 60px; }
.ogo-stat--lg .ogo-stat__val { font-size: 92px; }
.ogo-stat--accent .ogo-stat__unit { color: var(--red-500); }
.ogo-stat--bone .ogo-stat__unit { color: var(--bone-300); }
`;
function injectCSS(id, css) {
  if (typeof document === 'undefined') return;
  if (document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

/**
 * Ogopogo Extreme — StatBlock
 * Big impact figure (distance / elevation / time) with unit + label.
 */
function StatBlock({
  value,
  unit,
  label,
  size = 'md',
  tone = 'primary',
  className = '',
  ...rest
}) {
  injectCSS('ogo-stat-css', ogoStatCSS);
  const cls = ['ogo-stat', `ogo-stat--${size}`, `ogo-stat--${tone}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ogo-stat__val"
  }, /*#__PURE__*/React.createElement("span", null, value), unit ? /*#__PURE__*/React.createElement("span", {
    className: "ogo-stat__unit"
  }, unit) : null), label ? /*#__PURE__*/React.createElement("div", {
    className: "ogo-stat__label"
  }, label) : null);
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/race/StatBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutSection.jsx
try { (() => {
function LandBand() {
  return /*#__PURE__*/React.createElement("div", {
    className: "land"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "land__mark"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "waves"
  })), /*#__PURE__*/React.createElement("p", null, "We acknowledge with deep gratitude that our triathlon takes place on the ancestral, unceded territory of the ", /*#__PURE__*/React.createElement("em", null, "Syilx Okanagan Nation"), ". We are humbled to swim, bike and run on lands cared for since time immemorial, and we honour the Syilx people's enduring connection to the water, land and community.")));
}
function AboutSection() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kicker"
  }, "About the race"), /*#__PURE__*/React.createElement("h2", null, "Born in the ", /*#__PURE__*/React.createElement("em", null, "Okanagan")), /*#__PURE__*/React.createElement("p", null, "Penticton and the Okanagan Valley have long been the epicentre of endurance sport in Canada \u2014 warm lakes, punishing terrain and breathtaking scenery.")), /*#__PURE__*/React.createElement("div", {
    className: "split"
  }, /*#__PURE__*/React.createElement("div", {
    className: "split__media"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photo-lake-sunset.webp",
    alt: "Sunset over Skaha Lake"
  })), /*#__PURE__*/React.createElement("div", {
    className: "prose"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kicker"
  }, "Race founder \u2014 Richie Sheldon"), /*#__PURE__*/React.createElement("p", null, "Richie first met the brutality of extreme triathlon in the wilds of Patagonia with Patagonman. The grassroots format \u2014 sharing the race with friends and family crewing every leg \u2014 adds a whole new dimension."), /*#__PURE__*/React.createElement("p", null, "After years in the Okanagan and the loss of a few local endurance races, it was time to bring an epic challenge back to British Columbia. We're blessed with the perfect, pristine location to show off the beauty of Western Canada.")))), /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide",
    style: {
      marginTop: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "split"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prose"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kicker"
  }, "What is the Ogopogo?"), /*#__PURE__*/React.createElement("p", null, "Known in Syilx Okanagan teachings as ", /*#__PURE__*/React.createElement("em", null, "n'ha-a-itk"), ", the Ogopogo is a sacred water spirit that lives in Lake Okanagan \u2014 not a \"monster\", but a powerful protector connected to the natural balance of the valley."), /*#__PURE__*/React.createElement("p", null, "The being represents respect for the water and a reminder of our responsibility to live in harmony with the land. Its stories have been shared by the Syilx people for generations.")), /*#__PURE__*/React.createElement("div", {
    className: "split__media"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photo-ogopogo-carving.webp",
    alt: "Ogopogo carving"
  })))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
function App() {
  const [view, setView] = useState('home');
  function go(v) {
    setView(v);
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    });
  }

  // refresh Lucide glyphs whenever the view changes
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  }, [view]);
  return /*#__PURE__*/React.createElement("div", {
    className: "site"
  }, /*#__PURE__*/React.createElement(Header, {
    view: view,
    go: go
  }), view === 'home' && /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    go: go
  }), /*#__PURE__*/React.createElement(StatStrip, null), /*#__PURE__*/React.createElement(RacesSection, {
    go: go
  }), /*#__PURE__*/React.createElement(CoursePanel, null), /*#__PURE__*/React.createElement(LandBand, null), /*#__PURE__*/React.createElement(RegisterSection, null)), view === 'races' && /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(RacesSection, {
    go: go
  }), /*#__PURE__*/React.createElement(CoursePanel, null)), view === 'about' && /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(LandBand, null), /*#__PURE__*/React.createElement(AboutSection, null)), view === 'register' && /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(RegisterSection, null)), /*#__PURE__*/React.createElement(Footer, {
    go: go
  }));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CoursePanel.jsx
try { (() => {
const COURSE = {
  swim: {
    color: 'var(--swim)',
    title: 'The Swim',
    sub: '3.8km · 2 loops · dark start',
    stats: [['3.8', 'KM', 'Distance'], ['2', '', 'Loops'], ['5:00', 'AM', 'Gun time']],
    desc: 'A two-loop swim starting at 5am, in the dark, from Skaha Beach. The buoys are lit and a lit kayak leads the swim to help with sighting. An Aussie exit marks the end of the first loop before athletes head back out, then climb the beach into T1. Every athlete carries a lit swim buoy with their GPS tracker inside.'
  },
  bike: {
    color: 'var(--bike)',
    title: 'The Bike',
    sub: '183.4km · 3,100m climbing',
    stats: [['183', 'KM', 'Distance'], ['3100', 'M', 'Climbing'], ['13.1', '%', 'Max grade']],
    desc: "Down the east side of Skaha Lake, up McLean Creek and into Okanagan Falls before 'The Wall' to See Ya Later Ranch. The course rolls through the valleys, orchards and wineries to Osoyoos, over Richter Pass to Keremeos — then the climbing begins in earnest, finishing with the 10km haul up to Apex (avg 8.5%, max 13.1%)."
  },
  run: {
    color: 'var(--run)',
    title: 'The Run',
    sub: '42.2km · 1,954m climbing',
    stats: [['42.2', 'KM', 'Distance'], ['1954', 'M', 'Climbing'], ['2', '', 'Summits']],
    desc: 'A road descent onto trail to the base of Beaconsfield Mountain — 550m of climbing in 2.7km. A brief down-and-up leads to the Apex Mountain climb, another 550m, and 360° views of the whole region. From there a gradual alpine descent through Nickel Plate Park and around the lake before the final push to the finish.'
  }
};
function CoursePanel() {
  const [leg, setLeg] = useState('bike');
  const legs = ['swim', 'bike', 'run'];
  const c = COURSE[leg];
  return /*#__PURE__*/React.createElement("section", {
    className: "section section--alt"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kicker"
  }, "The Ogopogo Extreme"), /*#__PURE__*/React.createElement("h2", null, "The ", /*#__PURE__*/React.createElement("em", null, "course")), /*#__PURE__*/React.createElement("p", null, "Skaha Beach to the Apex summits. Tap a leg to break down the 268km day.")), /*#__PURE__*/React.createElement("div", {
    className: "course"
  }, /*#__PURE__*/React.createElement("div", {
    className: "course__legs"
  }, legs.map(id => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: 'course__leg' + (leg === id ? ' is-active' : ''),
    onClick: () => setLeg(id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot",
    style: {
      background: COURSE[id].color
    }
  }), COURSE[id].title))), /*#__PURE__*/React.createElement("div", {
    className: "course__body"
  }, /*#__PURE__*/React.createElement(DisciplineTag, {
    discipline: leg,
    label: c.sub
  }), /*#__PURE__*/React.createElement("div", {
    className: "course__stats"
  }, c.stats.map(([v, u, l]) => /*#__PURE__*/React.createElement("div", {
    className: "course__stat",
    key: l
  }, /*#__PURE__*/React.createElement("b", null, v, u ? /*#__PURE__*/React.createElement("em", null, u) : null), /*#__PURE__*/React.createElement("span", null, l)))), /*#__PURE__*/React.createElement("p", {
    className: "course__desc"
  }, c.desc)))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CoursePanel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
function Footer({
  go
}) {
  return /*#__PURE__*/React.createElement("footer", {
    className: "ftr"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ftr__in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ftr__brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-full.png",
    alt: "Ogopogo Extreme Triathlon"
  }), /*#__PURE__*/React.createElement("p", {
    className: "ftr__sub"
  }, "An extreme triathlon on the unceded territory of the Syilx Okanagan Nation. Penticton, British Columbia.")), /*#__PURE__*/React.createElement("div", {
    className: "ftr__cols"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ftr__col"
  }, /*#__PURE__*/React.createElement("h5", null, "Race"), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('races')
  }, "The Races"), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('races')
  }, "The Courses"), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('about')
  }, "Race Rules"), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('register')
  }, "Register")), /*#__PURE__*/React.createElement("div", {
    className: "ftr__col"
  }, /*#__PURE__*/React.createElement("h5", null, "Explore"), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('about')
  }, "About"), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('about')
  }, "Travel"), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('about')
  }, "FAQs"), /*#__PURE__*/React.createElement("a", {
    href: "mailto:ogopogoextremetri@gmail.com"
  }, "Contact")))), /*#__PURE__*/React.createElement("div", {
    className: "ftr__base"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2027 The Ogopogo Extreme Triathlon \xB7 n'ha-a-itk"), /*#__PURE__*/React.createElement("div", {
    className: "ftr__social"
  }, /*#__PURE__*/React.createElement("a", {
    "aria-label": "Instagram"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "instagram"
  })), /*#__PURE__*/React.createElement("a", {
    "aria-label": "Facebook"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "facebook"
  })), /*#__PURE__*/React.createElement("a", {
    "aria-label": "Email"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "mail"
  }))))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
function Header({
  view,
  go
}) {
  const nav = [['home', 'Home'], ['races', 'The Races'], ['about', 'About'], ['register', 'Register']];
  return /*#__PURE__*/React.createElement("header", {
    className: "hdr"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide hdr__in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hdr__brand",
    onClick: () => go('home')
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.png",
    alt: "Ogopogo serpent mark"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hdr__word"
  }, "Ogopogo", /*#__PURE__*/React.createElement("em", null, "Extreme"))), /*#__PURE__*/React.createElement("nav", {
    className: "hdr__nav"
  }, nav.map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: view === id ? 'is-active' : '',
    onClick: () => go(id)
  }, label))), /*#__PURE__*/React.createElement("div", {
    className: "hdr__cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "sm",
    onClick: () => go('register')
  }, "Register interest"))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
function Hero({
  go
}) {
  // gun time: July 10 2027, 05:00 PDT
  const gun = '2027-07-10T05:00:00-07:00';
  return /*#__PURE__*/React.createElement("section", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__bg"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photo-valley-hero.webp",
    alt: "The Okanagan valley above Skaha Lake"
  })), /*#__PURE__*/React.createElement("div", {
    className: "hero__in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Penticton \xB7 BC \xB7 Canada \u2014 July 10, 2027"), /*#__PURE__*/React.createElement("h1", null, "Face the", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("em", null, "Legend.")), /*#__PURE__*/React.createElement("p", {
    className: "hero__sub"
  }, "One valley. Three races. 19 hours to conquer a 3.8km dark-water swim, 182km through wine country and a 42km trail run over the mountains."), /*#__PURE__*/React.createElement("div", {
    className: "hero__actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    onClick: () => go('register')
  }, "Register your interest"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "map"
    }),
    onClick: () => go('races')
  }, "Explore the courses")), /*#__PURE__*/React.createElement("div", {
    className: "hero__count"
  }, /*#__PURE__*/React.createElement("span", null, "Gun time \u2014 Skaha Beach"), /*#__PURE__*/React.createElement(Countdown, {
    target: gun
  })))));
}
function StatStrip() {
  const stats = [['3', '', 'Races'], ['183', 'KM', 'Bike leg'], ['3100', 'M', 'Climbing'], ['19', 'HR', 'Cut-off']];
  return /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "statstrip"
  }, stats.map(([v, u, l]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("b", null, v, u ? /*#__PURE__*/React.createElement("em", null, u) : null), /*#__PURE__*/React.createElement("span", null, l)))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/RacesSection.jsx
try { (() => {
const RACES = [{
  id: 'extreme',
  name: 'Ogopogo Extreme',
  image: '../../assets/photo-bike.webp',
  badge: 'Main event',
  accent: true,
  blurb: 'The main event. A 5am dark-water swim, 182km through orchards and wineries up to Apex, then 42km of alpine trail.',
  disciplines: [{
    discipline: 'swim',
    value: '3.8km'
  }, {
    discipline: 'bike',
    value: '183km'
  }, {
    discipline: 'run',
    value: '42.2km'
  }],
  stats: [{
    value: '5054',
    unit: 'M',
    label: 'Total vert'
  }, {
    value: '19',
    unit: 'HR',
    label: 'Cut-off'
  }],
  price: 'C$500',
  priceWas: 'C$600'
}, {
  id: '3500',
  name: 'Ogopogo 3500',
  image: '../../assets/photo-trail-run.webp',
  badge: 'Half distance',
  accent: false,
  blurb: 'Half the distance, double the punch. 3,500m of climbing packed into 83km of bike and a brutal 25km mountain run.',
  disciplines: [{
    discipline: 'swim',
    value: '1.9km'
  }, {
    discipline: 'bike',
    value: '83km'
  }, {
    discipline: 'run',
    value: '25.2km'
  }],
  stats: [{
    value: '3500',
    unit: 'M',
    label: 'Total vert'
  }, {
    value: '12',
    unit: 'HR',
    label: 'Cut-off'
  }],
  price: 'C$450',
  priceWas: 'C$500'
}, {
  id: 'relay',
  name: 'Ogopogo Relay',
  image: '../../assets/photo-trees.webp',
  badge: 'Teams of 2–3',
  accent: false,
  blurb: 'Share the epic Extreme course — and a little suffering — with your friends and family. Split the legs, split the pain.',
  disciplines: [{
    discipline: 'swim',
    value: '3.8km'
  }, {
    discipline: 'bike',
    value: '183km'
  }, {
    discipline: 'run',
    value: '42.2km'
  }],
  stats: [{
    value: '5054',
    unit: 'M',
    label: 'Total vert'
  }, {
    value: '2–3',
    unit: '',
    label: 'Per team'
  }],
  price: 'C$650',
  priceWas: 'C$750'
}];
function RacesSection({
  go
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section",
    id: "races"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kicker"
  }, "Choose your distance"), /*#__PURE__*/React.createElement("h2", null, "Three races,", /*#__PURE__*/React.createElement("br", null), "one ", /*#__PURE__*/React.createElement("em", null, "legend")), /*#__PURE__*/React.createElement("p", null, "Every distance starts in the dark on Skaha Beach and finishes in the mountains above Penticton. Pick your fight. Registration opens September 1st.")), /*#__PURE__*/React.createElement("div", {
    className: "races-grid"
  }, RACES.map(r => /*#__PURE__*/React.createElement(RaceCard, {
    key: r.id,
    name: r.name,
    image: r.image,
    imageAlt: r.name,
    badge: r.badge,
    badgeVariant: r.accent ? 'accent' : 'outline',
    accent: r.accent,
    blurb: r.blurb,
    disciplines: r.disciplines,
    stats: r.stats,
    price: r.price,
    priceWas: r.priceWas,
    priceLabel: "Entry from",
    ctaLabel: "Register interest",
    ctaProps: {
      onClick: () => go('register')
    }
  })))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/RacesSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/RegisterSection.jsx
try { (() => {
function RegisterSection() {
  const [pick, setPick] = useState('extreme');
  const [done, setDone] = useState(false);
  const [first, setFirst] = useState('');
  function submit(e) {
    e.preventDefault();
    setDone(true);
  }
  return /*#__PURE__*/React.createElement("section", {
    className: "section",
    id: "register"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap--wide"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kicker"
  }, "Be first on the start line"), /*#__PURE__*/React.createElement("h2", null, "Register your ", /*#__PURE__*/React.createElement("em", null, "interest")), /*#__PURE__*/React.createElement("p", null, "Entries open September 1st. Drop your details and we'll be the first to tell you when registration goes live \u2014 plus course news and travel tips.")), /*#__PURE__*/React.createElement("div", {
    className: "register"
  }, /*#__PURE__*/React.createElement("div", {
    className: "register__media"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photo-swim-beach.webp",
    alt: "Dawn swim start at Skaha Beach"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ovl"
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "accent"
  }, "Entries open Sep 1"), /*#__PURE__*/React.createElement("h3", null, "The day", /*#__PURE__*/React.createElement("br", null), "starts at 5am"))), done ? /*#__PURE__*/React.createElement("div", {
    className: "register__form"
  }, /*#__PURE__*/React.createElement("div", {
    className: "register__done"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ico"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check"
  })), /*#__PURE__*/React.createElement("h3", null, "You're on the list", first ? ', ' + first : ''), /*#__PURE__*/React.createElement("p", null, "Watch your inbox \u2014 we'll send the start gun the moment entries open for the", ' ', RACES.find(r => r.id === pick)?.name || 'Ogopogo Extreme', "."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => setDone(false)
  }, "Register someone else")))) : /*#__PURE__*/React.createElement("form", {
    className: "register__form",
    onSubmit: submit
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid2"
  }, /*#__PURE__*/React.createElement(Input, {
    label: "First name",
    placeholder: "Richie",
    required: true,
    value: first,
    onChange: e => setFirst(e.target.value)
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Last name",
    placeholder: "Sheldon",
    required: true
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Email address",
    type: "email",
    placeholder: "you@email.com",
    required: true
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "field-label"
  }, "Which race?"), /*#__PURE__*/React.createElement("div", {
    className: "race-pick"
  }, RACES.map(r => /*#__PURE__*/React.createElement("label", {
    key: r.id,
    className: 'race-opt' + (pick === r.id ? ' is-on' : '')
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: "race",
    style: {
      display: 'none'
    },
    checked: pick === r.id,
    onChange: () => setPick(r.id)
  }), /*#__PURE__*/React.createElement("span", {
    className: "r"
  }), /*#__PURE__*/React.createElement("b", null, r.name), /*#__PURE__*/React.createElement("span", null, r.disciplines.map(d => d.value).join(' · ')))))), /*#__PURE__*/React.createElement(Input, {
    label: "Anything we should know?",
    multiline: true,
    placeholder: "Crew, accessibility, questions\u2026"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    fullWidth: true,
    type: "submit"
  }, "Notify me when entries open")))));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/RegisterSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/boot.js
try { (() => {
/* Ogopogo Extreme — UI kit boot loader.
   Resolves DS components from the compiled bundle when present
   (Design System tab), else transforms the component sources at runtime
   (standalone preview). Then concatenates the app source files and mounts. */
(async function () {
  function emit(msg) {
    var r = document.getElementById('root');
    if (r) r.innerHTML = '<pre style="color:#F88981;font-family:monospace;padding:24px">' + msg + '</pre>';
  }
  async function loadDS() {
    var NS = window.OgopogoExtremeDesignSystem_e17ba4;
    if (NS && NS.Button) {
      window.OGO = NS;
      return;
    }
    var files = ['core/Button.jsx', 'core/Badge.jsx', 'core/Card.jsx', 'core/Input.jsx', 'race/StatBlock.jsx', 'race/DisciplineTag.jsx', 'race/Countdown.jsx', 'race/RaceCard.jsx'];
    var src = '';
    for (var i = 0; i < files.length; i++) {
      var r = await fetch('../../components/' + files[i]);
      if (!r.ok) continue;
      var t = await r.text();
      t = t.replace(/^\s*import[^\n]*\n/gm, '').replace(/export\s+function/g, 'function').replace(/injectCSS/g, 'injectCSS_' + i);
      src += '\n' + t;
    }
    var names = ['Button', 'Badge', 'Card', 'Input', 'StatBlock', 'DisciplineTag', 'Countdown', 'RaceCard'];
    src += '\nwindow.OGO={' + names.join(',') + '};';
    var code = Babel.transform(src, {
      presets: ['react']
    }).code;
    new Function('React', 'ReactDOM', code)(window.React, window.ReactDOM);
  }
  var APP_FILES = ['Header.jsx', 'Hero.jsx', 'RacesSection.jsx', 'CoursePanel.jsx', 'AboutSection.jsx', 'RegisterSection.jsx', 'Footer.jsx', 'App.jsx'];
  try {
    await loadDS();
    var appSrc = 'const {Button,Badge,Card,Input,StatBlock,DisciplineTag,Countdown,RaceCard} = window.OGO;\n';
    appSrc += 'const {useState,useEffect,useRef} = React;\n';
    for (var i = 0; i < APP_FILES.length; i++) {
      var r = await fetch(APP_FILES[i] + '?v=' + Date.now());
      if (!r.ok) {
        emit('Failed to load ' + APP_FILES[i]);
        return;
      }
      var t = await r.text();
      t = t.replace(/^\s*import[^\n]*\n/gm, '').replace(/export\s+(default\s+)?/g, '');
      appSrc += '\n/* ' + APP_FILES[i] + ' */\n' + t;
    }
    appSrc += '\nReactDOM.createRoot(document.getElementById("root")).render(<App/>);';
    var out = Babel.transform(appSrc, {
      presets: ['react']
    }).code;
    new Function('React', 'ReactDOM', out)(window.React, window.ReactDOM);
    if (window.lucide) window.lucide.createIcons();
  } catch (e) {
    emit('Boot error: ' + (e && e.message ? e.message : e));
    console.error(e);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/boot.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Countdown = __ds_scope.Countdown;

__ds_ns.DisciplineTag = __ds_scope.DisciplineTag;

__ds_ns.RaceCard = __ds_scope.RaceCard;

__ds_ns.StatBlock = __ds_scope.StatBlock;

})();
