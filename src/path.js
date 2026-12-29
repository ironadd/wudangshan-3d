// Local metres, +X east and +Z south. Altitudes relative to Tianzhu Peak.
// The stage sequence follows the published race. Intermediate bends are
// scenic reconstruction: they are deliberately not a GPS track.
const { hypot, min, max, ceil, floor, abs } = Math;
export const marks = {
  start: [1710, -817, -2760],
  visitor: [1040, -672, -2490],
  qixing: [900, -572, -1810],
  cave: [804, -515, -1464],
  chaotian: [614, -452, -1100],
  first: [431, -394, -846],
  second: [210, -308, -640],
  third: [323, -218, -368],
  tianyun: [111, -62, -40],
  taihe: [61, -49, 16],
  south: [34, -31, 25],
  fork: [23, -12, 0],
  upper: [11, 0, 0],
  court: [693, -655, -2463],
};
const lanes = [];
export const main = [],
  branch = [],
  palace = [],
  climb = [];
const dot = (a, b, t) => a + (b - a) * t;
const blend = (a, b, t) => [dot(a[0], b[0], t), dot(a[1], b[1], t)];
const len = (a, b) => hypot(a[0] - b[0], a[1] - b[1]);
const xz = ([x, y, z]) => [x, z];
function curve(nodes) {
  const path = [nodes[0]];
  for (let i = 1; i < nodes.length - 1; i++) {
    const a = nodes[i - 1],
      b = nodes[i],
      c = nodes[i + 1];
    const r = min(45, len(a, b) * 0.36, len(b, c) * 0.36);
    const p = blend(b, a, r / len(b, a)),
      q = blend(b, c, r / len(b, c));
    for (let j = 0, n = ceil(1.6 * r); j <= n; j++) {
      const t = j / n;
      path.push(blend(blend(p, b, t), blend(b, q, t), t));
    }
  }
  path.push(nodes.at(-1));
  const distances = [0];
  for (let i = 1; i < path.length; i++)
    distances.push(distances[i - 1] + len(path[i - 1], path[i]));
  return {
    length: distances.at(-1),
    at(d) {
      let lo = 0,
        hi = path.length - 1;
      while (hi - lo > 1) {
        const i = (lo + hi) >> 1;
        if (distances[i] < d) lo = i;
        else hi = i;
      }
      return blend(path[lo], path[hi], (d - distances[lo]) / (distances[hi] - distances[lo]));
    },
  };
}
export function offset(p, d = 0, h = 0) {
  return [p.x + p.nz * d, p.y + h, p.z - p.nx * d];
}
function stage(
  route,
  name,
  a,
  b,
  nodes,
  steps = 0,
  width = 2.21,
  flatIn = 0,
  flatOut = 0,
  railing = true,
) {
  const start = typeof a === 'string' ? marks[a] : a,
    end = typeof b === 'string' ? marks[b] : b;
  const { length, at } = curve([xz(start), ...nodes, xz(end)]);
  const count = steps || ceil(length / 1.93);
  const climb = length - flatIn - flatOut;
  const data = [];
  function sample(d, y) {
    const [x, z] = at(d),
      [ax, az] = at(max(0, d - 0.31)),
      [bx, bz] = at(min(length, d + 0.31));
    const dl = hypot(bx - ax, bz - az);
    data.push({ x, y, z, nx: (bx - ax) / dl, nz: (bz - az) / dl, d });
  }
  for (let i = 0, n = ceil(flatIn / 2); i < n; i++) sample((i * flatIn) / n, start[1]);
  for (let i = 0; i <= count; i++)
    sample(flatIn + (climb * i) / count, dot(start[1], end[1], i / count));
  for (let i = 1, n = ceil(flatOut / 2); i <= n; i++)
    sample(length - flatOut + (i * flatOut) / n, end[1]);
  const lane = { name, data, width, steps, length, railing };
  lanes.push(lane);
  route.push(lane);
  return lane;
}
// Subtropical road, then the old stone pilgrims' stair. The seven stair
// sections share 5,215 rises; upper temple steps are a separate extension.
stage(
  main,
  '紫霄山道',
  'start',
  'visitor',
  [
    [1638, -2760],
    [1482, -2789],
    [1430, -2886],
    [1497, -2971],
    [1835, -3021],
    [1924, -3072],
    [1882, -3168],
    [1550, -3149],
    [1303, -3224],
    [1362, -3329],
    [1708, -3319],
    [1815, -3390],
    [1744, -3486],
    [1376, -3551],
    [1136, -3536],
    [989, -3409],
    [846, -3285],
    [900, -3147],
    [1184, -3073],
    [1255, -2928],
    [1120, -2802],
    [1040, -2673],
  ].map(([x, z], i) => [i < 2 || i > 21 ? x : Math.round(1450 + (x - 1450) * 0.656), z]),
  0,
  3.42,
  41,
  54,
);
stage(
  main,
  '南岩林径',
  'visitor',
  'qixing',
  [
    [1040, -2354],
    [985, -2240],
    [1084, -2110],
    [1030, -2020],
    [900, -1914],
  ],
  820,
  2.25,
  46,
  28,
);
stage(
  main,
  '七星树',
  'qixing',
  'cave',
  [
    [900, -1722],
    [1021, -1655],
    [966, -1575],
    [804, -1526],
  ],
  482,
  1.99,
  29,
  11,
);
stage(
  main,
  '黄龙洞',
  'cave',
  'chaotian',
  [
    [804, -1395],
    [697, -1340],
    [742, -1248],
    [614, -1190],
  ],
  511,
  1.99,
  10,
  30,
);
stage(
  main,
  '朝天宫',
  'chaotian',
  'first',
  [
    [614, -1025],
    [463, -1004],
    [387, -954],
    [431, -896],
  ],
  472,
  1.93,
  30,
  10,
);
stage(
  main,
  '一天门',
  'first',
  'second',
  [
    [431, -798],
    [291, -755],
    [338, -699],
    [210, -687],
  ],
  728,
  1.85,
  9,
  10,
);
stage(
  main,
  '二天门',
  'second',
  'third',
  [
    [210, -591],
    [348, -545],
    [214, -488],
    [323, -428],
  ],
  756,
  1.86,
  9,
  10,
);
stage(
  main,
  '三天门',
  'third',
  'tianyun',
  [
    [323, -307],
    [177, -287],
    [258, -229],
    [136, -187],
    [188, -115],
    [111, -89],
  ],
  1446,
  1.86,
  10,
  25,
);
// The cliff branch takes a different path from the visitor square.
stage(
  branch,
  '南岩支线',
  'visitor',
  'court',
  [
    [984, -2490],
    [884, -2554],
    [830, -2463],
    [758, -2463],
  ],
  124,
  2.08,
  45,
  63,
);
// Three terraces on the north-south axis at Zixiao Palace.
stage(palace, '龙虎殿', 'start', [1710, -817, -2810], [], 0, 2.31, 0, 0, false);
stage(palace, '十方堂', [1710, -817, -2810], [1710, -813.4, -2819], [], 22, 3.23, 0, 0, false);
stage(palace, '紫霄宫院落', [1710, -813.4, -2819], [1710, -813.4, -2850], [], 0, 2.61, 0, 0, false);
stage(
  palace,
  '紫霄殿月台',
  [1710, -813.4, -2850],
  [1710, -809.8, -2859],
  [],
  22,
  3.56,
  0,
  0,
  false,
);
stage(palace, '紫霄殿前', [1710, -809.8, -2859], [1710, -809.8, -2867], [], 0, 2.51, 0, 0, false);
// Tianyun Square to Taihe Palace. The last staircase wraps the masonry base.
stage(
  climb,
  '天云楼',
  'tianyun',
  'taihe',
  [
    [111, -5],
    [90, 16],
  ],
  83,
  2.01,
  21,
  16,
);
stage(
  climb,
  '太和宫',
  'taihe',
  'south',
  [
    [48, 16],
    [43, 39],
    [34, 38],
  ],
  104,
  1.68,
  5,
  4,
);
stage(
  climb,
  '南天门',
  'south',
  'fork',
  [
    [34, -7],
    [23, -8],
  ],
  115,
  1.48,
  4,
  2,
);
stage(
  climb,
  '紫金城',
  'fork',
  'upper',
  [
    [23, 7.1],
    [11, 7.1],
  ],
  74,
  1.46,
  1,
  1,
);
export const summitWalk = [
  [11, 0, 0],
  [8.31, 0, 0],
  [6.57, 0, 0],
];
export const areas = [
  // [west, north, east, south, finished level, feather]
  [1662, -2810, 1758, -2741, -817, 38],
  [1662, -2850, 1758, -2819, -813.4, 36],
  [1662, -2906, 1758, -2859, -809.8, 38],
  [995, -2533, 1085, -2444, -672, 39],
  [642, -2529, 756, -2454, -655, 33],
  [864, -1838, 936, -1781, -572, 27],
  [785, -1475, 824, -1454, -515, 12],
  [577, -1130, 652, -1070, -452, 29],
  [421, -856, 441, -837, -394, 14],
  [200, -650, 220, -631, -308, 13],
  [313, -378, 333, -358, -218, 15],
  [78, -65, 146, -19, -62, 26],
  [45, 1, 74, 31, -49, 14],
  [-7, -11, 9.4, 11, 0, 7],
  [9.4, -4, 12.51, 0, 0, 3],
];
const range = (x, z, r) => max(0, r[0] - x, x - r[2], r[1] - z, z - r[3]);
export function areaAt(x, z, extra = 0) {
  for (const r of areas) if (range(x, z, r) <= extra) return r;
  return null;
}
// Build two local spatial indexes. Ground vertices outside the path region
// need no expensive closest-point search. The detailed index uses a maximum
// chord length of two metres and includes both end points at every junction.
function index(span, reach, targetLength) {
  const cells = new Map(),
    id = (x, z) => x + 4096 * z;
  for (const lane of lanes) {
    const l = lane.data;
    for (let i = 0, j; i < l.length - 1; i = j) {
      j = i + 1;
      while (j < l.length - 1 && l[j + 1].d - l[i].d < targetLength) j++;
      const a = l[i],
        b = l[j],
        n = ceil((b.d - a.d) / targetLength);
      for (let k = 0; k < n; k++) {
        const x = dot(a.x, b.x, k / n),
          y = dot(a.y, b.y, k / n),
          z = dot(a.z, b.z, k / n);
        const dx = (b.x - a.x) / n,
          dz = (b.z - a.z) / n,
          dy = (b.y - a.y) / n,
          inv = 1 / (dx * dx + dz * dz);
        const link = { x, y, z, dx, dy, dz, inv, width: lane.width };
        for (
          let v = floor((min(z, z + dz) - reach) / span);
          v <= floor((max(z, z + dz) + reach) / span);
          v++
        )
          for (
            let u = floor((min(x, x + dx) - reach) / span);
            u <= floor((max(x, x + dx) + reach) / span);
            u++
          ) {
            const key = id(u, v);
            if (!cells.has(key)) cells.set(key, []);
            cells.get(key).push(link);
          }
      }
    }
  }
  return function find(x, z, average = false) {
    const list = cells.get(id(floor(x / span), floor(z / span)));
    if (!list) return null;
    let best = reach * reach,
      h,
      w,
      sum = 0,
      weights = 0;
    for (let i = 0; i < list.length; i++) {
      const a = list[i],
        rx = x - a.x,
        rz = z - a.z,
        t = min(1, max(0, (rx * a.dx + rz * a.dz) * a.inv));
      const d = (rx - t * a.dx) ** 2 + (rz - t * a.dz) ** 2;
      if (average && d < reach * reach) {
        const k = (1 - d / (reach * reach)) / (d + 320);
        const share = k * k;
        sum += (a.y + a.dy * t) * share;
        weights += share;
      }
      if (d < best) {
        best = d;
        h = a.y + a.dy * t;
        w = a.width;
      }
    }
    return h === undefined
      ? null
      : { y: average ? sum / weights : h, width: w, d: Math.sqrt(best) };
  };
}
export const near = index(12, 14, 1.91);
export const far = index(60, 162, 16);
export function detailed(x, z, r) {
  if (x < -r - 30 || x > 2010 + r || z > r + 112 || z < -3660 - r) return false;
  if (areaAt(x, z, r + 9)) return true;
  const p = far(x, z);
  return !!p && p.d < r + 14;
}
export function walkwayHeight(x, z) {
  const p = near(x, z);
  if (p && p.d < p.width + 0.15) return p.y;
  const c = areaAt(x, z);
  return c ? c[4] : null;
}
export function trace(path) {
  const result = [];
  for (const lane of path) {
    for (let i = result.length ? 1 : 0; i < lane.data.length; i++) {
      const p = lane.data[i];
      if (lane.steps && i % 2 && i > 1 && i < lane.data.length - 2) continue;
      result.push(offset(p));
    }
  }
  return result;
}
