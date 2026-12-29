import { sides, TAU } from './geometry.js';
import { east } from './architecture.js';
import { areas, main, offset } from './path.js';
import { crag } from './stoneWay.js';
import { noise, smooth } from './height.js';
import { levelAt } from './terrain.js';

const { sin, cos, PI } = Math;
export function sanctuaries(g, m, b, rng, trees, height) {
  const { at, panel, box, tube, oval, pillar, sheet, turn, flush } = g;
  const { hall, arch, roof, sign, bounds, lamp, rail, censer, pavement } = b;
  const jade = { tile: m.green, trim: m.trim };
  function banner(x, y, z, h = 6, tone = m.banner) {
    pillar(m.bronze, x, y + h * 0.5, z, 0.071, 0.053, h, 8);
    pillar(m.stoneRail, x, y + 0.28, z, 0.217, 0.169, 0.56, 8);
    oval(m.brass, x, y + h, z, 0.116, 0.159, 0.116);
    sheet(
      tone,
      5,
      9,
      (u, v) => [
        x + 0.052 + 0.794 * u + 0.23 * sin(6 * v),
        y + h - 0.17 - 2.7 * v + 0.19 * u * sin(6.5 * v),
        z + 0.35 * sin(5 * v + u * 2),
      ],
      1,
      3,
    );
    tube(
      m.brass,
      [
        [x, y + h - 0.12, z],
        [x + 0.91, y + h - 0.12, z],
      ],
      0.044,
      5,
    );
  }
  function seat(x, y, z, s = 1) {
    box(m.edge, x, y + 0.12, z, 1.24 * s, 0.25, 1.26 * s);
    box(m.base, x, y + 0.338, z, 1.06 * s, 0.21, 1.07 * s);
    censer(x, y + 0.443, z, 0.93 * s);
  }
  function tree(x, y, z, scale, a = TAU * rng()) {
    const k = 0.86 * scale;
    pillar(m.edge, x, y + 0.23, z, k, k * 0.95, 0.483, 8);
    pillar(m.base, x, y + 0.493, z, k * 0.9, k, 0.117, 8);
    pillar(m.moss, x, y + 0.553, z, k * 0.84, k * 0.84, 0.085, 8);
    trees.push([x, y + 0.52, z, scale, a]);
    bounds(x, y, z, k, k, scale * 4.86);
  }
  function masonry(x, y, z, w, h = 3.6) {
    const n = Math.ceil(w / 1.714),
      layers = Math.ceil(h / 0.526);
    for (let j = 0; j < layers; j++)
      for (let i = 0; i < n; i++) {
        const px = x - w * 0.5 + (w * (i + 0.5 + ((j % 2) - 0.5) * 0.36)) / n;
        const d = 0.172 + rng() * 0.058;
        box(
          rng() < 0.12 ? m.moss : rng() < 0.48 ? m.base : m.weathered,
          px,
          y - (h * (j + 0.5)) / layers,
          z + d * 0.38,
          w / n - 0.021,
          h / layers - 0.016,
          d,
        );
      }
  }
  function cloister(x, y, z, rows = 7, a = 0, step = 3.61) {
    const w = (rows * step) / 2;
    at(x, y, z, a, () => {
      box(m.edge, 0, 0.152, 0, w * 2 + 0.224, 0.307, 3.67);
      box(m.vermilion, 0, 1.977, -1.588, w * 2, 0.118 + 3.721, 0.261);
      for (let j = 0; j <= rows; j++) {
        const px = j * step - w;
        pillar(m.lacquer, px, 2.08, 1.364, 0.151, 0.141, 3.79, 9);
        pillar(m.base, px, 0.42, 1.364, 0.23, 0.228, 0.389, 8);
        if (j < rows) {
          box(m.timber, px + 0.5 * step, 0.828, -1.211, step - 0.211, 0.181, 0.572);
          box(m.brass, px + 0.5 * step, 3.382, 1.552, step, 0.075, 0.059);
        }
      }
      box(m.timber, 0, 3.672, 0, 2 * w + 0.68, 0.38, 3.8);
      roof(w + 0.796, 2.27, 3.84, 1.194, { quality: 0, lift: 0.46 });
    });
    bounds(x, y, z, w + 0.571, 1.86, 5.85, a);
  }
  // Zixiao: outer approach, two walk-through halls and the terraces
  // leading to the double-eaved sanctuary.
  for (let i = 0; i < 3; i++) pavement(areas[i], i === 0 ? 3.4 : 5);
  for (const s of sides) {
    for (const [z, y] of [
      [-2819, -813.4],
      [-2859, -809.8],
    ]) {
      masonry(1710 + s * 25.92, y, z, 43.45);
      rail([1710 + s * 4, y, z + 0.06], [1710 + s * 47.64, y, z + 0.06], 2.49);
      rail([1710 + s * 3.575, y, z], [1710 + s * 3.575, y - 3.6, z + 9], 1.85);
    }
    for (let j = 0; j < 5; j++)
      banner(1710 + s * 11.79, -817, -2768 - j * 4.17, 5.86, j % 2 ? m.lacquer : m.banner);
    tree(1710 + s * 22.75, -817, -2778, 2.25);
    tree(1710 + s * 19.14, -813.4, -2845, 1.82);
    tree(1710 + s * 25.91, -809.8, -2869, 1.87);
    seat(1710 + s * 5.24, -809.8, -2865, 1.47);
    banner(1710 + s * 11.8, -809.8, -2861, 6.44);
    banner(1710 + s * 17.36, -809.8, -2861, 6.88, m.lacquer);
    cloister(1710 + s * 37.19, -813.4, -2834, 7, -s * east);
    cloister(1710 + s * 41.95, -817, -2792, 8, -s * east);
    box(m.vermilion, 1710 + s * 28.24, -815.02, -2794, 27.46, 4.084, 0.718);
    box(m.cap, 1710 + s * 28.24, -812.84, -2794, 27.53, 0.248, 1.283);
  }
  flush('紫霄宫 · 御道重台');
  hall({
    x: 1710,
    y: -817,
    z: -2794,
    w: 14.51,
    d: 5.2,
    h: 6.59,
    name: '殿虎龍',
    pass: true,
    ...jade,
  });
  hall({
    x: 1710,
    y: -813.4,
    z: -2833,
    w: 15.96,
    d: 5.374,
    h: 6.43,
    name: '堂方十',
    pass: true,
    bright: true,
  });
  hall({
    x: 1710,
    y: -809.8,
    z: -2882.5,
    w: 18.98,
    d: 8.93,
    h: 8.32,
    upper: true,
    bays: 7,
    bright: true,
    quality: 2,
    screen: true,
    ...jade,
  });
  for (const s of sides)
    hall({
      x: 1710 + s * 34.7,
      y: -809.8,
      z: -2880,
      w: 12.54,
      d: 5.23,
      h: 5.66,
      a: -s * east,
      quality: 0,
      plaster: true,
    });
  for (const [x, t] of [
    [1697.8, '天中贊協'],
    [1710, '都清外雲'],
    [1722.2, '天六制始'],
  ])
    sign(t, x, -803.81, -2872.916, 1.754);
  sign('紫霄殿', 1710, -799.75, -2872.655, 1.19, true, 'blue');
  for (let j = 0; j < 74; j++) {
    const x = 1691.72 + j * 0.502;
    box(m.brass, x, -800.42, -2873.922, 0.048, 0.883, 0.043);
    box(m.green, x, -800.011, -2873.902, 0.503, 0.07, 0.071);
  }
  flush('紫霄殿 · 金匾');
  // The visitor square connects the race route and the cliff branch.
  pavement(areas[3]);
  hall({
    x: 1072,
    y: -672,
    z: -2482,
    a: -east,
    w: 14.5,
    d: 6.1,
    h: 5.7,
    plaster: true,
    name: '南岩游客中心',
  });
  hall({ x: 1016, y: -672, z: -2519, w: 11.52, d: 5.7, h: 5.65, name: '南岩', plaster: true });
  cloister(1012, -672, -2463, 7, east);
  tree(1052, -672, -2472, 1.99);
  tree(1029, -672, -2508, 1.89);
  tree(1056, -672, -2520, 2.34);
  arch(1040, -672, -2458, PI, '古神道', 5.85, 2.24, m.vermilion, 1);
  // Nanyan. The rock above the stone hall projects over the roof line,
  // while the south face falls more than a hundred metres below the altar.
  pavement(areas[4], 10.22);
  for (let i = 0; i < 67; i++) {
    const x = 626 + i * 2.13;
    crag(
      g,
      m,
      rng,
      x,
      -764,
      -2461 - rng() * 6,
      3.4 + rng() * 5.73,
      118 + 7 * rng(),
      7 + rng() * 4,
      i % 3 ? m.rock : m.edge,
      8,
      14,
      5.5,
    );
  }
  // One rock mass with an undercut opening above the timber roofs. Both
  // shoulders and the back slope terminate below the DEM. Mineral seams
  // follow individual strata, while vertical fractures split the outer face.
  const outcrop = (u, t) => {
    const x = 543 + 198 * u;
    const s = Math.max(0, 1 - ((x - 656) / 103) ** 2);
    const taper = s * s;
    const top =
      -677 +
      s *
        (69 +
          8 * noise(x * 0.023, 31) +
          6.67 * noise(x * 0.083, 47) +
          2.73 * noise(x * 0.349, 171));
    const y = -679 + (top + 679) * t;
    const over = smooth(-646, -631, y);
    const shelf = noise(x * 0.031, y * 0.337 + x * 0.011) + 0.52 * noise(x * 0.241, y * 0.127);
    const splits = Math.abs(noise(x * 0.091 + y * 0.012, y * 0.016));
    const rough = noise(x * 0.562, y * 0.451) + 1.26 * shelf + 2.84 * splits;
    const z =
      -2548 +
      55 * taper +
      over * (30 + 3.812 * noise(x * 0.151, y * 0.052)) * taper +
      3.283 * noise(x * 0.054, y * 0.022) +
      rough -
      4.12 * smooth(-622, -608, y);
    return [x, y, z];
  };
  sheet(m.weathered, 202, 82, outcrop, 28, 11);
  const crest = (u, v) => {
    const p = outcrop(u, 1);
    const zz = p[2] - v * 84;
    return [p[0], p[1] + 6.4 * v + 2.41 * noise(p[0] * 0.203, zz * 0.114) * v - 113 * v * v, zz];
  };
  sheet(m.rock, 196, 25, crest, 26, 12);
  // Discontinuous tilted beds anchored into the host rock.
  for (let j = 0; j < 127; j++) {
    const u = 0.267 + 0.536 * rng(),
      v = 0.608 + 0.368 * rng();
    const [x, y, z] = outcrop(u, v);
    if (y < -640 || x > 709) continue;
    const size = 2.38 + rng() * 8.6,
      h = 1.371 + rng() * 3.83;
    crag(
      g,
      m,
      rng,
      x,
      y,
      z - 1.1,
      size,
      h,
      1.735 + rng() * 2.11,
      rng() < 0.62 ? m.rock : m.weathered,
      9,
      4,
    );
  }
  // Irregular forest fringe grows into the side shoulders. A second stand
  // roots on the three-dimensional ledge, above the lower terrain field.
  for (let j = 0; j < 24; j++) {
    const u = 0.32 + rng() * 0.479,
      [x, y, z] = crest(u, 0.048 + rng() * 0.12);
    if (y > -640) trees.push([x, y - 0.28, z, 1.223 + rng() * 0.885, TAU * rng()]);
  }
  for (let j = 0; j < 10; j++) {
    const x = 625.9 + 86 * rng(),
      z = -2467.7 - 8.7 * rng();
    if (x < 642 || (x > 695 && x < 698))
      trees.push([x, levelAt(x, z, height), z, 1.794 + rng() * 0.475, TAU * rng()]);
  }
  for (let j = 0; j < 120; j++) {
    const x = 625 + 148 * rng(),
      z = -2454 + 3.7 * rng();
    const h = levelAt(x, z, height);
    crag(
      g,
      m,
      rng,
      x,
      h - 20.2,
      z,
      1.826 + rng() * 4.65,
      20.6 + rng() * 1.73,
      2.149 + rng() * 2.471,
      rng() > 0.76 ? m.moss : m.edge,
      7,
      5,
      1.131,
    );
  }
  rail([642, -655, -2454.36], [678.06, -655, -2454.36]);
  rail([682.94, -655, -2454.36], [755.78, -655, -2454.36]);
  masonry(699, -655, -2454, 113.18, 8.6);
  flush('南岩 · 石龛与悬壁');
  arch(741, -655, -2463, east, '南岩宮', 4.41, 1.79);
  hall({ x: 682, y: -655, z: -2476, w: 11.7, d: 5.46, h: 6.19, name: '天乙真慶宮', screen: true });
  hall({ x: 655, y: -655, z: -2471.65, w: 8.8, d: 4.42, h: 4.98, name: '殿儀兩', plaster: true });
  hall({
    x: 730,
    y: -655,
    z: -2491,
    w: 13.25,
    d: 6.39,
    h: 6.19,
    name: '殿帝玄',
    upper: true,
    ...jade,
  });
  cloister(706, -655, -2472.72, 6);
  tree(716, -655, -2479, 1.82);
  at(680.5, -655, -2454.33, 0, () => {
    for (const s of sides) {
      pillar(m.weathered, s * 0.81, 1.32, 0, 0.14, 0.128, 2.64);
      pillar(m.edge, s * 0.81, 0.207, 0, 0.244, 0.202, 0.43, 8);
      oval(m.rock, s * 0.81, 2.776, 0, 0.163, 0.243, 0.157);
      tube(
        m.bronze,
        [
          [s * 0.79, 1.071, 0],
          [s * 1.58, 0.616, 0],
          [s * 2.55, 1.027, 0],
        ],
        0.031,
        5,
        4,
      );
    }
    box(m.rock, 0, 2.21, 0, 2.2, 0.441, 0.304);
    box(m.edge, 0, 2.502, 0, 1.692, 0.16, 0.357);
    sign('龍頭香', 0, 2.211, 0.163, 0.29, false, 'stone');
    at(0, 0, 0, PI, () => sign('龍頭香', 0, 2.211, 0.163, 0.29, false, 'stone'));
    box(m.weathered, 0, 0.145, 1.456, 0.55, 0.46, 3.419);
    for (let j = 0; j < 17; j++) {
      const zz = j / 5.4;
      for (const s of sides) {
        oval(m.rock, s * 0.244, 0.107 + 0.087 * sin(zz * 4), zz, 0.138, 0.181, 0.174, 0.18, 7, 5);
        oval(m.edge, s * 0.304, 0.103 + 0.078 * sin(zz * 4), zz, 0.058, 0.082, 0.093, 0, 6, 4);
      }
    }
    oval(m.rock, 0, 0.249, 3.186, 0.407, 0.329, 0.387);
    oval(m.weathered, 0, 0.024, 3.419, 0.309, 0.111, 0.351);
    for (const s of sides) {
      tube(
        m.rock,
        [
          [s * 0.191, 0.361, 3.19],
          [s * 0.344, 0.562, 3.001],
          [s * 0.403, 0.69, 2.922],
        ],
        [0.079, 0.058, 0.016],
        7,
        3,
      );
      oval(m.edge, s * 0.294, 0.292, 3.445, 0.064, 0.08, 0.059);
    }
    censer(0, 0.548, 3.173, 0.47, false);
    censer(0, 0.027, -0.342, 0.81, false);
  });
  flush('南岩 · 龙头香');
  // Shaded woodland courtyards and steles punctuate the climb.
  for (let i = 5; i <= 10; i++) pavement(areas[i]);
  hall({
    x: 880,
    y: -572,
    z: -1809,
    w: 14,
    d: 5.25,
    h: 4.65,
    a: east,
    name: '七星樹',
    plaster: true,
  });
  hall({
    x: 922,
    y: -572,
    z: -1809,
    w: 13,
    d: 5.72,
    h: 4.85,
    a: -east,
    name: '茶舍',
    plaster: true,
  });
  for (let i = 0; i < 7; i++)
    tree(900 + (i % 2 ? -1 : 1) * (8 + rng() * 2.41), -572, -1834 + 7.84 * i, 1.57 + rng() * 0.83);
  for (let j = 0; j < 10; j++) {
    const xx = 789 + rng() * 3.19;
    crag(g, m, rng, xx, -516, -1472 + 1.51 * j, 4.69, 9.66 + rng() * 6, 3.167, m.edge);
  }
  box(m.weathered, 798, -513.2, -1462, 0.881, 4.33, 1.736);
  at(798.5, -513.2, -1462, east, () =>
    panel(m.lettering('黃龍洞', 'rock', true), 0, 0, 0, 0.926, 3.35),
  );
  tree(813, -515, -1469, 1.37);
  flush('黄龙洞 · 摩崖');
  hall({
    x: 614,
    y: -452,
    z: -1100,
    w: 12.19,
    d: 4.355,
    h: 5.34,
    a: PI,
    name: '宮天朝',
    pass: true,
    ...jade,
  });
  hall({
    x: 594,
    y: -452,
    z: -1094,
    w: 11,
    d: 5.75,
    h: 5.98,
    a: east,
    name: '殿武真',
    upper: true,
    ...jade,
  });
  cloister(638, -452, -1100, 8, -east);
  for (const s of sides) {
    tree(614 + 10 * s, -452, -1120, 1.82);
    tree(614 + 9 * s, -452, -1083, 1.72);
    box(m.vermilion, 614 + 23 * s, -450.104, -1110, 22.145, 3.792, 1.016);
    box(m.green, 614 + 23 * s, -448.13, -1110, 22.24, 0.27, 1.44);
  }
  for (const [x, y, z, text, k] of [
    [431, -394, -846, '門天一', 0],
    [210, -308, -640, '門天二', 1],
    [323, -218, -368, '門天三', 0],
  ]) {
    arch(x, y, z, PI, text, 4.57 + k * 0.33, 1.694, m.vermilion, k);
    tree(x - 7.88, y, z - 6.4, 1.18);
    crag(g, m, rng, x + 8.33, y - 0.33, z + 4.38, 2.34, 4.4, 1.47, m.edge);
    for (const s of sides) {
      banner(x + s * 3.69, y, z - 3.16, 4.621, s > 0 ? m.lacquer : m.banner);
      if (s < 0) seat(x + s * 4.62, y, z + 3.62, 1.32);
    }
  }
  for (const [i, text] of [
    [231, '問道'],
    [548, '武當山'],
    [824, '南岩'],
    [1154, '朝山'],
    [1523, '古神道'],
  ]) {
    const p = main[0].data[i];
    const [x, y, z] = offset(p, 4.423);
    box(m.base, x, y - 0.19, z, 1.17, 2.33, 1.17);
    at(x, y + 0.99, z, Math.atan2(-p.nx, -p.nz), () => {
      box(m.rock, 0, 0.64, 0, 1.161, 2.638, 0.529);
      panel(m.lettering(text, 'rock', true), 0, 0.617, 0.273, 0.736, 2.064);
    });
  }
  flush('古神道 · 路碑与幢幡');
}
