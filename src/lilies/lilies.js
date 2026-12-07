// ASCII Lilies: Rohit's bouquet, ported to a reusable engine.
// A bouquet is painted into a small offscreen buffer (S x S pixels per
// character cell), then every cell is drawn as a glyph whose shape follows
// coverage and whose colour follows the painted colour.
//
// startLilies(canvas, opts) -> { replay(), stop(), time() }
//   opts.background  CSS colour behind the glyphs (default '#000')
//   opts.stars       draw the faint breathing background glyphs (default true)
//   opts.starColor   (alpha 0..1) => CSS colour for those glyphs (default grey)
//   opts.quantize    optional (r,g,b) => [r,g,b] colour mapper
//   opts.frozen      number of seconds to freeze at (default: live)
//   opts.onBloom     called once when the last lily has opened
//   opts.scale       bouquet size relative to the default framing (default 1)
//   opts.baseline    vertical position of the stem base, 0..1 (default 0.93)
//   opts.fitWidth    size the bouquet from the canvas width alone (default false)
//   opts.centerX     horizontal position of the stem base, 0..1 (default 0.5)

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const lerp = (a, b, k) => a + (b - a) * k;
const prog = (t, t0, d) => clamp((t - t0) / d, 0, 1);
const easeOut = x => 1 - Math.pow(1 - x, 3);
const easeInOut = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

function bez(p, s) {
  const u = 1 - s;
  return [
    u * u * u * p[0] + 3 * u * u * s * p[2] + 3 * u * s * s * p[4] + s * s * s * p[6],
    u * u * u * p[1] + 3 * u * u * s * p[3] + 3 * u * s * s * p[5] + s * s * s * p[7]
  ];
}
function bezTan(p, s) {
  const u = 1 - s;
  const x = 3 * u * u * (p[2] - p[0]) + 6 * u * s * (p[4] - p[2]) + 3 * s * s * (p[6] - p[4]);
  const y = 3 * u * u * (p[3] - p[1]) + 6 * u * s * (p[5] - p[3]) + 3 * s * s * (p[7] - p[5]);
  const l = Math.hypot(x, y) || 1;
  return [x / l, y / l];
}

const C = {
  stem: hex('#9ccf3a'), stemDark: hex('#7fb532'),
  leafA: hex('#5f9c2e'), leafB: hex('#76b236'),
  budGreen: hex('#c2df3e'), budHi: hex('#e6f27a'),
  budTan: hex('#c99a7c'), budPink: hex('#d98e9c'),
  white: hex('#f6e8e4'), whitePink: hex('#fbd6dc'),
  pBase: hex('#fff4f0'), pInner: hex('#fcc4d4'), pMid: hex('#ff73a6'), pTip: hex('#fb6c9e'),
  rib: hex('#cf4f7f'), spot: hex('#a8336a'),
  center: hex('#c9d65a'), filament: hex('#e6eeb4'), anther: hex('#a85a2c')
};

function buildBouquet() {
  const R = mulberry32(20261205);
  const rr = (a, b) => a + (b - a) * R();
  const stems = [], leaves = [], heads = [];
  const N = 13;
  const roles = ['filler', 'lily', 'bud', 'filler', 'lily', 'bud', 'lily', 'filler', 'lily', 'bud', 'lily', 'filler', 'bud'];

  function addHead(stem, kind) {
    const tip = bez(stem.p, 1), tan = bezTan(stem.p, 1);
    const h = {
      stem, kind, tip, tan,
      tBud: stem.t0 + stem.dur * 0.92 + rr(0, 0.25),
      len: rr(0.08, 0.1), wid: rr(0.022, 0.027),
      tColor: rr(3.0, 3.9),
      final: R() < 0.5 ? C.budTan : C.budPink
    };
    if (kind === 'bud' && R() < 0.4) h.final = C.budGreen;
    if (kind === 'lily') {
      h.R = rr(0.165, 0.19);
      h.rot = rr(0, Math.PI * 2);
      h.tilt = rr(0.7, 1);
      h.tiltAng = rr(0, Math.PI);
      h.jit = Array.from({ length: 6 }, () => rr(-0.12, 0.12));
      h.stam = Array.from({ length: 6 }, () => [rr(0, Math.PI * 2), rr(0.3, 0.45)]);
      h.final = C.budPink;
    }
    if (kind === 'filler') {
      h.tBud = stem.t0 + stem.dur + rr(1.4, 2.6);
      h.dots = [];
      const sprays = 3 + Math.floor(R() * 3);
      const base = Math.atan2(tan[1], tan[0]);
      for (let s = 0; s < sprays; s++) {
        const a = base + rr(-1.1, 1.1), L = rr(0.04, 0.08), bend = rr(-0.6, 0.6);
        const n = 3 + Math.floor(R() * 3);
        for (let k = 1; k <= n; k++) {
          const f = k / n, aa = a + bend * f;
          h.dots.push({
            x: Math.cos(aa) * L * f, y: Math.sin(aa) * L * f,
            r: rr(0.011, 0.019), d: rr(0, 0.6), pink: R() < 0.25
          });
        }
      }
    }
    heads.push(h);
  }

  function addLeaves(stem, s0, s1, step, scale) {
    let side = R() < 0.5 ? -1 : 1;
    for (let s = s0; s < s1; s += step * rr(0.75, 1.25)) {
      const k = (s - s0) / (s1 - s0);
      leaves.push({
        stem, s, side,
        ang: rr(0.5, 0.85),
        len: lerp(0.065, 0.03, k) * scale * rr(0.8, 1.2),
        wid: rr(0.009, 0.013) * scale,
        bend: rr(0.1, 0.35),
        t: stem.t0 + stem.dur * s + rr(0.15, 0.5),
        col: mix(C.leafA, C.leafB, R())
      });
      side = -side;
    }
  }

  for (let i = 0; i < N; i++) {
    const f = i / (N - 1) - 0.5;
    const tx = f * 0.56 + rr(-0.03, 0.03);
    const ty = 0.86 - Math.pow(Math.abs(f) * 2, 1.5) * 0.26 + rr(-0.06, 0.05);
    const bx = rr(-0.012, 0.012);
    const stem = {
      p: [bx, 0, bx * 1.2 + f * 0.015, 0.24, tx * 0.3, ty * 0.6, tx, ty],
      t0: rr(0, 0.25), dur: rr(0.95, 1.25), w: 0.0085,
      col: mix(C.stem, C.stemDark, R())
    };
    stems.push(stem);
    addLeaves(stem, 0.26, 0.74, 0.06, 1);
    addHead(stem, roles[i]);

    const nb = R() < 0.45 ? 2 : 1;
    for (let b = 0; b < nb; b++) {
      const s = rr(0.5, 0.8);
      const o = bez(stem.p, s), tn = bezTan(stem.p, s);
      const side = (f === 0 ? (R() < 0.5 ? -1 : 1) : Math.sign(f)) * (R() < 0.75 ? 1 : -1);
      const a = Math.atan2(tn[1], tn[0]) - side * rr(0.35, 0.75);
      const L = rr(0.09, 0.17);
      const e = [o[0] + Math.cos(a) * L, o[1] + Math.sin(a) * L];
      const m = [o[0] + Math.cos(a) * L * 0.5 + side * 0.01, o[1] + Math.sin(a) * L * 0.5 + 0.01];
      const br = {
        p: [o[0], o[1], m[0], m[1], m[0], m[1], e[0], e[1]],
        t0: stem.t0 + stem.dur * s * 0.8, dur: rr(0.5, 0.8), w: 0.006,
        col: mix(C.stem, C.stemDark, R()), branch: true
      };
      stems.push(br);
      addLeaves(br, 0.3, 0.7, 0.3, 0.55);
      addHead(br, R() < 0.5 ? 'filler' : 'bud');
    }
  }

  const lilies = heads.filter(h => h.kind === 'lily');
  const order = lilies.map((h, i) => [R(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  order.forEach((idx, k) => {
    const h = lilies[idx];
    h.tOpen = 4.2 + k * 0.62 + rr(-0.1, 0.1);
    h.openDur = rr(1.5, 1.9);
    h.tColor = Math.min(h.tColor, h.tOpen - 0.9);
  });
  lilies.sort((a, b) => a.tOpen - b.tOpen);
  const others = heads.filter(h => h.kind !== 'lily');
  const bloomEnd = Math.max(...lilies.map(h => h.tOpen + h.openDur));
  return { stems, leaves, others, lilies, bloomEnd };
}

const B = buildBouquet();
export const BLOOM_SECONDS = B.bloomEnd;

const G0 = ['.', ':', '`', ','];
const G1 = ['c', 'x', ':', 'o'];
const G2 = ['o', 'x', 'X', 'o', 'x'];
const G3 = ['X', 'O', '0', 'x', 'o', 'X'];
function hash(a, b, c) {
  let h = Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791);
  h = Math.imul(h ^ (h >>> 13), 0x5bd1e995);
  return (h ^ (h >>> 15)) >>> 0;
}

export function startLilies(cv, opts = {}) {
  const background = opts.background ?? '#000';
  const showStars = opts.stars ?? true;
  const starColor = opts.starColor ?? null;
  const quantize = opts.quantize ?? null;
  const scaleK = opts.scale ?? 1;
  const baseline = opts.baseline ?? 0.93;
  const centerX = opts.centerX ?? 0.5;
  const fitWidth = opts.fitWidth ?? false;
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frozen = opts.frozen ?? (reduced ? 12 : null);

  const ctx = cv.getContext('2d');
  const scene = document.createElement('canvas');
  const sctx = scene.getContext('2d', { willReadFrequently: true });
  const S = 3;
  let dpr, W, H, fontSize, font, cellW, cellH, cols, rows, P, cx, baseY, stars = [];
  let start = performance.now();
  let raf = 0, alive = true, bloomed = false;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = cv.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    W = w; H = h;
    fontSize = clamp(Math.floor(Math.min(w / 100, h / 85)), 5, 11);
    font = `bold ${fontSize}px Menlo, Consolas, "DejaVu Sans Mono", monospace`;
    sctx.font = font;
    cellW = sctx.measureText('M').width || fontSize * 0.6;
    cellH = fontSize;
    cols = Math.ceil(w / cellW);
    rows = Math.ceil(h / cellH);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    scene.width = cols * S;
    scene.height = rows * S;
    P = (fitWidth ? w * 1.05 : Math.min(h * 0.8, w * 1.05)) * scaleK;
    cx = w * centerX;
    baseY = h * baseline;
    const sr = mulberry32(99);
    stars = [];
    const n = Math.floor(cols * rows * 0.0035);
    for (let i = 0; i < n; i++) {
      stars.push({
        c: Math.floor(sr() * cols), r: Math.floor(sr() * rows),
        ch: '.,`\'xc:'[Math.floor(sr() * 7)],
        ph: sr() * Math.PI * 2, sp: 0.3 + sr() * 0.9, b: 40 + sr() * 50
      });
    }
  }

  const sway = (y, t) => (0.007 * Math.sin(t * 0.7) + 0.003 * Math.sin(t * 1.6 + y * 3)) * y * y;
  const toScreen = (pt, t) => [cx + (pt[0] + sway(pt[1], t)) * P, baseY - pt[1] * P];
  const sdir = d => [d[0], -d[1]];

  function drawStem(g, st, t) {
    const gr = easeOut(prog(t, st.t0, st.dur));
    if (gr <= 0) return;
    const n = 28;
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const q = toScreen(bez(st.p, gr * i / n), t);
      i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]);
    }
    g.lineWidth = Math.max(st.w * P, cellW * 1.05);
    g.lineCap = 'round';
    g.strokeStyle = css(st.col);
    g.stroke();
  }

  function blade(g, len, wid, bend) {
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(len * 0.4, wid + bend * len, len, bend * len * 0.8);
    g.quadraticCurveTo(len * 0.4, -wid + bend * len, 0, 0);
    g.closePath();
  }

  function drawLeaf(g, lf, t) {
    const k = easeOut(prog(t, lf.t, 0.7));
    if (k <= 0) return;
    const o = toScreen(bez(lf.stem.p, lf.s), t);
    const tn = sdir(bezTan(lf.stem.p, lf.s));
    const a = Math.atan2(tn[1], tn[0]) + lf.side * lf.ang;
    g.save();
    g.translate(o[0], o[1]);
    g.rotate(a);
    blade(g, lf.len * P * k, Math.max(lf.wid * P, cellH * 0.45) * k, lf.side * lf.bend * 0.3);
    g.fillStyle = css(lf.col);
    g.fill();
    g.restore();
  }

  const budColour = (h, t) => mix(C.budGreen, h.final, easeInOut(prog(t, h.tColor, 1.3)));

  function drawBud(g, h, t) {
    const k = easeOut(prog(t, h.tBud, 0.9));
    if (k <= 0) return;
    const o = toScreen(h.tip, t);
    const d = sdir(h.tan);
    const col = budColour(h, t);
    g.save();
    g.translate(o[0], o[1]);
    g.rotate(Math.atan2(d[1], d[0]));
    const L = h.len * P * k, Wd = Math.max(h.wid * P * 1.7, cellH * 1.2) * Math.sqrt(k);
    blade(g, L, Wd, 0);
    g.fillStyle = css(col);
    g.fill();
    g.beginPath();
    g.moveTo(L * 0.15, -Wd * 0.15);
    g.lineTo(L * 0.85, -Wd * 0.05);
    g.lineWidth = Wd * 0.35;
    g.strokeStyle = css(mix(col, C.budHi, 0.35), 0.8);
    g.stroke();
    g.restore();
  }

  function drawFiller(g, h, t) {
    const k0 = prog(t, h.tBud, 1.4);
    if (k0 <= 0) return;
    const o = toScreen(h.tip, t);
    for (const d of h.dots) {
      const k = easeOut(clamp((k0 * 1.4 - d.d) / 0.8, 0, 1));
      if (k <= 0) continue;
      g.beginPath();
      g.arc(o[0] + d.x * P, o[1] - d.y * P, Math.max(d.r * P, cellW * 0.7) * k, 0, Math.PI * 2);
      g.fillStyle = css(d.pink ? C.whitePink : C.white);
      g.fill();
    }
  }

  function petalPaint(g, len, wid, e, budCol) {
    const gr = g.createLinearGradient(0, 0, len, 0);
    gr.addColorStop(0, css(mix(budCol, C.pBase, e)));
    gr.addColorStop(0.18, css(mix(budCol, C.pBase, e)));
    gr.addColorStop(0.38, css(mix(budCol, C.pInner, e)));
    gr.addColorStop(0.55, css(mix(budCol, C.pMid, e)));
    gr.addColorStop(1, css(mix(budCol, C.pTip, e)));
    blade(g, len, wid, 0.03 * e);
    if (e > 0) {
      g.globalCompositeOperation = 'destination-out';
      g.lineWidth = cellW * 1.2;
      g.strokeStyle = `rgba(0,0,0,${e})`;
      g.stroke();
      g.globalCompositeOperation = 'source-over';
    }
    g.fillStyle = gr;
    g.fill();
    if (e > 0.2) {
      g.beginPath();
      g.moveTo(len * 0.18, 0);
      g.quadraticCurveTo(len * 0.5, wid * 0.05, len * 0.85, 0.02 * len);
      g.lineWidth = wid * 0.22;
      g.strokeStyle = css(C.rib, 0.45 * e);
      g.stroke();
      g.fillStyle = css(C.spot, 0.5 * e);
      for (const f of [0.25, 0.32, 0.4]) {
        g.beginPath();
        g.arc(len * f, wid * (f - 0.32) * 1.5, wid * 0.12, 0, Math.PI * 2);
        g.fill();
      }
    }
  }

  function drawLily(g, h, t) {
    const o = prog(t, h.tOpen, h.openDur);
    if (o <= 0) return drawBud(g, h, t);
    const e = easeInOut(o);
    const c = toScreen(h.tip, t);
    const d = sdir(h.tan);
    const budCol = budColour(h, t);
    const ca = Math.cos(h.tiltAng), sa = Math.sin(h.tiltAng);
    const Lb = h.len * P, Wb = Math.max(h.wid * P * 1.7, cellH * 1.2);
    const petals = [];
    for (let k = 0; k < 6; k++) {
      const a = h.rot + k * Math.PI / 3 + h.jit[k];
      let fx = Math.cos(a), fy = Math.sin(a);
      const u = fx * ca + fy * sa, v = -fx * sa + fy * ca;
      const vv = v * h.tilt;
      fx = u * ca - vv * sa; fy = u * sa + vv * ca;
      const fl = Math.hypot(fx, fy);
      const ba = Math.atan2(d[1], d[0]) + (k - 2.5) * 0.04;
      const dx = lerp(Math.cos(ba), fx / fl, e), dy = lerp(Math.sin(ba), fy / fl, e);
      const outer = k % 2 === 0;
      const Rr = h.R * P * (outer ? 1 : 0.93) * (0.75 + 0.25 * fl);
      petals.push({
        ang: Math.atan2(dy, dx),
        len: lerp(Lb, Rr, e),
        wid: lerp(Wb * 0.5, h.R * P * (outer ? 0.48 : 0.4), e),
        outer
      });
    }
    g.save();
    g.translate(c[0], c[1]);
    for (const pass of [true, false]) {
      for (const p of petals) {
        if (p.outer !== pass) continue;
        g.save();
        g.rotate(p.ang);
        petalPaint(g, p.len, Math.max(p.wid, cellH * 0.5), e, budCol);
        g.restore();
      }
    }
    if (e > 0.35) {
      const a = (e - 0.35) / 0.65;
      for (const [sa2, sl] of h.stam) {
        const x = Math.cos(sa2) * h.R * P * sl, y = Math.sin(sa2) * h.R * P * sl * h.tilt;
        g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y);
        g.lineWidth = cellW * 0.5; g.strokeStyle = css(C.filament, a); g.stroke();
        g.beginPath(); g.arc(x, y, cellW * 0.6, 0, Math.PI * 2);
        g.fillStyle = css(C.anther, a); g.fill();
      }
      g.beginPath(); g.arc(0, 0, h.R * P * 0.08, 0, Math.PI * 2);
      g.fillStyle = css(C.center, a); g.fill();
    }
    g.restore();
  }

  function paint(g, t) {
    for (const st of B.stems) if (!st.branch) drawStem(g, st, t);
    for (const st of B.stems) if (st.branch) drawStem(g, st, t);
    for (const lf of B.leaves) drawLeaf(g, lf, t);
    for (const h of B.others) h.kind === 'filler' ? drawFiller(g, h, t) : drawBud(g, h, t);
    for (const h of B.lilies) drawLily(g, h, t);
  }

  const time = () => frozen !== null ? frozen : (performance.now() - start) / 1000;

  function frame() {
    if (!alive) return;
    const t = time();

    sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.clearRect(0, 0, scene.width, scene.height);
    sctx.setTransform(S / cellW, 0, 0, S / cellH, 0, 0);
    paint(sctx, t);
    const data = sctx.getImageData(0, 0, scene.width, scene.height).data;
    const sw = scene.width;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (background === 'transparent') ctx.clearRect(0, 0, W, H);
    else { ctx.fillStyle = background; ctx.fillRect(0, 0, W, H); }
    ctx.font = font;
    ctx.textBaseline = 'top';

    const cov = new Float32Array(cols * rows);
    const tick = Math.floor(t * 2.5);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let ra = 0, ga = 0, ba = 0, aa = 0;
        for (let y = 0; y < S; y++) {
          let i = ((r * S + y) * sw + c * S) * 4;
          for (let x = 0; x < S; x++, i += 4) {
            const a = data[i + 3];
            if (a) { ra += data[i] * a; ga += data[i + 1] * a; ba += data[i + 2] * a; aa += a; }
          }
        }
        if (!aa) continue;
        const k = aa / (S * S * 255);
        cov[r * cols + c] = k;
        if (k < 0.2) continue;
        const h = hash(c, r, 1);
        const hs = (h & 15) === 0 ? hash(c, r, tick) : h;
        const cr = ra / aa, cg = ga / aa, cb = ba / aa;
        const luma = (0.3 * cr + 0.59 * cg + 0.11 * cb) / 255;
        const ek = k * clamp(0.35 + luma * 0.9, 0.5, 1);
        const grp = ek < 0.32 ? G0 : ek < 0.5 ? G1 : ek < 0.78 ? G2 : G3;
        const ch = grp[hs % grp.length];
        const lum = (0.82 + 0.4 * k) * (0.92 + ((h >>> 8) & 15) / 100);
        let R = Math.min(255, cr * lum), Gc = Math.min(255, cg * lum), Bc = Math.min(255, cb * lum);
        if (quantize) [R, Gc, Bc] = quantize(R, Gc, Bc);
        ctx.fillStyle = `rgb(${R | 0},${Gc | 0},${Bc | 0})`;
        ctx.fillText(ch, c * cellW, r * cellH);
      }
    }

    if (showStars) {
      for (const s of stars) {
        if (s.r >= rows || s.c >= cols || cov[s.r * cols + s.c] > 0.05) continue;
        const a = 0.5 + 0.5 * Math.sin(t * s.sp + s.ph);
        const v = (s.b * a) | 0;
        if (v < 8) continue;
        ctx.fillStyle = starColor ? starColor(v / 90) : `rgb(${v},${v},${v})`;
        ctx.fillText(s.ch, s.c * cellW, s.r * cellH);
      }
    }

    if (!bloomed && t >= B.bloomEnd) {
      bloomed = true;
      opts.onBloom?.();
    }

    if (frozen === null) raf = requestAnimationFrame(frame);
  }

  const ro = new ResizeObserver(() => { resize(); if (frozen !== null) frame(); });
  ro.observe(cv);
  resize();
  raf = requestAnimationFrame(frame);

  let pausedAt = null;
  return {
    replay() {
      // When paused (scrolled away), restart the clock from the moment the
      // bouquet comes back into view rather than from now; otherwise the time
      // spent off screen is added on resume and the growth starts late.
      const now = performance.now();
      start = now;
      if (pausedAt !== null) pausedAt = now;
      bloomed = false;
    },
    skip() { if (frozen === null && time() < B.bloomEnd) start = performance.now() - B.bloomEnd * 1000; },
    pause() {
      if (pausedAt !== null || frozen !== null) return;
      pausedAt = performance.now();
      cancelAnimationFrame(raf);
    },
    resume() {
      if (pausedAt === null || !alive) return;
      start += performance.now() - pausedAt;
      pausedAt = null;
      raf = requestAnimationFrame(frame);
    },
    stop() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); },
    time,
  };
}
