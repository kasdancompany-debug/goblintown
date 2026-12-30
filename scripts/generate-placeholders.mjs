/**
 * GOBLINTOWN — placeholder artwork generator
 * ------------------------------------------------------------
 * Generates original, atmospheric SVG placeholder artwork for every media slot on the site.
 * These are stand-ins until original production photography / concept art is supplied
 * (see MEDIA_PRODUCTION_GUIDE.md). Re-run with:  npm run placeholders
 *
 * Every file is written to public/media/<category>/<descriptive-name>.svg and referenced
 * centrally from src/config/media.ts. Replacing a placeholder = drop in a new file and update
 * the path in media.ts.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT = join(process.cwd(), "public", "media");
const C = {
  midnight: "#101A15",
  emerald: "#1C382A",
  gold: "#C5A46D",
  bronze: "#80613B",
  parchment: "#E9D9B6",
  charcoal: "#171916",
  candle: "#F3BD72",
  white: "#FFF4DC",
};

/* ---------------------------------------------------------------- utilities */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;
const lerp = (a, b, t) => a + (b - a) * t;
function mixHex(a, b, t) {
  const pa = a.match(/\w\w/g).map((h) => parseInt(h, 16));
  const pb = b.match(/\w\w/g).map((h) => parseInt(h, 16));
  return "#" + pa.map((v, i) => Math.round(lerp(v, pb[i], t)).toString(16).padStart(2, "0")).join("");
}

/** Catmull-Rom → cubic Bézier path for organic shapes */
function smooth(pts, closed = true, k = 1) {
  const n = pts.length;
  const get = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    const c1 = [p1[0] + ((p2[0] - p0[0]) * k) / 6, p1[1] + ((p2[1] - p0[1]) * k) / 6];
    const c2 = [p2[0] - ((p3[0] - p1[0]) * k) / 6, p2[1] - ((p3[1] - p1[1]) * k) / 6];
    d += `C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + (closed ? "Z" : "");
}
const poly = (pts) => "M" + pts.map((p) => `${f(p[0])},${f(p[1])}`).join("L") + "Z";
/** right half (top-centre → bottom-centre) mirrored into a full symmetrical outline */
function mirror(right, cx = 800) {
  const left = right.slice(1, -1).reverse().map(([x, y]) => [2 * cx - x, y]);
  return [...right, ...left];
}

/* ---------------------------------------------------------------- scene builder */
class Scene {
  constructor(w, h, seed) {
    this.w = w;
    this.h = h;
    this.r = rng(seed);
    this.defs = [];
    this.body = [];
    this.n = 0;
  }
  rand(a = 0, b = 1) {
    return lerp(a, b, this.r());
  }
  id(p = "g") {
    return `${p}${this.n++}`;
  }
  add(s) {
    this.body.push(s);
    return this;
  }
  def(s) {
    this.defs.push(s);
  }
  stops(stops) {
    return stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("");
  }
  radial(stops, attrs = "") {
    const id = this.id("r");
    this.def(`<radialGradient id="${id}" ${attrs}>${this.stops(stops)}</radialGradient>`);
    return `url(#${id})`;
  }
  linear(stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1, extra = "") {
    const id = this.id("l");
    this.def(`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}>${this.stops(stops)}</linearGradient>`);
    return `url(#${id})`;
  }
  glow(cx, cy, r, color, a = 0.8, ry) {
    const g = this.radial([[0, color, a], [0.3, color, a * 0.5], [0.65, color, a * 0.14], [1, color, 0]]);
    this.add(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r)}" ry="${f(ry ?? r)}" fill="${g}"/>`);
  }
  sky(stops) {
    this.add(`<rect width="${this.w}" height="${this.h}" fill="${this.linear(stops)}"/>`);
  }
  /** rolling ridge silhouette; returns height function */
  ridge({ base, amp, color, step = 60, freq = 1, trees = 0, treeH = [40, 90], opacity = 1, seedShift = 0, avoid = null }) {
    const pts = [];
    const p1 = this.rand(0, 6) + seedShift, p2 = this.rand(0, 6);
    for (let x = -80; x <= this.w + 80; x += step) {
      const y =
        base -
        amp *
          (0.55 * Math.sin((x / this.w) * Math.PI * 2 * freq + p1) * 0.5 +
            0.5 +
            0.3 * Math.sin((x / this.w) * Math.PI * 5.3 * freq + p2) +
            0.15 * (this.r() * 2 - 1));
      pts.push([x, y]);
    }
    const at = (x) => {
      const i = Math.max(0, Math.min(pts.length - 2, Math.floor((x + 80) / step)));
      const t = (x + 80 - i * step) / step;
      return lerp(pts[i][1], pts[i + 1][1], t);
    };
    let d = smooth(pts, false) + `L${this.w + 80},${this.h + 20}L-80,${this.h + 20}Z`;
    if (trees) {
      for (let x = -40; x < this.w + 40; x += this.rand(8, 34) / trees) {
        const th = this.rand(treeH[0], treeH[1]);
        if (avoid && x > avoid[0] && x < avoid[1]) continue;
        d += conifer(x, at(x) + 6, th, this.r);
      }
    }
    this.add(`<path d="${d}" fill="${color}" opacity="${opacity}"/>`);
    return at;
  }
  fog(y, h, color = C.parchment, a = 0.18) {
    const g = this.linear([[0, color, 0], [0.5, color, a], [1, color, 0]]);
    this.add(`<rect x="-100" y="${f(y)}" width="${this.w + 200}" height="${f(h)}" fill="${g}" filter="url(#b30)"/>`);
    for (let i = 0; i < 5; i++) {
      this.add(
        `<ellipse cx="${f(this.rand(0, this.w))}" cy="${f(y + h / 2 + this.rand(-h / 4, h / 4))}" rx="${f(this.rand(200, 520))}" ry="${f(h * this.rand(0.15, 0.35))}" fill="${color}" opacity="${f(a * this.rand(0.4, 0.9) * 100) / 100}" filter="url(#b60)"/>`,
      );
    }
  }
  embers(n = 40, region = [0, 0, this.w, this.h], color = C.candle) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = this.rand(region[0], region[2]), y = this.rand(region[1], region[3]);
      const r = this.rand(1, 3.6);
      const o = this.rand(0.3, 0.95);
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${color}" opacity="${f(o * 100) / 100}"${r > 2.6 ? ' filter="url(#b4)"' : ""}/>`;
    }
    this.add(`<g>${s}</g>`);
  }
  rays(cx, cy, color = C.candle, n = 7, len = 1400, a = 0.08, spread = 1.2, dir = Math.PI / 2) {
    const g = this.radial([[0, color, a * 2.5], [1, color, 0]], `cx="${cx}" cy="${cy}" r="${len}" gradientUnits="userSpaceOnUse"`);
    let d = "";
    for (let i = 0; i < n; i++) {
      const a0 = dir - spread / 2 + (spread * i) / (n - 1) + this.rand(-0.04, 0.04);
      const w = this.rand(0.015, 0.05);
      d += poly([
        [cx, cy],
        [cx + Math.cos(a0 - w) * len, cy + Math.sin(a0 - w) * len],
        [cx + Math.cos(a0 + w) * len, cy + Math.sin(a0 + w) * len],
      ]);
    }
    this.add(`<path d="${d}" fill="${g}" filter="url(#b12)"/>`);
  }
  finish({ vignette = 0.8, grain = 0.32 } = {}) {
    const v = this.radial([[0.45, "#000", 0], [1, "#000", vignette]], 'cx="50%" cy="48%" r="75%"');
    this.add(`<rect width="${this.w}" height="${this.h}" fill="${v}"/>`);
    this.add(`<rect width="${this.w}" height="${this.h}" filter="url(#grain)" opacity="${grain}" style="mix-blend-mode:overlay"/>`);
  }
  toString(extraFilterOpen = "", extraFilterClose = "") {
    const blur = [4, 12, 30, 60, 120]
      .map((b) => `<filter id="b${b}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${b}"/></filter>`)
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}" preserveAspectRatio="xMidYMid slice">
<defs>${blur}<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" seed="11"/><feColorMatrix type="saturate" values="0"/></filter>
<filter id="sepia"><feColorMatrix type="matrix" values="0.42 0.72 0.18 0 0.12  0.36 0.64 0.16 0 0.09  0.26 0.5 0.12 0 0.05  0 0 0 1 0"/></filter>
${this.defs.join("\n")}</defs>
${extraFilterOpen}${this.body.join("\n")}${extraFilterClose}
</svg>`;
  }
}

/* ---------------------------------------------------------------- primitives */
function conifer(x, y, h, r) {
  const w = h * 0.3;
  let d = "";
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const ty = y - h + (h * 0.72 * i) / tiers;
    const tw = w * (0.3 + (0.7 * (i + 1)) / tiers);
    const bot = ty + h * 0.36;
    const j = (r() - 0.5) * w * 0.2;
    d += `M${f(x + j * 0.3)},${f(ty)}L${f(x + tw + j)},${f(bot)}L${f(x + tw * 0.4)},${f(bot - h * 0.03)}L${f(x - tw * 0.4)},${f(bot - h * 0.02)}L${f(x - tw + j)},${f(bot)}Z`;
  }
  d += `M${f(x - h * 0.03)},${f(y - h * 0.1)}h${f(h * 0.06)}v${f(h * 0.12)}h${f(-h * 0.06)}Z`;
  return d;
}

/** Original rune-inspired glyph centred on 0,0 */
function runeGlyph(r, sz) {
  const h = sz / 2;
  let d = `M0,${-h}L0,${h}`;
  const branches = 1 + Math.floor(r() * 3);
  for (let i = 0; i < branches; i++) {
    const y0 = lerp(-h, h * 0.4, r());
    const side = r() > 0.5 ? 1 : -1;
    const kind = r();
    if (kind < 0.4) d += `M0,${f(y0)}L${f(side * h * 0.6)},${f(y0 + h * 0.5)}`;
    else if (kind < 0.7) d += `M0,${f(y0)}L${f(side * h * 0.6)},${f(y0 - h * 0.4)}L0,${f(y0 - h * 0.8)}`;
    else d += `M${f(-h * 0.5)},${f(y0)}L${f(h * 0.5)},${f(y0 + h * 0.3)}`;
  }
  if (r() > 0.6) d += `M${f(h * 0.15)},${f(-h * 0.2)}a${f(h * 0.15)},${f(h * 0.15)} 0 1,0 0.1,0`;
  return d;
}

function gate(s, cx, groundY, w, h, intensity = 1) {
  const r1 = w / 2;
  const cy = groundY - h + r1;
  const t = w * 0.2;
  s.glow(cx, cy + r1 * 0.2, w * 1.7, C.candle, 0.28 * intensity);
  s.rays(cx, cy + r1 * 0.5, C.candle, 9, w * 2.4, 0.06 * intensity, 2.2, Math.PI / 2);
  const portal = s.radial(
    [[0, C.white, 1], [0.25, "#FBE3B0", 0.95], [0.55, C.candle, 0.85], [0.85, C.bronze, 0.75], [1, "#2a2116", 0.9]],
    `cx="${cx}" cy="${f(cy + r1 * 0.55)}" r="${f(h * 0.85)}" gradientUnits="userSpaceOnUse"`,
  );
  s.add(`<path d="M${f(cx - r1)},${groundY}L${f(cx - r1)},${f(cy)}A${f(r1)},${f(r1)} 0 0 1 ${f(cx + r1)},${f(cy)}L${f(cx + r1)},${groundY}Z" fill="${portal}"/>`);
  // light spill on the ground
  s.glow(cx, groundY + 10, w * 1.1, C.candle, 0.55 * intensity, w * 0.18);
  // voussoirs
  const n = 15;
  let stones = "", runes = "";
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (Math.PI * i) / n + 0.008, a1 = Math.PI + (Math.PI * (i + 1)) / n - 0.008;
    const key = i === Math.floor(n / 2);
    const R2 = r1 + t * (key ? 1.35 : 1);
    const P = (a, R) => [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
    const col = mixHex("#24261f", "#3d3e35", s.r());
    stones += `<path d="${poly([P(a0, r1), P(a0, R2), P(a1, R2), P(a1, r1)])}" fill="${col}" stroke="#090b09" stroke-width="3"/>`;
    if (i % 2 === 0 || key) {
      const am = (a0 + a1) / 2, [rx, ry] = P(am, r1 + t * 0.5);
      const rot = (am * 180) / Math.PI + 90;
      runes += `<path d="${runeGlyph(s.r, t * (key ? 0.6 : 0.42))}" transform="translate(${f(rx)},${f(ry)}) rotate(${f(rot)})"/>`;
    }
  }
  // pillars
  let blocks = "";
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? cx - r1 - t : cx + r1;
    for (let y = cy; y < groundY; y += 56) {
      const hgt = Math.min(56, groundY - y);
      const jw = s.rand(-6, 6);
      blocks += `<rect x="${f(x0 + (side < 0 ? jw : 0))}" y="${f(y)}" width="${f(t - jw * side * 0)}" height="${f(hgt)}" fill="${mixHex("#1f211b", "#34352d", s.r())}" stroke="#090b09" stroke-width="3"/>`;
    }
    blocks += `<rect x="${f(x0 - t * 0.15)}" y="${f(groundY - 40)}" width="${f(t * 1.3)}" height="44" fill="#1a1c17" stroke="#090b09" stroke-width="3"/>`;
  }
  s.add(`<g>${blocks}${stones}</g>`);
  s.add(`<g fill="none" stroke="${C.candle}" stroke-width="${f(t * 0.12)}" stroke-linecap="round" filter="url(#b12)" opacity="${0.9 * intensity}">${runes}</g>`);
  s.add(`<g fill="none" stroke="#FFE7B8" stroke-width="${f(t * 0.05)}" stroke-linecap="round">${runes}</g>`);
  // hanging vines
  let vines = "";
  for (let i = 0; i < 7; i++) {
    const side = i % 2 ? 1 : -1;
    const a = Math.PI * 1.5 + side * s.rand(0.55, 1.3);
    const x = cx + Math.cos(a) * (r1 + t * 0.6), y = cy + Math.sin(a) * (r1 + t * 0.6);
    const len = s.rand(80, 260);
    vines += `<path d="${smooth([[x, y], [x + s.rand(-20, 20), y + len * 0.4], [x + s.rand(-30, 30), y + len * 0.75], [x + s.rand(-20, 20), y + len]], false)}"/>`;
  }
  s.add(`<g fill="none" stroke="#0c140e" stroke-width="6" stroke-linecap="round">${vines}</g>`);
}

function house(s, x, groundY, w, h, { roofH = w * 0.6, lit = 0.7, color = "#15130f", fogMix = 0 } = {}) {
  const body = mixHex(color, "#3a4038", fogMix);
  const roof = mixHex("#0d0c0a", "#343a33", fogMix);
  const peak = x + w / 2 + s.rand(-w * 0.12, w * 0.12);
  let out = `<rect x="${f(x)}" y="${f(groundY - h)}" width="${f(w)}" height="${f(h + 4)}" fill="${body}"/>`;
  out += `<path d="${poly([[x - w * 0.12, groundY - h + 4], [peak, groundY - h - roofH], [x + w * 1.12, groundY - h + 4]])}" fill="${roof}"/>`;
  if (s.r() > 0.35) {
    const cxm = x + w * s.rand(0.6, 0.8);
    out += `<rect x="${f(cxm)}" y="${f(groundY - h - roofH * 0.75)}" width="${f(w * 0.1)}" height="${f(roofH * 0.5)}" fill="${roof}"/>`;
    s.add(`<ellipse cx="${f(cxm + 10)}" cy="${f(groundY - h - roofH * 1.1)}" rx="${f(w * 0.3)}" ry="${f(w * 0.5)}" fill="#cfc6b0" opacity="0.06" filter="url(#b30)"/>`);
  }
  s.add(out);
  const wins = 1 + Math.floor(s.r() * 3);
  for (let i = 0; i < wins; i++) {
    if (s.r() > lit) continue;
    const ww = w * 0.16, wh = w * 0.22;
    const wx = x + w * (0.15 + (0.7 * i) / Math.max(1, wins)) + s.rand(0, w * 0.05);
    const wy = groundY - h * s.rand(0.45, 0.75);
    s.glow(wx + ww / 2, wy + wh / 2, ww * 3, C.candle, 0.35 * (1 - fogMix));
    s.add(`<rect x="${f(wx)}" y="${f(wy)}" width="${f(ww)}" height="${f(wh)}" fill="${mixHex(C.candle, "#ffe6b5", 0.3)}" opacity="${f((1 - fogMix * 0.6) * 100) / 100}"/><path d="M${f(wx + ww / 2)},${f(wy)}v${f(wh)}M${f(wx)},${f(wy + wh / 2)}h${f(ww)}" stroke="${body}" stroke-width="2"/>`);
  }
}

function stoneWall(s, x, y, w, h, base = "#22241f", light = "#33352e") {
  let d = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${base}"/>`;
  const bh = 46;
  for (let row = 0, yy = y; yy < y + h; row++, yy += bh) {
    let xx = x - (row % 2) * 40;
    while (xx < x + w) {
      const bw = s.rand(70, 130);
      d += `<rect x="${f(xx)}" y="${f(yy)}" width="${f(bw - 4)}" height="${bh - 4}" fill="${mixHex(base, light, s.r() * 0.8)}" rx="3"/>`;
      xx += bw;
    }
  }
  s.add(`<g>${d}</g>`);
}

function interiorShell(s, { wall = "#22241f", wallLight = "#2f312a", floor = "#14110d", beams = true }) {
  const W = s.w, H = s.h;
  stoneWall(s, 0, 0, W, H * 0.72, wall, wallLight);
  s.add(`<rect y="${H * 0.68}" width="${W}" height="${H * 0.32}" fill="${s.linear([[0, "#2a241b"], [1, floor]])}"/>`);
  // floor boards in perspective
  let fl = "";
  for (let i = -12; i <= 12; i++) fl += `M${W / 2 + i * 40},${H * 0.68}L${W / 2 + i * 260},${H}`;
  s.add(`<path d="${fl}" stroke="#0b0907" stroke-width="3" opacity="0.6"/>`);
  if (beams) {
    let b = "";
    for (let i = 0; i < 3; i++) {
      const y = 30 + i * 90;
      b += `<path d="${poly([[-20, y], [W + 20, y + s.rand(-8, 8)], [W + 20, y + 46], [-20, y + 40]])}"/>`;
    }
    s.add(`<g fill="#0e0b08">${b}</g>`);
    s.add(`<path d="${poly([[0, 0], [260, 0], [140, H], [0, H]])}" fill="#0b0907" opacity="0.85"/><path d="${poly([[W, 0], [W - 260, 0], [W - 140, H], [W, H]])}" fill="#0b0907" opacity="0.85"/>`);
  }
}

function lantern(s, x, y, color = C.candle, scale = 1, chain = 120) {
  s.add(`<path d="M${x},${y - chain}V${y - 30 * scale}" stroke="#0b0907" stroke-width="${3 * scale}"/>`);
  s.glow(x, y, 160 * scale, color, 0.55);
  s.add(
    `<path d="${poly([[x - 18 * scale, y - 30 * scale], [x + 18 * scale, y - 30 * scale], [x + 24 * scale, y + 26 * scale], [x - 24 * scale, y + 26 * scale]])}" fill="${color}" opacity="0.9"/><path d="M${x - 26 * scale},${y - 32 * scale}h${52 * scale}M${x - 28 * scale},${y + 28 * scale}h${56 * scale}M${x},${y - 30 * scale}v${56 * scale}" stroke="#0b0907" stroke-width="${5 * scale}"/>`,
  );
}

function flame(s, x, y, w, h) {
  s.glow(x, y - h * 0.4, w * 4, C.candle, 0.7);
  const outer = smooth([[x - w / 2, y], [x - w * 0.45, y - h * 0.4], [x - w * 0.1, y - h * 0.75], [x, y - h], [x + w * 0.15, y - h * 0.7], [x + w * 0.5, y - h * 0.35], [x + w / 2, y]]);
  const inner = smooth([[x - w * 0.25, y], [x - w * 0.2, y - h * 0.35], [x, y - h * 0.6], [x + w * 0.2, y - h * 0.3], [x + w * 0.25, y]]);
  s.add(`<path d="${outer}" fill="#E8893B" opacity="0.95"/><path d="${inner}" fill="#FFE2A6"/>`);
}

function candle(s, x, y, h = 40, w = 10) {
  s.add(`<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="#d9c9a5"/>`);
  flame(s, x, y - h - 2, w * 1.1, w * 2.6);
}

/* ---------------------------------------------------------------- scenes */
function forestBackdrop(s, { horizon = 0.62, glowX = 0.5, glowY = 0.45 } = {}) {
  s.sky([[0, "#06100b"], [0.55, "#142a20"], [0.8, "#1f3a2b"], [1, "#0a120d"]]);
  s.glow(s.w * glowX, s.h * glowY, s.w * 0.55, C.candle, 0.3);
  s.ridge({ base: s.h * (horizon - 0.08), amp: s.h * 0.12, color: "#22382c", trees: 1.2, treeH: [40, 80], opacity: 0.8 });
  s.fog(s.h * (horizon - 0.12), s.h * 0.18, C.parchment, 0.12);
  s.ridge({ base: s.h * horizon, amp: s.h * 0.1, color: "#16271e", trees: 1, treeH: [70, 140], avoid: [s.w / 2 - 260, s.w / 2 + 260] });
  s.fog(s.h * (horizon - 0.04), s.h * 0.2, C.parchment, 0.1);
}

function heroForestGate() {
  const s = new Scene(1920, 1080, 101);
  forestBackdrop(s, { horizon: 0.6, glowY: 0.5 });
  gate(s, 960, 820, 340, 470, 1);
  s.ridge({ base: 960, amp: 60, color: "#0c1510", trees: 0.7, treeH: [260, 520], step: 80, avoid: [560, 1360] });
  // path
  s.add(`<path d="${poly([[900, 820], [1020, 820], [1300, 1080], [620, 1080]])}" fill="${s.linear([[0, C.candle, 0.35], [1, "#1a1710", 0.7]])}"/>`);
  s.fog(780, 200, C.parchment, 0.16);
  // foreground framing trees
  s.add(`<path d="${conifer(140, 1180, 1250, s.r)}${conifer(1790, 1200, 1300, s.r)}${conifer(330, 1150, 900, s.r)}${conifer(1600, 1160, 950, s.r)}" fill="#050a07"/>`);
  s.embers(70, [500, 300, 1420, 1000]);
  s.finish();
  return s.toString();
}

/** Multi-plane hero: each plane is a separate transparent SVG so the site can move them independently. */
function heroLayers() {
  const W = 2200, H = 1240; // oversized so planes can drift without exposing edges
  const sky = new Scene(W, H, 111);
  sky.sky([[0, "#050c08"], [0.5, "#12271d"], [0.78, "#24402f"], [1, "#0a120d"]]);
  sky.glow(W / 2, H * 0.5, W * 0.5, C.candle, 0.32);
  sky.ridge({ base: H * 0.5, amp: H * 0.14, color: "#22382c", trees: 1.2, treeH: [40, 80], opacity: 0.75 });
  sky.fog(H * 0.42, H * 0.2, C.parchment, 0.12);

  const mid = new Scene(W, H, 112);
  mid.ridge({ base: H * 0.66, amp: H * 0.08, color: "#16271e", trees: 1, treeH: [70, 150], avoid: [W / 2 - 230, W / 2 + 230] });
  gate(mid, W / 2, H * 0.78, 360, 500, 1);
  mid.add(`<path d="${poly([[W / 2 - 70, H * 0.78], [W / 2 + 70, H * 0.78], [W / 2 + 420, H], [W / 2 - 420, H]])}" fill="${mid.linear([[0, C.candle, 0.35], [1, "#1a1710", 0.85]])}"/>`);
  mid.add(`<rect y="${H * 0.78}" width="${W}" height="${H * 0.22}" fill="${mid.linear([[0, "#16271e", 0], [0.3, "#0f1a13"], [1, "#070b08"]])}"/>`);

  const near = new Scene(W, H, 113);
  near.ridge({ base: H * 0.98, amp: 70, color: "#0c1510", trees: 0.7, treeH: [280, 560], step: 80, avoid: [W / 2 - 520, W / 2 + 520] });

  const fore = new Scene(W, H, 114);
  fore.add(`<path d="${conifer(150, H + 140, 1400, fore.r)}${conifer(W - 150, H + 160, 1450, fore.r)}${conifer(380, H + 100, 980, fore.r)}${conifer(W - 380, H + 110, 1020, fore.r)}" fill="#040806"/>`);
  return { sky: sky.toString(), mid: mid.toString(), near: near.toString(), fore: fore.toString() };
}

function finalGateway() {
  const s = new Scene(1920, 1080, 777);
  s.sky([[0, "#050806"], [1, "#0f1a14"]]);
  stoneWall(s, 0, 0, 1920, 1080, "#141612", "#1e201b");
  s.add(`<rect width="1920" height="1080" fill="#000" opacity="0.45"/>`);
  gate(s, 960, 960, 620, 860, 1.25);
  // steps
  for (let i = 0; i < 4; i++) {
    s.add(`<rect x="${f(560 - i * 60)}" y="${960 + i * 30}" width="${f(800 + i * 120)}" height="30" fill="${mixHex("#2a2a24", "#14140f", i / 4)}" stroke="#080908" stroke-width="2"/>`);
  }
  s.glow(960, 1000, 700, C.candle, 0.25, 120);
  s.embers(90, [300, 100, 1620, 1080]);
  s.fog(820, 260, C.candle, 0.08);
  s.finish({ vignette: 0.9 });
  return s.toString();
}

function villageDusk() {
  const s = new Scene(1920, 1080, 202);
  s.sky([[0, "#0a1410"], [0.5, "#1f3328"], [0.72, "#5a4a32"], [0.85, "#2a2a1e"], [1, "#0b0f0c"]]);
  s.glow(1300, 640, 700, C.candle, 0.35);
  s.ridge({ base: 600, amp: 160, color: "#24342b", step: 90, opacity: 0.9 });
  s.fog(520, 160, C.parchment, 0.12);
  const at = s.ridge({ base: 760, amp: 90, color: "#141c16", trees: 0.4, treeH: [40, 90] });
  // tower
  const tx = 1390, ty = at(1390);
  s.add(`<rect x="${tx}" y="${ty - 420}" width="90" height="430" fill="#121510"/><path d="${poly([[tx - 20, ty - 420], [tx + 45, ty - 620], [tx + 110, ty - 420]])}" fill="#0b0d0a"/>`);
  s.glow(tx + 45, ty - 330, 120, C.candle, 0.6);
  s.add(`<rect x="${tx + 32}" y="${ty - 350}" width="26" height="42" fill="#FFD99A"/>`);
  for (let x = 160; x < 1800; x += s.rand(90, 170)) {
    if (Math.abs(x - 1430) < 90) continue;
    const w = s.rand(70, 130);
    house(s, x, at(x + w / 2) + 30, w, s.rand(70, 140), { fogMix: 0.25 });
  }
  s.fog(700, 180, C.parchment, 0.1);
  const at2 = s.ridge({ base: 980, amp: 60, color: "#0a0e0b", step: 70 });
  for (let x = -40; x < 1960; x += s.rand(160, 260)) {
    const w = s.rand(150, 230);
    house(s, x, at2(x + w / 2) + 50, w, s.rand(160, 260), { lit: 0.8 });
  }
  s.embers(40, [0, 300, 1920, 1000]);
  s.finish();
  return s.toString();
}

function enchantedHollow() {
  const s = new Scene(1920, 1080, 303);
  forestBackdrop(s, { horizon: 0.55, glowX: 0.5, glowY: 0.55 });
  // giant tree
  const trunk = smooth([[760, 1080], [820, 860], [830, 600], [790, 300], [740, -40], [1180, -40], [1120, 300], [1090, 600], [1100, 860], [1180, 1080]]);
  s.add(`<path d="${trunk}" fill="#0d1410"/>`);
  let roots = "";
  for (let i = 0; i < 8; i++) {
    const x0 = s.rand(780, 1140);
    roots += `<path d="${smooth([[x0, 900], [x0 + s.rand(-200, 200), 990], [x0 + s.rand(-400, 400), 1080]], false)}"/>`;
  }
  s.add(`<g fill="none" stroke="#0b110d" stroke-width="40" stroke-linecap="round">${roots}</g>`);
  // glowing hollow
  s.glow(960, 760, 380, "#d8e6a0", 0.45);
  s.add(`<path d="${smooth([[900, 900], [880, 760], [920, 640], [960, 610], [1000, 640], [1040, 760], [1020, 900]])}" fill="${s.radial([[0, "#fff4cf"], [0.5, "#d9d98d"], [1, "#3f5a2e"]])}"/>`);
  // mushrooms
  for (let i = 0; i < 14; i++) {
    const x = s.rand(300, 1620), y = s.rand(900, 1050), sz = s.rand(14, 46);
    s.glow(x, y - sz, sz * 3, "#cfe39a", 0.4);
    s.add(`<rect x="${f(x - sz * 0.12)}" y="${f(y - sz)}" width="${f(sz * 0.24)}" height="${f(sz)}" fill="#d9caa0"/><path d="M${f(x - sz)},${f(y - sz)}A${f(sz)},${f(sz * 0.7)} 0 0 1 ${f(x + sz)},${f(y - sz)}Z" fill="#e2c46e"/>`);
  }
  s.fog(900, 200, "#cfe39a", 0.1);
  s.embers(60, [200, 200, 1720, 1000], "#e6efb0");
  s.finish();
  return s.toString();
}

function runeChamber() {
  const s = new Scene(1920, 1080, 404);
  interiorShell(s, { wall: "#191c19", wallLight: "#252924", beams: false });
  s.add(`<rect width="1920" height="1080" fill="#000" opacity="0.35"/>`);
  s.rays(960, -40, "#cfe6d8", 5, 1200, 0.07, 0.5, Math.PI / 2);
  // rune circle on the floor
  const cx = 960, cy = 880;
  s.glow(cx, cy, 620, C.candle, 0.35, 170);
  let rings = "", glyphs = "";
  for (const r of [520, 440, 300]) rings += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.26}"/>`;
  for (let i = 0; i < 18; i++) {
    const a = (Math.PI * 2 * i) / 18;
    glyphs += `<path d="${runeGlyph(s.r, 44)}" transform="translate(${f(cx + Math.cos(a) * 480)},${f(cy + Math.sin(a) * 480 * 0.26)}) scale(1,0.5)"/>`;
  }
  const g = `<g fill="none" stroke-linecap="round">${rings}${glyphs}</g>`;
  s.add(`<g stroke="${C.candle}" stroke-width="10" filter="url(#b12)">${g}</g><g stroke="#FFE7B8" stroke-width="3">${g}</g>`);
  // pillars
  for (const x of [240, 520, 1400, 1680]) {
    const w = x < 960 ? (x < 400 ? 160 : 110) : x > 1500 ? 160 : 110;
    s.add(`<rect x="${x - w / 2}" y="0" width="${w}" height="1080" fill="${s.linear([[0, "#0b0c0a"], [0.5, "#2a2c26"], [1, "#0b0c0a"]], 0, 0, 1, 0)}"/>`);
  }
  // pedestal and crystal
  s.add(`<path d="${poly([[900, 860], [1020, 860], [1000, 720], [920, 720]])}" fill="#22231e"/><rect x="890" y="700" width="140" height="26" fill="#2e2f28"/>`);
  s.glow(960, 600, 300, "#bfe8d8", 0.6);
  s.add(`<path d="${poly([[960, 480], [1000, 590], [960, 680], [920, 590]])}" fill="#e8fbf1" opacity="0.95"/>`);
  s.embers(50, [500, 200, 1420, 900], "#d6f0e4");
  s.finish();
  return s.toString();
}

function treasury() {
  const s = new Scene(1920, 1080, 505);
  interiorShell(s, { wall: "#1c1a15", wallLight: "#2a271f", beams: false });
  // vault arches
  for (let i = 0; i < 4; i++) {
    const x = 200 + i * 520;
    s.add(`<path d="M${x},700V380A220,220 0 0 1 ${x + 440},380V700" fill="#0d0c09" stroke="#2e2a20" stroke-width="22"/>`);
  }
  s.glow(960, 820, 900, C.gold, 0.4, 300);
  // coin mounds
  for (const [mx, my, mw, mh] of [[620, 1000, 520, 230], [1240, 1020, 640, 300], [960, 1080, 900, 220], [250, 1080, 400, 160]]) {
    s.add(`<path d="M${mx - mw / 2},${my}Q${mx},${my - mh * 2} ${mx + mw / 2},${my}Z" fill="${s.linear([[0, "#f6d58e"], [0.4, C.gold], [1, "#5b4223"]])}"/>`);
    let coins = "";
    for (let i = 0; i < 90; i++) {
      const t = s.r() * 2 - 1;
      const x = mx + t * mw * 0.48;
      const top = my - mh * (1 - t * t);
      const y = lerp(top, my, s.r());
      coins += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(s.rand(10, 20))}" ry="${f(s.rand(4, 8))}" fill="${mixHex("#8a6a35", "#ffe6a8", s.r())}"/>`;
    }
    s.add(`<g>${coins}</g>`);
  }
  // chest
  s.add(`<rect x="1500" y="800" width="260" height="170" fill="#2a1b0f" stroke="${C.bronze}" stroke-width="8"/><path d="M1500,800Q1630,700 1760,800Z" fill="#33210f" stroke="${C.bronze}" stroke-width="8"/><rect x="1610" y="830" width="40" height="50" fill="${C.gold}"/>`);
  // scales
  s.add(`<g stroke="${C.gold}" stroke-width="7" fill="none"><path d="M420,880V560M300,600H540M300,600L260,700M300,600L340,700M540,600L500,700M540,600L580,700"/><path d="M250,700Q300,740 350,700M490,700Q540,740 590,700"/></g>`);
  s.embers(70, [100, 200, 1820, 1000], "#ffe1a0");
  s.finish();
  return s.toString();
}

function forgottenMines() {
  const s = new Scene(1920, 1080, 606);
  s.sky([[0, "#0c0d0b"], [1, "#16150f"]]);
  // rock texture blobs
  for (let i = 0; i < 40; i++) {
    s.add(`<ellipse cx="${f(s.rand(0, 1920))}" cy="${f(s.rand(0, 1080))}" rx="${f(s.rand(80, 300))}" ry="${f(s.rand(60, 200))}" fill="${mixHex("#151510", "#2a2820", s.r())}" opacity="0.7" filter="url(#b30)"/>`);
  }
  // tunnel mouth
  s.add(`<path d="${smooth([[620, 1080], [600, 700], [700, 420], [960, 330], [1220, 420], [1320, 700], [1300, 1080]])}" fill="${s.radial([[0, "#000"], [0.7, "#050504"], [1, "#151410"]])}"/>`);
  s.glow(960, 620, 260, C.candle, 0.25);
  // timber frames receding
  for (let i = 0; i < 4; i++) {
    const sc = 1 - i * 0.22, w = 560 * sc, h = 620 * sc, y = 1000 - i * 70;
    const col = mixHex("#3a2a18", "#0c0a07", i / 4);
    s.add(`<path d="M${f(960 - w / 2)},${f(y)}V${f(y - h)}H${f(960 + w / 2)}V${f(y)}" fill="none" stroke="${col}" stroke-width="${f(40 * sc)}"/>`);
  }
  // rails
  s.add(`<path d="M760,1080L940,640M1160,1080L980,640" stroke="#6b5636" stroke-width="10"/>`);
  for (let i = 0; i < 9; i++) {
    const t = i / 9, y = lerp(1060, 660, Math.sqrt(t)), w = lerp(460, 60, Math.sqrt(t));
    s.add(`<rect x="${f(960 - w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(lerp(14, 3, t))}" fill="#2a1d10"/>`);
  }
  // cart
  s.add(`<path d="${poly([[1340, 840], [1640, 840], [1600, 980], [1380, 980]])}" fill="#22180e" stroke="#4a3620" stroke-width="8"/><circle cx="1420" cy="990" r="34" fill="#0e0b08" stroke="#4a3620" stroke-width="8"/><circle cx="1560" cy="990" r="34" fill="#0e0b08" stroke="#4a3620" stroke-width="8"/>`);
  for (let i = 0; i < 20; i++) s.add(`<ellipse cx="${f(s.rand(1380, 1600))}" cy="${f(s.rand(820, 850))}" rx="14" ry="6" fill="${mixHex(C.gold, "#ffe7aa", s.r())}"/>`);
  // crystals
  for (const [x, y, sc, col] of [[260, 820, 1.4, "#9fd8c8"], [420, 960, 0.9, C.candle], [1720, 700, 1.2, "#9fd8c8"], [180, 400, 0.8, C.candle], [1800, 980, 1, C.candle]]) {
    s.glow(x, y, 200 * sc, col, 0.4);
    let d = "";
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + s.rand(-0.7, 0.7), l = s.rand(60, 140) * sc, w = 16 * sc;
      const tx = x + Math.cos(a) * l, ty = y + Math.sin(a) * l;
      d += poly([[x - w, y], [tx, ty], [x + w, y]]);
    }
    s.add(`<path d="${d}" fill="${col}" opacity="0.85"/>`);
  }
  lantern(s, 640, 520, C.candle, 0.9, 200);
  lantern(s, 1280, 520, C.candle, 0.9, 200);
  s.embers(30, [600, 300, 1300, 1000]);
  s.finish({ vignette: 0.9 });
  return s.toString();
}

function goblinGate() {
  const s = new Scene(1920, 1080, 707);
  forestBackdrop(s, { horizon: 0.66, glowY: 0.5 });
  gate(s, 960, 900, 460, 660, 1.05);
  // standing stones
  for (const [x, h] of [[420, 420], [1500, 460], [260, 300], [1680, 320]]) {
    s.add(`<path d="${smooth([[x - 60, 920], [x - 50, 920 - h * 0.6], [x - 10, 920 - h], [x + 40, 920 - h * 0.85], [x + 60, 920]])}" fill="#191b17" stroke="#0a0b09" stroke-width="4"/>`);
    s.add(`<path d="${runeGlyph(s.r, 60)}" transform="translate(${x},${920 - h * 0.5})" fill="none" stroke="${C.candle}" stroke-width="5" opacity="0.85" filter="url(#b4)"/>`);
  }
  s.add(`<rect y="900" width="1920" height="180" fill="${s.linear([[0, "#101810"], [1, "#050806"]])}"/>`);
  s.fog(820, 220, C.parchment, 0.15);
  s.embers(60, [400, 200, 1520, 1000]);
  s.finish();
  return s.toString();
}

function tavernHearth() {
  const s = new Scene(1920, 1080, 808);
  interiorShell(s, { wall: "#231d16", wallLight: "#32291e", floor: "#120d08" });
  s.glow(960, 700, 1100, C.candle, 0.42);
  // fireplace
  s.add(`<path d="M700,760V430H1220V760H1120V560A160,120 0 0 0 800,560V760Z" fill="#2e2a22" stroke="#120f0b" stroke-width="6"/><rect x="660" y="400" width="600" height="40" fill="#1a120a"/>`);
  s.add(`<path d="M800,760V560A160,120 0 0 1 1120,560V760Z" fill="#0e0905"/>`);
  flame(s, 920, 760, 120, 170);
  flame(s, 1010, 760, 140, 210);
  flame(s, 960, 760, 90, 130);
  // mantle objects
  candle(s, 720, 400, 50, 12);
  candle(s, 1200, 400, 44, 12);
  s.add(`<rect x="900" y="350" width="120" height="50" fill="#3a2a17"/>`);
  // barrels
  for (const [x, y] of [[230, 820], [380, 860]]) {
    s.add(`<ellipse cx="${x}" cy="${y}" rx="90" ry="130" fill="#2a1a0c"/><path d="M${x - 90},${y - 60}h180M${x - 90},${y + 60}h180" stroke="${C.bronze}" stroke-width="10"/>`);
  }
  // tables & benches foreground
  s.add(`<path d="${poly([[420, 900], [1500, 900], [1640, 960], [280, 960]])}" fill="#1c130b"/><rect x="340" y="960" width="40" height="140" fill="#120c06"/><rect x="1540" y="960" width="40" height="140" fill="#120c06"/>`);
  for (const x of [600, 820, 1120, 1360]) {
    s.add(`<rect x="${x}" y="830" width="56" height="72" rx="6" fill="#3b2914"/><path d="M${x + 56},846q34,10 0,40" fill="none" stroke="#3b2914" stroke-width="10"/><ellipse cx="${x + 28}" cy="832" rx="28" ry="8" fill="#e9dfc6"/>`);
  }
  lantern(s, 520, 300, C.candle, 1, 260);
  lantern(s, 1400, 280, C.candle, 1, 240);
  s.embers(40, [700, 300, 1220, 800]);
  s.finish();
  return s.toString();
}

function greatHallBirthday() {
  const s = new Scene(1920, 1080, 909);
  interiorShell(s, { wall: "#1e211b", wallLight: "#2b2f27", floor: "#130f0a" });
  s.glow(960, 640, 1000, C.candle, 0.38);
  // banners
  for (const x of [300, 680, 1240, 1620]) {
    s.add(`<path d="M${x - 70},120V520L${x},470L${x + 70},520V120Z" fill="${C.emerald}" stroke="${C.gold}" stroke-width="5"/><circle cx="${x}" cy="290" r="40" fill="none" stroke="${C.gold}" stroke-width="5"/><path d="${runeGlyph(s.r, 40)}" transform="translate(${x},290)" fill="none" stroke="${C.gold}" stroke-width="4"/>`);
  }
  // bunting
  let bunt = "";
  for (let i = 0; i < 22; i++) {
    const x = 80 + i * 80, y = 140 + Math.sin((i / 21) * Math.PI) * 90;
    bunt += `<path d="${poly([[x, y], [x + 60, y + 4], [x + 30, y + 60]])}" fill="${i % 2 ? C.gold : "#7d2f22"}"/>`;
  }
  s.add(`<path d="M80,140Q960,320 1840,140" fill="none" stroke="#0d0c09" stroke-width="3"/><g opacity="0.9">${bunt}</g>`);
  // long table
  s.add(`<path d="${poly([[700, 720], [1220, 720], [1560, 980], [360, 980]])}" fill="#3a2916"/><path d="${poly([[360, 980], [1560, 980], [1560, 1010], [360, 1010]])}" fill="#1b120a"/>`);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    candle(s, lerp(560, 1360, t), lerp(860, 860, t) + Math.abs(t - 0.5) * 40, 46, 10);
  }
  // cake
  s.add(`<rect x="880" y="760" width="160" height="60" fill="#e8d6b4"/><rect x="900" y="710" width="120" height="50" fill="#f0e2c6"/><rect x="920" y="670" width="80" height="40" fill="#f4ead6"/>`);
  for (const x of [935, 960, 985]) candle(s, x, 670, 26, 6);
  // young adventurers (silhouettes)
  let kids = "";
  for (let i = 0; i < 7; i++) {
    const x = 180 + i * 260 + s.rand(-30, 30), base = 1080, h = s.rand(300, 380);
    kids += `<circle cx="${f(x)}" cy="${f(base - h)}" r="${f(h * 0.15)}"/><path d="${smooth([[x, base - h * 0.84], [x + h * 0.22, base - h * 0.7], [x + h * 0.3, base - h * 0.2], [x + h * 0.34, base + 20], [x - h * 0.34, base + 20], [x - h * 0.3, base - h * 0.2], [x - h * 0.22, base - h * 0.7]])}"/>`;
    if (i % 2 === 0) {
      const wx = x + h * 0.22, wy = base - h * 0.7;
      kids += `<path d="M${f(wx)},${f(wy)}L${f(wx + 60)},${f(wy - 200)}" stroke="#050504" stroke-width="12" stroke-linecap="round"/>`;
      s.glow(wx + 60, wy - 200, 60, C.candle, 0.9);
    }
  }
  s.add(`<g fill="#050504">${kids}</g>`);
  s.embers(80, [200, 200, 1720, 900]);
  s.finish();
  return s.toString();
}

function guildHall() {
  const s = new Scene(1920, 1080, 1001);
  interiorShell(s, { wall: "#1a1d18", wallLight: "#262a23" });
  s.glow(960, 560, 900, C.candle, 0.3);
  // notice board with quest papers
  s.add(`<rect x="620" y="260" width="680" height="420" fill="#2a1d10" stroke="#120c06" stroke-width="14"/>`);
  for (let i = 0; i < 14; i++) {
    const x = s.rand(650, 1180), y = s.rand(280, 560), rot = s.rand(-8, 8);
    let lines = "";
    for (let j = 0; j < 5; j++) lines += `M${f(x + 14)},${f(y + 24 + j * 16)}h${f(s.rand(50, 80))}`;
    s.add(`<g transform="rotate(${f(rot)} ${f(x + 50)} ${f(y + 60)})"><rect x="${f(x)}" y="${f(y)}" width="100" height="120" fill="${mixHex("#cdb88e", C.parchment, s.r())}"/><path d="${lines}" stroke="#6b5634" stroke-width="3"/><circle cx="${f(x + 50)}" cy="${f(y + 8)}" r="6" fill="#7d2f22"/></g>`);
  }
  // chandelier
  s.add(`<ellipse cx="960" cy="150" rx="280" ry="40" fill="none" stroke="#120c06" stroke-width="12"/><path d="M960,0V110M700,150L960,40L1220,150" stroke="#120c06" stroke-width="6" fill="none"/>`);
  for (let i = 0; i < 7; i++) candle(s, 700 + i * 87, 150 + Math.sin((i / 6) * Math.PI) * 30, 34, 9);
  // map table
  s.add(`<path d="${poly([[560, 860], [1360, 860], [1520, 1000], [400, 1000]])}" fill="#2b1c0e"/><path d="${poly([[640, 870], [1290, 870], [1400, 980], [520, 980]])}" fill="${C.parchment}" opacity="0.85"/>`);
  s.add(`<path d="M700,930Q860,880 960,940T1300,920" fill="none" stroke="#7d2f22" stroke-width="4" stroke-dasharray="12 10"/>`);
  for (const x of [380, 1540]) s.add(`<path d="M${x - 60},120V560L${x},510L${x + 60},560V120Z" fill="${C.emerald}" stroke="${C.gold}" stroke-width="5"/>`);
  s.embers(30);
  s.finish();
  return s.toString();
}

function workshop() {
  const s = new Scene(1920, 1080, 1102);
  interiorShell(s, { wall: "#1d1a15", wallLight: "#29251d", beams: true });
  // drafting lamp cone
  s.add(`<path d="${poly([[1180, 220], [1240, 220], [1560, 900], [800, 900]])}" fill="${s.linear([[0, C.candle, 0.4], [1, C.candle, 0]])}" filter="url(#b30)"/>`);
  s.glow(1210, 230, 120, C.candle, 0.9);
  s.add(`<path d="M1210,230L1100,80L1000,0" stroke="#0e0b08" stroke-width="12" fill="none"/>`);
  // pinned sketches
  for (let i = 0; i < 9; i++) {
    const x = 160 + (i % 5) * 190 + s.rand(-20, 20), y = 200 + Math.floor(i / 5) * 220 + s.rand(-20, 20);
    s.add(`<g transform="rotate(${f(s.rand(-6, 6))} ${x} ${y})"><rect x="${x}" y="${y}" width="150" height="180" fill="${mixHex("#bfa97c", C.parchment, s.r())}"/><path d="${smooth([[x + 30, y + 140], [x + 50, y + 60], [x + 80, y + 40], [x + 110, y + 70], [x + 120, y + 140]], false)}" fill="none" stroke="#5e4a2c" stroke-width="3"/><circle cx="${x + 75}" cy="${y + 8}" r="6" fill="${C.bronze}"/></g>`);
  }
  // tools pegboard
  s.add(`<g fill="#0e0b08"><rect x="1400" y="280" width="16" height="200"/><rect x="1370" y="270" width="76" height="40"/><path d="M1500,280h20v220h-20z M1480,280h60l-10,60h-40z"/><path d="M1600,300l120,0l0,24l-120,30z"/></g>`);
  // workbench
  s.add(`<rect x="200" y="840" width="1520" height="60" fill="#3a2814"/><rect x="200" y="900" width="1520" height="20" fill="#1c1209"/><rect x="260" y="920" width="50" height="180" fill="#160e07"/><rect x="1610" y="920" width="50" height="180" fill="#160e07"/>`);
  // goblin mask bust on stand
  s.add(`<rect x="560" y="700" width="20" height="140" fill="#0e0b08"/><path d="${smooth([[570, 560], [640, 590], [660, 660], [620, 720], [570, 740], [520, 720], [480, 660], [500, 590]])}" fill="#2c3a2c"/><path d="${smooth([[500, 620], [400, 580], [330, 560], [390, 610], [470, 660]])}${smooth([[640, 620], [740, 580], [810, 560], [750, 610], [670, 660]])}" fill="#2c3a2c"/>`);
  // wand prototypes on bench
  s.add(`<path d="M900,830L1300,790" stroke="#5a3d20" stroke-width="12" stroke-linecap="round"/><path d="M960,840L1360,820" stroke="#2a2a28" stroke-width="10" stroke-linecap="round"/>`);
  s.glow(1300, 790, 40, C.candle, 0.9);
  s.embers(25, [800, 200, 1600, 900], "#ffe2b0");
  s.finish();
  return s.toString();
}

/* ---------------------------------------------------------------- characters */
function portrait(seed, { accent, glowAt, items, extras }) {
  const s = new Scene(1600, 2000, seed);
  s.sky([[0, "#080d0a"], [0.6, "#111a15"], [1, "#070907"]]);
  s.glow(glowAt[0], glowAt[1], 1000, accent, 0.32);
  s.glow(800, 2000, 900, accent, 0.12, 400);
  s.fog(1500, 500, C.parchment, 0.07);
  const fill = s.linear([[0, "#141a16"], [0.5, "#0a0d0b"], [1, "#050605"]], 0, 0, 1, 1);
  const fills = items.filter((i) => !i.stroke).map((i) => i.d).join("");
  const strokes = items.filter((i) => i.stroke);
  // rim glow
  s.add(`<path d="${fills}" fill="none" stroke="${accent}" stroke-width="16" opacity="0.75" filter="url(#b12)"/>`);
  for (const st of strokes) s.add(`<path d="${st.d}" fill="none" stroke="${accent}" stroke-width="${st.w + 14}" stroke-linecap="round" opacity="0.6" filter="url(#b12)"/>`);
  s.add(`<path d="${fills}" fill="${fill}"/>`);
  for (const st of strokes) s.add(`<path d="${st.d}" fill="none" stroke="#0a0d0b" stroke-width="${st.w}" stroke-linecap="round"/>`);
  s.add(`<path d="${fills}" fill="none" stroke="${accent}" stroke-width="2.5" opacity="0.55"/>`);
  extras(s);
  s.embers(45, [0, 200, 1600, 1900], accent);
  s.finish({ vignette: 0.85 });
  return s.toString();
}

function eyes(s, pts, color, r = 7) {
  for (const [x, y] of pts) {
    s.glow(x, y, r * 6, color, 0.7);
    s.add(`<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r * 0.8}" fill="${color}"/>`);
  }
}

function donobaris() {
  return portrait(1201, {
    accent: "#F3D9A0",
    glowAt: [820, 700],
    items: [
      { d: smooth(mirror([[800, 860], [880, 870], [1010, 930], [1150, 1030], [1240, 1180], [1290, 1400], [1320, 1700], [1360, 2030], [800, 2030]])) },
      { d: smooth([[700, 800], [760, 830], [840, 830], [900, 800], [930, 900], [900, 1050], [860, 1200], [820, 1330], [800, 1390], [780, 1320], [740, 1200], [700, 1050], [670, 900]]) },
      { d: `M685,760a115,120 0 1,0 230,0a115,120 0 1,0 -230,0Z` },
      { d: `M510,690a290,46 0 1,0 580,0a290,46 0 1,0 -580,0Z` },
      { d: smooth([[620, 690], [690, 560], [740, 430], [790, 320], [850, 240], [930, 190], [1040, 160], [965, 225], [910, 305], [880, 420], [900, 560], [980, 690]]) },
      { d: poly([[560, 990], [420, 1060], [370, 1170], [470, 1210], [610, 1140]]) },
      { d: `M378,400h40v1640h-40Z` },
      { d: smooth([[398, 410], [350, 380], [340, 320], [380, 290], [430, 310], [440, 360]]) },
    ],
    extras(s) {
      s.glow(398, 330, 260, "#FFF1C8", 0.85);
      s.add(`<path d="${poly([[398, 250], [430, 330], [398, 400], [366, 330]])}" fill="#FFF6DE"/>`);
      eyes(s, [[762, 772], [838, 772]], C.candle, 6);
      s.add(`<path d="M640,688Q800,730 960,688" fill="none" stroke="${C.gold}" stroke-width="6" opacity="0.7"/>`);
    },
  });
}

function gribble() {
  return portrait(1202, {
    accent: C.gold,
    glowAt: [1150, 1000],
    items: [
      { d: smooth(mirror([[800, 1000], [870, 1010], [960, 1060], [1060, 1150], [1120, 1300], [1170, 1550], [1200, 1800], [1220, 2030], [800, 2030]])) },
      { d: smooth([[700, 700], [800, 660], [900, 700], [960, 790], [960, 900], [910, 990], [800, 1030], [690, 990], [640, 900], [640, 790]]) },
      { d: smooth([[660, 760], [520, 700], [330, 640], [420, 720], [540, 820], [650, 880]]) },
      { d: smooth([[940, 760], [1080, 700], [1270, 640], [1180, 720], [1060, 820], [950, 880]]) },
      { d: smooth([[790, 840], [830, 850], [860, 930], [905, 1005], [850, 990], [800, 930]]) },
      { d: `M0,0h200v170h-200Z`.replace("M0,0", "M690,520") },
      { d: smooth([[1060, 1150], [1150, 1170], [1220, 1200], [1230, 1250], [1180, 1290], [1100, 1260]]) },
    ].map((i, idx) => (idx === 5 ? { d: `M700,505L890,472L918,640L728,672Z` } : i)).concat([{ d: `M640,690a165,26 0 1,0 330,-58a165,26 0 1,0 -330,58Z` }]),
    extras(s) {
      s.glow(1215, 1150, 260, C.gold, 0.8);
      s.add(`<circle cx="1215" cy="1150" r="62" fill="${s.radial([[0, "#FFF0C0"], [0.6, C.gold], [1, C.bronze]])}"/><circle cx="1215" cy="1150" r="44" fill="none" stroke="#7a5a2c" stroke-width="5"/><path d="${runeGlyph(s.r, 40)}" transform="translate(1215,1150)" fill="none" stroke="#7a5a2c" stroke-width="5"/>`);
      s.glow(870, 830, 90, C.gold, 0.6);
      s.add(`<circle cx="870" cy="830" r="38" fill="${C.gold}" fill-opacity="0.25" stroke="${C.gold}" stroke-width="6"/><path d="M905,845Q960,1000 860,1180" fill="none" stroke="${C.gold}" stroke-width="3" opacity="0.7"/>`);
      eyes(s, [[740, 835]], C.candle, 7);
      s.add(`<rect x="812" y="962" width="16" height="20" fill="#FFE3A0"/>`);
      for (const y of [1250, 1340, 1430]) s.add(`<circle cx="800" cy="${y}" r="10" fill="${C.gold}"/>`);
    },
  });
}

function bramblewick() {
  const branches = [];
  const r = rng(77);
  function branch(x, y, a, len, w, depth) {
    if (depth === 0 || len < 20) return;
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    const mx = (x + x2) / 2 + (r() - 0.5) * len * 0.3, my = (y + y2) / 2 + (r() - 0.5) * len * 0.3;
    branches.push({ d: `M${f(x)},${f(y)}Q${f(mx)},${f(my)} ${f(x2)},${f(y2)}`, stroke: true, w });
    branch(x2, y2, a - 0.45 - r() * 0.3, len * 0.72, w * 0.7, depth - 1);
    branch(x2, y2, a + 0.35 + r() * 0.3, len * 0.66, w * 0.7, depth - 1);
  }
  branch(760, 610, -Math.PI / 2 - 0.55, 200, 26, 4);
  branch(840, 610, -Math.PI / 2 + 0.55, 200, 26, 4);
  return portrait(1203, {
    accent: "#D4E6A0",
    glowAt: [800, 600],
    items: [
      { d: smooth([[800, 560], [870, 600], [900, 700], [880, 820], [830, 900], [800, 925], [770, 900], [720, 820], [700, 700], [730, 600]]) },
      { d: smooth(mirror([[800, 900], [900, 930], [1040, 1000], [1150, 1100], [1200, 1300], [1230, 1550], [1260, 1800], [1300, 2030], [800, 2030]])) },
      { d: "M1150,1100Q1270,1240 1245,1420", stroke: true, w: 34 },
      ...branches,
    ],
    extras(s) {
      eyes(s, [[768, 742], [832, 742]], "#E6F5B5", 7);
      s.add(`<path d="M1245,1410V1440" stroke="#0a0d0b" stroke-width="6"/>`);
      s.glow(1245, 1500, 260, "#D4E6A0", 0.85);
      s.add(`<path d="${poly([[1210, 1440], [1280, 1440], [1290, 1560], [1200, 1560]])}" fill="#EEF7C8" opacity="0.92"/><path d="M1200,1440h90M1196,1562h98M1245,1440v122" stroke="#0a0d0b" stroke-width="7"/>`);
      let leaves = "";
      for (let i = 0; i < 26; i++) {
        const t = i / 25, x = lerp(520, 1080, t), y = 960 + Math.sin(t * Math.PI) * -40 + (Math.random() * 30);
        leaves += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="26" ry="12" transform="rotate(${f(lerp(-50, 50, t))} ${f(x)} ${f(y)})"/>`;
      }
      s.add(`<g fill="#1e3022" stroke="#D4E6A0" stroke-opacity="0.35" stroke-width="2">${leaves}</g>`);
    },
  });
}

function ironroot() {
  return portrait(1204, {
    accent: C.candle,
    glowAt: [600, 800],
    items: [
      { d: smooth(mirror([[800, 1000], [900, 1010], [1050, 1040], [1200, 1080], [1330, 1150], [1380, 1300], [1400, 1600], [1420, 2030], [800, 2030]])) },
      { d: `M310,1120a170,110 0 1,0 340,0a170,110 0 1,0 -340,0Z M950,1120a170,110 0 1,0 340,0a170,110 0 1,0 -340,0Z` },
      { d: smooth([[690, 820], [700, 700], [750, 625], [800, 605], [850, 625], [900, 700], [910, 820], [880, 905], [720, 905]]) },
      { d: smooth([[800, 610], [770, 520], [790, 450], [860, 420], [950, 440], [885, 470], [845, 520], [830, 610]]) },
      { d: smooth([[720, 880], [880, 880], [900, 980], [860, 1100], [830, 1200], [800, 1270], [770, 1200], [740, 1100], [700, 980]]) },
      { d: `M1222,880l34,-4l30,1140l-34,4Z` },
      { d: smooth([[1240, 860], [1400, 800], [1440, 950], [1400, 1080], [1250, 1020]]) },
    ],
    extras(s) {
      s.add(`<rect x="790" y="740" width="20" height="130" fill="#0a0d0b" stroke="${C.candle}" stroke-opacity="0.5" stroke-width="2"/>`);
      eyes(s, [[766, 800], [834, 800]], C.candle, 6);
      s.add(`<path d="M760,1000h80M770,1080h60M780,1160h40" stroke="${C.bronze}" stroke-width="10"/>`);
      // shield
      s.add(`<circle cx="470" cy="1540" r="300" fill="${s.radial([[0, "#1d1e19"], [1, "#0b0c0a"]])}" stroke="${C.bronze}" stroke-width="18"/><circle cx="470" cy="1540" r="300" fill="none" stroke="${C.candle}" stroke-width="5" opacity="0.6"/>`);
      s.add(`<circle cx="470" cy="1540" r="62" fill="${C.bronze}"/><circle cx="470" cy="1540" r="200" fill="none" stroke="${C.bronze}" stroke-width="5" stroke-dasharray="20 14"/>`);
      s.add(`<path d="${runeGlyph(s.r, 120)}" transform="translate(470,1540)" fill="none" stroke="${C.gold}" stroke-width="10" opacity="0.9"/>`);
      s.add(`<path d="M310,1120a170,110 0 0 1 340,0M950,1120a170,110 0 0 1 340,0" fill="none" stroke="${C.bronze}" stroke-width="6" opacity="0.6"/>`);
    },
  });
}

function shadowMerchant() {
  const teal = "#9FD8C8";
  return portrait(1205, {
    accent: teal,
    glowAt: [1150, 1300],
    items: [
      { d: smooth(mirror([[800, 380], [860, 420], [950, 520], [1010, 680], [1040, 860], [1080, 960], [1200, 1080], [1320, 1300], [1380, 1600], [1420, 2030], [800, 2030]])) },
      { d: smooth([[1150, 1150], [1230, 1220], [1240, 1300], [1180, 1320], [1120, 1240]]) },
    ],
    extras(s) {
      s.add(`<ellipse cx="800" cy="780" rx="150" ry="190" fill="#020302"/>`);
      eyes(s, [[752, 770], [848, 770]], teal, 9);
      s.add(`<path d="M1210,1300V1380" stroke="#0a0d0b" stroke-width="6"/>`);
      s.glow(1210, 1470, 300, teal, 0.85);
      s.add(`<path d="${poly([[1170, 1390], [1250, 1390], [1280, 1460], [1250, 1550], [1170, 1550], [1140, 1460]])}" fill="#DDF6EE" opacity="0.92"/><path d="M1170,1390L1250,1550M1250,1390L1170,1550M1140,1460h140" stroke="#0a0d0b" stroke-width="6"/>`);
      s.add(`<path d="M620,1080Q800,1260 980,1080" fill="none" stroke="${C.gold}" stroke-width="4" opacity="0.8"/>`);
      for (let i = 0; i < 7; i++) {
        const t = (i + 0.5) / 7, x = lerp(620, 980, t), y = 1080 + Math.sin(t * Math.PI) * 125;
        s.add(`<path d="M${f(x)},${f(y)}v${f(30 + (i % 3) * 18)}" stroke="${C.gold}" stroke-width="2" opacity="0.7"/><circle cx="${f(x)}" cy="${f(y + 40 + (i % 3) * 18)}" r="${10 + (i % 2) * 6}" fill="${i % 2 ? C.gold : teal}" opacity="0.85"/>`);
      }
    },
  });
}

/* ---------------------------------------------------------------- wands */
function wandShot(seed, { bg, wood, woodLight, band, gem, tip, deco }) {
  const s = new Scene(1600, 2000, seed);
  s.sky([[0, mixHex(bg, "#000000", 0.4)], [0.6, bg], [1, "#050605"]]);
  s.add(`<path d="${poly([[640, -20], [960, -20], [1500, 2000], [100, 2000]])}" fill="${s.linear([[0, C.white, 0.16], [1, C.white, 0]])}" filter="url(#b60)"/>`);
  s.glow(800, 1000, 900, tip, 0.18);
  // plinth & cushion
  s.add(`<path d="${poly([[360, 1640], [1240, 1640], [1340, 2000], [260, 2000]])}" fill="${s.linear([[0, "#2a1d10"], [1, "#0b0805"]])}"/><rect x="340" y="1610" width="920" height="40" fill="#3a2814"/><path d="M360,1612h880" stroke="${C.gold}" stroke-width="4" opacity="0.6"/>`);
  s.add(`<ellipse cx="800" cy="1580" rx="420" ry="70" fill="${s.radial([[0, mixHex(bg, "#ffffff", 0.12)], [1, mixHex(bg, "#000000", 0.4)]])}"/>`);
  // wand in local coordinates (handle at x=0, tip at x=L)
  const L = 1320;
  const top = [], bot = [];
  for (let i = 0; i <= 40; i++) {
    const x = (L * i) / 40;
    const rr = x < 380 ? lerp(34, 28, x / 380) + (deco.knobbly ? Math.sin(x / 18) * 3 : 0) : lerp(22, 6, (x - 380) / (L - 380));
    const wob = deco.twist ? Math.sin(x / 60) * 4 : 0;
    top.push([x, -rr + wob]);
    bot.push([x, rr + wob]);
  }
  const body = smooth([...top, ...bot.reverse()]);
  const shade = s.linear([[0, mixHex(wood, "#000000", 0.6)], [0.3, woodLight], [0.55, wood], [1, mixHex(wood, "#000000", 0.7)]], 0, -36, 0, 36, 'gradientUnits="userSpaceOnUse"');
  const metal = s.linear([[0, mixHex(band, "#000000", 0.5)], [0.35, mixHex(band, "#ffffff", 0.4)], [0.6, band], [1, mixHex(band, "#000000", 0.6)]], 0, -40, 0, 40, 'gradientUnits="userSpaceOnUse"');
  let g = `<path d="${body}" fill="${shade}"/>`;
  for (const bx of deco.bands) g += `<rect x="${bx}" y="-38" width="${deco.bandW ?? 22}" height="76" rx="6" fill="${metal}"/>`;
  if (deco.spiral) {
    let d = "";
    for (let x = 30; x < 360; x += 46) d += `M${x},-30Q${x + 23},0 ${x + 46},30`;
    g += `<path d="${d}" fill="none" stroke="${deco.spiral}" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (deco.leaves) {
    for (const [x, sgn] of [[400, -1], [470, 1], [540, -1]]) g += `<ellipse cx="${x}" cy="${sgn * 34}" rx="34" ry="12" transform="rotate(${sgn * 25} ${x} ${sgn * 34})" fill="${deco.leaves}"/>`;
  }
  if (deco.filigree) {
    let d = "";
    for (let x = 420; x < 1000; x += 90) d += `M${x},-14q22,14 44,0t44,0`;
    g += `<path d="${d}" fill="none" stroke="${deco.filigree}" stroke-width="4"/>`;
  }
  if (deco.runes) {
    let d = "";
    for (let i = 0; i < 5; i++) d += `<path d="${runeGlyph(s.r, 22)}" transform="translate(${520 + i * 110},0) rotate(90)"/>`;
    g += `<g fill="none" stroke="${tip}" stroke-width="4" filter="url(#b4)">${d}</g><g fill="none" stroke="#fff6dc" stroke-width="1.5">${d}</g>`;
  }
  g += `<circle cx="-26" cy="0" r="40" fill="${metal}"/><circle cx="-34" cy="0" r="22" fill="${gem}"/><circle cx="-40" cy="-8" r="6" fill="#ffffff" opacity="0.7"/>`;
  const tipGlow = s.radial([[0, "#ffffff", 1], [0.2, tip, 0.9], [1, tip, 0]]);
  g += `<circle cx="${L + 10}" cy="0" r="120" fill="${tipGlow}"/>`;
  g += `<path d="M0,-28L${L},-5" stroke="#ffffff" stroke-width="3" opacity="0.22"/>`;
  s.add(`<ellipse cx="800" cy="1520" rx="520" ry="30" fill="#000" opacity="0.55" filter="url(#b30)"/>`);
  s.add(`<g transform="translate(250,1420) rotate(-42)">${g}</g>`);
  s.embers(36, [200, 100, 1400, 1500], tip);
  s.finish({ vignette: 0.85 });
  return s.toString();
}

/* ---------------------------------------------------------------- food */
function foodShot(seed, draw) {
  const s = new Scene(1600, 1200, seed);
  s.sky([[0, "#0c0a07"], [1, "#1a130c"]]);
  s.glow(380, 380, 700, C.candle, 0.35);
  // table planks
  s.add(`<rect y="640" width="1600" height="560" fill="${s.linear([[0, "#3a2614"], [1, "#160e07"]])}"/>`);
  let pl = "";
  for (let i = 0; i < 6; i++) pl += `M0,${700 + i * 95}C500,${690 + i * 95} 1000,${712 + i * 95} 1600,${700 + i * 95}`;
  s.add(`<path d="${pl}" stroke="#120b05" stroke-width="5" fill="none"/>`);
  candle(s, 260, 700, 120, 26);
  draw(s);
  s.embers(18, [100, 100, 900, 700]);
  s.finish({ vignette: 0.8 });
  return s.toString();
}

const foods = {
  "elixirs-enchanted-glow": (s) => {
    for (const [x, col, h] of [[760, "#9FD8C8", 380], [1040, C.candle, 300], [1260, "#cfe39a", 340]]) {
      s.glow(x, 880 - h / 2, 260, col, 0.5);
      s.add(`<path d="${smooth([[x - 70, 880], [x - 90, 880 - h * 0.45], [x - 40, 880 - h * 0.7], [x - 30, 880 - h], [x + 30, 880 - h], [x + 40, 880 - h * 0.7], [x + 90, 880 - h * 0.45], [x + 70, 880]])}" fill="${col}" opacity="0.55" stroke="#e9e2cf" stroke-opacity="0.5" stroke-width="4"/><rect x="${x - 34}" y="${880 - h - 40}" width="68" height="44" fill="#4a3018"/>`);
    }
  },
  "goblin-approved-pizza": (s) => {
    s.add(`<ellipse cx="960" cy="880" rx="480" ry="170" fill="#4a3018"/><ellipse cx="960" cy="860" rx="420" ry="145" fill="#d9a04f"/><ellipse cx="960" cy="855" rx="370" ry="122" fill="#b8462a"/>`);
    for (let i = 0; i < 40; i++) {
      const a = s.rand(0, Math.PI * 2), rr = Math.sqrt(s.r());
      s.add(`<ellipse cx="${f(960 + Math.cos(a) * 340 * rr)}" cy="${f(855 + Math.sin(a) * 110 * rr)}" rx="${f(s.rand(14, 26))}" ry="${f(s.rand(6, 11))}" fill="${s.r() > 0.5 ? "#f0d9a0" : "#5a2a18"}"/>`);
    }
    s.add(`<path d="M960,855L1330,855M960,855L700,950M960,855L760,760" stroke="#7a3a1a" stroke-width="4" opacity="0.6"/>`);
  },
  "fresh-donuts": (s) => {
    s.add(`<ellipse cx="960" cy="920" rx="420" ry="110" fill="#d9cfb7"/>`);
    for (const [x, y, c] of [[820, 860, "#c9853e"], [1080, 870, "#e2b46c"], [950, 780, "#6a3a1e"], [960, 700, "#e9c98c"]]) {
      s.add(`<ellipse cx="${x}" cy="${y}" rx="150" ry="62" fill="${c}"/><ellipse cx="${x}" cy="${y - 8}" rx="130" ry="48" fill="${mixHex(c, "#ffffff", 0.18)}"/><ellipse cx="${x}" cy="${y - 8}" rx="40" ry="14" fill="#2a1a0c"/>`);
    }
  },
  "dragons-breath-refreshment": (s) => {
    s.glow(960, 700, 420, C.candle, 0.4);
    s.add(`<path d="${smooth([[840, 560], [1080, 560], [1060, 780], [990, 840], [990, 940], [1080, 980], [840, 980], [930, 940], [930, 840], [860, 780]])}" fill="#8a6a35" stroke="${C.gold}" stroke-width="6"/><ellipse cx="960" cy="566" rx="120" ry="20" fill="#E8893B"/>`);
    for (let i = 0; i < 6; i++) s.add(`<ellipse cx="${f(960 + s.rand(-80, 80))}" cy="${f(500 - i * 60)}" rx="${f(60 + i * 20)}" ry="${f(30 + i * 10)}" fill="#e9dfc6" opacity="${f((0.14 - i * 0.018) * 100) / 100}" filter="url(#b30)"/>`);
  },
  "tavern-coffee": (s) => {
    s.add(`<ellipse cx="960" cy="930" rx="240" ry="50" fill="#d9cfb7"/><path d="M820,640h280v220q0,70 -140,70t-140,-70z" fill="#3b2a1a"/><path d="M1100,690q90,10 70,90t-80,60" fill="none" stroke="#3b2a1a" stroke-width="24"/><ellipse cx="960" cy="642" rx="140" ry="24" fill="#2a1a0c"/>`);
    for (let i = 0; i < 3; i++) s.add(`<path d="${smooth([[900 + i * 60, 600], [880 + i * 60, 520], [920 + i * 60, 440], [900 + i * 60, 360]], false)}" fill="none" stroke="#e9dfc6" stroke-width="10" opacity="0.18" filter="url(#b4)"/>`);
  },
  "sweet-treasures": (s) => {
    s.add(`<path d="${poly([[700, 900], [1220, 900], [1180, 980], [740, 980]])}" fill="#2a1b0f" stroke="${C.bronze}" stroke-width="6"/>`);
    for (let i = 0; i < 30; i++) {
      const x = s.rand(740, 1180), y = s.rand(820, 900);
      s.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(s.rand(18, 30))}" fill="${[C.gold, "#b8462a", "#e9c98c", "#9FD8C8"][i % 4]}" stroke="#1a120a" stroke-width="3"/>`);
    }
    s.glow(960, 860, 300, C.gold, 0.3);
  },
};

/* ---------------------------------------------------------------- concept art (sepia study) */
function concept(svgString, label) {
  // Wrap an existing scene in a sepia filter and parchment frame
  const inner = svgString.replace(/^[\s\S]*?<\/defs>/, "").replace(/<\/svg>\s*$/, "");
  const defs = svgString.match(/<defs>[\s\S]*?<\/defs>/)[0];
  const vb = svgString.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
  const [, , w, h] = vb;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">${defs}
<clipPath id="conceptClip"><rect width="${w}" height="${h}"/></clipPath>
<rect width="${w}" height="${h}" fill="${C.parchment}"/>
<g transform="translate(${w * 0.05},${h * 0.05}) scale(0.9)"><g clip-path="url(#conceptClip)" filter="url(#sepia)" opacity="0.9">${inner}</g></g>
<rect x="${w * 0.05}" y="${h * 0.05}" width="${w * 0.9}" height="${h * 0.9}" fill="none" stroke="#6b5634" stroke-width="3"/>
<rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.25" style="mix-blend-mode:multiply"/>
<text x="${w * 0.05}" y="${h * 0.035}" font-family="Georgia, serif" font-size="${Math.round(h * 0.022)}" fill="#5e4a2c" letter-spacing="3">CONCEPT STUDY · ${label.toUpperCase()} · PLACEHOLDER</text>
</svg>`;
}

/* ---------------------------------------------------------------- write */
const files = {
  "hero/hero-poster-forest-gate.svg": heroForestGate(),
  "environments/goblin-gate.svg": goblinGate(),
  "environments/kingdom-village-dusk.svg": villageDusk(),
  "environments/enchanted-hollow.svg": enchantedHollow(),
  "environments/rune-chamber.svg": runeChamber(),
  "environments/goblin-treasury.svg": treasury(),
  "environments/forgotten-mines.svg": forgottenMines(),
  "environments/adventurers-guild-hall.svg": guildHall(),
  "environments/ancient-gateway-illuminated.svg": finalGateway(),
  "food/kasdan-tavern-hearth.svg": tavernHearth(),
  "birthdays/birthday-great-hall.svg": greatHallBirthday(),
  "behind-the-scenes/workshop-bench.svg": workshop(),
  "characters/donobaris-portrait.svg": donobaris(),
  "characters/gribble-goldtooth-portrait.svg": gribble(),
  "characters/bramblewick-portrait.svg": bramblewick(),
  "characters/captain-ironroot-portrait.svg": ironroot(),
  "characters/shadow-merchant-portrait.svg": shadowMerchant(),
  "wands/adventurers-wand.svg": wandShot(1301, { bg: "#1C382A", wood: "#6a4526", woodLight: "#a6753f", band: C.bronze, gem: C.candle, tip: C.candle, deco: { bands: [60, 330], spiral: null } }),
  "wands/forest-guardian-wand.svg": wandShot(1302, { bg: "#16301f", wood: "#4d4a2a", woodLight: "#8c8550", band: "#6f7a4a", gem: "#cfe39a", tip: "#D4E6A0", deco: { bands: [340], twist: true, knobbly: true, spiral: "#2b3a1e", leaves: "#3d5a2c" } }),
  "wands/shadow-wand.svg": wandShot(1303, { bg: "#121716", wood: "#1c1d1c", woodLight: "#4a4d4b", band: "#9aa3a0", gem: "#9FD8C8", tip: "#9FD8C8", deco: { bands: [40, 200, 350], bandW: 14 } }),
  "wands/ancient-wizard-wand.svg": wandShot(1304, { bg: "#201b12", wood: "#b8a888", woodLight: "#efe4c8", band: C.gold, gem: "#FFF1C8", tip: "#FFE7B8", deco: { bands: [20, 160, 340], filigree: C.gold, runes: true } }),
  "tavern-placeholder-marker": null,
};
for (const [name, draw] of Object.entries(foods)) files[`food/${name}.svg`] = foodShot(1400 + name.length, draw);
files["concept-art/concept-goblin-gate.svg"] = concept(files["environments/goblin-gate.svg"], "The Goblin Gate");
files["concept-art/concept-kingdom-village.svg"] = concept(files["environments/kingdom-village-dusk.svg"], "Village beneath the hill");
files["concept-art/concept-gribble-goldtooth.svg"] = concept(files["characters/gribble-goldtooth-portrait.svg"], "Gribble Goldtooth");
files["concept-art/concept-kasdan-tavern.svg"] = concept(files["food/kasdan-tavern-hearth.svg"], "Kasdan Tavern hearth");
files["concept-art/concept-wand-prototype.svg"] = concept(files["wands/ancient-wizard-wand.svg"], "Wand prototype");
files["concept-art/concept-rune-chamber.svg"] = concept(files["environments/rune-chamber.svg"], "Rune Chamber lighting");
delete files["tavern-placeholder-marker"];
const layers = heroLayers();
for (const [k, v] of Object.entries(layers)) files[`hero/layers/hero-layer-${k}.svg`] = v;

let count = 0;
for (const [rel, content] of Object.entries(files)) {
  const p = join(OUT, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
  count++;
}
// empty production directories, documented in MEDIA_PRODUCTION_GUIDE.md
for (const dir of ["hero/video", "characters/video", "photography", "social", "brand"]) {
  mkdirSync(join(OUT, dir), { recursive: true });
  writeFileSync(join(OUT, dir, ".gitkeep"), "");
}
console.log(`Generated ${count} placeholder artworks in public/media`);

/* ---------------------------------------------------------------- rasterise
 * SVG filters (blur, grain) are expensive for browsers to rasterise, especially inside
 * animated parallax layers. Pre-render every artwork to WebP; the site references the .webp.
 * The .svg sources stay alongside as editable masters.
 */
const sharp = (await import("sharp")).default;
await Promise.all(
  Object.keys(files).map(async (rel) => {
    const src = join(OUT, rel);
    const transparent = rel.includes("/layers/") && !rel.endsWith("sky.svg");
    await sharp(src, { density: 72, limitInputPixels: false })
      .webp({ quality: transparent ? 82 : 80, alphaQuality: 90, effort: 5 })
      .toFile(src.replace(/\.svg$/, ".webp"));
  }),
);
console.log("Rasterised WebP versions");
