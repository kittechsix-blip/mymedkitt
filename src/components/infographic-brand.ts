// The Visual page (infographic iframe, same origin) in the app's own colours.
// Each infographic is a separate document; we append one <style> to it. Only chrome is touched: mode tabs,
// shape pill, plain-blue accents. Red/green/amber clinical classes and the blue "mech" category colour stay as drawn.
// (A <style> element is allowed by the infographics' CSP; an external <link> would not be.)

export const FRAME_STYLE_ID = 'mk-brand-frame';

export const FRAME_CSS = `
:root { --accent: #8A3324; }
:root[data-theme=light] { --accent: #8A3324; --bg: #FAF4EB; }
@media (prefers-color-scheme: light) { :root:not([data-theme=dark]) { --bg: #FAF4EB; } }
:root[data-theme=dark] { --accent: #E8B4A4; }
@media (prefers-color-scheme: dark) { :root:not([data-theme=light]) { --accent: #E8B4A4; } }
input[type=range] { accent-color: var(--accent); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.ig-ctl-row input[type=number]:focus, .ig-select-ctl select:focus { outline: 2px solid var(--accent); outline-offset: 1px; border-color: var(--accent); }
/* light only: the shape pill becomes a small cream plate, the header rule warms up (dark keeps the figure's own) */
:root[data-theme=light] .ig-shape-badge { text-transform: capitalize; letter-spacing: .02em; font-weight: 600; color: #8A3324; background: #FFF8EE; border: 1px solid #E7D6C4; box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 1px 2px rgba(36,16,4,.12); }
:root[data-theme=light] .ig-header { border-bottom-color: #E7D6C4; }
@media (prefers-color-scheme: light) {
  :root:not([data-theme=dark]) .ig-shape-badge { text-transform: capitalize; letter-spacing: .02em; font-weight: 600; color: #8A3324; background: #FFF8EE; border: 1px solid #E7D6C4; box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 1px 2px rgba(36,16,4,.12); }
  :root:not([data-theme=dark]) .ig-header { border-bottom-color: #E7D6C4; }
}
/* mode tabs: the Cards | Outline key switch (recessed umber trough, selected key raised and lit) */
.ig-modebar {
  top: 8px; gap: 3px; padding: 3px; margin: 10px 0 18px; border-radius: 10px; background: #6E271A;
  background: linear-gradient(to bottom, #7A2C1E, #6E271A);
  box-shadow: 0 0 0 8px var(--bg), inset 0 2px 4px rgba(30,8,3,.6), 0 1px 0 rgba(255,233,210,.3);
}
.ig-modebar button { min-height: 52px; border: 0; border-radius: 7px; background: transparent; color: #FFE9D2; box-shadow: none; -webkit-tap-highlight-color: transparent; }
.ig-modebar button span { font-weight: 700; font-size: 15px; }
.ig-modebar button small { color: rgba(255,233,210,.75); }
.ig-modebar button:not([aria-selected=true]):active { background: rgba(255,233,210,.16); }
.ig-modebar button[aria-selected=true] {
  color: #8A3324; background: linear-gradient(#FFFFFF, #F6EDE4); border: 0;
  box-shadow: inset 0 1px 0 #FFFFFF, 0 1px 0 rgba(30,8,3,.3), 0 3px 5px -2px rgba(30,8,3,.55);
}
.ig-modebar button[aria-selected=true] small { color: #8A3324; }
.ig-modebar button:focus-visible { outline: 2px solid #FFE9D2; outline-offset: -3px; }
.ig-modebar button[aria-selected=true]:focus-visible { outline-color: #8A3324; }
`;

/**
 * Brand one infographic document.
 * Returns false when the document is not ready yet (no head, or no .ig-root): try again later.
 * Returns true when done, or when there is nothing to do (older layout without .ig-modebar).
 * Idempotent: the style is appended once.
 */
export function brandInfographicDoc(doc: Document | null | undefined): boolean {
  if (!doc || !doc.head || !doc.querySelector('.ig-root')) return false;
  if (!doc.querySelector('.ig-modebar')) return true;
  if (doc.getElementById(FRAME_STYLE_ID)) return true;
  const st = doc.createElement('style');
  st.id = FRAME_STYLE_ID;
  st.textContent = FRAME_CSS;
  doc.head.appendChild(st);
  return true;
}
