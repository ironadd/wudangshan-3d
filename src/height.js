import { areas, near, far } from './path.js';
export const extent = 18432;
export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function seedRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const random = seedRandom(17177),
  table = Float32Array.from({ length: 65536 }, () => random() * 2 - 1);
export function noise(x, z) {
  const i = Math.floor(x),
    j = Math.floor(z),
    i1 = (i + 1) & 255,
    i0 = i & 255,
    j0 = (j & 255) << 8,
    j1 = ((j + 1) & 255) << 8;
  let a = x - i,
    b = z - j;
  a = a * a * (3 - 2 * a);
  b = b * b * (3 - 2 * b);
  return (
    ((1 - a) * table[j0 + i0] + a * table[j0 + i1]) * (1 - b) +
    ((1 - a) * table[j1 + i0] + a * table[j1 + i1]) * b
  );
}
export function createHeight(buffer) {
  const data = new Int16Array(buffer),
    size = 1537;
  if (data.length !== size * size) throw Error('高程文件不完整');
  function raw(x, z) {
    const a = clamp(x / 24 + 768, 0, 1535.99999),
      b = clamp(z / 24 + 768, 0, 1535.99999);
    const i = a | 0,
      j = b | 0,
      p = j * size + i,
      u = a - i,
      v = b - j;
    return (
      0.25 *
      ((data[p] * (1 - u) + data[p + 1] * u) * (1 - v) +
        (data[p + size] * (1 - u) + data[p + size + 1] * u) * v)
    );
  }
  function height(x, z) {
    let h = raw(x, z);
    if (Math.abs(x) > 5800 || Math.abs(z) > 5800) return h;
    const close = Math.abs(x) < 1250 && Math.abs(z) < 3600;
    const micro = close ? noise(x * 0.156, z * 0.165) * 0.9 + noise(x * 0.41, z * 0.42) * 0.32 : 0;
    const detail = noise(x * 0.032, z * 0.034) * 4.6 + noise(x * 0.065, z * 0.069) * 1.9 + micro;
    h += detail;

    if (x < -260 || x > 2190 || z < -3810 || z > 230) return h;
    // Reinstate the very narrow, stone-bound crest at Tianzhu. Local cuts
    // and shoulders blend back into the unmodified GLO-30 surface.
    const peak = Math.hypot(x * 0.73, z);
    if (peak < 113) {
      const cap = -1.22 - 0.49 * peak - 0.21 * Math.max(0, peak - 16) + 0.69 * detail;
      h += (cap - h) * (1 - smooth(39, 109, peak));
    }
    const f = far(x, z, true);
    if (f) {
      const slope = f.y - 1.3 - 0.132 * f.d + detail * 0.93;
      h += (slope - h) * (1 - smooth(15, 129, f.d));
    }
    // South exposure of Nanyan: the stone sanctuary projects from a
    // sheltered ledge. A separate rock overhang is modelled in three dimensions.
    if (x > 523 && x < 859 && z > -2630 && z < -2290) {
      const edge = -2454 + 3 * noise(x * 0.041, z * 0.017);
      const weight =
        smooth(523, 633, x) *
        (1 - smooth(754, 859, x)) *
        smooth(-2630, -2531, z) *
        (1 - smooth(-2330, -2290, z));
      const face =
        -656 - 135 * smooth(edge - 1, edge + 39, z) + 0.63 * Math.max(0, -2492 - z) + detail * 1.6;
      h += (face - h) * weight;
    }
    for (const r of areas) {
      const d = Math.max(0, r[0] - x, x - r[2], r[1] - z, z - r[3]);
      if (d < r[5]) {
        const w = 1 - smooth(0.8, r[5], d);
        h += (r[4] - 0.69 - h) * w;
      }
    }
    if (x > 611 && x < 791 && z > -2454 && z < -2320) {
      const w = smooth(611, 644, x) * (1 - smooth(752, 791, x)) * (1 - smooth(-2388, -2320, z));
      h += (Math.min(h, -655.7 - 129 * smooth(-2454, -2424, z)) - h) * w;
    }
    // Rear ridge meets the stone alcove along the entire north flank.
    if (x > 427 && x < 906 && z < -2457 && z > -2800) {
      const q = (x - 659) / 183,
        r = (z + 2567) / 118;
      const y = -692 + 92 * Math.exp(-q * q - r * r) + detail * 1.56;
      const w =
        (1 - smooth(0.52, 1.12, Math.abs(q))) *
        smooth(-2796, -2650, z) *
        (1 - smooth(-2544, -2484, z)) *
        (1 - smooth(694, 722, x));
      h += (Math.max(h, y) - h) * w;
    }
    const p = near(x, z);
    if (p) {
      const deck = p.y - 0.86 - Math.min(0.49, p.d * 0.059);
      // No blending from the upper terrace may cut through the steps
      // on the tier below. Vegetation stays clear of the same envelope.
      h += (deck - h) * (1 - smooth(p.width + 2.18, 13.5, p.d));
    }
    for (const r of areas) {
      if (r === areas[4] && z < -2486 && x < 716) continue;
      if (x > r[0] - 2 && x < r[2] + 2 && z > r[1] - 2 && z < r[3] + 2)
        h = Math.min(h, r[4] - 0.624);
    }
    if (x > -75 && x < 88 && Math.abs(z) < 56) {
      const blend = (1 - smooth(33, 77, Math.abs(x - 7))) * (1 - smooth(15, 54, Math.abs(z)));
      const summit = -14.26 - 0.37 * Math.max(0, x + 2) - 0.51 * Math.abs(z) + detail * 0.57;
      h += (Math.min(h, summit) - h) * blend;
    }
    return h;
  }
  return { height, raw };
}
