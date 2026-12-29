// The 3D board. board.js owns the rules and the game state; this file only draws it and reports which square was touched.
import * as T from './three.js';
const F = 'abcdefgh', H = .55; // H: how far a held piece floats above the board
const spot = s => [F.indexOf(s[0]) - 3.5, 4.5 - s[1]];
const calm = matchMedia('(prefers-reduced-motion:reduce)');

/* Pieces: each is one merged shape, about a square wide. Points are [radius, height]. */
const FOOT = [[0, 0], [.36, 0], [.37, .05], [.35, .1], [.3, .13], [.31, .17], [.27, .21]];
const lathe = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), 40);
const ball = (r, y, x = 0, z = 0) => new T.SphereGeometry(r, 20, 14).translate(x, y, z);
const box = (w, h, d, y, x = 0, z = 0) => new T.BoxGeometry(w, h, d).translate(x, y, z);
const around = (n, f) => Array.from({ length: n }, (_, i) => f(i * 2 * Math.PI / n));
function horse() {
  const s = new T.Shape();
  s.moveTo(-.2, .16); s.quadraticCurveTo(-.3, .5, -.17, .76); s.quadraticCurveTo(-.11, .9, -.02, .93); s.lineTo(.0, 1.05); s.lineTo(.08, .93);
  s.quadraticCurveTo(.17, .86, .22, .76); s.lineTo(.36, .6); s.quadraticCurveTo(.4, .53, .35, .48); s.quadraticCurveTo(.29, .43, .23, .48);
  s.quadraticCurveTo(.15, .54, .05, .53); s.quadraticCurveTo(.08, .44, .16, .36); s.quadraticCurveTo(.24, .27, .21, .16); s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelThickness: .06, bevelSize: .035, bevelSegments: 4, curveSegments: 10 }).translate(0, 0, -.08);
  return [lathe([...FOOT, [.25, .22], [0, .22]]), g, ball(.032, .76, .1, .145), ball(.032, .76, .1, -.145), ...[0, 1, 2, 3].map(i => box(.09, .1, .1, .42 + i * .14, [-.275, -.265, -.225, -.14][i]))];
}
const SHAPES = {
  p: () => [lathe([...FOOT, [.17, .27], [.12, .4], [.11, .48], [.2, .52], [.2, .55], [.11, .58], [0, .58]]), ball(.175, .7)],
  r: () => [lathe([...FOOT, [.22, .28], [.19, .5], [.19, .62], [.27, .68], [.28, .72], [.28, .8], [.19, .8], [.19, .74], [0, .74]]), ...around(6, a => box(.11, .12, .13, .84, .225, 0).rotateY(a))],
  n: horse,
  b: () => [lathe([...FOOT, [.18, .29], [.12, .5], [.11, .62], [.21, .66], [.21, .69], [.12, .72], [.17, .8], [.185, .88], [.15, .98], [.07, 1.08], [0, 1.1]]), ball(.055, 1.13), box(.03, .2, .3, .98, .13).rotateZ(.0)],
  q: () => [lathe([...FOOT, [.2, .3], [.13, .58], [.12, .78], [.23, .83], [.23, .87], [.14, .9], [.17, 1.02], [.25, 1.16], [.2, 1.17], [.12, 1.12], [0, 1.16]]), ...around(9, a => ball(.042, 1.18, .23).rotateY(a)), ball(.075, 1.23)],
  k: () => [lathe([...FOOT, [.21, .31], [.14, .62], [.13, .86], [.24, .91], [.24, .95], [.15, .98], [.18, 1.1], [.22, 1.22], [.17, 1.27], [0, 1.31]]), box(.07, .24, .07, 1.42), box(.2, .07, .07, 1.44)]
};
const shape = t => T.toCreasedNormals(T.mergeGeometries(SHAPES[t]().map(g => { const n = g.index ? g.toNonIndexed() : g; n.clearGroups(); return n; })), .7);

export function create(wrap, { pick, turned }) {
  const cv = document.createElement('canvas'); cv.id = 'b3'; cv.setAttribute('aria-hidden', 'true');
  const gl = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); // throws when the device has no WebGL
  wrap.append(cv);
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.NeutralToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 1, 80);
  const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; scene.environmentIntensity = .32; pm.dispose();
  scene.add(new T.HemisphereLight(0xfff4ea, 0x5a2a30, .45));
  const sun = new T.DirectionalLight(0xffefd8, 2.1); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 4; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 30 }); scene.add(sun);

  /* The top of the board is one picture, redrawn when the position changes. */
  const pic = document.createElement('canvas'), PX = 128, W = 9.2; pic.width = pic.height = Math.round(W * PX);
  const g = pic.getContext('2d'), tex = new T.CanvasTexture(pic); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = gl.capabilities.getMaxAnisotropy();
  const wood = new T.MeshStandardMaterial({ color: 0x4d1921, roughness: .45 });
  const base = new T.Mesh(new T.BoxGeometry(W, .4, W), [wood, wood, new T.MeshStandardMaterial({ map: tex, roughness: .6 }), wood, wood, wood]);
  base.position.y = -.2; base.receiveShadow = true; scene.add(base);

  const mats = { w: new T.MeshStandardMaterial({ color: 0xe9d3ae, roughness: .42 }), b: new T.MeshStandardMaterial({ color: 0x35262a, roughness: .3 }) };
  const geo = {}; let men = [], gone = [], v = { pieces: [] }, side = null, hold = null, raf = 0, last = 0;
  const HOME = 1.0; let yaw = 0, wantYaw = 0, tilt = HOME; // yaw is measured from White's side, tilt up from the horizon

  function paint() {
    const css = getComputedStyle(document.documentElement), li = css.getPropertyValue('--li') || '#f6e0d6', dk = css.getPropertyValue('--dk') || '#bb5d54';
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#4d1921'; g.fillRect(0, 0, pic.width, pic.height); g.scale(PX, PX); g.translate(W / 2, W / 2);
    g.strokeStyle = '#e9b93a'; g.lineWidth = .06; g.strokeRect(-4.04, -4.04, 8.08, 8.08);
    const ring = (x, z, c) => { g.strokeStyle = c; g.lineWidth = .09; g.strokeRect(x - .45, z - .45, .9, .9); };
    for (let i = 0; i < 64; i++) {
      const s = F[i % 8] + (8 - (i >> 3)), [x, z] = spot(s), d = (i + (i >> 3)) % 2;
      g.fillStyle = s === v.sel ? '#ffc93c' : v.last?.includes(s) ? (d ? '#f3bf3f' : '#ffe28f') : d ? dk : li; g.fillRect(x - .5, z - .5, 1.003, 1.003);
      if (s === v.sel) ring(x, z, '#281618'); if (s === v.look) ring(x, z, '#1559b7'); if (s === v.check) ring(x, z, '#d3001f'); if (s === v.focus) ring(x, z, '#281618');
      const to = v.to?.find(t => t.to === s);
      if (to) { g.beginPath(); g.arc(x, z, to.captured ? .43 : .15, 0, 7); g.fillStyle = g.strokeStyle = '#281618b0'; g.lineWidth = .07; to.captured ? g.stroke() : g.fill(); }
    }
    for (const [u, c] of v.arrows || []) {
      const [x, y] = spot(u.slice(0, 2)), [X, Y] = spot(u.slice(2, 4)), a = Math.atan2(Y - y, X - x), n = Math.hypot(X - x, Y - y);
      g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = .9; g.fillStyle = c; g.fillRect(.36, -.09, n - .76, .18); g.beginPath(); g.moveTo(n - .02, 0); g.lineTo(n - .42, .25); g.lineTo(n - .42, -.25); g.fill(); g.restore();
    }
    g.save(); if (side === 'b') g.rotate(Math.PI); g.fillStyle = '#f3d9cf'; g.font = '700 .3px "Alegreya Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 8; i++) { g.fillText(F[side === 'b' ? 7 - i : i], i - 3.5, 4.31); g.fillText(side === 'b' ? i + 1 : 8 - i, -4.31, i - 3.5); }
    g.restore(); tex.needsUpdate = true;
  }

  /* Line the pieces up with the new position: keep those already in place, slide the ones that moved, take the rest off. */
  function setMen() {
    const want = v.pieces.map(([s, k]) => ({ s, k })), next = [];
    const take = (w, ok) => { const i = men.findIndex(m => m.k === w.k && ok(m)); if (i < 0) return false; const [m] = men.splice(i, 1); m.s = w.s; next.push(m); w.done = true; return true; };
    for (const w of want) take(w, m => m.s === w.s);
    for (const w of want) if (!w.done && w.s === v.last?.[1]) take(w, m => m.s === v.last[0]);
    for (const w of want) if (!w.done) take(w, () => true);
    for (const w of want) if (!w.done) {
      const m = new T.Mesh(geo[w.k[1]] ??= shape(w.k[1]), mats[w.k[0]]); m.castShadow = m.receiveShadow = true;
      m.rotation.y = w.k[1] === 'n' ? (w.k[0] === 'w' ? .62 : .62 + Math.PI) : w.k[1] === 'b' ? (w.k[0] === 'w' ? .8 : .8 + Math.PI) : 0;
      const [x, z] = spot(w.s); m.position.set(x, 0, z); scene.add(m); next.push({ s: w.s, k: w.k, m });
    }
    gone.push(...men); men = next;
    for (const o of men) { const [x, z] = spot(o.s); o.x = x; o.z = z; o.far = Math.hypot(o.m.position.x - x, o.m.position.z - z); }
  }

  const p3 = new T.Vector3(), up = new T.Vector3(), aim = new T.Vector3(), dir = new T.Vector3(), CORNERS = [];
  for (const x of [-1, 1]) for (const z of [-1, 1]) CORNERS.push([x * W / 2, -.4, z * W / 2], [x * 3.8, 1.35, z * 3.8]);
  function look() { // stand just far enough back for the whole board to fit
    dir.set(Math.sin(yaw) * Math.cos(tilt), Math.sin(tilt), Math.cos(yaw) * Math.cos(tilt)); aim.set(0, 0, 0); let d = 20;
    const t = Math.tan(cam.fov * Math.PI / 360);
    for (let i = 0; i < 9; i++) {
      cam.position.copy(aim).addScaledVector(dir, d); cam.lookAt(aim); cam.updateMatrixWorld();
      let a = 9, b = -9, l = 9, r = -9; for (const c of CORNERS) { p3.set(...c).project(cam); a = Math.min(a, p3.y); b = Math.max(b, p3.y); l = Math.min(l, p3.x); r = Math.max(r, p3.x); }
      up.set(0, 1, 0).applyQuaternion(cam.quaternion); aim.addScaledVector(up, (a + b) / 2 * d * t);
      up.set(1, 0, 0).applyQuaternion(cam.quaternion); aim.addScaledVector(up, (l + r) / 2 * d * t * cam.aspect);
      d *= Math.max(b - a, r - l) / 2 / .99;
    }
    cam.position.copy(aim).addScaledVector(dir, d); cam.lookAt(aim); cam.updateMatrixWorld();
    sun.position.set(-8, 10, 3).applyAxisAngle(p3.set(0, 1, 0), yaw); // the light stays over the viewer's left shoulder
  }

  function frame(t) {
    raf = 0; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; let busy = false; const k = calm.matches ? 1 : 1 - Math.exp(-dt * 13);
    const turn = wantYaw - yaw; if (Math.abs(turn) > .002) { yaw += turn * (calm.matches ? 1 : 1 - Math.exp(-dt * 7)); busy = true; } else yaw = wantYaw;
    for (const o of men) {
      const p = o.m.position; if (hold?.on && hold.o === o) continue;
      const dx = o.x - p.x, dz = o.z - p.z, left = Math.hypot(dx, dz);
      if (left > .004) { p.x += dx * k; p.z += dz * k; busy = true; } else { p.x = o.x; p.z = o.z; }
      const y = o.far > .05 && left > .03 && !calm.matches ? Math.sin(Math.min(1, left / o.far) * Math.PI) * (o.k[1] === 'n' ? 1 : .3) : o.s === v.sel ? .16 : 0;
      if (Math.abs(y - p.y) > .003) { p.y += (y - p.y) * Math.max(k, .3); busy = true; } else p.y = y;
    }
    gone = gone.filter(o => { const s = calm.matches ? 0 : o.m.scale.x - dt * 5; if (s <= .05) { scene.remove(o.m); return false; } o.m.scale.setScalar(s); busy = true; return true; });
    look(); gl.render(scene, cam); if (busy) wake();
  }
  const wake = () => { if (!raf && cv.clientWidth) raf = requestAnimationFrame(frame); };

  /* Touch: tap or drag a piece to move it, drag anywhere else to turn the board. */
  const ray = new T.Raycaster(), n2 = new T.Vector2(), flat = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const cast = e => { const b = cv.getBoundingClientRect(); n2.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); look(); ray.setFromCamera(n2, cam); };
  const ground = h => { flat.constant = -h; return ray.ray.intersectPlane(flat, p3); };
  const square = q => q && Math.abs(q.x) < 4 && Math.abs(q.z) < 4 ? F[Math.floor(q.x + 4)] + (8 - Math.floor(q.z + 4)) : null;
  const hit = e => { cast(e); const m = ray.intersectObjects(men.map(o => o.m))[0]; return [m && men.find(o => o.m === m.object).s, square(ground(0))]; }; // the piece touched, then the square behind it
  cv.addEventListener('pointerdown', e => {
    if (e.button || hold) return; const [a, b] = hit(e), s = pick.first(a, b);
    hold = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: wantYaw, tilt, s }; cv.setPointerCapture(e.pointerId);
    if (pick.mine(s) && !pick.target(s)) { hold.o = men.find(o => o.s === s); hold.again = v.sel === s; pick.select(s); }
  });
  cv.addEventListener('pointermove', e => {
    if (!hold || e.pointerId !== hold.id) return; const dx = e.clientX - hold.x, dy = e.clientY - hold.y;
    if (!hold.on && Math.hypot(dx, dy) < 7) return; hold.on = true;
    if (hold.o) { cast(e); const q = ground(.25); if (q) hold.o.m.position.set(Math.max(-4.4, Math.min(4.4, q.x)), H, Math.max(-4.4, Math.min(4.4, q.z))); }
    else { yaw = wantYaw = hold.yaw - dx * .009; tilt = Math.max(.42, Math.min(1.5, hold.tilt + dy * .007)); turned(true); }
    wake();
  });
  cv.addEventListener('pointerup', e => {
    if (!hold || e.pointerId !== hold.id) return; const h = hold; hold = null;
    if (h.o && h.on) { cast(e); const s = square(ground(.25)); h.o.far = 0; if (!s || s === h.s || !pick.go(h.s, s, true)) pick.select(null); }
    else if (h.o) { if (h.again) pick.select(null); } else if (!h.on) pick.tap(h.s);
    wake();
  });
  cv.addEventListener('pointercancel', () => { if (hold?.o) { hold = null; pick.select(null); } hold = null; });
  cv.addEventListener('webglcontextrestored', () => { paint(); wake(); });
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (w && h) { cam.aspect = w / h; cam.updateProjectionMatrix(); gl.setSize(w, h, false); if (raf) cancelAnimationFrame(raf); frame(performance.now()); } };
  new ResizeObserver(size).observe(cv);
  document.fonts?.ready.then(() => { paint(); wake(); });

  const home = () => { const h = side === 'b' ? Math.PI : 0; yaw = Math.atan2(Math.sin(yaw - h), Math.cos(yaw - h)) + h; wantYaw = h; tilt = HOME; turned(false); wake(); };
  return {
    home,
    draw(o) { const first = side === null, spun = o.side !== side; v = o; side = o.side; if (spun) { if (first) yaw = side === 'b' ? Math.PI : 0; home(); } setMen(); paint(); wake(); }
  };
}
