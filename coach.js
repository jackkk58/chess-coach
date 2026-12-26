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

  const say = [], rs = reply && sanLine(c.fen(), reply.pv), n = x => Math.abs(x);
  if (reply?.mate > 0) { r.tag = 'Allowed checkmate'; say.push(`Now your opponent can force checkmate${reply.mate === 1 ? ' with ' + rs[0] : ` in ${reply.mate}, starting with ${rs[0]}`}.`); }
  else if (top.mate > 0) { r.tag = 'Missed checkmate'; say.push(top.mate === 1 ? `You had checkmate on the board with ${bestSan}.` : `You could force checkmate in ${top.mate}, starting with ${bestSan}.`); }
  else {
    const gone = (m.captured ? VAL[m.captured] : 0) + (reply ? swing(c.fen(), reply.pv, me) : 0), could = swing(fen, top.pv, me);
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
