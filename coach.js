// Judges a move and says why in plain words.
import { Chess } from './chess.js';
import { analyse, win } from './engine.js';
export const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
export const mv = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
const other = c => c === 'w' ? 'b' : 'w';

export function sanLine(fen, pv, n = 6) {
  const c = new Chess(fen), out = [];
  for (const u of pv.slice(0, n)) try { out.push(c.move(mv(u)).san); } catch { break; }
  return out;
}
// Material won or lost by `side` along a line. Counted where the captures pause and again at the end; the more cautious wins.
function swing(fen, pv, side) {
  const c = new Chess(fen); let s = 0, pause = null;
  for (let i = 0; i < Math.min(pv.length, 9); i++) {
    let m; try { m = c.move(mv(pv[i])); } catch { break; }
    if (pause === null && i > 2 && !m.captured && !m.promotion) pause = s;
    s += ((m.captured ? VAL[m.captured] : 0) + (m.promotion ? VAL[m.promotion] - 1 : 0)) * (m.color === side ? 1 : -1);
  }
  return pause === null ? s : pause * s <= 0 ? 0 : Math.sign(s) * Math.min(Math.abs(s), Math.abs(pause));
}
function fork(after, m) {
  const c = new Chess(after), foe = other(m.color), hit = [];
  for (const row of c.board()) for (const p of row) if (p && p.color === foe && p.type !== 'p' && c.attackers(p.square, m.color).includes(m.to)
    && (p.type === 'k' || VAL[p.type] > VAL[m.piece] || !c.attackers(p.square, foe).length)) hit.push(NAME[p.type]);
  return hit.length > 1 ? hit : null;
}
const pts = n => n === 1 ? 'a pawn' : n === 2 ? 'about two pawns’ worth' : n < 5 ? 'about a piece’s worth' : n < 9 ? 'about a rook’s worth' : 'about a queen’s worth';

function idea(fen, u) {
  const c = new Chess(fen), m = c.move(mv(u)), home = m.color === 'w' ? '1' : '8';
  if (c.isCheckmate()) return 'It is checkmate.';
  if (m.san.startsWith('O-O')) return 'Castling gets your king safe and brings a rook into play.';
  const f = fork(m.after, m); if (f) return `It attacks your opponent’s ${f.join(' and ')} at the same time.`;
  if (m.captured) return `It takes the ${NAME[m.captured]}.`;
  if (c.isCheck()) return 'It gives check, so your opponent has to respond.';
  if ('nb'.includes(m.piece) && m.from[1] === home) return `It brings your ${NAME[m.piece]} off the back row and into the game.`;
  if (m.piece === 'p' && 'de'.includes(m.to[0]) && '45'.includes(m.to[1])) return 'It claims space in the centre.';
  const back = new Chess(fen);
  if (m.piece !== 'k' && back.attackers(m.from, other(m.color)).length && !c.attackers(m.to, other(m.color)).length) return `It moves your ${NAME[m.piece]} out of danger.`;
  return '';
}

export async function judge(fen, uci, ms = 600, still) {
  const c = new Chess(fen), me = c.turn(), a = await analyse(fen, ms, still); if (!a?.lines.length) return null;
  const m = c.move(mv(uci)), top = a.lines[0], before = win(top);
  let after, reply = null;
  if (c.isCheckmate()) after = 100; else if (c.isGameOver()) after = 50;
  else {
    const b = await analyse(c.fen(), ms, still); if (!b?.lines.length) return null;
    reply = b.lines[0]; after = 100 - win(reply);
  }
  const best = top.pv[0], loss = uci === best ? 0 : Math.max(0, before - after);
  const kind = loss >= 15 ? 'blunder' : loss >= 10 ? 'mistake' : loss >= 5 ? 'inaccuracy' : uci === best ? 'best' : 'good';
  const bestSan = sanLine(fen, [best])[0];
  const r = { kind, loss, win: after, best, bestSan, reply: reply?.pv[0] || null, tag: '', why: '',
    ok: a.lines.filter(l => before - win(l) < 5).map(l => l.pv[0]), line: sanLine(fen, top.pv).join(' ') };
  if (loss < 5) { r.why = idea(fen, uci) || (kind === 'best' ? 'That is the engine’s first choice too.' : `${bestSan} was the engine’s pick, but yours holds up well.`); return r; }

  Object.assign(r, { pv: (reply?.pv || []).slice(0, 9), mate: reply?.mate, topMate: top.mate > 0 ? top.mate : 0, cost: !!reply && (m.captured ? VAL[m.captured] : 0) + swing(c.fen(), reply.pv, me) < 0 }); // kept for explain()
  const say = [], rs = reply && sanLine(c.fen(), reply.pv), n = x => Math.abs(x);
  if (reply?.mate > 0) { r.tag = 'Allowed checkmate'; say.push(`Now your opponent can force checkmate${reply.mate === 1 ? ' with ' + rs[0] : ` in ${reply.mate}, starting with ${rs[0]}`}.`); }
  else if (top.mate > 0) { r.tag = 'Missed checkmate'; say.push(top.mate === 1 ? `You had checkmate on the board with ${bestSan}.` : `You could force checkmate in ${top.mate}, starting with ${bestSan}.`); }
  else {
    const gone = (m.captured ? VAL[m.captured] : 0) + (reply ? swing(c.fen(), reply.pv, me) : 0), could = swing(fen, top.pv, me); r.could = Math.max(0, could - Math.max(0, gone));
    if (!reply) { r.tag = 'Threw away the win'; say.push('That ends the game as a draw when you were better.'); }
    else if (gone < 0) {
      const d = new Chess(c.fen()), x = d.move(mv(reply.pv[0])), f = fork(x.after, x);
      if (x.captured && x.to === m.to) { r.tag = 'Moved into danger'; say.push(`Your ${NAME[x.captured]} on ${x.to} can be taken by ${rs[0]}.`); }
      else if (f) { r.tag = 'Walked into a fork'; say.push(`${rs[0]} attacks your ${f.join(' and ')} at once, and you can’t save both.`); }
      else if (x.captured) { r.tag = 'Left a piece hanging'; say.push(`This leaves your ${NAME[x.captured]} on ${x.to} open to ${rs[0]}.`); }
      else { r.tag = 'Missed their tactic'; say.push(`Your opponent has ${rs[0]}, and the line ${rs.join(' ')} wins material.`); }
      say.push(`It costs you ${pts(n(gone))}.`);
    } else if (could > gone && could > 0) { r.tag = 'Missed a chance to win material'; say.push(`You could have won ${pts(could)} with ${bestSan}.`); }
    else { r.tag = 'Lost ground'; say.push(`${rs[0]} is a strong answer, and your position gets worse.`); }
  }
  r.why = say.join(' '); r.idea = idea(fen, best); return r;
}
export const accuracy = rs => rs.length ? Math.round(rs.reduce((s, r) => s + Math.min(100, Math.max(0, 103.1668 * Math.exp(-0.04354 * r.loss) - 3.1669)), 0) / rs.length) : null;

/* ---------- "Explain why": the mistake played out on the board, one step at a time ---------- */
const HABIT = {
  'Allowed checkmate': 'Before every move, look at each check your opponent could give you next.',
  'Missed checkmate': 'Look at every check first. A check leaves your opponent the fewest answers.',
  'Moved into danger': 'Before you let go of a piece, ask what can take it on its new square.',
  'Walked into a fork': 'Look for squares where one enemy piece could hit two of yours, above all with a knight.',
  'Left a piece hanging': 'Before you move, ask what this piece is protecting, and whether anything of yours is already under attack.',
  'Missed their tactic': 'After you pick a move, find your opponent’s checks, captures and threats before you play it.',
  'Missed a chance to win material': 'On every turn, check which enemy pieces have no protection.',
  'Threw away the win': 'When you are winning, make sure your opponent still has a legal move, and don’t repeat the position.',
  'Lost ground': 'With no tactic around, improve your least active piece or make your king safer.',
};
const list = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0];
const xy = s => [s.charCodeAt(0), +s[1]];
const between = (a, s, b) => { const [x, y] = xy(a), [u, v] = xy(s), [p, q] = xy(b); return (u - x) * (q - y) === (v - y) * (p - x) && (u - x) * (u - p) + (v - y) * (v - q) < 0; };

function cause(b, c, m, x, r) {
  const miss = r.tag === 'Missed checkmate' ? `You could force checkmate from here, and ${m.san} lets that go.` : '', why = causes(b, c, m, x, r); return miss && r.cost ? `${miss} Also, ${/^(Your|Their) /.test(why) ? why[0].toLowerCase() + why.slice(1) : why}` : miss || why;
}
function causes(b, c, m, x, r) { // what the move did to allow the reply x; every claim is read off the board
  const me = m.color, foe = other(me), my = `your ${NAME[m.piece]}`;
  if (x && (r.cost || r.mate > 0)) {
    if (r.mate === 1) return `${m.san} leaves your king open to ${x.san}, which is checkmate.`;
    if (r.mate > 0 && !x.captured) return `${m.san} lets your opponent start a forced checkmate. Your king can’t get away from it.`;
    if (x.captured && !x.flags.includes('e')) {
      const S = x.to, P = NAME[x.captured], by = `${NAME[x.piece]} on ${x.from}`, had = b.attackers(S, me), has = c.attackers(S, me), bare = !has.length;
      if (S === m.to) return `${m.san} puts your ${P} where their ${by} can take it` + (bare ? ', and nothing of yours protects it.' : VAL[x.piece] < VAL[x.captured] && x.piece !== 'k' ? `. You can take back, but their ${NAME[x.piece]} is worth less than your ${P}.` : '. It has some protection, but not enough.');
      if (had.includes(m.from) && !has.includes(m.to)) return `${my[0].toUpperCase() + my.slice(1)} on ${m.from} was protecting your ${P} on ${S}. ${bare ? 'After it moved, nothing was.' : 'After it moved, the protection left was not enough.'}`;
      if (!b.attackers(S, foe).includes(x.from) && 'brq'.includes(x.piece) && between(x.from, m.from, S)) return `${my[0].toUpperCase() + my.slice(1)} on ${m.from} was blocking their ${by}. Moving it opened the way to your ${P} on ${S}.`;
      if (b.attackers(S, foe).includes(x.from)) return `Their ${by} was already attacking your ${P} on ${S}, and ${m.san} doesn’t deal with that.` + (bare ? ` Nothing protects the ${P}.` : '');
      return `${m.san} lets their ${by} take your ${P} on ${S}.`;
    }
    const f = fork(x.after, x); if (f) return `${m.san} leaves your ${list(f)} where one piece can attack them together.`;
    return `${m.san} allows a run of moves that costs you material.`;
  }
  if (r.could) return `There was a chance to win ${pts(r.could)} here, and ${m.san} lets it go.`;
  if (!x) return `${m.san} ends the game as a draw when you were better.`;
  return `${m.san} doesn’t lose a piece, but your opponent gets the better game after it.`;
}
function step(x, me, first) { // one move of the line, in words
  const mine = x.color === me, c = new Chess(x.after), out = [], who = mine ? 'your opponent’s' : 'your', f = fork(x.after, x);
  if (c.isCheckmate()) return 'That is checkmate.';
  if (x.captured) out.push(mine ? `You take their ${NAME[x.captured]}.` : `They take your ${NAME[x.captured]}.`);
  if (x.promotion) out.push(`The pawn becomes a ${NAME[x.promotion]}.`);
  if (f) out.push(`It attacks ${who} ${list(f)} at the same time.`); else if (c.isCheck()) out.push(mine ? 'It gives check.' : 'Your king is in check.');
  if (mine && new Chess(x.before).moves().length === 1) out.push('It is your only legal move.');
  return out.join(' ') || (mine ? 'This is your best answer.' : first ? 'This is their strongest answer.' : 'They carry on with the plan.');
}
// Steps: { t: heading, x: words, fen, last: squares of the move just played, arrow: [move, 'reply' | 'best'], best: true if it gives the answer away }
export function explain(fen, uci, r) {
  const b = new Chess(fen), me = b.turn(), c = new Chess(fen), m = c.move(mv(uci)), k = new Chess(m.after), line = [];
  for (const u of r.pv) try { line.push(k.move(mv(u))); } catch { break; }
  const worth = x => (x.captured ? VAL[x.captured] : 0) + (x.promotion ? VAL[x.promotion] - 1 : 0), net = n => line.slice(0, n).reduce((s, x) => s + worth(x) * (x.color === me ? 1 : -1), worth(m));
  let n = Math.min(1, line.length);
  if (r.mate > 0) n = Math.min(line.length, r.mate * 2 - 1);
  else if (r.cost) { // up to the capture where the exchanges settle
    const stop = line.findIndex((x, i) => i > 2 && !worth(x)), last = z => line.slice(0, z).findLastIndex(worth) + 1;
    n = last(stop < 0 ? line.length : stop); if (net(n) >= 0) n = last(line.length); n = n || 1;
    for (let i = 1; i < n; i++) if (net(i) < 0 && net(i) <= net(n) + 1 && !worth(line[i])) { n = i; break; } // stop once the damage is done
  }
  const from = Math.round(r.win + r.loss), odds = r.mate > 0 ? '' : `\nThe engine puts your winning chances at ${from}% before this move and ${Math.round(r.win)}% after it.`;
  const out = [{ t: `What went wrong with ${m.san}`, x: cause(b, c, m, line[0], r) + odds, fen: m.after, last: [m.from, m.to], arrow: line[0] && [r.pv[0], 'reply'] }];
  line.slice(0, n).forEach((x, i) => out.push({ t: x.color === me ? `You play ${x.san}` : `They play ${x.san}`, x: step(x, me, !i), fen: x.after, last: [x.from, x.to] }));
  const cnt = (col, all = [m, ...line.slice(0, n)]) => all.filter(x => x.captured && x.color === col).map(x => x.captured), lost = cnt(other(me)), got = cnt(me);
  for (let i = got.length; i--;) { const j = lost.indexOf(got[i]); if (j >= 0) { lost.splice(j, 1); got.splice(i, 1); } } // even trades cancel out
  const names = a => list(['q', 'r', 'b', 'n', 'p'].filter(t => a.includes(t)).map(t => { const q = a.filter(y => y === t).length; return q > 1 ? `${q === 2 ? 'two' : q} ${NAME[t]}s` : `a ${NAME[t]}`; }));
  if (r.cost && net(n) < 0 && lost.length && ![m, ...line.slice(0, n)].some(x => x.promotion)) out.at(-1).x += `\nAdd it up: you lose ${names(lost)}${got.length ? ` and only get ${names(got)}` : ' for nothing'}.`;
  const tip = HABIT[r.tag] ? `\nRemember: ${HABIT[r.tag]}` : '', did = idea(fen, r.best), gain = r.topMate > 1 ? `It forces checkmate in ${r.topMate}.` : r.topMate ? '' : r.could && !did.startsWith('It takes') ? `It wins ${pts(r.could)}.` : '';
  out.tip = tip;
  out.push({ best: true, t: `Better was ${r.bestSan}`, x: ([did, gain].filter(Boolean).join(' ') || 'It keeps your position in better shape.') + (r.topMate === 1 ? '' : `\nThe game could go on: ${r.line.split(' ').slice(0, 4).join(' ')}.`) + tip, fen, arrow: [r.best, 'best'] });
  return out;
}
