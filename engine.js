// Runs Stockfish in a worker, one search at a time.
const cache = new Map();
let worker, chain = Promise.resolve(), onLine = () => {};

function attempt(make, ms) {
  return new Promise((ok, no) => {
    let w; try { w = make(); } catch (e) { return no(e); }
    const t = setTimeout(() => { w.terminate(); no(new Error('engine timed out')); }, ms);
    w.onerror = e => { clearTimeout(t); w.terminate(); no(e); };
    w.onmessage = e => { if (String(e.data).startsWith('uciok')) { clearTimeout(t); w.onerror = null; w.onmessage = m => onLine(String(m.data)); ok(w); } };
    w.postMessage('uci');
  });
}
async function bytes(url, tick) {
  const r = await fetch(url); if (!r.ok) throw new Error('HTTP ' + r.status);
  const rd = r.body.getReader(), parts = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; tick(n); }
  return parts;
}
export async function load(tick) {
  const u = f => new URL('engine/' + f, document.baseURI).href;
  let wasm;
  const ways = [
    async () => { wasm = await bytes(u('stockfish.wasm'), tick); return attempt(() => new Worker(u('stockfish.js')), 12000); },
    async () => {
      const js = await bytes(u('stockfish.js'), () => {});
      const w = URL.createObjectURL(new Blob(wasm, { type: 'application/wasm' }));
      return attempt(() => new Worker(URL.createObjectURL(new Blob(js, { type: 'text/javascript' })) + '#' + encodeURIComponent(w)), 12000);
    },
    // Plain JavaScript build, for browsers or frames that refuse WebAssembly.
    async () => attempt(() => new Worker(u('stockfish-asm.js')), 30000),
    async () => { const js = await bytes(u('stockfish-asm.js'), tick); return attempt(() => new Worker(URL.createObjectURL(new Blob(js, { type: 'text/javascript' }))), 30000); },
  ];
  let err;
  for (const w of ways) try { worker = await w(); return; } catch (e) { err = e; console.warn('Engine start failed, trying another way', e); }
  throw err;
}
function search(fen, { n = 1, ms = 400, elo = 0, depth = 0 }) {
  return new Promise(ok => {
    const lines = [];
    onLine = l => {
      if (l.startsWith('bestmove')) { onLine = () => {}; ok({ lines: lines.filter(Boolean), best: l.split(' ')[1] }); return; }
      const m = l.match(/ multipv (\d+) score (cp|mate) (-?\d+)( \w+bound)?.* pv (.+)/);
      if (m && !m[4]) lines[m[1] - 1] = { [m[2]]: +m[3], pv: m[5].trim().split(' ') };
    };
    for (const c of ['setoption name MultiPV value ' + n, 'setoption name UCI_LimitStrength value ' + !!elo,
      ...(elo ? ['setoption name UCI_Elo value ' + elo] : []), 'position fen ' + fen, 'go movetime ' + ms + (depth ? ' depth ' + depth : '')]) worker.postMessage(c);
  });
}
const queue = f => (chain = chain.then(f, f));
export const think = (fen, o) => queue(() => search(fen, o));
// Full-strength look at a position, remembered. `still` lets a stale request drop out of the queue.
export function analyse(fen, ms = 600, still = () => true) {
  const old = cache.get(fen); if (old && old.ms >= ms) return Promise.resolve(old);
  return queue(async () => {
    if (!still()) return null;
    const r = await search(fen, { n: 3, ms }); r.ms = ms; r.lines.sort((a, b) => score(b) - score(a));
    if (cache.size > 600) cache.clear(); cache.set(fen, r); return r;
  });
}
export const score = l => l.mate !== undefined ? (l.mate > 0 ? 100000 - l.mate : -100000 - l.mate) : l.cp;
export const win = l => l.mate !== undefined ? (l.mate > 0 ? 100 : 0) : 100 / (1 + Math.exp(-0.00368208 * l.cp));
