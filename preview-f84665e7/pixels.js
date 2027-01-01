/* Pixel art and canvas scenes.
   1. Sprites (Teeku, project icons, the tm mark) are drawn from the text grids below.
   2. The hero draws three scenes on one low-resolution grid with ordered dithering.
   3. The nanobubble panel and the footer edge use the same grid. */

/* ---------- 1. SPRITES ---------- */
/* one character per pixel; "." is empty; each letter maps to a CSS class .px-x */
const TM = `
..RR.............
..RR.............
RRRRRRRIIII.IIII.
RRRRRRRIIIIIIIIII
..RR...II..II..II
..RR...II..II..II
..RR...II..II..II
..RR...II..II..II
..RRRRIII..II..II
...RRRIII..II..II`;

/* left half of Teeku; the right half is mirrored */
const TEEKU_HALF = `
....GGGGGG
...GGGGGLL
..DGGGGGLL
.DDGGGGGGG
DDDGGGGGGG
DDDGGeeGGG
DDDGGeeGGC
DDDGGGGCCC
DDDGGGCCKK
DDDGGGCCKK
.DDGGGCCCK
.DD.GGGCCC
.....GGGCC
....RRRRRR
....GGCCCC
...GGGCCCC
...GGGGCCC
..GGGGGCCC
..GGGGGGCC
..GGGDGGGG
..GGGDGCCG
..GGDGCCCG
...GGDGGDG`;
const TEEKU = TEEKU_HALF.trim().split("\n").map(r => r + [...r].reverse().join(""));

const ICONS = {
  whipple: `
....IIIIIIII....
....I......I....
....IIIIIIII....
.......II.......
......IIII......
......I..I......
......IIII......
.....II..II.....
....II....II....
...II......II...
..II........II..
..II........II..
..I.R......R.I..
.....R....R.....
......R..R......
.......RR.......`,
  liver: `
................
................
...RRRRRRR......
..RRRRRRRRRRRR..
.RRRRRRRIRRRRRR.
.RRRRRRRIRRRRRR.
.RRRRRRRIRRRRR..
.RRRRRRRIRRRR...
.RRRRRRIRRRR....
.RRRRRRIRR......
..RRRRR.........
..RRRR.II.......
...RR..III......
.......III......
........I.......
................`,
  brain: `
................
....III..III....
..IIIIII.IIIII..
.III.IIII.II.II.
.II.II.II.IIII..
IIIIIIIII.I..III
II.III.II.IIIIII
IIII.IIII.II.III
.IIIIII.I.IIIII.
.II.IIIII.I.III.
..IIII.II.IIII..
...IIIIII.III...
.......RR.......
.......RR.......
......RRRR......
................`,
  antibody: `
RR............RR
RRR..........RRR
.RRR........RRR.
I.RRR......RRR.I
II.RRR....RRR.II
.II.III..III.II.
..II.III.II.II..
...I..IIII..I...
......I.II......
......IIII......
......IIII......
......IIII......
......IIII......
......IIII......
......IIII......
................`,
  map: `
................
.....RRRR.......
....RRRRRR......
....RR..RR......
....RR..RR......
....RRRRRR......
IIII.RRRR.IIIII.
I...I.RR.I....I.
I....IRRI..II.I.
I.II......I...I.
I...I....I....I.
I....III......I.
I..I....II..I.I.
I.I.......II..I.
IIIIIIIIIIIIIII.
................`,
  route: `
................
..RRR...........
.RRRRR..........
.RR.RR..........
.RRRRR..........
..RRR...........
...R............
...I.I.I.I......
...........I....
............I...
...........I....
...I.I.I.I......
..I.........III.
..I........I...I
...I.I.I.I.I.R.I
...........IIIII`
};

function sprite(grid, cls = "", px = 1) {
  const rows = Array.isArray(grid) ? grid : grid.trim().split("\n");
  const w = Math.max(...rows.map(r => r.length));
  let out = "";
  rows.forEach((r, y) => {
    for (let x = 0; x < r.length;) {
      const c = r[x]; let n = 1;
      while (r[x + n] === c) n++;
      if (c !== ".") out += `<rect class="px-${c}" x="${x}" y="${y}" width="${n}" height="1"/>`;
      x += n;
    }
  });
  return `<svg class="${cls}" viewBox="0 0 ${w} ${rows.length}" width="${w * px}" height="${rows.length * px}" shape-rendering="crispEdges" aria-hidden="true">${out}</svg>`;
}

/* night mode: each closed eye is a small downward curve, mirrored on the 20-pixel face */
const LIDS = `<g class="lids">${[[4, 6, 1], [5, 7, 2], [7, 6, 1], [12, 6, 1], [13, 7, 2], [15, 6, 1]].map(([x, y, w]) => `<rect class="px-K" x="${x}" y="${y}" width="${w}" height="1"/>`).join("")}</g>`;
const Z = (x, y, s) => `<g class="z" transform="translate(${x} ${y}) scale(${s})"><path d="M0 0h4v1h-1v1h-1v1h2v1h-4v-1h1v-1h1v-1h-2z"/></g>`;

/* bold motion lines when he jumps, after Keith Haring; clear of the name above his head */
const RAYS = `<g class="rays">${[[-6, 8, 4, 2], [22, 7, 4, 2],
  [-3, 2, 2, 2], [-4, 1, 2, 2], [-5, 0, 2, 2], [-6, -1, 2, 2], [21, 2, 2, 2], [22, 1, 2, 2], [23, 0, 2, 2], [24, -1, 2, 2],
  [0, -3, 2, 2], [-1, -4, 2, 2], [-1, -5, 2, 2], [-2, -6, 2, 2], [18, -3, 2, 2], [19, -4, 2, 2], [19, -5, 2, 2], [20, -6, 2, 2]]
  .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}</g>`;

/* Teeku sitting, with a two-frame tail to his right */
function teekuSprite(px) {
  const body = sprite(TEEKU).replace(/^<svg[^>]*>|<\/svg>$/g, "");
  const tail = pts => pts.map(([x, y, w]) => `<rect class="px-D" x="${x}" y="${y}" width="${w}" height="1"/>`).join("");
  return `<svg class="teeku" viewBox="0 0 25 23" width="${25 * px}" height="${23 * px}" shape-rendering="crispEdges" aria-hidden="true">
    <g class="tail-a">${tail([[22, 12, 2], [22, 13, 3], [22, 14, 3], [21, 15, 3], [20, 16, 4], [18, 17, 5], [18, 18, 4]])}</g>
    <g class="tail-b">${tail([[23, 15, 2], [22, 16, 3], [21, 17, 4], [18, 18, 6], [18, 19, 4]])}</g>
    ${body}${LIDS}${RAYS}<g class="zzz">${Z(20, 1.5, .5)}${Z(22, -1.5, .75)}${Z(25, -5.5, 1)}</g></svg>`;
}

document.querySelectorAll("[data-tm]").forEach(el => (el.innerHTML = sprite(TM)));
document.querySelectorAll("[data-icon]").forEach(el => (el.innerHTML = sprite(ICONS[el.dataset.icon])));
document.querySelectorAll("[data-teeku]").forEach(el => (el.innerHTML = teekuSprite(4)));
document.querySelectorAll("[data-teeku-head]").forEach(el => {
  el.innerHTML = sprite(TEEKU.slice(0, 13)).replace("</svg>", LIDS + "</svg>");
});

/* ---------- 2. SHARED GRID ---------- */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const motionOff = matchMedia("(prefers-reduced-motion: reduce)");
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function ramps() {
  const cs = getComputedStyle(document.documentElement), v = n => hex(cs.getPropertyValue(n).trim());
  return { ink: ["--bg", "--k1", "--k2", "--k3"].map(v), red: ["--bg", "--r1", "--r2", "--r3"].map(v) };
}
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };

/* a canvas whose bitmap has one pixel per grid cell, scaled up with hard edges */
function pixelGrid(cv, cell) {
  const g = { cv, ctx: cv.getContext("2d"), cols: 0, rows: 0 };
  g.size = () => {
    const b = cv.parentElement.getBoundingClientRect();
    g.cell = typeof cell === "function" ? cell() : cell;
    g.cols = Math.ceil(b.width / g.cell); g.rows = Math.ceil(b.height / g.cell);
    cv.width = g.cols; cv.height = g.rows;
    cv.style.width = g.cols * g.cell + "px"; cv.style.height = g.rows * g.cell + "px";
    g.V = new Float32Array(g.cols * g.rows); g.R = new Uint8Array(g.cols * g.rows);
    g.img = g.ctx.createImageData(g.cols, g.rows);
  };
  g.clear = () => { g.V.fill(0); g.R.fill(0); };
  g.paint = ramp => {
    const d = g.img.data, { cols, rows, V, R } = g;
    for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i++) {
      const s = clamp(V[i]) * 3, f = Math.floor(s);
      const c = (R[i] ? ramp.red : ramp.ink)[Math.min(3, f + (s - f > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0))];
      const o = i * 4; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255;
    }
    g.ctx.putImageData(g.img, 0, 0);
  };
  return g;
}

/* ---------- 3. HERO SCENES ---------- */
(function hero() {
  const cv = document.getElementById("field"), box = document.getElementById("stage");
  const tabs = [...document.querySelectorAll(".q")], cap = document.getElementById("caption"), pauseBtn = document.getElementById("pause");
  const g = pixelGrid(cv, () => (innerWidth < 760 ? 3 : 5));
  const STADIA = "https://collection.carnegieart.org/objects/3229aff9-ee40-4ef0-9789-106221a25892";   // Carnegie Museum of Art
  const captions = [
    `South Asia in red. The lines are inspired by Julie Mehretu's <a href="${STADIA}" target="_blank" rel="noopener">Stadia II</a>, one of my favorite paintings.`,
    "Simulated tissue, scanned patch by patch." + (matchMedia("(hover: hover)").matches ? " Move your cursor to inspect it." : ""),
    "Imatinib docking in ABL kinase, drawn from crystal structure 1IEP."
  ];
  const ptr = { x: -999, y: -999, on: 0, want: 0, nx: 0, ny: 0 };
  let ramp = ramps(), scene = 0, prev = 0, mix = 1, t = 0, since = 0, raf = 0, last = 0, visible = true;
  let playing = false, until = 0, live = 0;   // still until a question is picked, the cursor moves over it, or Play is pressed
  let wide = true, V2, R2;

  /* --- drug: protein tube with the ligand docking into its pocket --- */
  const path = [];
  for (let i = 0; i < ABL.p.length - 1; i++) {
    const p = k => ABL.p[clamp(k, 0, ABL.p.length - 1)], a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2);
    for (let s = 0; s < 6; s++) {
      const u = s / 6, q = k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u) / 10;
      path.push([q(0), q(1), q(2), [.85, 1.35, 1.45][b[3]]]);
    }
  }
  const lig = ABL.lig.map(p => p.map(v => v / 10));
  ABL.bonds.forEach(([i, j]) => { for (let s = 1; s < 4; s++) lig.push([0, 1, 2].map(k => lig[i][k] + (lig[j][k] - lig[i][k]) * s / 4)); });
  let zbuf;
  function drug(V, R, time) {
    const { cols, rows } = g; zbuf.fill(-1e9);
    const sc = Math.min(rows / 66, cols * (wide ? .52 : .98) / 68), cx = cols * (wide ? .74 : .5), cy = rows * .5;
    const a = time * .22 + 2.2 + ptr.nx * .9 * ptr.on, b = .18 + ptr.ny * .5 * ptr.on;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const splat = (x, y, z, r, red, lift, ox = 0, oy = 0) => {
      const X = x * ca + z * sa, Z0 = -x * sa + z * ca, Y = y * cb - Z0 * sb, Z = y * sb + Z0 * cb;
      const px = cx + (X + ox) * sc, py = cy - (Y + oy) * sc, pr = Math.max(red ? 1.5 : .8, r * sc), far = clamp((Z + 34) / 62);
      for (let yy = Math.floor(py - pr); yy <= py + pr; yy++) for (let xx = Math.floor(px - pr); xx <= px + pr; xx++) {
        if (xx < 0 || yy < 0 || xx >= cols || yy >= rows) continue;
        const dx = (xx + .5 - px) / pr, dy = (yy + .5 - py) / pr, q = 1 - dx * dx - dy * dy;
        if (q < 0) continue;
        const nz = Math.sqrt(q), zz = Z + nz * r + lift, i = yy * cols + xx;
        if (zz < zbuf[i]) continue;
        zbuf[i] = zz;
        const light = clamp(-dx * .5 - dy * .62 + nz * .6);
        const dark = ramp.dark ? light : 1 - light * .8;             // ink on white shades the other way
        V[i] = red ? .72 + .28 * light : clamp((.16 + .84 * dark) * (.22 + .78 * far));
        R[i] = red ? 1 : 0;
      }
    };
    path.forEach(p => splat(p[0], p[1], p[2], p[3], 0, 0));
    const away = (1 - smooth(.2, 3.6, since)) * 34;
    lig.forEach(p => splat(p[0], p[1], p[2], 1.25, 1, 60, away * .8, away * .6));   // drifts in from the upper right, clear of the text
  }

  /* --- tissue: cells, read patch by patch by a small "model" --- */
  const T = {}, PATCH = 12;
  function buildTissue() {
    const { cols, rows } = g, S = 11, sites = [];
    const nests = [[.6, .3, 15], [.86, .66, 19], [.46, .84, 13], [.2, .35, wide ? 0 : 15]].map(([x, y, r]) => [x * cols, y * rows, r * rows / 130]);
    const gx = Math.ceil(cols / S) + 3;
    for (let r = -1, k = 0; r < rows / S + 2; r++) for (let c = -1; c < gx - 1; c++, k++) {
      const x = (c + (r & 1 ? .5 : 0) + (hash(c, r) - .5) * .6) * S, y = (r + (hash(r, c + 99) - .5) * .6) * S;
      const near = Math.min(...nests.map(([nx, ny, nr]) => Math.hypot(x - nx, y - ny) / (nr || .01)));
      sites.push({ x, y, bad: hash(c + 7, r + 31) < (near < 1 ? .92 : near < 1.4 ? .35 : .01), r: 2 + hash(c, r + 5) * .8, ph: hash(c + 3, r) * 6.3 });
    }
    T.val = new Float32Array(cols * rows); T.bad = new Uint8Array(cols * rows);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      let d1 = 1e9, d2 = 1e9, s = null;
      const r0 = Math.floor(y / S) + 1, c0 = Math.floor(x / S) + 1;
      for (let r = r0 - 2; r <= r0 + 2; r++) for (let c = c0 - 2; c <= c0 + 2; c++) {
        const q = sites[r * gx + c]; if (!q || c < 0 || c >= gx) continue;
        const d = Math.hypot(q.x - x, q.y - y);
        if (d < d1) { d2 = d1; d1 = d; s = q; } else if (d < d2) d2 = d;
      }
      if (!s) continue;
      const ang = Math.atan2(y - s.y, x - s.x), nr = s.bad ? s.r * 1.6 * (1 + .22 * Math.sin(3 * ang + s.ph)) : s.r;
      const i = y * cols + x;
      T.val[i] = d1 < nr ? (s.bad ? .95 : .58) : d2 - d1 < 1.25 ? .3 : .06;
      T.bad[i] = s.bad ? 1 : 0;
    }
    T.pc = Math.ceil(cols / PATCH); T.pr = Math.ceil(rows / PATCH);
    T.heat = new Float32Array(T.pc * T.pr); T.hot = new Uint8Array(T.pc * T.pr);
    for (let p = 0; p < T.hot.length; p++) {
      let n = 0; const X = (p % T.pc) * PATCH, Y = Math.floor(p / T.pc) * PATCH;
      for (let y = 0; y < PATCH; y++) for (let x = 0; x < PATCH; x++) if (X + x < cols && Y + y < rows) n += T.bad[(Y + y) * cols + X + x];
      T.hot[p] = n > PATCH * PATCH * .4 ? 1 : 0;
    }
  }
  function tissue(V, R, time, dt) {
    const { cols, rows } = g, L = 26, c0 = wide ? Math.floor(T.pc * .36) : 0, span = T.pc - c0;
    for (let p = 0; p < T.heat.length; p++) T.heat[p] = Math.max(0, T.heat[p] - dt * (T.hot[p] ? (playing ? .05 : 0) : 1.6));
    const pass = span * T.pr + 30, n = playing ? Math.floor(since * 26) % pass : Math.min(pass, Math.floor(since * 26)), sr = Math.floor(n / span), sc = c0 + n % span;   // the scan
    if (sr < T.pr) for (let k = 0; k < 2; k++) if (sc - k >= c0) T.heat[sr * T.pc + sc - k] = 1;
    if (motionOff.matches) T.heat.fill(1);
    if (ptr.want) for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) {
      const px = Math.floor(ptr.x / PATCH) + x, py = Math.floor(ptr.y / PATCH) + y;
      if (px >= 0 && py >= 0 && px < T.pc && py < T.pr) T.heat[py * T.pc + px] = 1;
    }
    for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i++) {
      let j = i;
      const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy);
      if (ptr.on > .02 && d < L) {                                   // the lens magnifies
        const k = 1 - ptr.on * .5 * (1 - (d / L) ** 2);
        j = clamp(Math.round(ptr.y + dy * k), 0, rows - 1) * cols + clamp(Math.round(ptr.x + dx * k), 0, cols - 1);
      }
      const p = Math.floor(y / PATCH) * T.pc + Math.floor(x / PATCH), h = T.heat[p], hot = h > .05;
      let v = T.val[j] * (hot ? 1 : .72), red = hot && T.bad[j] ? 1 : 0;
      const ex = x % PATCH, ey = y % PATCH, edge = (ex === 0 || ex === PATCH - 1) && (ey < 3 || ey > PATCH - 4) || (ey === 0 || ey === PATCH - 1) && (ex < 3 || ex > PATCH - 4);
      if (edge && h > (T.hot[p] ? .05 : .5)) { v = T.hot[p] ? 1 : .6; red = T.hot[p]; }
      V[i] = v; R[i] = red;
    }
  }

  /* --- world map, with a slow wave spreading from South Asia --- */
  /* fine lines over the map, after Julie Mehretu's Stadia II: stadium tiers and ribs, long sweeps, a few heavy marks.
     They are drawn for the look of it and do not stand for data. Points are in map units, on a full-resolution layer. */
  const LINES = [], over = document.getElementById("lines"), pen = over.getContext("2d");
  const ring = (a, k) => [104 + Math.cos(a) * (50 + k * 5), 84 + Math.sin(a) * (40 + k * 4.4)];
  for (let k = 0; k < 14; k++) for (let part = 0; part < 2; part++) {
    const a0 = Math.PI * (1.03 + part * .5 + hash(k, part) * .16), a1 = a0 + Math.PI * (.2 + hash(part + 9, k) * .26), pts = [];
    for (let a = a0; a < a1; a += .03) pts.push(ring(a, k));
    LINES.push({ pts, w: .8, o: .42, at: .2 + k * .08 + part * .3 });
  }
  for (let k = 0; k < 34; k++) {
    const a = Math.PI * (1.08 + k * .025), r = Math.floor(hash(k, 20) * 9);
    LINES.push({ pts: [ring(a, r), ring(a, r + 2 + Math.floor(hash(k, 21) * 4))], w: .8, o: .42, at: .8 + k * .04 });
  }
  for (let k = 0; k < 24; k++) {
    const x0 = 20 + hash(k, 40) * 60, y0 = -6 + hash(k, 41) * 92, x1 = 176, y1 = -8 + hash(k, 42) * 88, pts = [];
    const bx = 2 * (126 + (hash(k, 43) - .5) * 30) - (x0 + x1) / 2, by = 2 * (28 + (hash(k, 44) - .5) * 30) - (y0 + y1) / 2;
    for (let u = 0; u <= 1; u += .02) pts.push([(1 - u) ** 2 * x0 + 2 * u * (1 - u) * bx + u * u * x1, (1 - u) ** 2 * y0 + 2 * u * (1 - u) * by + u * u * y1]);
    LINES.push({ pts, w: k % 6 ? .9 : 1.6, o: k % 6 ? .5 : .8, at: 1 + k * .08, red: k % 8 === 3 });
  }
  for (let k = 0; k < 11; k++) {
    const x = 78 + hash(k, 60) * 84, y = 4 + hash(k, 61) * 60, a = -.9 + hash(k, 62) * 1.1, n = 3 + hash(k, 63) * 6;
    LINES.push({ pts: [[x, y], [x + Math.cos(a) * n, y + Math.sin(a) * n]], w: 3 + hash(k, 64) * 3, o: 1, at: 2.4 + k * .1, red: k % 2 === 0 });
  }
  const mapBox = () => { const { cols, rows } = g, sc = wide ? Math.min(1, cols * .68 / 170) : cols / 176; return [wide ? cols - 172 * sc : 0, (rows - WORLD.length * sc) / 2 - rows * .01, sc]; };
  let inked = false;
  function drawLines() {
    const show = scene === 0 ? mix : prev === 0 && mix < 1 ? 1 - mix : 0;
    if (!show && !inked) return;
    const d = Math.min(2, devicePixelRatio || 1), W = g.cols * g.cell, H = g.rows * g.cell;
    if (over.width !== Math.round(W * d) || over.height !== Math.round(H * d)) { over.width = Math.round(W * d); over.height = Math.round(H * d); over.style.width = W + "px"; over.style.height = H + "px"; }
    pen.setTransform(d, 0, 0, d, 0, 0); pen.globalCompositeOperation = "source-over"; pen.clearRect(0, 0, W, H); inked = show > 0;
    if (!show) return;
    const [x0, y0, sc] = mapBox(), at = p => [(x0 + p[0] * sc) * g.cell, (y0 + p[1] * sc) * g.cell], clock = scene === 0 ? since : 99;
    const ink = `rgb(${ramp.ink[3]})`, red = `rgb(${ramp.red[3]})`;
    LINES.forEach((l, n) => {
      if (!wide && l.w < 2 && (n >> 1) % 2) return;                          // half as many on a phone
      const reach = smooth(0, 1.6, clock - l.at) * (l.pts.length - 1); if (!reach) return;
      pen.beginPath(); pen.moveTo(...at(l.pts[0]));
      for (let i = 0; i < reach; i++) { const a = l.pts[i], b = l.pts[i + 1], f = Math.min(1, reach - i); pen.lineTo(...at([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f])); }
      pen.strokeStyle = l.red ? red : ink; pen.globalAlpha = l.o * show; pen.lineWidth = wide ? l.w : l.w * .65; pen.stroke();
    });
    pen.globalAlpha = 1; pen.globalCompositeOperation = "destination-in";      // fade behind the text and at the edges
    const fade = (x1, y1, stops) => { const f = pen.createLinearGradient(0, 0, x1, y1); stops.forEach(([p, o]) => f.addColorStop(p, `rgba(0,0,0,${o})`)); pen.fillStyle = f; pen.fillRect(0, 0, W, H); };
    if (wide) fade(W, 0, [[0, 0], [.42, 0], [.6, 1], [1, 1]]);
    fade(0, H, [[0, 0], [.16, 1], [.78, 1], [.95, 0], [1, 0]]);
  }
  function world(V, R, time) {
    const { cols, rows } = g, mw = WORLD[0].length, mh = WORLD.length, [x0, y0, sc] = mapBox();
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const mx = Math.floor((x - x0) / sc), my = Math.floor((y - y0) / sc);
      if (mx < 0 || my < 0 || mx >= mw || my >= mh) continue;
      const c = WORLD[my][mx], i = y * cols + x;
      if (c === ".") continue;
      const d = Math.hypot(mx - 128, my - 27), wave = motionOff.matches ? 0 : Math.max(0, Math.sin(d * .16 - time * 1.5)) ** 6 * live;
      const near = ptr.on * clamp(1 - Math.hypot(x - ptr.x, y - ptr.y) / 20);
      if (c === "2") { V[i] = .86 + .14 * Math.sin(time * 2 + mx); R[i] = 1; }
      else V[i] = clamp(.3 + hash(mx, my) * .12 + wave * .34 * clamp(1 - d / 120) + near * .5);
    }
  }
  const SCENES = [world, tissue, drug];

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 33) return;
    const dt = Math.min(.25, (now - last) / 1000 || 0); last = now;
    since += dt; live = playing ? 1 : clamp((until - since) / 1.4);      // eases to a stop
    t += dt * live; ptr.on += (ptr.want - ptr.on) * .14; mix = Math.min(1, mix + dt / .9);
    draw(dt);
    if (!live && mix === 1 && !ptr.want && ptr.on < .01) { ptr.on = 0; draw(); stop(); }
  }
  function draw(dt = 0) {
    const { cols, rows } = g;
    g.clear(); SCENES[scene](g.V, g.R, t, dt);
    if (mix < 1) {                                                   // pixel dissolve between scenes
      V2.fill(0); R2.fill(0); const s = since; since = 99; SCENES[prev](V2, R2, t, 0); since = s;
      for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i++)
        if (hash(x >> 1, (y >> 1) + 500) > mix) { g.V[i] = V2[i]; g.R[i] = R2[i]; }
    }
    for (let y = 0, i = 0; y < rows; y++) {                          // fade out behind the text and at the lower edge
      const fy = scene === 1 || mix < 1 ? smooth(0, .22, (rows - y) / rows) * smooth(-.02, .16, y / rows) : 1;
      for (let x = 0; x < cols; x++, i++) g.V[i] *= fy * (wide ? smooth(.34, .56, x / cols) : 1);
    }
    g.paint(ramp); drawLines();
  }
  const SECONDS = () => [7, ((T.pc - (wide ? Math.floor(T.pc * .36) : 0)) * T.pr + 30) / 26, 5.5];   // how long each scene plays once
  function go(n) {
    if (!motionOff.matches) { prev = scene; mix = n === scene ? 1 : 0; since = 0; until = SECONDS()[n]; if (n === 1) T.heat.fill(0); }
    scene = n; label();
    motionOff.matches ? draw() : play();
  }
  function label() { tabs.forEach((b, i) => b.setAttribute("aria-pressed", i === scene)); cap.innerHTML = captions[scene]; }
  const play = () => { if (!raf && visible && !document.hidden && !motionOff.matches) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const resume = () => { if (playing || since < until || mix < 1) play(); };
  function size() {
    wide = innerWidth >= 1024; g.size();
    const n = g.cols * g.rows; V2 = new Float32Array(n); R2 = new Uint8Array(n); zbuf = new Float32Array(n);
    buildTissue(); draw();
  }
  const recolor = () => { ramp = ramps(); ramp.dark = document.documentElement.dataset.theme === "dark"; if (!raf && V2) draw(); };

  box.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    const r = cv.getBoundingClientRect();
    ptr.x = (e.clientX - r.left) / g.cell; ptr.y = (e.clientY - r.top) / g.cell;
    ptr.nx = (e.clientX - r.left) / r.width - .7; ptr.ny = (e.clientY - r.top) / r.height - .5; ptr.want = 1; play();
  });
  box.addEventListener("pointerleave", () => (ptr.want = 0));
  tabs.forEach((b, i) => b.addEventListener("click", () => {
    go(i);
    const art = cv.parentElement; if (art.getBoundingClientRect().top < 60) art.scrollIntoView({ block: "start" });   // on a phone the art can be off screen
  }));
  pauseBtn.addEventListener("click", () => {
    playing = !playing; if (!playing) until = since + 1.4;
    play(); pauseBtn.textContent = playing ? "Pause" : "Play"; pauseBtn.setAttribute("aria-label", playing ? "Pause animation" : "Play animation");
  });
  pauseBtn.hidden = motionOff.matches;
  const seen = new IntersectionObserver(e => { visible = e[0].isIntersecting; visible ? resume() : stop(); }); seen.observe(box);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : resume()));
  const theme = new MutationObserver(recolor); theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  let wait, lastW = 0;
  addEventListener("resize", () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(wait); wait = setTimeout(size, 120); });
  recolor(); lastW = innerWidth; since = 99; until = 0;   // opens as a still image
  size(); label();
})();

/* ---------- 4. NANOBUBBLE PANEL: ultrasound waves release a red cargo ---------- */
(function bubbles() {
  const cv = document.getElementById("bubbles"); if (!cv) return;
  const g = pixelGrid(cv, 4); let ramp = ramps(), raf = 0, last = 0, t = 0, set = [];
  const build = () => {
    g.size(); set = [];
    const n = Math.max(5, Math.round(g.cols * g.rows / 520));
    for (let i = 0; i < n; i++) set.push({ x: (i * .618 % 1) * g.cols, y: (i + .5) / n * g.rows, r: 3.2 + hash(i, 3) * 4.5, v: 1 + hash(i, 4) * 2, p: hash(i, 5) * 6 });
  };
  function draw() {
    const { cols, rows, V, R } = g; g.clear();
    const span = cols + 60, front = (t * 26) % span;
    for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i++) {
      const d = front - x; if (d > 0 && d < 46 && Math.floor(d) % 9 < 2) V[i] = .34 * (1 - d / 46);
    }
    set.forEach(b => {
      const x = (b.x + t * b.v) % (cols + 16) - 8, y = b.y + Math.sin(t * .8 + b.p) * 1.5, hit = front - x, open = hit > 0 && hit < 44 ? hit / 44 : 0;
      const put = (px, py, v, red) => { px = Math.round(px); py = Math.round(py); if (px >= 0 && py >= 0 && px < cols && py < rows) { V[py * cols + px] = v; R[py * cols + px] = red; } };
      for (let yy = -9; yy <= 9; yy++) for (let xx = -9; xx <= 9; xx++) {
        const d = Math.hypot(xx, yy), q = b.r + open * 1.5;
        if (d < q + .5 && d > q - .7 && (!open || hash(Math.round(x + xx) & 7, yy) > open * .8)) put(x + xx, y + yy, .95, 0);
        else if (d < q - .7 && xx < -q * .2 && yy < -q * .2 && d > q - 2.2) put(x + xx, y + yy, .3, 0);
      }
      for (let k = 0; k < 5; k++) {
        const a = k * 1.257 + b.p, rr = open ? b.r * .3 + open * 11 : b.r * .3;
        put(x + Math.cos(a) * rr, y + Math.sin(a) * rr, 1 - open * .4, 1); put(x + Math.cos(a) * rr + 1, y + Math.sin(a) * rr, 1 - open * .4, 1);
      }
    });
    g.paint(ramp);
  }
  const loop = now => { raf = requestAnimationFrame(loop); if (now - last < 50) return; t += Math.min(.1, (now - last) / 1000); last = now; draw(); };
  const recolor = () => { ramp = ramps(); draw(); };
  const seen = new IntersectionObserver(e => { cancelAnimationFrame(raf); raf = 0; if (e[0].isIntersecting && !motionOff.matches) { last = performance.now(); raf = requestAnimationFrame(loop); } }); seen.observe(cv);
  const theme = new MutationObserver(recolor); theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  let wait; addEventListener("resize", () => { clearTimeout(wait); wait = setTimeout(() => { build(); draw(); }, 150); });
  t = 1.6; build(); draw();
})();

/* ---------- 5. FOOTER EDGE: the page dissolves into red ---------- */
(function edge() {
  const cv = document.getElementById("edge"); if (!cv) return;
  const draw = () => {
    const cell = 6, cols = Math.ceil(cv.parentElement.clientWidth / cell), rows = 16, ctx = cv.getContext("2d");
    cv.width = cols; cv.height = rows; cv.style.width = cols * cell + "px"; cv.style.height = rows * cell + "px";
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--field").trim();
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const bump = Math.sin(x * .05) * .1 + Math.sin(x * .021 + 2) * .12 + (hash(x >> 2, 9) - .5) * .12;
      if ((y + .5) / rows * 1.12 + bump * (1 - y / rows) > BAYER[(y & 3) * 4 + (x & 3)] * .96) ctx.fillRect(x, y, 1, 1);
    }
  };
  addEventListener("resize", draw); const theme = new MutationObserver(draw); theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); draw();
})();
