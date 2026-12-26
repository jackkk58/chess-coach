// Mistakes and finished games: saved to the viewer's private rows, with a copy in this browser.
const KEY = 'chess-coach-items';
export const items = new Map();
export let synced = false; // true once saved rows have been read, or when there are none to read
let db, base, changed = () => {};
try { for (const x of JSON.parse(localStorage.getItem(KEY) || '[]')) items.set(x.id, x); } catch {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify([...items.values()])); } catch {} };
const strip = ({ unsent, ...x }) => x;
const busy = new Map();
function send(x) {
  if (!db) return;
  const p = (busy.get(x.id) || Promise.resolve()).then(() => db.doc(base + '/' + x.id).set(strip(x)))
    .then(() => { if (items.get(x.id) === x) { delete x.unsent; keep(); } }).catch(e => console.warn('Not synced yet', e));
  busy.set(x.id, p);
}
export function put(x) { x = { ...x, unsent: true }; items.set(x.id, x); keep(); send(x); changed(); }
export async function connect(cb) {
  changed = cb;
  try {
    const [d, u] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]);
    const id = d && u && await u.id(); if (!id) { synced = true; return changed(); }
    db = d; base = 'data/users/' + id;
    for (const x of items.values()) if (x.unsent && x.id !== 'openings') send(x);
    db.collection(base).onSnapshot(s => {
      if (s.metadata?.fromCache) return;
      const first = !synced; synced = true;
      if (first) items.delete('openings'); // merged with this browser's copy by the app, never overwritten by it
      for (const [k, x] of items) if (!x.unsent) items.delete(k);
      for (const doc of s.docs) if (!items.get(doc.id)?.unsent) items.set(doc.id, { ...doc.data(), id: doc.id });
      keep(); changed();
    }, e => console.warn('Sync stopped', e));
  } catch (e) { synced = true; changed(); console.warn('Saving in this browser only', e); }
}
