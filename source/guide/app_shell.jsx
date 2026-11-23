// Guía para organizadores de reuniones · Ixtapa-Zihuatanejo · MVP prototype (React)
// DRAFT for OCV review. Two design options, Spanish and English.
// Built from the design canvas; every figure marked "Por confirmar" / "To confirm" is not yet verified.
import React from 'react';
import { createRoot } from 'react-dom/client';

// Turns a CSS declaration string into a React style object.
const __cssCache = {};
function css(str) {
  if (!str) return undefined;
  if (__cssCache[str]) return __cssCache[str];
  const out = {};
  let depth = 0;
  let cur = '';
  const add = (decl) => {
    const i = decl.indexOf(':');
    if (i < 0) return;
    const k = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!k) return;
    const key = k.startsWith('--') ? k : k.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
    out[key] = val;
  };
  for (const ch of str) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { add(cur); cur = ''; } else cur += ch;
  }
  add(cur);
  __cssCache[str] = out;
  return out;
}

/*IMG*/

/*COPY*/

/*OPTION1*/

/*OPTION2*/

const SWITCH = [
  { id: 1, short: 'Opción 1', long: ' · Selva y mar' },
  { id: 2, short: 'Opción 2', long: ' · Postal tropical' }
];
const SWITCH_CSS = '.ixz-switch{position:fixed;left:12px;bottom:12px;z-index:50;display:flex;gap:4px;background:#fff;border-radius:999px;padding:4px;box-shadow:0 6px 20px rgba(0,0,0,.25);font-family:system-ui,sans-serif}' +
  '.ixz-switch button{border:0;border-radius:999px;padding:10px 16px;min-height:44px;cursor:pointer;font-weight:600;font-family:inherit;font-size:14px;background:transparent;color:#0A3D5C}' +
  '.ixz-switch button[aria-pressed="true"]{background:#0A3D5C;color:#fff}' +
  '@media (max-width:600px){.ixz-switch .long{display:none}.ixz-switch button{padding:8px 12px;font-size:13px}}';

function App() {
  const [opt, setOpt] = React.useState(() => (window.location.hash === '#opcion2' ? 2 : 1));
  const pick = (id) => {
    setOpt(id);
    try { history.replaceState(null, '', id === 2 ? '#opcion2' : '#opcion1'); } catch (e) { /* ignore */ }
    window.scrollTo(0, 0);
  };
  return (
    <React.Fragment>
      {opt === 1 ? <OptionSelvaYMar /> : <OptionPostalTropical />}
      <style>{SWITCH_CSS}</style>
      <div className="ixz-switch" role="group" aria-label="Opción de diseño / Design option">
        {SWITCH.map((s) => (
          <button key={s.id} type="button" aria-pressed={opt === s.id ? 'true' : 'false'} onClick={() => pick(s.id)}>
            {s.short}<span className="long">{s.long}</span>
          </button>
        ))}
      </div>
    </React.Fragment>
  );
}

createRoot(document.getElementById('root')).render(<App />);
