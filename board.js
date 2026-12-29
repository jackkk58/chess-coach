// Draws the board and turns taps, drags and keys into moves.
import { Chess } from './chess.js';
import { NAME } from './coach.js';
const $ = i => document.getElementById(i), B = $('board');
let v = { fen: new Chess().fen(), side: 'w' }, sel = null, drag = null, was = '';
const sqs = () => { const o = []; for (let r = 8; r; r--) for (const f of 'abcdefgh') o.push(f + r); return v.side === 'w' ? o : o.reverse(); };
B.innerHTML = '<button class="sq" type="button"></button>'.repeat(64);

export function show(o) { v = { ...o }; sel = null; $('promo').hidden = true; draw(); }
function draw() {
  const c = new Chess(v.fen), list = sqs(), to = sel ? c.moves({ square: sel, verbose: true }) : [];
  list.forEach((s, i) => {
    const e = B.children[i], p = c.get(s), t = to.find(m => m.to === s);
    e.dataset.s = s;
    e.className = 'sq' + ((s.charCodeAt(0) + +s[1]) % 2 ? '' : ' d') + (v.last?.includes(s) ? ' lm' : '') + (s === sel ? ' sel' : '') + (v.look === s ? ' look' : '')
      + (t ? ' to' + (t.captured ? ' cap' : '') : '') + (p?.type === 'k' && p.color === c.turn() && c.isCheck() ? ' chk' : '');
    e.setAttribute('aria-label', s + (p ? `, ${p.color === 'w' ? 'white' : 'black'} ${NAME[p.type]}` : '') + (t ? ', can move here' : ''));
    e.innerHTML = (p ? `<div class="pc ${p.color}${p.type}"></div>` : '') + (i > 55 ? `<i class="f">${s[0]}</i>` : '') + (i % 8 ? '' : `<i class="r">${s[1]}</i>`);
  });
  if (v.last && was !== v.fen && !v.still && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const a = list.indexOf(v.last[0]), b = list.indexOf(v.last[1]);
    B.children[b].firstChild?.animate?.([{ transform: `translate(${(a % 8 - b % 8) * 106}%,${((a >> 3) - (b >> 3)) * 106}%)`, zIndex: 9 }, { transform: 'none', zIndex: 9 }], { duration: 170, easing: 'ease-out' });
  }
  was = v.fen;
  const at = s => { const i = list.indexOf(s); return [i % 8 + .5, (i >> 3) + .5]; };
  $('arrows').innerHTML = (v.arrows || []).map(([u, col]) => {
    const [x, y] = at(u.slice(0, 2)), [X, Y] = at(u.slice(2, 4)), d = Math.hypot(X - x, Y - y), h = [(X - x) / d, (Y - y) / d], bx = X - h[0] * .38, by = Y - h[1] * .38;
    return `<g fill="${col}" stroke="${col}" opacity=".85"><line x1="${x}" y1="${y}" x2="${bx}" y2="${by}" stroke-width=".16"/><path stroke="none" d="M${X} ${Y}L${bx - h[1] * .24} ${by + h[0] * .24}L${bx + h[1] * .24} ${by - h[0] * .24}Z"/></g>`;
  }).join('');
  draw3();
}
/* The 3D view: the same position on a board you can turn. The flat board stays underneath for keyboards and screen readers. */
let d3 = null, on3 = false;
function draw3() {
  if (!on3 || !d3) return;
  const c = new Chess(v.fen), all = c.board().flat().filter(Boolean), f = document.activeElement;
  d3.draw({ side: v.side, last: v.last, look: v.look, arrows: v.arrows, sel, pieces: all.map(p => [p.square, p.color + p.type]), to: sel ? c.moves({ square: sel, verbose: true }) : [],
    check: c.isCheck() && all.find(p => p.type === 'k' && p.color === c.turn())?.square, focus: B.contains(f) && f.matches(':focus-visible') && f.dataset.s });
}
const target = s => !!sel && !!s && new Chess(v.fen).moves({ square: sel, verbose: true }).some(m => m.to === s);
const pick = { mine: s => !!s && mine(s), target, tap: s => s ? tap(s) : pick.select(null), go, select: s => { sel = s; draw(); }, first: (a, b) => target(a) ? a : target(b) ? b : a || b };
export async function set3d(want) {
  if (want && !d3) d3 = (await import('./board3d.js')).create($('boardwrap'), { pick, turned: x => { $('home3').hidden = !x; } });
  on3 = want; $('boardwrap').classList.toggle('in3d', want); $('home3').hidden = true; draw(); if (want) d3.home();
}
$('home3').onclick = () => d3.home();
for (const t of ['focusin', 'focusout']) B.addEventListener(t, () => setTimeout(draw3));
const mine = s => { const p = v.move && new Chess(v.fen).get(s); return p && p.color === new Chess(v.fen).turn(); };
function go(from, to, dragged) {
  const ms = new Chess(v.fen).moves({ square: from, verbose: true }).filter(m => m.to === to);
  if (!ms.length) return false;
  v.still = dragged; const done = p => v.move(from + to + (p || ''), dragged);
  if (!ms[0].promotion) { done(); return true; }
  const P = $('promo'); P.hidden = false;
  P.innerHTML = [...'qrbn'].map(t => `<button type="button" data-p="${t}" aria-label="Promote to ${NAME[t]}"><div class="pc ${ms[0].color}${t}"></div></button>`).join('');
  P.onclick = e => { const b = e.target.closest('button'); P.hidden = true; sel = null; if (b) done(b.dataset.p); else draw(); };
  P.firstChild.focus(); return true;
}
function tap(s) { if (!v.move) return; if (sel && sel !== s && go(sel, s)) return; sel = mine(s) && sel !== s ? s : null; draw(); }
const under = e => document.elementsFromPoint(e.clientX, e.clientY).find(x => x.classList.contains('sq'))?.dataset.s;
B.addEventListener('pointerdown', e => {
  const s = under(e); if (!s || !v.move || e.button) return;
  if (sel && sel !== s && go(sel, s)) return;
  if (!mine(s)) { sel = null; draw(); return; }
  drag = { s, x: e.clientX, y: e.clientY, again: sel === s }; sel = s; draw(); drag.el = B.querySelector(`[data-s=${s}] .pc`);
});
addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 6) drag.on = true; if (drag.on) { drag.el.classList.add('drag'); drag.el.style.transform = `translate(${dx}px,${dy}px)`; } });
addEventListener('pointerup', e => {
  if (!drag) return; const d = drag, s = under(e); drag = null;
  if (d.on) { if (!s || s === d.s || !go(d.s, s, true)) draw(); } else if (d.again) { sel = null; draw(); }
});
addEventListener('pointercancel', () => { if (drag) { drag = null; draw(); } });
B.addEventListener('click', e => { if (e.detail === 0) tap(e.target.closest('.sq').dataset.s); });
B.addEventListener('keydown', e => {
  const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key]; if (!d) return;
  e.preventDefault(); e.stopPropagation(); B.children[[...B.children].indexOf(document.activeElement) + d]?.focus();
});
