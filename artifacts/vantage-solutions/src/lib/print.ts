// The print shop: everything drawn by code rather than by CSS. All of it is seeded or cached,
// so every load, and every re-render, prints the same sheet.

/** Small seeded random number generator (mulberry32). */
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/** Rough-cut top and bottom edges for the nth sheet on the wall, as a CSS polygon(). */
export function tornSheetEdge(index: number): string {
  const r = rng(index * 97 + 13), n = 56, pts: string[] = [];
  for (let k = 0; k <= n; k++) pts.push(`${(k / n * 100).toFixed(2)}% ${(r() * 4.5).toFixed(1)}px`);
  for (let k = n; k >= 0; k--) pts.push(`${(k / n * 100).toFixed(2)}% calc(100% - ${(r() * 4.5).toFixed(1)}px)`);
  return `polygon(${pts.join(',')})`;
}

/** The ragged left edge of a comparator's old sheet (`sheet`) and the white paper lip that shows
    where it tore (`lip`), as CSS polygon()s. Comparators with the same `edge` tear the same way. */
export function tornComparatorEdge(edge: number): { sheet: string; lip: string } {
  const r = rng(edge * 31 + 7), n = 30, o: string[] = [], l: string[] = [], ph = r() * 6;
  for (let k = 0; k <= n; k++) {
    const y = `${(k / n * 100).toFixed(1)}%`;
    let xo = 18 + 9 * Math.sin(k * .37 + ph) + (r() - .5) * 12 + (k % 2 ? 3 : -3) + (r() > .86 ? 9 : 0);
    xo = Math.max(7, Math.min(40, xo));
    const xl = Math.max(0, xo - 3 - r() * r() * 20);
    o.push(`${xo.toFixed(1)}px ${y}`);
    l.push(`${xl.toFixed(1)}px ${y}`);
  }
  return { sheet: `polygon(${o.join(',')},110% 100%,110% 0)`, lip: `polygon(${l.join(',')},48px 100%,48px 0)` };
}

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const s = Math.min(window.devicePixelRatio || 1, 1.5);
  const c = document.createElement('canvas');
  c.width = Math.round(w * s);
  c.height = Math.round(h * s);
  const g = c.getContext('2d')!;
  g.scale(s, s);
  g.fillStyle = '#000';
  return [c, g];
}

export type Plates = {
  /** A halftone sun: solid core, dots shrinking to the rim, screen angled at 20 degrees. */
  sun: string;
  /** A halftone ramp, one tile wide: dots growing from nothing at the top to solid at the foot. */
  ramp: string;
  /** A twenty-point starburst, as a CSS polygon(). */
  burst: string;
};

const cache = new Map<number, Plates>();

/** The print plates, drawn once and used as CSS masks. `sunCore` is how far out from its centre
    the sun stays solid (0 to 1): the poster's is 0.5, the programme's a little smaller. */
export function drawPlates(sunCore: number): Plates {
  const made = cache.get(sunCore);
  if (made) return made;

  const S = 760, [sunCanvas, g] = canvas(S, S), cell = 13, cos = Math.cos(.35), sin = Math.sin(.35), n = Math.ceil(S / cell);
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
    const x = S / 2 + (i * cos - j * sin) * cell, y = S / 2 + (i * sin + j * cos) * cell, d = Math.hypot(x - S / 2, y - S / 2) / (S / 2);
    if (d > 1) continue;
    const t = d < sunCore ? 1 : Math.pow(1 - (d - sunCore) / (1 - sunCore), 1.25);
    g.beginPath(); g.arc(x, y, cell * .74 * Math.sqrt(t), 0, 7); g.fill();
  }

  const c = 12, H = 300, [rampCanvas, h] = canvas(c, H);
  for (let y = 0, row = 0; y <= H + c; y += c / 2, row++) {
    const t = Math.pow(y / H, 1.15), r = c / 2 * Math.sqrt(Math.min(1, t)) * 1.04;
    for (const x of row % 2 ? [c / 2] : [0, c]) { h.beginPath(); h.arc(x, y, r, 0, 7); h.fill(); }
  }

  const pts: string[] = [], N = 20;
  for (let k = 0; k < N * 2; k++) {
    const R = k % 2 ? 41 : 50, A = k / (N * 2) * Math.PI * 2;
    pts.push(`${(50 + R * Math.cos(A)).toFixed(1)}% ${(50 + R * Math.sin(A)).toFixed(1)}%`);
  }

  const plates = { sun: `url(${sunCanvas.toDataURL()})`, ramp: `url(${rampCanvas.toDataURL()})`, burst: `polygon(${pts.join(',')})` };
  cache.set(sunCore, plates);
  return plates;
}
