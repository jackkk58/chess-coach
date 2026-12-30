// Reads the coach's words aloud with the voice built into the phone or computer.
const PIECE = { K: 'king', Q: 'queen', R: 'rook', B: 'bishop', N: 'knight' }, sq = s => s[0].toUpperCase() + ' ' + s[1];
const SAN = /(?<![\w/])(?:(O-O-O|O-O)|([KQRBN])([a-h]?[1-8]?)(x?)([a-h][1-8])|([a-h])x([a-h][1-8])|([a-h][1-8]))(?:=([QRBN]))?([+#]?)(?:[!?]{1,2}(?=\s|$|[.,:;)]))?(?!\w)/g;
export const spoken = t => t
  .replace(/\b\d+\s?(?:\.{1,3}|…)\s*(?=(?:O-O|[KQRBN][a-h1-8x]|[a-h][1-8x]))/g, '') // move numbers
  .replace(SAN, (_, castle, p, from, x, to, pf, pto, bare, pro, end) =>
    '\u0001' + (castle ? (castle.length > 3 ? 'castles queenside' : 'castles kingside') : p ? `${PIECE[p]} ${from ? from.toUpperCase().split('').join(' ') + ' ' : ''}${x ? 'takes' : 'to'} ${sq(to)}` : pf ? `${pf.toUpperCase()} takes ${sq(pto)}` : sq(bare))
    + (pro ? `, becoming a ${PIECE[pro]}` : '') + (end === '#' ? ', checkmate' : end ? ', check' : '') + '\u0002')
  .replace(/\u0002 \u0001/g, ', ').replace(/[\u0001\u0002]/g, '')
  .replace(/\bvs\.?(?=\s)/g, 'versus').replace(/\bXP\b/g, 'X P').replace(/\+(?=\d)/g, 'plus ').replace(/(?<=\s)-(?=\d)/g, 'minus ').replace(/(\d)–(\d)/g, '$1 to $2')
  .replace(/\s*[·|]\s*/g, '. ').replace(/\s*\n+\s*/g, '. ').replace(/([.!?:,])\s*\.(?=\s|$)/g, '$1').replace(/\s+/g, ' ').trim();

const S = window.speechSynthesis, KEY = 'chess-coach-voice';
export const able = !!(S && window.SpeechSynthesisUtterance);
export const set = { on: false, name: '', rate: 1 };
try { Object.assign(set, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
export const keep = o => { Object.assign(set, o); try { localStorage.setItem(KEY, JSON.stringify(set)); } catch {} set.on ? open() : hush(); };
export const voices = () => { const l = navigator.language || 'en', e = able ? S.getVoices().filter(v => /^en/i.test(v.lang)) : []; return e.sort((a, b) => (b.lang.replace('_', '-') === l) - (a.lang.replace('_', '-') === l) || b.default - a.default || a.name.localeCompare(b.name)); };
export const onVoices = f => able && S.addEventListener?.('voiceschanged', f);
let touched = false, wait, holding = []; // holding: some browsers drop a sentence nobody keeps a reference to
export function hush() { clearTimeout(wait); if (able) S.cancel(); }
// Browsers only allow speech after a tap, so the first tap opens the way with a silent one.
const open = () => { if (touched || !able || !set.on) return; touched = true; const u = new SpeechSynthesisUtterance(' '); u.volume = 0; S.speak(u); };
addEventListener('click', open, true);
export function speak(text, { still = () => true, polite = false, failed } = {}) {
  if (!able || !set.on || !text) return; if (polite && S.speaking) return;
  hush(); if (!touched) return;
  wait = setTimeout(() => { // the short wait lets the newest message win, and lets cancel() finish on iPhones
    if (!still() || !set.on) return; const v = voices(), pick = v.find(x => x.name === set.name) || v[0];
    holding = (spoken(text).match(/[^.!?]+[.!?]*(?:\s|$)/g) || []).filter(x => /\w/.test(x)).map(x => { const u = new SpeechSynthesisUtterance(x.trim()); if (pick) u.voice = pick; u.lang = pick?.lang || 'en-US'; u.rate = set.rate; u.onerror = e => { if (!/interrupted|canceled/.test(e.error)) failed?.(e.error); }; return u; });
    for (const u of holding) S.speak(u);
  }, 90);
}
addEventListener('pagehide', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
