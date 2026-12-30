import { Chess } from './chess.js';
import { load, think, analyse, score, win } from './engine.js';
import * as voice from './voice.js';
import { explain, judge, accuracy, mv, sanLine, NAME } from './coach.js';
import { items, put, connect, synced } from './store.js';
import * as op from './openings.js';
import { PUZZLES } from './puzzles.js';
import { show, set3d } from './board.js';
const $ = i => document.getElementById(i), BLUE = '#3ddc68', DARK = '#ff6b6b', START = new Chess().fen();
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// t: how loosely it picks among its candidate moves, in centipawns. elo: Stockfish's own strength limit.
const LEVELS = [['Beginner', { t: 170 }], ['Casual', { t: 65 }], ['Club player', { elo: 1400 }], ['Strong club player', { elo: 1900 }], ['Expert', { elo: 2400 }], ['Full strength', {}]];
$('level').innerHTML = $('wlevel').innerHTML = $('blevel').innerHTML = LEVELS.map(([n], i) => `<option value="${i}">${n}</option>`).join('');

// The opening list follows two choices: your colour, and whether the opening is yours or the AI's.
const opening = id => op.openings.find(o => o.id === id), flipSide = c => c === 'w' ? 'b' : 'w';
const numbered = (sans, n) => sans.slice(0, n).map((x, i) => (i % 2 ? '' : (i >> 1) + 1 + '. ') + x).join(' ');
function openList() {
  const c = $('colour').value, ai = $('who').value === 'ai', was = $('opening').value, want = c === 'r' ? null : ai ? flipSide(c) : c;
  $('opening').innerHTML = `<option value="">${ai ? 'Any opening (let the AI decide)' : 'Any opening'}</option>` + ['w', 'b'].filter(x => !want || x === want).map(x => {
    const list = op.openings.filter(o => o.side === x).map(o => `<option value="${o.id}">${o.name}</option>`).join(''); return want ? list : `<optgroup label="Played by ${x === 'w' ? 'White' : 'Black'}">${list}</optgroup>`; }).join('');
  $('opening').value = was; if ($('opening').selectedIndex < 0) $('opening').value = ''; openNote();
}
for (const c of ['w', 'b']) $(c + 'open').innerHTML = '<option value="">Any opening</option>' + op.openings.filter(o => o.side === c).map(o => `<option value="${o.id}">${o.name}</option>`).join('');
function modeNote() {
  const mode = $('mode').value, a = opening($('wopen').value), b = opening($('bopen').value);
  $('fme').hidden = $('pauseL').hidden = mode !== 'me'; $('fwatch').hidden = mode !== 'watch'; $('ftwo').hidden = mode !== 'two'; $('startb').textContent = mode === 'watch' ? 'Watch the game' : mode === 'two' ? 'Start 1 vs 1' : 'Start new game';
  // Where the two openings call for different moves, say so.
  const n = a && b ? Math.min(a.intro, b.intro) : 0, i = a && b ? a.main.slice(0, n).findIndex((x, k) => x !== b.main[k]) : -1, usual = o => `${o.name}: ${numbered(o.main, o.intro)}.`;
  $('pairT').textContent = [a, b].filter(Boolean).map(usual).join(' ') + (i < 0 ? '' : i ? ` They part ways after ${numbered(a.main, i)}, so each AI will get as close to its own as it can.` : ' They start with different first moves, so each AI will get as close to its own as it can.');
}
function openNote() {
  modeNote();
  const o = opening($('opening').value), ai = $('who').value === 'ai'; $('openL').textContent = ai ? 'The AI’s opening' : 'Your opening';
  $('openT').textContent = !o ? '' : `Usual moves: ${numbered(o.main, o.intro)}.` + ($('colour').value === 'r' ? ` You’ll have ${(ai ? flipSide(o.side) : o.side) === 'w' ? 'White' : 'Black'}.` : '');
  document.querySelectorAll('.seg[data-for] button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === $(b.parentNode.dataset.for).value));
}

let g = { start: START, you: 'w', level: 0, moves: [], imported: false }, at = 0, tab = 'home', gen = 0, side = 'w', ready = false, hintStep = 0, paused = false, puz = null, sample = null, msg = null, asking = null, stalled = false, setup = null, fresh = true; // fresh: the game has not been picked up since the page loaded

/* ---------- game ---------- */
const fenAt = n => n ? g.moves[n - 1].after : g.start;
const turn = f => f.split(' ')[1];
const over = f => {
  if (g.end && f === fenAt(g.moves.length)) return g.end === 'draw' ? 'draw' : 'won'; // 1 vs 1: resigned or agreed
  const c = new Chess(f);
  if (c.isCheckmate()) return turn(f) === g.you ? 'lost' : 'won';
  const key = x => x.split(' ').slice(0, 4).join(' '), same = [g.start, ...g.moves.map(m => m.after)].filter(x => key(x) === key(f)).length;
  return c.isGameOver() || same > 2 ? 'draw' : null;
};
function add(uci) {
  const c = new Chess(fenAt(g.moves.length)), m = c.move(mv(uci));
  g.moves.push({ u: uci, san: m.san, before: m.before, after: m.after, by: m.color }); at = g.moves.length; hintStep = 0;
}
function save() { try { localStorage.setItem('chess-coach-game', JSON.stringify({ g, at })); } catch {} }
const say = (t, x = '', btns = [], tone = '') => { why = null; msg = { t, x, btns, tone }; coach(); if (!/^(Checking|Good$|Reviewing|Looking again|Setting up|One moment|Your opponent is thinking)/.test(t)) voice.speak(t + '. ' + x, { still: () => !$('coach').hidden, polite: !!g.watch && tab === 'play' }); }; // tone colours the card: won, lost or draw
// "Explain why" walks through a mistake on the board. o.hide keeps the answer back until it is asked for; o.end is the last row of buttons.
let why = null;
const whyBtn = (m, o) => m?.r?.loss >= 5 && m.r.kind !== 'book' ? [['Explain why', () => explainWhy(m.before, m.u, m.r, o)]] : [];
async function explainWhy(fen, u, r, o = {}) {
  const old = msg, my = gen, t = tab;
  if (!r.pv) { // reviewed before this existed: look at the move again
    say('Looking again', 'One moment.'); render(); const mine = msg; r = ready && await judge(fen, u, 500, () => msg === mine).catch(() => null); if (msg !== mine || my !== gen || t !== tab) return;
    if (!r?.pv) { say(old.t, old.x, old.btns, old.tone); return render(); }
  }
  const all = explain(fen, u, r), steps = o.solve ? all.filter(x => !x.best) : all; if (o.solve) steps.at(-1).x += all.tip;
  const done = () => { say(old.t, old.x, old.btns, old.tone); render(o.arrows?.() || []); };
  const go = i => {
    const x = steps[i], next = steps[i + 1], reveal = o.hide && next?.best, end = !next ? o.end : null, focus = $('cbtns').contains(document.activeElement);
    say(x.t, x.x, [...(reveal ? [...o.end.slice(0, 1), ['Better move', () => go(i + 1)]] : next ? [['Next', () => go(i + 1), true]] : end || []), ...(i ? [['Back', () => go(i - 1)]] : []), ...(end || reveal ? [] : [['Close', done]])]);
    why = { ...x, n: `Step ${i + 1} of ${o.hide && !x.best ? steps.length - 1 : steps.length}` }; coach(); render(); if (focus) $('cbtns').firstChild?.focus({ preventScroll: true });
  };
  go(0); if (phone.matches) scrollTo({ top: 0, behavior: 'smooth' });
}
function coach() {
  $('coach').toggleAttribute('data-why', !!why); document.querySelector('main').classList.toggle('why', !!why); $('cstep').textContent = why?.n || '';
  $('coach').dataset.tone = msg.tone; $('ctitle').textContent = msg.t; $('ctext').textContent = msg.x;
  $('cbtns').replaceChildren(...msg.btns.map(([l, f, main]) => { const b = document.createElement('button'); b.textContent = l; b.onclick = f; if (main) b.className = 'main'; return b; }));
}
const HEAD = { blunder: 'is a blunder', mistake: 'is a mistake', inaccuracy: 'is slightly off', good: 'is a good move', best: 'is the best move', book: 'is a book move' };
const full = (r, san) => [`${san} ${HEAD[r.kind]}`, r.why + (r.loss >= 5 ? `\nBetter was ${r.bestSan}. ${r.idea || ''}` : '')];

// A move from your opening library is not a mistake, even where the engine would choose something else.
function inBook(m) {
  const b = m.r && op.bookMove(m.before, m.san, m.by); if (!b) return;
  m.r = { ...m.r, why: b.note + (m.r.loss >= 5 ? ` Stockfish likes ${m.r.bestSan} more, but this is a known idea in the ${b.names[0]}.` : ''), kind: 'book', loss: Math.min(m.r.loss, 4) };
}
function remember(m) {
  const r = m.r; if (r.loss < 10) return;
  let h = 7; for (const ch of m.before.split(' ').slice(0, 2).join('')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const id = 'm' + h.toString(36), old = items.get(id);
  put({ id, type: 'mistake', fen: m.before, played: m.san, best: r.best, bestSan: r.bestSan, ok: r.ok, tag: r.tag, why: r.why, idea: r.idea || '', box: 0, due: 0, at: Date.now(), n: (old?.n || 0) + 1 });
}
function finish() {
  const res = over(fenAt(g.moves.length)), rs = g.moves.filter(m => m.by === g.you && m.r).map(m => m.r), acc = accuracy(rs);
  if (!g.saved && rs.length) { g.saved = true; put({ id: 'g' + Date.now().toString(36), type: 'game', at: Date.now(), acc, res, level: +g.level, slips: rs.filter(r => r.loss >= 10).length, moves: rs.length }); }
  const slips = g.moves.map((m, i) => [m, i + 1]).filter(([m]) => m.by === g.you && m.r?.loss >= 10).sort((a, b) => b[0].r.loss - a[0].r.loss).slice(0, 3);
  say(res === 'won' ? 'You won' : res === 'lost' ? 'You lost this one' : 'It’s a draw',
    (acc === null ? '' : `Your accuracy was ${acc}%. `) + (slips.length ? 'These were the moves that cost you most. Look at each one, then practise them.' : 'You made no serious mistakes. Try a stronger opponent next.'),
    [...slips.map(([m, i]) => [m.san, () => jump(i)]), ...(slips.length ? [['Practise them', () => { pset = 'mine'; open('practice'); }, true]] : [])], res);
}
async function youMove(uci) {
  const my = ++gen, still = () => my === gen; add(uci); const m = g.moves.at(-1); save();
  say('Checking ' + m.san); render();
  let r = await judge(m.before, uci, 600, still); if (!still()) return;
  if (r) { m.r = r; inBook(m); r = m.r; remember(m); }
  save();
  if (over(m.after)) { setup = null; render(); return finish(); }
  if (r && r.loss >= 10 && $('pause').checked) {
    paused = true;
    say(`${m.san} ${HEAD[r.kind]}`, r.why + '\nCan you find something better?', [['Try again', takeBack, true], ...whyBtn(m, { hide: true, end: [['Try again', takeBack, true], ['Play on', playOn]], arrows: () => r.reply ? [[r.reply, DARK]] : [] }), ['Show me the answer', () => { say(...full(r, m.san), pausedBtns(m)); render([[r.best, BLUE]]); }], ['Play on', playOn]]);
    return render(r.reply ? [[r.reply, DARK]] : []);
  }
  if (r) say(...full(r, m.san), whyBtn(m)); render(); bot();
}
const pausedBtns = m => [['Try again', takeBack, true], ...whyBtn(m, { end: [['Try again', takeBack, true], ['Play on', playOn]], arrows: () => [[m.r.best, BLUE]] }), ['Play on', playOn]];
function playOn() { paused = false; const r = g.moves.at(-1)?.r; at = g.moves.length; if (r) say(...full(r, g.moves.at(-1).san), whyBtn(g.moves.at(-1))); render(); bot(); }
async function pickMove(f, level) {
  const lv = LEVELS[level][1]; if (!lv.t) return (await think(f, { ms: 600, elo: lv.elo })).best;
  const { lines } = await think(f, { n: 12, ms: 250, depth: 8 }), top = Math.max(...lines.map(score));
  const w = lines.map(l => Math.exp(-(top - score(l)) / lv.t)); let x = Math.random() * w.reduce((a, b) => a + b, 0);
  return lines[Math.max(0, w.findIndex(q => (x -= q) <= 0))].pv[0];
}
// The next move of the chosen opening. If you leave its lines, the AI still heads for its usual setup while that is sound.
async function openingMove(f) {
  const who = g.watch, own = who ? who[turn(f)].op : g.open, id = own || (who && who[flipSide(turn(f))].op); // with no opening of its own, an AI goes along with the other one's
  if (!id) return null; const c = new Chess(f), known = op.known_moves(f, id);
  if (known.length) return c.move(known[Math.random() * known.length | 0]).lan;
  if (!own || !(g.ai || who) || g.start !== START || g.moves.length > 15) return null;
  const me = turn(f), done = g.moves.filter(m => m.by === me).map(m => m.san), next = opening(own).main.find((x, i) => (i % 2 ? 'b' : 'w') === me && !done.includes(x));
  const m = next && c.moves({ verbose: true }).find(m => m.san === next); if (!m) return null;
  const { lines } = await think(f, { n: 30, ms: 500, depth: 10 }), l = lines.find(l => l.pv[0] === m.lan);
  return l && score(l) >= Math.max(...lines.map(score)) - 65 ? m.lan : null;
}
/* ---------- AI against AI ---------- */
let watchGen = -1; const watching = () => watchGen === gen, SIDE = { w: 'White', b: 'Black' }; // anything that moves gen on also pauses the game
const whiteWin = w => w >= 88 ? 'White is winning.' : w >= 68 ? 'White is better.' : w >= 57 ? 'White is slightly better.' : w > 43 ? 'The game is about level.' : w > 32 ? 'Black is slightly better.' : w > 12 ? 'Black is better.' : 'Black is winning.';
function watchSay() {
  const m = g.moves[at - 1], end = at === g.moves.length && g.moves.length && over(fenAt(at)), back = at < g.moves.length ? [['Back to the latest move', () => jump(g.moves.length)]] : [];
  if (end) {
    const c = new Chess(m.after), mate = c.isCheckmate();
    return say(mate ? `${SIDE[m.by]} wins` : 'It’s a draw', mate ? `${m.san} is checkmate, after ${Math.ceil(g.moves.length / 2)} moves.` : c.isStalemate() ? `${SIDE[turn(m.after)]} has no legal move and isn’t in check. That is stalemate.` : c.isInsufficientMaterial() ? 'Neither side has enough pieces left to give checkmate.' : c.isDrawByFiftyMoves() ? 'Fifty moves passed without a capture or a pawn move.' : 'The same position came up three times.', [], mate ? 'won' : 'draw');
  }
  if (!m) return say('AI against AI', ['w', 'b'].map(c => `${SIDE[c]} plays ${opening(g.watch[c].op)?.name || 'any opening'}.`).join(' '), back);
  const b = op.bookMove(m.before, m.san, m.by);
  say(`${SIDE[m.by]} played ${m.san}`, [b?.note, m.win === undefined ? '' : whiteWin(m.win)].filter(Boolean).join('\n'), back);
}
function watchGame(w) {
  gen++; paused = false; hintStep = 0; g = { start: START, you: '', level: +$('level').value, moves: [], imported: false, watch: w };
  at = 0; side = 'w'; setup = false; fresh = false; save(); open('play'); scrollTo({ top: 0, behavior: 'smooth' }); greet();
}
async function watch() {
  const my = watchGen = ++gen, still = () => my === gen; at = g.moves.length; watchSay(); render();
  while (still() && !over(fenAt(g.moves.length))) {
    const f = fenAt(g.moves.length), t0 = Date.now(), u = await openingMove(f) || await pickMove(f, g.watch[turn(f)].level); if (!still()) return;
    const c = new Chess(f); c.move(mv(u)); const a = c.isGameOver() ? null : await analyse(c.fen(), 200, still); if (!still()) return;
    while (still() && Date.now() - t0 < +$('speed').value) await new Promise(r => setTimeout(r, 60));
    if (!still()) return;
    add(u); const w = a?.lines[0] ? win(a.lines[0]) : c.isCheckmate() ? 0 : 50; g.moves.at(-1).win = c.turn() === 'w' ? w : 100 - w;
    save(); watchSay(); render();
  }
  if (still()) { gen++; setup = null; watchSay(); render(); }
}
$('run').onclick = () => { if (watching()) { gen++; watchSay(); render(); } else if (over(fenAt(g.moves.length))) watchGame(g.watch); else watch(); };

/* ---------- 1 vs 1: two people sharing this device ---------- */
const nameOf = c => g.two[c] || SIDE[c];
const faceUp = () => { if (g.two.face && !over(fenAt(g.moves.length))) side = turn(fenAt(g.moves.length)); };
function twoGame(two) {
  gen++; paused = false; hintStep = 0; g = { start: START, you: '', level: +$('level').value, moves: [], imported: false, two };
  at = 0; side = 'w'; setup = false; fresh = false; save(); open('play'); scrollTo({ top: 0, behavior: 'smooth' }); twoSay();
}
function twoSay() {
  const n = g.moves.length, live = at === n, m = g.moves[at - 1], f = fenAt(at), back = live ? [] : [['Back to the game', () => jump(n), true]];
  if (live && over(f)) {
    const c = new Chess(f), won = g.end && g.end !== 'draw' ? g.end : c.isCheckmate() ? m.by : null, rs = s => accuracy(g.moves.filter(x => x.by === s && x.r).map(x => x.r));
    const how = g.end === 'draw' ? 'You both agreed to a draw.' : g.end ? `${nameOf(flipSide(won))} resigned.` : won ? `${m.san} is checkmate.` : c.isStalemate() ? `${nameOf(turn(f))} has no legal move and isn’t in check. That is stalemate.` : c.isInsufficientMaterial() ? 'Neither side has enough pieces left to give checkmate.' : c.isDrawByFiftyMoves() ? 'Fifty moves passed without a capture or a pawn move.' : 'The same position came up three times.';
    const acc = g.checked ? ['w', 'b'].filter(s => rs(s) !== null).map(s => `${nameOf(s)} played at ${rs(s)}% accuracy.`).join(' ') + ' Step back through the moves to see what the coach thinks.' : '';
    return say(won ? `${nameOf(won)} wins` : 'It’s a draw', [how, acc].filter(Boolean).join('\n'), [...(n && !g.checked ? [['Check both players’ moves', twoCheck]] : []), ['Rematch, swap colours', () => twoGame({ ...g.two, w: g.two.b, b: g.two.w }), true]], won ? 'won' : 'draw');
  }
  if (m?.r) { const [t, x] = full(m.r, m.san); return say(`${nameOf(m.by)}: ${t}`, x, [...whyBtn(m, { arrows: () => [[m.r.best, BLUE]] }), ...back]); }
  if (!live) return say(m ? `${nameOf(m.by)} played ${m.san}` : 'Start of the game', '', back);
  say(`${nameOf(turn(f))} to move`, new Chess(f).isCheck() ? `${m.san} is check. The king has to be made safe.` : m ? `${nameOf(m.by)} played ${m.san}.` : 'White moves first. Good luck to you both.');
}
function twoMove(uci) {
  const my = ++gen, f = fenAt(g.moves.length); add(uci); save(); if (over(fenAt(at))) setup = null; twoSay(); render();
  if (g.two.face && f && !over(fenAt(at))) setTimeout(() => { if (my === gen && at === g.moves.length) { faceUp(); render(); } }, 450); // let the move land before the board turns
}
async function twoCheck() {
  if (!ready) return say('One moment', 'The chess engine is still loading. Try again shortly.', [['Back', twoSay, true]]);
  const my = ++gen, still = () => my === gen;
  for (const [i, m] of g.moves.entries()) {
    if (m.r) continue; at = i + 1; say('Checking the game', `Move ${i + 1} of ${g.moves.length}`); render();
    const r = await judge(m.before, m.u, 200, still); if (!still()) return; if (r) { m.r = r; inBook(m); m.win = m.by === 'w' ? r.win : 100 - r.win; }
  }
  g.checked = true; at = g.moves.length; save(); twoSay(); render();
}
const sure = (t, x, yes, f) => { at = g.moves.length; say(t, x, [[yes, f, true], ['Keep playing', twoSay]]); render(); };
const stop = end => { gen++; g.end = end; at = g.moves.length; setup = null; save(); twoSay(); render(); };
$('resign').onclick = () => { const c = turn(fenAt(g.moves.length)); sure(`${nameOf(c)}, resign?`, `${nameOf(flipSide(c))} will win the game.`, 'Yes, resign', () => stop(flipSide(c))); };
$('drawb').onclick = () => sure('Call it a draw?', 'Only if you both agree.', 'Yes, it’s a draw', () => stop('draw'));

async function bot() {
  const my = ++gen, f = fenAt(g.moves.length), t0 = Date.now();
  const u = await openingMove(f) || await pickMove(f, g.level);
  await new Promise(r => setTimeout(r, Math.max(0, 500 - (Date.now() - t0))));
  if (my !== gen) return;
  add(u); save(); render();
  if (over(fenAt(at))) { setup = null; render(); return finish(); }
  if (msg.t === 'Your opponent is thinking') say('Your move', 'They played ' + g.moves.at(-1).san + '.');
  if (g.moves.length === 1) { const o = g.ai && opening(g.open); say('Your move', `White opened with ${g.moves[0].san}` + (o ? ` and is aiming for the ${o.name}. The usual moves are ${numbered(o.main, o.intro)}.` : g.open ? `. Now steer for the ${opening(g.open).name}.` : '.')); }
  analyse(fenAt(at), 600, () => my === gen); // think ahead while the player does
}
function takeBack() {
  if (!g.moves.length) return; gen++; paused = false; hintStep = 0;
  if (g.two) { if (g.end) delete g.end; else g.moves.pop(); delete g.checked; g.moves.forEach(m => { delete m.r; delete m.win; }); at = g.moves.length; faceUp(); save(); twoSay(); return render(); }
  do g.moves.pop(); while (g.moves.length && turn(fenAt(g.moves.length)) !== g.you);
  g.saved = false; at = g.moves.length; save(); say('Try again', 'Before you move, look at every check, capture and threat, for both sides.'); render();
  if (turn(fenAt(at)) !== g.you) bot();
}
function theoryBox() {
  const t = g.start === START && op.theory(g.moves.slice(0, at)), T = $('theory'); T.hidden = !t || !t.name; if (T.hidden) return;
  const m = g.moves[t.left], no = m && (t.left >> 1) + 1 + (t.left % 2 ? '…' : '. '), us = t.usual.length > 1 ? `Known moves there are ${t.usual.slice(0, 3).join(', ')}.` : `The known move there is ${t.usual[0]}.`;
  T.firstChild.textContent = `Opening: ${t.name}. ` + (!m ? 'Still following your library.' : !t.usual.length ? (g.watch || g.two ? 'They' : 'You') + ' reached the end of the line in your library.' : `${g.watch ? SIDE[m.by] : g.two ? nameOf(m.by) : m.by === g.you ? 'You' : 'Your opponent'} left it with ${no}${m.san}. ${us}`);
  T.lastChild.onclick = () => { open('openings'); op.study(t.id); };
}
function newGame(start = START, you) {
  if (!you && $('mode').value === 'watch') return watchGame({ w: { op: $('wopen').value, level: +$('wlevel').value }, b: { op: $('bopen').value, level: +$('blevel').value } });
  if (!you && $('mode').value === 'two') return twoGame({ w: $('wname').value.trim(), b: $('bname').value.trim(), face: $('face').checked });
  gen++; paused = false; hintStep = 0;
  const c = you || $('colour').value; g = { start, you: c === 'r' ? (Math.random() < .5 ? 'w' : 'b') : c, level: +$('level').value, moves: [], imported: false };
  const o = !you && opening($('opening').value); if (o) { g.open = o.id; g.ai = $('who').value === 'ai'; g.you = g.ai ? flipSide(o.side) : o.side; }
  setup = fresh = false;
  at = 0; side = g.you; save(); open('play'); scrollTo({ top: 0, behavior: 'smooth' }); greet();
}
function greet() {
  if (g.two) { twoSay(); return render(); }
  if (!ready) return;
  const f = fenAt(g.moves.length);
  if (g.imported) return summary();
  if (g.watch) return g.moves.length ? (watchSay(), render()) : watch();
  if (over(f)) return finish();
  if (turn(f) !== g.you) { say('Your opponent is thinking', 'You have the ' + (g.you === 'w' ? 'white' : 'black') + ' pieces.'); return bot(); }
  say('Your move', g.moves.length ? 'Picking up where you left off.' : g.open && g.ai ? `Your opponent will play the ${opening(g.open).name}. The usual moves are ${numbered(opening(g.open).main, opening(g.open).intro)}, so start with ${opening(g.open).main[0]}.` : g.open ? `Play the ${opening(g.open).name}. I’ll answer with moves from your lessons for as long as you follow them.` : 'Play a move and I’ll tell you what I think of it. In the opening, aim for the centre, bring out knights and bishops, and castle early.');
  const my = gen; analyse(f, 600, () => my === gen);
}
$('pickop').onclick = () => { const c = $('colour').value; open('openings'); op.decide(c); };
$('newgame').onsubmit = e => { e.preventDefault(); newGame(); };
$('undo').onclick = takeBack;
// The two buttons above the board open the new-game form on the right choice.
const phone = matchMedia('(max-width:680px)'); // there the form is a sheet that slides over the board
const form = on => { setup = on; render(keepArrows, keepLook); if (!on) return $('setup').focus({ preventScroll: true }); $('newgame').focus({ preventScroll: true }); if (!phone.matches) $('newgame').scrollIntoView({ block: 'center', behavior: 'smooth' }); };
const choose1 = mode => { if (watching()) { gen++; watchSay(); } $('mode').value = mode; $('mode').dispatchEvent(new Event('change')); form(true); };
$('quickgo').onclick = e => { const b = e.target.closest('button'); if (b) choose1(b.dataset.go); };
$('setup').onclick = () => form($('newgame').hidden);
$('shut').onclick = $('shade').onclick = () => form(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('shade').hidden) form(false); });
phone.addEventListener('change', () => render(keepArrows, keepLook));
document.querySelectorAll('.seg').forEach(x => x.onclick = e => { const b = e.target.closest('button'), t = $(x.dataset.for); if (b && t.value !== b.dataset.v) { t.value = b.dataset.v; t.dispatchEvent(new Event('change')); } });
$('colour').addEventListener('change', openList); $('who').addEventListener('change', openList); $('paste').onclick = async () => {
  $('perr').textContent = ''; try { const t = (await navigator.clipboard.readText()).trim(); if (t) $('pgn').value = t; else $('perr').textContent = 'There is nothing copied yet. Copy the PGN first.'; }
  catch { $('pgn').focus(); $('perr').textContent = 'Your browser didn’t allow that. Press and hold in the box, then choose Paste.'; }
};
for (const i of ['opening', 'mode', 'wopen', 'bopen', 'speed', 'side2']) $(i).addEventListener('change', openNote);
$('fromhere').onclick = () => { const f = fenAt(at); newGame(f, turn(f)); };
$('hint').onclick = async () => {
  const f = fenAt(at), my = gen, a = await analyse(f, 600, () => my === gen); if (!a || my !== gen) return;
  const u = a.lines[0].pv[0], p = new Chess(f).get(u.slice(0, 2)); hintStep++;
  if (hintStep === 1) { say('Hint', `Look at your ${NAME[p.type]} on ${u.slice(0, 2)}. Where would it do the most? Press Hint again for the move.`); render([], u.slice(0, 2)); }
  else { say('Hint: ' + sanLine(f, [u])[0], 'The engine expects: ' + sanLine(f, a.lines[0].pv, 5).join(' ')); render([[u, BLUE]]); }
};

/* ---------- moving through a game ---------- */
function jump(n) {
  if (tab !== 'play') return; if (watching() || g.two) gen++; at = Math.max(0, Math.min(g.moves.length, n)); const m = g.moves[at - 1], live = at === g.moves.length && !g.imported;
  if (g.watch) watchSay(); else if (g.two) { if (live) faceUp(); twoSay(); }
  else if (live && over(fenAt(at))) finish();
  else if (live && paused) say(...full(m.r, m.san), pausedBtns(m));
  else if (m?.r) say(...full(m.r, m.san), [...whyBtn(m, { arrows: () => [[m.r.best, BLUE]] }), ...(live || g.imported ? [] : [['Back to the game', () => jump(g.moves.length)]])]);
  else if (m) say(m.san, live ? 'Your move.' : 'Your opponent’s move.', live ? [] : g.imported ? [] : [['Back to the game', () => jump(g.moves.length)]]);
  else if (g.imported) summary(); else say('Start of the game', live ? '' : 'Step forward to replay the moves, or jump back to where you were.', live ? [] : [['Back to the game', () => jump(g.moves.length), true]]);
  render(m?.r?.loss >= 5 ? [[m.r.best, BLUE]] : []);
}
$('first').onclick = () => jump(0); $('prev').onclick = () => jump(at - 1); $('next').onclick = () => jump(at + 1); $('last').onclick = () => jump(g.moves.length);
$('flip').onclick = () => { side = side === 'w' ? 'b' : 'w'; render(); };
// 3D board: loaded the first time it is switched on, and remembered on this device.
const view3 = async on => {
  const b = $('view3'); b.disabled = true; if (on) b.textContent = '…';
  try { await set3d(on); try { localStorage.setItem('chess-coach-3d', on ? '1' : ''); } catch {} }
  catch (e) { console.warn('No 3D', e); on = false; b.title = 'The 3D board could not start on this device.'; $('no3').hidden = false; }
  b.disabled = false; b.textContent = on ? '2D' : '3D'; b.setAttribute('aria-pressed', on);
};
$('view3').onclick = () => view3($('view3').getAttribute('aria-pressed') !== 'true');
try { if (localStorage.getItem('chess-coach-3d')) view3(true); } catch {}
addEventListener('keydown', e => { if (e.target.closest('input,textarea,select,#moves')) return; if (e.key === 'ArrowLeft') jump(at - 1); if (e.key === 'ArrowRight') jump(at + 1); });

// The strips above and below the board: who is playing, what they are playing, and what they have taken.
const FULL = { p: 8, n: 2, b: 2, r: 2, q: 1 }, WORTH = { p: 1, n: 3, b: 3, r: 5, q: 9 };
function players(f) {
  $('topp').hidden = $('botp').hidden = tab !== 'play'; if (tab !== 'play') return;
  const cnt = {}; for (const ch of f.split(' ')[0]) if (/[a-z]/i.test(ch)) cnt[ch] = (cnt[ch] || 0) + 1;
  const has = (c, t) => cnt[c === 'w' ? t.toUpperCase() : t] || 0, sum = c => Object.keys(WORTH).reduce((a, t) => a + has(c, t) * WORTH[t], 0), done = over(f);
  const strip = c => {
    const you = c === g.you, foe = flipSide(c), lead = sum(c) - sum(foe), mine = g.open && !!g.ai !== you, o = g.watch ? opening(g.watch[c].op) : mine && opening(g.open);
    const took = 'qrbnp'.split('').map(t => `<span>${`<i class="ico"><span class="pc ${foe}${t}"></span></i>`.repeat(Math.max(0, FULL[t] - has(foe, t)))}</span>`).join('');
    return `<i class="ico face"><span class="pc ${c}k"></span></i><div><b>${g.two ? esc(nameOf(c)) : you ? 'You' : g.imported ? 'Opponent' : 'AI: ' + LEVELS[g.watch ? g.watch[c].level : g.level][0]}</b><small>${o ? esc(o.name) : g.two && !g.two[c] ? '' : c === 'w' ? 'White' : 'Black'}</small></div><div class="took">${lead > 0 ? took.replace(/<\/span>$/, `<b>+${lead}</b></span>`) : took}</div>${!done && turn(f) === c ? '<em>To move</em>' : ''}`;
  };
  $('topp').innerHTML = strip(flipSide(side)); $('botp').innerHTML = strip(side);
}

let keepArrows = [], keepLook;
function render(arrows = [], look) {
  keepArrows = arrows; keepLook = look;
  const f = fenAt(at), m = g.moves[at - 1], live = at === g.moves.length && !g.imported;
  const ph = tab === 'practice' && puz && byId.get(puz.x.id); $('phead').hidden = !ph; if (ph) $('phead').innerHTML = `<b>${puz.daily ? 'Today’s puzzle' : pset === 'mix' && !puz.graded ? 'Mixed puzzle' : THEMES.find(t => t[0] === ph.k)[1]}</b><span>Rating ${ph.est ? 'about ' : ''}${ph.r}</span><em class="l${ph.lev}">${LEVEL_NAMES[ph.lev]}</em>`;
  if (why) show({ fen: why.fen, side: tab === 'practice' ? turn(puz.x.fen) : side, last: why.last, arrows: why.arrow ? [[why.arrow[0], why.arrow[1] === 'best' ? BLUE : DARK]] : [], move: null });
  else if (tab === 'practice') { if (puz) show({ fen: puz.view || puz.fen, side: turn(puz.x.fen), last: puz.last, arrows, look, move: puz.busy || !(ready || puz.line) ? null : tryPuzzle }); }
  else show({ fen: f, side, last: m && [m.u.slice(0, 2), m.u.slice(2, 4)], arrows, look, move: g.two ? (tab === 'play' && live && !over(f) ? twoMove : null) : tab === 'play' && ready && live && !paused && turn(f) === g.you && !over(f) ? youMove : null });
  $('nav').hidden = tab !== 'play'; $('quickgo').hidden = tab !== 'play' || phone.matches && g.moves.length > 0 && !over(fenAt(g.moves.length)); players(f); if (tab === 'home') home();
  $('newgame').hidden = !(setup ?? (!phone.matches && !g.moves.length)); $('shade').hidden = !phone.matches || $('newgame').hidden; $('setup').classList.toggle('main', !!(g.imported || g.moves.length && over(fenAt(g.moves.length)))); $('setup').setAttribute('aria-expanded', !$('newgame').hidden);
  const myTurn = ready && live && !paused && turn(f) === g.you && !over(f);
  $('hint').hidden = $('undo').hidden = g.imported || !!g.watch; if (g.two) $('hint').hidden = true; $('resign').hidden = $('drawb').hidden = !g.two || !g.moves.length || !!over(fenAt(g.moves.length)); $('hint').disabled = !myTurn; $('undo').disabled = g.two ? !g.moves.length : !ready || !g.moves.some(x => x.by === g.you);
  $('fromhere').hidden = !(g.imported || g.watch && !watching()) || !!over(f);
  $('watchbar').hidden = tab !== 'play' || !g.watch; $('run').textContent = watching() ? 'Pause' : over(fenAt(g.moves.length)) ? 'Watch another' : 'Resume'; $('run').disabled = !ready; document.querySelector('main').classList.toggle('watch', !!g.watch);
  if (tab !== 'play') return;
  $('ask').hidden = !sample || !!g.two && !over(fenAt(g.moves.length)); // no outside help during a 1 vs 1 game
  const first = turn(g.start) === 'b' ? 1 : 0, no = +g.start.split(' ')[5], mark = { blunder: '??', mistake: '?', inaccuracy: '?!' };
  let h = '';
  g.moves.forEach((x, i) => { const k = i + first; if (!i || k % 2 === 0) h += `${i ? '</div>' : ''}<div><span>${no + (k >> 1)}${k % 2 ? '…' : ''}</span>`; h += `<button data-i="${i + 1}"${i + 1 === at ? ' aria-current="true"' : ''}>${esc(x.san)}${x.r && mark[x.r.kind] ? ` <b>${mark[x.r.kind]}</b>` : ''}</button>`; });
  if (h) h += '</div>';
  $('moves').innerHTML = h; const cur = $('moves').querySelector('[aria-current]'); if (cur) $('moves').scrollTop = cur.offsetTop - $('moves').offsetTop - 90;
  graph(); theoryBox();
}
$('moves').onclick = e => { const b = e.target.closest('button'); if (b) jump(+b.dataset.i); };
function graph() {
  const s = $('graph'), P = g.moves.map((m, i) => m.win !== undefined ? [i + 1, m.win] : m.r ? [i + 1, m.r.win] : null).filter(Boolean), H = 84; s.style.display = P.length < 2 ? 'none' : 'block'; const W = s.clientWidth; if (P.length < 2 || !W) return;
  const n = g.moves.length, X = i => i / n * W, Y = w => 4 + (100 - w) / 100 * (H - 8), pts = P.map(([i, w]) => `${X(i)},${Y(w)}`).join(' ');
  s.innerHTML = `<rect width="${W}" height="${H}" rx="6" fill="var(--soft)"/><polygon points="${X(P[0][0])},${H} ${pts} ${X(P.at(-1)[0])},${H}" fill="var(--dk)" opacity=".55"/><line x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="var(--mute)" stroke-dasharray="3 4"/><line x1="${X(at)}" x2="${X(at)}" y2="${H}" stroke="var(--blue)" stroke-width="2"/><text x="8" y="18" font-size="13" fill="var(--ink)">${g.watch || g.two ? 'White’s' : 'Your'} winning chances</text>`;
}
$('graph').onclick = e => { const b = $('graph').getBoundingClientRect(); jump(Math.round((e.clientX - b.left) / b.width * g.moves.length)); };
const ro = new ResizeObserver(() => { if (tab === 'play') graph(); else if (tab === 'practice') rateLine(stats().h); }); ro.observe($('side'));

/* ---------- review a pasted game ---------- */
const tone = a => a >= 85 ? 'won' : a >= 65 ? 'draw' : 'lost';
function summary() {
  const rs = g.moves.filter(m => m.by === g.you && m.r), slips = rs.filter(m => m.r.loss >= 10).sort((a, b) => b.r.loss - a.r.loss).slice(0, 4);
  say(rs.length ? `Accuracy ${accuracy(rs.map(m => m.r))}%` : 'No moves to review', slips.length ? 'Your costliest moves are below. They are in Practice now too.' : 'No serious mistakes found in your moves.', [...slips.map(m => [m.san, () => jump(g.moves.indexOf(m) + 1)]), ...(slips.length ? [['Practise them', () => { pset = 'mine'; open('practice'); }, true]] : [])], rs.length ? tone(accuracy(rs.map(m => m.r))) : '');
}
$('t-import').onsubmit = async e => {
  e.preventDefault(); $('perr').textContent = '';
  const c = new Chess(); try { c.loadPgn($('pgn').value.trim()); } catch { $('perr').textContent = 'That PGN can’t be read. Check that you copied the whole game, including the move numbers.'; return; }
  const h = c.history({ verbose: true }); if (!h.length) { $('perr').textContent = 'There are no moves in that text.'; return; }
  if (!ready) { $('perr').textContent = 'The engine is still loading. Try again in a moment.'; return; }
  const my = ++gen, still = () => my === gen, you = $('side2').value; paused = false;
  const ng = { start: h[0].before, you, level: 0, imported: true, moves: h.map(m => ({ u: m.lan, san: m.san, before: m.before, after: m.after, by: m.color })) };
  g = ng; side = you; at = 0; fresh = false; open('play');
  const mineM = ng.moves.filter(m => m.by === you);
  for (let i = 0; i < mineM.length; i++) {
    say('Reviewing your game', `Move ${i + 1} of ${mineM.length}`);
    const r = await judge(mineM[i].before, mineM[i].u, 300, still); if (!still()) return;
    if (r) { mineM[i].r = r; inBook(mineM[i]); remember(mineM[i]); } at = ng.moves.indexOf(mineM[i]) + 1; render();
  }
  save(); const rs = mineM.filter(m => m.r).map(m => m.r);
  if (rs.length) put({ id: 'g' + Date.now().toString(36), type: 'game', imported: true, at: Date.now(), acc: accuracy(rs), slips: rs.filter(r => r.loss >= 10).length, moves: rs.length });
  at = 0; summary(); render();
};

/* ---------- practice: tactics puzzles and your own mistakes ---------- */
const THEMES = [
  ['free', 'Free pieces', 'Before every move, ask which enemy pieces nobody is guarding. If one of yours can take it, count what they can take back.'],
  ['mate1', 'Checkmate in 1', 'Look at every check. For each one, ask whether the king can move, whether anything can block and whether the piece can be taken.'],
  ['back', 'Back-rank mates', 'A king tucked behind its own pawns has no way off the last row. Look for a rook or queen that can land there.'],
  ['fork', 'Forks', 'One piece attacks two things at once. Knights are the best at it, so look for squares where one hits the king and something else.'],
  ['pin', 'Pins', 'A pinned piece can’t move, because something bigger stands behind it. It can’t defend anything either, so attack it, or take what it only seems to guard.'],
  ['disc', 'Discovered attacks', 'Find your bishop, rook or queen with one of your own pieces in its way. Moving that piece with a threat makes two threats at once.'],
  ['mate2', 'Checkmate in 2', 'Start with checks, because they leave the fewest replies. Work out the king’s only answer, then look for the mate.'],
  ['mate3', 'Checkmate in 3', 'Checks and captures first, one forced reply at a time. Follow the king and take away its last squares.'],
];
THEMES.splice(6, 0, ['open', 'Opening tactics', 'Traps and slips from the first moves. Check whether each new move leaves something loose, or opens a line to the king.'], ['end', 'Endgames', 'With few pieces left, look for checks that also hit something, and for a pawn that can run. Every move counts.']);
THEMES.splice(5, 0, ['skewer', 'Skewers', 'Two enemy pieces on one line, with the bigger one in front. Attack it, and when it moves you take the one behind.']);
{ const o = 'mate1 mate2 mate3 fork pin skewer disc open end back free'.split(' '); THEMES.sort((a, b) => o.indexOf(a[0]) - o.indexOf(b[0])); }
const LEVEL_NAMES = ['All', 'Starter', 'Easy', 'Medium', 'Hard', 'Expert'], NEED = [0, 0, 60, 180, 400, 800]; // XP that unlocks each level
const byId = new Map(PUZZLES.map(p => [p.id, p]));
// One saved row holds the puzzle rating, XP and streak. Puzzles solved before there was XP count towards it.
const stats = () => items.get('pstats') || { id: 'pstats', type: 'pstats', xp: Math.min(400, 5 * PUZZLES.filter(p => row(p)?.solved).length), r: 800, n: 0, clean: 0, h: [], min: 1, day: '', st: 0, best: 0, daily: '' };
const levelOf = S => Math.max(S.min || 1, NEED.findLastIndex(x => S.xp >= x)), unlocked = () => levelOf(stats());
const dayKey = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const streakNow = S => S.day === dayKey() || S.day === dayKey(-1) ? S.st : 0;
const DAILY = PUZZLES.filter(p => !p.est && (p.lev === 2 || p.lev === 3)), daily = () => { const d = new Date(); return DAILY[(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 * 37) % DAILY.length]; };
function reward(kind) { // kind: clean, hint, retry (solved after a miss) or miss
  const S = { ...stats() }, x = puz.x, p = byId.get(x.id), old = p && puz.seen, before = levelOf(S), g = { xp: 0, dr: 0 }; delete S.unsent;
  if (kind !== 'miss') {
    g.xp = kind === 'retry' ? 3 : !p ? 10 : old ? 5 : p.lev * (kind === 'clean' ? 10 : 5);
    if (puz.daily && S.daily !== dayKey()) { S.daily = dayKey(); if (kind !== 'retry') g.xp *= 2; }
    if (S.day !== dayKey()) { S.st = S.day === dayKey(-1) ? S.st + 1 : 1; S.day = dayKey(); S.best = Math.max(S.best || 0, S.st); g.st = S.st; }
  }
  if (p && !old && kind !== 'retry') { // the first try at a puzzle moves your rating, the way a game against it would
    const e = 1 / (1 + 10 ** ((p.r - S.r) / 400)), want = { clean: 1, hint: .5, miss: 0 }[kind]; g.dr = Math.round((S.n < 15 ? 48 : 24) * (want - e));
    S.r = Math.max(100, S.r + g.dr); S.n++; S.clean += kind === 'clean'; S.h = [...S.h, S.r].slice(-30); S.dr = g.dr;
  }
  S.xp += g.xp; put(S); if (levelOf(S) > before) g.up = levelOf(S); puz.gain = g; return g;
}
const gained = g => [g.up && `Level ${g.up} unlocked: ${LEVEL_NAMES[g.up]}!`, [g.xp && `+${g.xp} XP`, g.dr && `Rating ${g.dr > 0 ? '+' : ''}${g.dr}`, g.st > 1 && `${g.st} days in a row`].filter(Boolean).join('  ·  ')].filter(Boolean).join('\n');
let pset = null, plevel = 0, streak = 0;
try { pset = localStorage.getItem('chess-coach-pset'); plevel = +localStorage.getItem('chess-coach-plevel') || 0; } catch {}
if (!['mix', 'mine', ...THEMES.map(t => t[0])].includes(pset)) pset = null;
const mistakes = () => [...items.values()].filter(x => x.type === 'mistake' && !x.starter);
const row = p => items.get('t' + p.id);
const tactics = (k, v = 0) => PUZZLES.filter(p => (k === 'mix' || p.k === k) && (!v || p.lev === v)), playable = (k, v = 0) => { const u = unlocked(); return tactics(k, v).filter(p => p.lev <= u); };
const isDue = x => x && x.due <= Date.now();
function pickPuzzle(any) {
  const not = x => x.id !== puz?.x.id;
  if (pset === 'mine') { const all = mistakes().sort((a, b) => a.due - b.due || b.at - a.at), d = all.filter(isDue), l = d.length ? d : any ? all : []; return l.find(not) || l[0]; }
  const R = stats().r, all = playable(pset, plevel), again = all.filter(p => isDue(row(p))).filter(not), fresh = all.filter(p => !row(p)).filter(not).sort((a, b) => Math.abs(a.r - R) - Math.abs(b.r - R) || (a.id < b.id ? -1 : 1)); // the closest to your rating first
  // Mostly new puzzles, with old ones that are due mixed in
  if (again.length && (!fresh.length || Math.random() < .4)) return again.sort((a, b) => row(a).due - row(b).due)[0];
  return fresh[0] || (any ? all.filter(not)[Math.random() * (all.length - 1) | 0] || all[0] : null);
}
function nextPuzzle(any) {
  gen++; pset ??= mistakes().some(isDue) ? 'mine' : 'mix'; const x = pickPuzzle(any); puz = null;
  if (!x) {
    const none = pset === 'mine' ? !mistakes().length : !playable(pset, plevel).length, first = pset === 'mine' ? 0 : Math.min(...tactics(pset, plevel).map(p => p.lev)), lock = none && first > unlocked() && isFinite(first);
    say(lock ? `Unlocks at level ${first}` : none ? 'Nothing here yet' : 'All caught up', lock ? `Earn ${NEED[first] - stats().xp} more XP and these puzzles open up. Every puzzle you solve counts.` : none ? (pset === 'mine' ? 'Play or review a game, and your mistakes will turn into puzzles here.' : 'There are no puzzles of this kind at this level. Choose another level.') : 'Nothing is due here right now. Puzzles you miss come back after ten minutes. Solved ones return after a day, then three, then a week, so the patterns stick.',
      [...(none ? [] : [['Practise anyway', () => nextPuzzle(true)]]), pset === 'mix' ? ['Play a game', () => open('play'), true] : ['Mixed puzzles', () => choose('mix'), true]]);
    show({ fen: START, side: 'w' }); return lists();
  }
  serve(x);
}
function serve(x, isDaily) {
  puz = { x, daily: isDaily, seen: !!row(x)?.tries, fen: x.fen, i: 0, line: x.line?.split(' '), last: x.last && [x.last.slice(0, 2), x.last.slice(2)] };
  prompt(); render(); lists();
}
const goal = () => { const n = puz.x.k?.match(/mate(\d)/)?.[1] || (puz.x.k === 'back' ? (puz.line.length + 1) / 2 : 0); return n ? n - puz.i / 2 : 0; };
function startDaily() { gen++; pset = 'mix'; serve(daily(), true); if (phone.matches) scrollTo({ top: 0, behavior: 'smooth' }); }
function prompt(lead = '') {
  const x = puz.x, w = turn(puz.fen) === 'w' ? 'White' : 'Black', n = goal();
  const task = !x.line ? `You played ${x.played} here. Find a better move.` : pset === 'mix' && !lead ? (n ? `Checkmate in ${n}.` : 'Find the move that wins material.') : n ? `Checkmate in ${n}.` : 'Find the winning move.';
  say(lead || w + ' to move', (puz.daily && !lead ? 'Today’s puzzle, for double XP. ' : '') + task, [['Hint', hintPuzzle], ['Show solution', showPuzzle]]);
}
async function best() { if (puz.line) return puz.line[puz.i]; const my = gen, a = await analyse(puz.fen, 600); return my === gen && a ? a.lines[0].pv[0] : null; }
async function hintPuzzle() {
  const u = await best(); if (!u) return; puz.helped = true; const t = THEMES.find(t => t[0] === puz.x.k);
  say('Hint', `Look at your ${NAME[new Chess(puz.fen).get(u.slice(0, 2)).type]} on ${u.slice(0, 2)}.${t ? ' The idea: ' + t[1].toLowerCase() + '.' : ''}`, [['Show solution', showPuzzle]]); render([], u.slice(0, 2));
}
async function showPuzzle() {
  const u = await best(); if (!u) return; puz.shown = true; grade(false); lists(); puz.busy = true; puz.view = puz.fen; const line = puz.line ? sanLine(puz.fen, puz.line.slice(puz.i)) : sanLine(puz.fen, (await analyse(puz.fen, 600)).lines[0].pv, 5);
  say('The move is ' + line[0], (puz.x.note && !puz.i ? puz.x.note + ' ' : '') + (line.length > 1 ? 'The line runs: ' + line.join(' ') : ''), [['Next puzzle', () => nextPuzzle(true), true]]); render([[u, BLUE]]);
}
function grade(good) {
  if (puz.graded) { if (good && !puz.gain?.xp && !puz.shown) reward('retry'); return; } puz.graded = true; const clean = good && !puz.helped; reward(clean ? 'clean' : good ? 'hint' : 'miss'); streak = clean ? streak + 1 : 0;
  const x = puz.x, old = x.line ? row(x) || { id: 't' + x.id, type: 'tactic', k: x.k } : x, { unsent, ...o } = old, box = clean ? Math.min(3, (o.box || 0) + 1) : 0;
  put({ ...o, box, due: Date.now() + (good ? [1, 1, 3, 7][box] * 864e5 : 6e5), tries: (o.tries || 0) + 1, solved: (o.solved || 0) + (clean ? 1 : 0) });
}
function solved(m, text) {
  grade(true); text += (puz.x.o ? `\nIt comes from the ${puz.x.o}.` : '') + (puz.gain ? '\n' + gained(puz.gain) : ''); say(puz.x.line && streak > 2 ? `Solved, ${streak} in a row` : `${m.san} is right`, text, [['Next puzzle', () => nextPuzzle(true), true]], 'won'); render();
}
async function tryPuzzle(u) {
  const my = ++gen, still = () => my === gen, p = puz, x = p.x, m = new Chess(p.fen).move(mv(u)), n = goal(), mated = new Chess(m.after).isCheckmate();
  p.view = m.after; p.busy = true; p.last = [m.from, m.to];
  const carryOn = async () => { // the opponent answers and the puzzle goes on
    say('Good', 'Now wait for the reply.'); render(); await new Promise(r => setTimeout(r, 550)); if (!still()) return;
    const r = new Chess(m.after).move(mv(p.line[p.i + 1])); p.i += 2; p.fen = r.after; p.view = null; p.busy = false; p.last = [r.from, r.to]; prompt(`They played ${r.san}`); render();
  };
  if (p.line && (mated || u === p.line[p.i])) return mated || p.i >= p.line.length - 1 ? solved(m, x.note) : carryOn();
  if (!ready) { p.view = null; p.busy = false; say('One moment', 'The engine is still loading. Try that move again shortly.', [['Show solution', showPuzzle]]); return render(); }
  say('Checking ' + m.san); render();
  const r = await judge(p.fen, u, 600, still); if (!still() || !r) return;
  const redo = ['Try again', () => { p.view = null; p.busy = false; p.last = null; prompt('Try again'); render(); }, true], end = [redo, ['Show solution', showPuzzle]], before = p.fen;
  const again = (t, text) => { say(t, text, [redo, ...(r.loss >= 5 ? [['Explain why', () => explainWhy(before, u, r, { solve: true, end, arrows: () => r.reply ? [[r.reply, DARK]] : [] })]] : []), ['Show solution', showPuzzle]]); };
  if (n) {
    const b = new Chess(m.after).isGameOver() ? null : (await analyse(m.after, 600, still)); if (!still()) return; const d = b?.lines[0].mate;
    if (d < 0 && -d <= n - 1) { p.line = [...p.line.slice(0, p.i), u, ...b.lines[0].pv]; return carryOn(); }
    if (r.loss < 5) { again(`${m.san} wins too`, `But there is a quicker way: checkmate in ${n}.`); return render(); }
  } else if (r.loss < 5) return solved(m, x.line && u !== p.line[p.i] ? 'Not the main solution, but just as good. ' + r.why : r.why);
  grade(false); lists(); again(`Not ${m.san}`, r.tag.startsWith('Missed') || r.why.includes(r.bestSan) ? 'There is something much better here. Look at checks first, then captures, then threats.' : r.why); render(r.reply ? [[r.reply, DARK]] : []);
}
function choose(k, v = plevel) {
  pset = k; plevel = v; try { localStorage.setItem('chess-coach-pset', k); localStorage.setItem('chess-coach-plevel', v); } catch {}
  puz = null; nextPuzzle(); if (phone.matches) scrollTo({ top: 0, behavior: 'smooth' });
}
const won = k => tactics(k).filter(p => row(p)?.solved).length;
const CLR = { teal: '#be9ef4', green: '#2e9e5b', gold: '#f2b705', red: '#d93a32', violet: '#8b4fd1', blue: '#9460ed' };
const LOOK = { mix: ['kn', 'teal'], mine: ['pp', 'red'], free: ['pp', 'teal'], mate1: ['pk', 'teal'], back: ['pr', 'teal'], fork: ['kn', 'teal'], pin: ['pb', 'teal'], skewer: ['pr', 'teal'], disc: ['pb', 'teal'], open: ['pp', 'teal'], end: ['pk', 'teal'], mate2: ['pq', 'teal'], mate3: ['pq', 'teal'] };
const pic = p => `<svg class="pic" aria-hidden="true"><use href="#${p}"/></svg>`;
function practicePanel(O) {
  const foc = document.activeElement?.closest?.('#t-practice') && document.activeElement.dataset, ms = mistakes(), tip = THEMES.find(t => t[0] === pset);
  const card = (k, name, done, all) => `<button class="tile" data-set="${k}" aria-pressed="${k === pset}" style="--c:${CLR[LOOK[k][1]]};--w:${all ? done / all * 100 : 0}%"><b>${name}</b><span>${done} of ${all}</span><i></i>${pic(LOOK[k][0])}</button>`;
  const S = stats(), L = levelOf(S), top = L >= 5, from = NEED[L], pctX = top ? 100 : Math.max(0, Math.min(100, (S.xp - from) / (NEED[L + 1] - from) * 100)), P = puz && byId.get(puz.x.id), got = S.daily === dayKey(), first = !S.n;
  const li = (a, b) => `<div><dt>${a}</dt><dd>${b}</dd></div>`;
  $('t-practice').innerHTML = `<div class="pan stats"><h2>Your stats</h2><div class="xp"><b>Level ${L}: ${LEVEL_NAMES[L]}</b><span>${top ? `${S.xp} XP` : `${S.xp} of ${NEED[L + 1]} XP`}</span><i style="--w:${pctX}%"></i></div>
<dl class="nums3">${li('Rating', `${S.r}${S.dr ? `<small class="${S.dr > 0 ? 'up' : 'down'}">${S.dr > 0 ? '+' : ''}${S.dr}</small>` : ''}`)}${li('First try', S.n ? Math.round(S.clean / S.n * 100) + '%' : '–')}${li('Day streak', streakNow(S))}</dl>${S.h.length > 1 ? '<svg id="rate" role="img"></svg>' : ''}
${first ? `<div class="begin"><p>How well do you play? This sets your first rating.</p><div class="seg" role="group" aria-label="How well do you play?">${[['New', 1, 700], ['Some', 2, 1050], ['Good', 3, 1350], ['Strong', 4, 1650]].map(([n, l, x]) => `<button type="button" data-begin="${l},${x}" aria-pressed="${S.min === l && S.r === x}">${n}</button>`).join('')}</div></div>` : ''}
<button class="daily${got ? '' : ' main'}" data-daily>${got ? 'Today’s puzzle is done. Try it again' : 'Today’s puzzle: double XP'}</button></div>`
    + (P ? `<div class="pan info"><h2>Puzzle info</h2><dl>${li('Rating', P.est ? `about ${P.r}` : P.r)}${li('Difficulty', LEVEL_NAMES[P.lev])}${li('Theme', pset === 'mix' && !puz.graded ? 'Hidden until you try' : THEMES.find(t => t[0] === P.k)[1])}${P.n ? li('Played on Lichess', P.n.toLocaleString() + ' times') : ''}</dl></div>` : '')
    + (tip ? `<div class="tip"><h2>How to spot them</h2><p>${tip[2]}</p></div>` : '')
    + (pset === 'mine' ? '' : `<h2>Difficulty</h2><div class="seg levels" role="group" aria-label="Difficulty">${LEVEL_NAMES.map((n, i) => `<button data-lv="${i}" aria-pressed="${i === plevel}"${i > L ? ` disabled aria-label="${n}, unlocks at ${NEED[i]} XP"` : ''}>${n}${i > L ? `<small>${NEED[i]} XP</small>` : ''}</button>`).join('')}</div>`)
    + `<h2>Choose your puzzles</h2><div class="tiles">${card('mix', 'Mixed puzzles', won('mix'), PUZZLES.length)}${card('mine', 'Your mistakes', ms.filter(x => x.solved || x.box).length, ms.length)}${THEMES.map(([k, n]) => card(k, n, won(k), tactics(k).length)).join('')}</div>`
    + (O.due ? `<p class="pan">${O.due === 1 ? 'One opening line is' : O.due + ' opening lines are'} due for review. <button data-due>Review openings</button></p>` : '');
  rateLine(S.h); if (foc) $('t-practice').querySelector(foc.set ? `[data-set=${foc.set}]` : foc.lv ? `[data-lv="${foc.lv}"]` : 'nothing')?.focus({ preventScroll: true });
}
function rateLine(h) {
  const s = $('rate'), W = s?.clientWidth; if (!W) return; const H = 96, lo = Math.floor((Math.min(...h) - 20) / 50) * 50, hi = Math.ceil((Math.max(...h) + 20) / 50) * 50, X = i => 42 + i / (h.length - 1) * (W - 50), Y = v => 8 + (hi - v) / (hi - lo) * (H - 18), pts = h.map((v, i) => `${X(i)},${Y(v)}`).join(' ');
  s.setAttribute('aria-label', `Your puzzle rating, from ${h[0]} to ${h.at(-1)}`);
  s.innerHTML = [lo, (lo + hi) / 2, hi].map(v => `<line x1="42" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="0" y="${Y(v) + 4}" font-size="12" fill="var(--mute)">${v}</text>`).join('') + `<polygon points="42,${Y(lo)} ${pts} ${X(h.length - 1)},${Y(lo)}" fill="var(--gold)" opacity=".18"/><polyline points="${pts}" fill="none" stroke="var(--gold)" stroke-width="2.5"/><circle cx="${X(h.length - 1)}" cy="${Y(h.at(-1))}" r="4" fill="var(--gold)"/>`;
}
function lists() {
  const n = mistakes().filter(isDue).length + PUZZLES.filter(p => isDue(row(p))).length; $('due').textContent = n ? `(${n})` : '';
  const ms = mistakes(), gs = [...items.values()].filter(x => x.type === 'game').sort((a, b) => a.at - b.at);
  const O = op.stats(); $('odue').textContent = O.due ? `(${O.due})` : '';
  practicePanel(O);
  const tags = {}; ms.forEach(x => tags[x.tag] = (tags[x.tag] || 0) + (x.n || 1)); const T = Object.entries(tags).sort((a, b) => b[1] - a[1]), mx = T[0]?.[1];
  const last = gs.slice(-10), avg = last.length ? Math.round(last.reduce((s, x) => s + x.acc, 0) / last.length) + '%' : '–';
  $('t-progress').innerHTML = `<h2>Your progress</h2><button class="rev" data-go="import">Review a game</button><div class="tiles nums">${[[gs.length, 'games checked', 'pp', 'teal'], [avg, 'accuracy, last 10', 'kn', 'teal'], [ms.filter(x => x.box).length, 'mistakes solved', 'pr', 'teal'], [won('mix'), 'puzzles solved', 'pq', 'teal']].map(([n, t, p, c]) => `<div class="tile" style="--c:${CLR[c]}"><b>${n}</b><span>${t}</span>${pic(p)}</div>`).join('')}</div><div class="col">`
    + (T.length ? `<div class="pan"><h2>What goes wrong most</h2>${T.map(([t, k]) => `<div class="bar"><span>${esc(t)}</span><i style="--w:${+k / mx * 100}%"></i><span>${+k}</span></div>`).join('')}</div>` : '<div class="pan"><h2>What goes wrong most</h2><p>Finish a game and this will show your accuracy and the kinds of mistake you make most.</p><button class="main" data-go="play">Play a game</button></div>')
    + (last.length > 1 ? `<div class="pan"><h2>Accuracy by game</h2>${last.map(x => `<div class="bar"><span>${new Date(x.at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}${x.imported ? ', reviewed' : ''}</span><i style="--w:${+x.acc}%;--b:${CLR[{ won: 'green', draw: 'gold', lost: 'red' }[tone(+x.acc)]]}"></i><span>${+x.acc}%</span></div>`).join('')}</div>` : '')
    + `<div class="pan"><h2>Openings ${O.mastery}% mastered</h2>${O.top.map(([n, k]) => `<div class="bar"><span>${esc(n)}</span><i style="--w:${k}%"></i><span>${k}%</span></div>`).join('') || '<p>Finish a lesson in Openings to start your score.</p><button class="main" data-go="openings">Choose an opening</button>'}</div>` + '</div><div class="col">'
    + `<div class="pan"><h2>Puzzles solved: ${won('mix')} of ${PUZZLES.length}</h2>${THEMES.map(([k, n]) => [n, won(k), tactics(k).length, LOOK[k]]).map(([n, a, b, l]) => `<div class="bar"><span><svg class="mini" aria-hidden="true" style="fill:${CLR[l[1]]}"><use href="#${l[0]}"/></svg>${n}</span><i style="--w:${a / b * 100}%;--b:${CLR[l[1]]}"></i><span>${a} of ${b}</span></div>`).join('')}</div>` + '</div>';
}

$('t-progress').onclick = e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); };
$('t-practice').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if ('daily' in b.dataset) startDaily(); else if (b.dataset.begin) { const [l, x] = b.dataset.begin.split(',').map(Number), { unsent, ...S } = stats(); put({ ...S, min: l, r: x }); plevel = 0; choose(pset); } else if (b.dataset.set) choose(b.dataset.set); else if (b.dataset.lv) choose(pset, +b.dataset.lv); else { open('openings'); op.reviewDue(); }
};

/* ---------- openings ---------- */
op.hooks.judge = (f, u) => ready ? judge(f, u, 500).catch(() => null) : Promise.resolve(null);
op.hooks.reply = f => ready ? pickMove(f, +$('level').value).catch(() => null) : Promise.resolve(null);
op.hooks.play = (ucis, you, id) => {
  gen++; paused = false; g = { start: START, you, level: +$('level').value, moves: [], imported: false, open: id }; ucis.forEach(add);
  at = g.moves.length; side = you; fresh = false; save(); open('play'); scrollTo({ top: 0, behavior: 'smooth' }); greet(); if (at && turn(fenAt(at)) === you && !over(fenAt(at))) say('Your move', 'Carry on from here. I’ll check every move.');
};
// Opening progress is one saved row, sent a moment after it changes and only once the saved copy has been read.
let sendT, lastSeen;
function sync() {
  if (!synced) return; const row = items.get('openings');
  if (row && row.data !== lastSeen) { lastSeen = row.data; if (row.data !== op.progress()) op.merge(row.data); }
  clearTimeout(sendT); sendT = setTimeout(() => { const d = op.progress(); if (d !== items.get('openings')?.data) { lastSeen = d; put({ id: 'openings', type: 'openings', data: d }); } }, 1200);
}
op.hooks.saved = () => { clearTimeout(sendT); sendT = setTimeout(() => { lists(); sync(); }, 300); };

/* ---------- ask Claude ---------- */
async function ask(q) {
  if (!sample || !q.trim()) return; asking?.abort(); const ac = asking = new AbortController(), out = $('ans'); out.textContent = 'Thinking…';
  const pr = tab === 'practice' && puz, f = pr ? puz.fen : fenAt(at), me = pr ? turn(f) : g.you, m = !pr && g.moves[at - 1];
  try {
    const a = ready && !new Chess(f).isGameOver() ? await analyse(f, 600) : null;
    const top = [...items.values()].filter(x => x.type === 'mistake' && x.tag).map(x => x.tag).slice(-20);
    const r = await sample(`You are a friendly chess coach for an improving player. Answer in at most 120 words of plain text, no Markdown. Give the reason and one habit or thing to look for. Trust the engine lines below over your own calculation, and don't claim tactics that they or the board don't support.
${!pr && g.watch ? 'The player is watching two AIs play each other.' : !pr && g.two ? 'Two people have just finished a game against each other on one device.' : `Player has ${me === 'w' ? 'White' : 'Black'}.`} Position (FEN): ${f}
Board:\n${new Chess(f).ascii()}
Moves so far: ${pr ? 'practice puzzle' : g.moves.slice(0, at).map(x => x.san).join(' ') || 'none'}
${!pr && g.start === START && op.theory(g.moves.slice(0, at))?.name ? 'Opening: ' + op.theory(g.moves.slice(0, at)).name + '\n' : ''}Side to move: ${turn(f) === 'w' ? 'White' : 'Black'}. Engine's best lines for the side to move: ${a ? a.lines.map(l => `${sanLine(f, l.pv).join(' ')} (${l.mate !== undefined ? 'mate in ' + l.mate : (l.cp / 100).toFixed(1)})`).join(' | ') : 'none'}
${m ? `Last move: ${m.san} by ${g.watch || !me ? SIDE[m.by] : m.by === me ? 'the player' : 'the opponent'}. ${m.r ? `Verdict: ${m.r.kind}. ${m.r.why} Best was ${m.r.bestSan}.` : ''}` : ''}
Player's recent kinds of mistake: ${top.join(', ') || 'unknown'}
Question: ${q}${pr ? '\nThis is a puzzle they are still solving, about ' + (THEMES.find(t => t[0] === puz.x.k)?.[1] || 'finding a better move') + ': guide them without naming the move, unless they ask for it.' : ''}`, { signal: ac.signal, cache: false, onText: ({ text }) => { if (asking === ac) out.textContent = text; } });
    if (asking === ac) { out.textContent = r.text; voice.speak(r.text, { still: () => !$('ask').hidden }); }
  } catch (e) { if (asking !== ac) return; if (e?.code === 'not_granted') { $('ask').hidden = true; sample = null; } else out.textContent = e?.code === 'rate_limited' ? 'You’ve asked a lot just now. Wait a minute, then ask again.' : 'No answer came back. Try asking again.'; }
}
$('ask').onsubmit = e => { e.preventDefault(); ask($('q').value); };
$('quick').onclick = e => { const b = e.target.closest('button'); if (b) { $('q').value = b.textContent; ask(b.textContent); } };

/* ---------- home ---------- */
function home() {
  const n = g.moves.length, f = fenAt(n), live = n && !g.imported && !over(f), m = n && g.moves[n - 1], lv = LEVELS[$('level').value][0], c = $('colour').value;
  const mine = mistakes(), due = mine.filter(isDue).length, L = op.next(), O = op.stats(), gs = [...items.values()].filter(x => x.type === 'game').sort((a, b) => a.at - b.at).slice(-10);
  $('hT').textContent = live ? 'Your game is waiting' : 'Ready for a game?';
  $('hX').textContent = live ? `${g.watch ? 'AI against AI' : g.two ? `${nameOf('w')} against ${nameOf('b')}` : `Against the ${LEVELS[g.level][0]} AI`}, move ${Math.ceil((n + 1) / 2)}. ${g.watch ? `${SIDE[m.by]} just played ${m.san}.` : g.two ? `${nameOf(turn(f))} to move.` : turn(f) === g.you ? 'It’s your turn.' : 'The AI is about to move.'}`
    : `Start against the ${lv} AI${c === 'r' ? '' : ` with the ${c === 'w' ? 'white' : 'black'} pieces`}. The coach explains your mistakes as you go.`;
  $('hGo').textContent = live ? 'Continue' : 'Play now'; $('hNew').hidden = !live;
  const b = new Chess(live ? f : 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1').board().flat(); if (live && side === 'b') b.reverse();
  $('hboard').innerHTML = b.map((p, i) => `<span class="${((i >> 3) + i) % 2 ? 'd' : ''}">${p ? `<span class="pc ${p.color}${p.type}"></span>` : ''}</span>`).join('');
  $('hL').textContent = O.due ? `${O.due} to review` : `${L.name}: ${L.what.toLowerCase()}`; const PS = stats(); $('hP').textContent = PS.daily === dayKey() ? `Rating ${PS.r}, level ${levelOf(PS)}` : 'Today’s puzzle is ready';
  $('hM').textContent = !mine.length ? 'They become puzzles here' : due ? `${due} to try again` : 'All caught up';
  const nums = [gs.length && [Math.round(gs.reduce((s, x) => s + x.acc, 0) / gs.length) + '%', 'accuracy, last 10'], won('mix') && [won('mix'), 'puzzles solved'], O.mastery && [O.mastery + '%', 'openings mastered'], PS.n && [PS.r, 'puzzle rating'], streakNow(PS) > 1 && [streakNow(PS), 'day streak']].filter(Boolean);
  $('hprog').hidden = !nums.length; $('hprog').innerHTML = `<h2>Your progress</h2><button class="strip">${nums.map(([a, t]) => `<span><b>${a}</b>${t}</span>`).join('')}<em>See all</em></button>`;
}
$('hGo').onclick = () => { if ($('hNew').hidden) { $('mode').value = 'me'; openNote(); newGame(); } else go('play'); };
$('hNew').onclick = () => { go('play'); choose1('me'); };
$('hplay').onclick = e => { const b = e.target.closest('button'); if (b) { go('play'); choose1(b.dataset.go); } };
$('hlearn').onclick = e => {
  const h = e.target.closest('button')?.dataset.h; if (!h) return;
  if (h === 'review') go('import'); else if (h === 'lesson') { go('openings'); if (op.stats().due) op.reviewDue(); else op.next(true); }
  else { pset = h === 'mine' ? 'mine' : pset === 'mine' || !pset ? 'mix' : pset; go('practice'); if (h === 'puzzles' && stats().daily !== dayKey()) startDaily(); }
};
$('hprog').onclick = e => { if (e.target.closest('button')) go('progress'); };

/* ---------- tabs and start ---------- */
function open(t) {
  const from = tab; tab = t; try { sessionStorage.setItem('chess-coach-tab', t); } catch {} if (t !== 'play' && watching()) gen++;
  document.querySelectorAll('nav button').forEach(b => b.dataset.tab === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  document.querySelectorAll('.tab').forEach(x => x.hidden = x.id !== 't-' + t);
  document.querySelector('main').hidden = t === 'openings' || t === 'home'; $('home').hidden = t !== 'home'; document.querySelector('main').dataset.tab = t; if (from !== t) scrollTo(0, 0); $('openings').hidden = t !== 'openings';
  $('coach').hidden = t === 'home' || t === 'import' || t === 'progress' || t === 'openings'; $('ask').hidden = !sample || $('coach').hidden;
  lists(); if (t === 'practice') { gen++; stalled = true; if (from !== t) nextPuzzle(); } else render();
  if (t === 'play' && fresh && (ready || g.two)) resume();
}
function resume() { fresh = stalled = false; if (paused) jump(g.moves.length); else { greet(); render(); } }
document.querySelector('nav').onclick = e => { const t = e.target.closest('button')?.dataset.tab; if (t && t !== tab) go(t); };
document.querySelector('h1').onclick = () => { if (tab !== 'home') go('home'); };
function go(t) {
  if (t !== tab) voice.hush();
  if (t === 'play' && (stalled || tab === 'practice')) why = null;
  const from = tab, was = fresh; open(t); scrollTo(0, 0); if (t !== 'play' || was || !(stalled || from === 'practice' || !msg)) return;
  stalled = false; const m = g.moves.at(-1); if (paused) return jump(g.moves.length);
  at = g.moves.length; render(); if (m?.by === g.you && !over(m.after) && !g.imported) bot(); greetQuiet();
}
function greetQuiet() { if (g.imported) summary(); else if (g.watch) watchSay(); else if (g.two) twoSay(); else if (over(fenAt(at))) finish(); else say(turn(fenAt(at)) === g.you ? 'Your move' : 'Your opponent is thinking'); }

openList();
for (const i of ['level', 'colour', 'who', 'opening', 'pause', 'side2', 'mode', 'wlevel', 'wopen', 'blevel', 'bopen', 'speed', 'wname', 'bname', 'face']) { if (i === 'opening') openList(); const e = $(i), k = 'chess-coach-' + i, p = e.type === 'checkbox' ? 'checked' : 'value'; try { const s = JSON.parse(localStorage.getItem(k)); if (s !== null) e[p] = s; } catch {} e.addEventListener('change', () => { try { localStorage.setItem(k, JSON.stringify(e[p])); } catch {} }); }
openNote();

function start(d) {
  let s = d?.g ? d : null; if (!s) try { s = JSON.parse(localStorage.getItem('chess-coach-game')); } catch {}
  if (s?.g?.moves) { g = s.g; at = g.moves.length; side = g.you || (g.two?.face ? turn(fenAt(at)) : 'w'); const m = g.moves.at(-1); paused = !g.imported && m?.by === g.you && m.r?.loss >= 10 && $('pause').checked && !over(m.after); }
  if (d?.pgn) $('pgn').value = d.pgn; if (d?.q) $('q').value = d.q;
  say('Setting up the board', 'Loading the chess engine…'); op.start(d?.op);
  let t = d?.tab || location.hash.slice(1); if (!d?.tab) try { t = sessionStorage.getItem('chess-coach-tab') || t; } catch {}
  open(['play', 'openings', 'practice', 'import', 'progress'].includes(t) ? t : 'home');
  connect(() => { lists(); sync(); });
  load(n => { if (!ready && msg.t === 'Setting up the board') $('ctext').textContent = `Loading the chess engine: ${(n / 1048576).toFixed(1)} MB`; }).then(() => {
    ready = true;
    if (tab === 'practice') { if (!puz?.line) { puz = null; nextPuzzle(); } } else if (tab === 'play') { if (fresh || !g.moves.length) resume(); else render(); } else render();
  }).catch(() => g.two || say('The engine didn’t start', 'Reload the page to try again. If it keeps failing, try another browser.'));
  window.claude?.use('sample').then(x => { sample = x; if (x && !$('coach').hidden && !g.two) $('ask').hidden = false; else if (x && tab === 'play') render(keepArrows, keepLook); }).catch(() => {});
}
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ g, tab, op: op.snapshot(), pgn: $('pgn').value, q: $('q').value }));
if (hot?.ready) hot.ready(start); else start(hot?.data);

/* ---------- the coach's voice ---------- */
{
  const B = $('vbtn'), D = $('vbox'), hello = 'This is your chess coach. I’ll read my advice out loud.', bad = () => { $('verr').hidden = false; };
  const paint = () => {
    B.setAttribute('aria-pressed', voice.set.on); B.setAttribute('aria-label', voice.set.on ? 'Coach’s voice: on' : 'Coach’s voice: off'); $('von').textContent = voice.set.on ? 'Turn the voice off' : 'Turn the voice on'; $('von').classList.toggle('main', !voice.set.on); $('vmore').hidden = !voice.set.on;
    const v = voice.voices(); $('vname').replaceChildren(...v.map(x => new Option(`${x.name.replace(/^(Microsoft|Google) /, '')} (${x.lang.replace('_', '-')})`, x.name))); if (v.some(x => x.name === voice.set.name)) $('vname').value = voice.set.name; $('vname').closest('label').hidden = v.length < 2;
    for (const b of $('vrate').children) b.setAttribute('aria-pressed', +b.dataset.r === voice.set.rate);
  };
  const test = () => { $('verr').hidden = true; voice.speak(hello, { failed: bad }); };
  B.hidden = !voice.able; voice.onVoices(paint); paint();
  B.onclick = () => { paint(); D.showModal(); };
  D.onclick = e => { if (e.target === D) D.close(); }; $('vshut').onclick = () => D.close();
  $('von').onclick = () => { voice.keep({ on: !voice.set.on }); paint(); if (voice.set.on) setTimeout(test); };
  $('vname').onchange = e => { voice.keep({ name: e.target.value }); test(); };
  $('vrate').onclick = e => { const b = e.target.closest('button'); if (b) { voice.keep({ rate: +b.dataset.r }); paint(); test(); } };
  $('vagain').onclick = test;
  // The opening lessons write into their own card, so listen for it changing.
  const card = $('openings').shadowRoot?.getElementById('say'), seen = () => tab === 'openings' && !!card.offsetParent; let last = '', t;
  const read = () => {
    const c = card.cloneNode(true); c.querySelectorAll('button,svg,input,select').forEach(x => x.remove()); while (c.firstElementChild && !/^H/.test(c.firstElementChild.tagName) && c.querySelector('h2')) c.firstElementChild.remove(); c.querySelectorAll('h1,h2,h3,p,div,b,li').forEach(x => x.append('\n'));
    const x = c.textContent.replace(/[ \t]+/g, ' ').trim(); if (!seen()) return void (last = ''); if (x && x !== last) voice.speak(x, { still: seen }); last = x;
  };
  if (card) { const soon = () => { clearTimeout(t); t = setTimeout(read, 120); }; new MutationObserver(soon).observe(card, { childList: true, subtree: true, characterData: true }); new ResizeObserver(() => seen() ? soon() : last = '').observe(card); }
}
