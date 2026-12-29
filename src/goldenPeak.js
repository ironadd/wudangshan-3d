import { east } from './architecture.js';
import { areas, climb, near } from './path.js';
import { sides, TAU } from './geometry.js';
import { crag } from './stoneWay.js';
import { levelAt } from './terrain.js';
const { sin, cos, PI } = Math;

export function goldenPeak(g, m, b, rng, trees, height) {
  const { at, pillar, panel, box, oval, sheet, turn, tube, flush } = g;
  const { roof, hall, rail, lintel, windowBay, sign, bounds, censer, pavement, arch } = b;
  const jade = { tile: m.green, trim: m.trim };
  // The bronze hall faces east. Stone plinth, forecourt and roof
  // dimensions are independent, so the five treads meet the landing.
  function crane(x, z, k) {
    at(x, 0.017, z, k * 0.47, () => {
      pillar(m.bronze, 0, 0.109, 0, 0.302, 0.263, 0.217, 10);
      oval(m.bronze, 0, 0.287, 0, 0.247, 0.147, 0.279);
      for (const s of sides) {
        tube(
          m.bronze,
          [
            [s * 0.069, 0.318, 0],
            [s * 0.08, 0.646, -0.074],
            [s * 0.106, 1.022, 0.021],
          ],
          [0.031, 0.025, 0.042],
          6,
        );
        for (let j = -1; j <= 1; j++)
          tube(
            m.bronze,
            [
              [s * 0.071, 0.395, 0],
              [s * 0.073 + j * 0.043, 0.37, 0.089],
            ],
            0.017,
            4,
          );
      }
      oval(m.bronze, 0, 1.143, -0.039, 0.193, 0.191, 0.369);
      tube(
        m.bronze,
        [
          [0, 1.183, 0.143],
          [0, 1.302, 0.253],
          [0, 1.613, 0.272],
          [0, 1.813, 0.167],
          [0, 1.988, -0.012],
          [0, 2.119, 0.018],
        ],
        [0.131, 0.108, 0.061, 0.042, 0.038, 0.046],
        8,
        4,
      );
      oval(m.bronze, 0, 2.123, 0.034, 0.067, 0.068, 0.107);
      tube(
        m.brass,
        [
          [0, 2.121, 0.131],
          [0, 2.012, 0.348],
        ],
        [0.038, 0.005],
        6,
      );
      for (const s of sides) {
        oval(m.bronze, s * 0.113, 1.158, -0.098, 0.127, 0.146, 0.347);
        oval(m.bright, s * 0.061, 2.158, 0.064, 0.013, 0.013, 0.014);
        for (let j = 0; j < 6; j++) {
          const u = 0.127 + j * 0.015;
          tube(
            j % 2 ? m.bronze : m.darkGold,
            [
              [s * 0.172, 1.266, 0.069],
              [s * u, 1.257, -0.172],
              [s * (u + 0.081), 1.04 + j * 0.024, -0.506],
            ],
            [0.021, 0.031, 0.012],
            5,
          );
        }
      }
    });
  }
  // Central bronze image, seated behind the pair of pierced folding doors.
  function shrine() {
    at(0, 0.911, -0.282, 0, () => {
      box(m.darkGold, 0, 0.238, 0, 2.261, 0.477, 1.29);
      box(m.gold, 0, 0.471, 0.01, 2.32, 0.075, 1.351);
      box(m.altar, 0, 1.229, -0.551, 2, 1.531, 0.154);
      tube(
        m.bright,
        Array.from({ length: 33 }, (_, i) => [
          0.857 * cos((i * TAU) / 32),
          1.349 + 0.857 * sin((i * TAU) / 32),
          -0.47,
        ]),
        0.048,
        7,
      );
      for (const s of sides) {
        tube(
          m.gold,
          [
            [s * 0.26, 0.926, 0],
            [s * 0.438, 0.836, 0.35],
            [s * 0.446, 0.566, 0.631],
            [s * 0.413, 0.294, 0.741],
          ],
          [0.213, 0.211, 0.156, 0.094],
          10,
          3,
        );
        oval(m.bright, s * 0.413, 0.275, 0.811, 0.102, 0.067, 0.178);
        tube(
          m.gold,
          [
            [s * 0.283, 1.37, 0],
            [s * 0.529, 1.179, 0.123],
            [s * 0.423, 0.996, 0.386],
            [s * 0.251, 1.041, 0.418],
          ],
          [0.155, 0.144, 0.131, 0.081],
          9,
          3,
        );
        oval(m.bright, s * 0.229, 1.05, 0.434, 0.078, 0.071, 0.101);
      }
      turn(
        m.gold,
        [
          [0.52, 0.671, 0.321],
          [0.431, 0.902, 0.296],
          [0.334, 1.078, 0.233],
          [0.388, 1.417, 0.257],
          [0.163, 1.543, 0.154],
          [0.122, 1.667, 0.114],
        ],
        19,
      );
      oval(m.bright, 0, 1.759, 0, 0.179, 0.237, 0.183, 0, 16, 12);
      oval(m.bright, 0, 1.735, 0.184, 0.032, 0.048, 0.031);
      for (const s of sides) {
        oval(m.darkGold, s * 0.072, 1.787, 0.165, 0.048, 0.009, 0.01);
        oval(m.gold, s * 0.184, 1.742, 0, 0.041, 0.073, 0.046);
        tube(
          m.darkGold,
          [
            [s * 0.144, 1.914, -0.017],
            [s * 0.181, 1.679, -0.061],
            [s * 0.22, 1.463, -0.099],
          ],
          0.051,
          7,
        );
        tube(
          m.darkGold,
          [
            [s * 0.013, 1.713, 0.182],
            [s * 0.059, 1.681, 0.17],
            [s * 0.077, 1.593, 0.154],
          ],
          [0.017, 0.018, 0.006],
          5,
        );
      }
      oval(m.darkGold, 0, 1.952, -0.04, 0.168, 0.101, 0.177);
      for (let j = 0; j < 13; j++) {
        const x = (j / 12 - 0.5) * 0.159;
        tube(
          m.darkGold,
          [
            [x, 1.641, 0.134],
            [x * 0.97, 1.522, 0.2],
            [x * 0.57, 1.395 + 0.027 * sin(j), 0.289],
          ],
          [0.021, 0.019, 0.008],
          5,
          3,
        );
      }
    });
  }
  function goldSanctuary() {
    const finish = { tile: m.gold, trim: m.bright, bead: m.gold, quality: 2 };
    box(m.edge, 0, 0.427, 0, 5.74, 0.854, 4.63);
    box(m.weathered, 0, 0.367, 3.428, 4.98, 0.734, 2.993);
    for (const y of [0.073, 0.201, 0.618, 0.728]) {
      box(m.stoneRail, 0, y, 3.428, 5.149, 0.077, 3.037);
      box(m.stoneRail, 0, y, 0, 5.963, 0.089, 4.761);
    }
    for (let j = 0; j < 5; j++) {
      const h = (j + 1) * 0.155;
      box(m.paving[j % 4], 0, h / 2, 6.081 - 0.26 * j, 2.239, h, 0.287);
      box(m.weathered, 0, h - 0.024, 6.091 - 0.26 * j, 2.328, 0.056, 0.301);
    }
    for (const s of sides) {
      rail([s * 1.195, 0.791, 4.816], [s * 1.195, 0.022, 6.158], 1.64, 0.684);
      rail([s * 1.195, 0.79, 4.816], [s * 2.409, 0.79, 4.816], 1.35, 0.713);
      rail([s * 2.401, 0.79, 4.816], [s * 2.416, 0.79, 2.233], 1.3, 0.713);
      crane(s * 1.873, 5.526, -s);
      at(s * 4.272, 0, 5.077, 0, () => {
        box(m.edge, 0, 0.146, 0, 1.568, 0.292, 1.569);
        box(m.bronze, 0, 0.375, 0, 1.422, 0.176, 1.422);
        for (const u of sides)
          for (const v of sides)
            pillar(m.bronze, u * 0.614, 1.26, v * 0.614, 0.048, 0.047, 1.658, 7);
        if (s < 0) censer(0, 0.471, 0, 0.671, false);
        else
          turn(
            m.bronze,
            [
              [0.402, 0.871],
              [0.369, 0.919],
              [0.302, 1.78],
              [0.246, 1.851],
              [0.079, 1.921],
            ],
            20,
          );
        roof(0.882, 0.881, 1.99, 0.52, {
          tile: m.bronze,
          trim: m.darkGold,
          lift: 0.22,
          hip: 0.93,
          quality: 0,
        });
        oval(m.brass, 0, 2.77, 0, 0.112, 0.159, 0.112);
      });
    }
    box(m.altar, 0, 1.952, -1.794, 5.787, 2.17, 0.186);
    box(m.darkGold, 0, 2.999, 0, 5.812, 0.186, 4.581);
    box(m.bronze, 0, 0.863, 0, 5.251, 0.073, 4.315);
    shrine();
    for (const s of sides) {
      for (const x of [-2.635, -0.899, 0.899, 2.635]) {
        const z = s * 1.942;
        pillar(m.gold, x, 1.968, z, 0.126, 0.117, 2.253, 12);
        for (const y of [0.942, 1.143, 2.52, 2.69])
          pillar(m.bright, x, y, z, 0.143, 0.146, 0.052, 12);
        lintel(x, 2.489, z, 0.687, true);
      }
      for (const z of [-1.887, -0.629, 0.629, 1.887]) lintel(s * 2.713, 2.494, z, 0.67, true);
      at(s * 2.623, 0, 0, s * east, () => {
        for (let j = -1; j <= 1; j++) windowBay(1.266 * j, 0.899, 0, 1.275, 1.829, 2, true);
      });
      for (let j = 0; j < 8; j++) {
        const x = s * (1.04 + 0.199 * j);
        pillar(m.gold, x, 1.866, 1.941, 0.038, 0.038, 1.921, 7);
      }
      for (const y of [1.021, 1.829, 2.464])
        box(m.darkGold, 1.797 * s, y, 1.94, 1.643, 0.087, 0.101);
      // Hinged side leaves sit clear of the central sightline.
      at(s * 0.861, 0.895, 1.965, s * 0.309, () => {
        windowBay(s * 0.404, 0, 0, 0.874, 1.796, 2, true);
      });
    }
    for (let j = -4; j <= 4; j++) box(m.bright, j * 0.612, 2.792, 2.092, 0.228, 0.075, 0.121);
    roof(3.493, 2.824, 3.076, 1.374, { ...finish, upper: false, lift: 0.384 });
    box(m.gold, 0, 3.856, 0, 5.344, 1.025, 4.095);
    for (const s of sides) {
      for (let j = 0; j < 13; j++) {
        const x = 0.407 * (j - 6);
        box(m.bright, x, 3.844, s * 2.094, 0.052, 0.713, 0.098);
        if (j % 2 === 0) lintel(x, 4.014, s * 2.014, 0.447, true);
      }
      box(m.darkGold, 0, 3.617, s * 2.103, 5.431, 0.064, 0.136);
      box(m.darkGold, 0, 4.114, s * 2.103, 5.431, 0.093, 0.167);
    }
    roof(3.189, 2.544, 4.462, 1.223, { ...finish, lift: 0.456 });
    // Weather-darkened chains and paired brass locks along the east edge.
    for (const s of sides)
      for (const z of [6.532, 8.133]) {
        const x = s * 3.591;
        for (const t of [x, s * 5.868]) {
          pillar(m.iron, t, 0.496, z, 0.097, 0.087, 1.083, 8);
          oval(m.brass, t, 1.108, z, 0.116, 0.128, 0.116);
        }
        const point = (u) => [x + 2.277 * s * u, 0.917 - 0.202 * sin(PI * u), z];
        tube(
          m.iron,
          Array.from({ length: 16 }, (_, i) => point(i / 15)),
          0.038,
          6,
        );
        for (let j = 0; j < 21; j++) {
          const [xx, h, zz] = point(0.053 + j * 0.044);
          const d = rng() * 0.056;
          tube(
            m.brass,
            [
              [xx - 0.029, h - 0.057, zz],
              [xx, h + 0.066, zz],
              [xx + 0.036, h - 0.067, zz],
            ],
            0.011,
            4,
            3,
          );
          box(
            j % 3 ? m.brass : m.bronze,
            xx,
            h - 0.107 - d,
            zz,
            0.087,
            0.109,
            0.065,
            0.29 * (rng() - 0.5),
          );
          if (j % 6 === 1)
            tube(
              m.lacquer,
              [
                [xx, h, zz],
                [xx + 0.056, h - 0.23, zz + 0.09],
                [xx + 0.089, h - 0.37, zz + 0.078],
              ],
              [0.029, 0.034, 0.015],
              4,
            );
        }
      }
  }
  // Stepped fortress walls. The last change of direction frames a narrow
  // view of crimson side chambers, their gables and the central gilded roof.
  for (let j = 11; j < areas.length; j++) pavement(areas[j], j >= 13 ? 16.26 : 5.23);
  at(0, 0, 0, east, goldSanctuary);
  bounds(0, 0, 0, 2.829, 3.53, 6.514);
  bounds(3.878, 0, 0, 2.186, 2.614, 1.578);
  for (const s of sides) bounds(5.113, 0, s * 4.262, 1.01, 1.003, 3.03);
  flush('金殿 · 铜铸重檐');
  for (const s of sides) {
    hall({
      x: 2.52,
      y: 0,
      z: s * 8.47,
      w: 5.817,
      d: 1.73,
      h: 3.729,
      name: '',
      a: s === 1 ? PI : 0,
      bays: 5,
    });
    at(8.478, 0, s * 7.232, east, () => {
      box(m.edge, 0, 1.26, 0, 1.43, 2.59, 0.279);
      box(m.altar, 0, 1.202, 0.16, 1.279, 2.407, 0.117);
      for (const t of sides) {
        box(m.lacquer, t * 0.311, 1.165, 0.236, 0.578, 2.268, 0.05);
        for (let j = 0; j < 7; j++)
          box(m.darkGold, t * 0.311, 0.271 + j * 0.311, 0.277, 0.044, 0.048, 0.026);
      }
      box(m.frame, 0, 2.569, 0.104, 1.572, 0.131, 0.315);
    });
    rail([-6.76, 0, s * 10.73], [9.316, 0, s * 10.73], 1.93, 0.961);
    rail([9.255, 0, s * 10.73], [9.255, 0, s * 1.42], 1.884, 0.926);
    for (let j = 0; j < 90; j++) {
      const x = -3.21 + rng() * 12.54,
        depth = 9.3 + rng() * 4.16;
      crag(
        g,
        m,
        rng,
        x,
        -depth - 0.667,
        s * (9.24 + rng() * 4),
        1.474 + rng() * 1.83,
        depth + 1.9,
        1.969,
        j % 3 ? m.edge : m.moss,
        7,
        5,
      );
    }
  }
  rail([-6.843, 0, -10.719], [-6.843, 0, 10.719], 2.148, 0.994);
  // Dressed stones face east and carry narrow parapets along each switchback.
  function wall(x, z, span, y, h) {
    const n = Math.ceil(span / 1.02),
      k = Math.ceil(h / 0.468);
    for (let j = 0; j < k; j++)
      for (let i = 0; i < n; i++) {
        const dx = x + rng() * 0.027,
          zz = z - span * 0.5 + ((i + 0.5 + (j % 2) * 0.19) * span) / n;
        box(
          rng() < 0.071 ? m.moss : rng() < 0.22 ? m.weathered : m.base,
          dx,
          y - ((j + 0.5) * h) / k - 0.047,
          zz,
          0.172,
          h / k - 0.014,
          span / n - 0.021,
        );
      }
    box(m.paving[1], x, y - 0.069, z, 0.31, 0.111, span);
  }
  wall(9.406, 0, 21.61, 0, 13.71);
  wall(12.545, -2.062, 3.855, 0, 13.74);
  for (const s of sides) {
    wall(9.481, 7.49 * s, 6.13, 0, 15.211);
    for (let j = 0; j < 12; j++) {
      const xx = -6.324 + 1.378 * j,
        zz = 11.51 * s;
      crag(
        g,
        m,
        rng,
        xx,
        -31,
        zz,
        2.7 + rng() * 1.9,
        32 + rng() * 4,
        2.198,
        j % 2 ? m.edge : m.weathered,
        8,
        9,
      );
    }
  }
  for (let j = 0; j < 15; j++) {
    const x = 13.82 + 0.44 * j;
    const y = -4.6 - 0.354 * j;
    box(m.edge, x, y - 8.912, -2.35, 0.496, 17.857, 7.121);
    box(m.base, x, y, -2.35, 0.494, 0.109, 7.121);
  }
  rail([13.89, -4.54, 1.18], [19.97, -9.453, 1.18], 1.42, 0.89);
  rail([13.89, -4.54, -5.89], [19.97, -9.453, -5.89], 1.42, 0.89);
  box(m.edge, 17.45, -18.731, -3.913, 6.023, 12.319, 4.328);
  wall(20.423, -3.117, 4.63, -12.57, 11.82);
  box(m.rock, 27.33, -30.6, -0.07, 5.844, 22.62, 14.214);
  wall(30.261, -0.12, 13.825, -19.365, 15.224);
  for (const s of sides) {
    for (let j = 0; j < 18; j++) {
      const x = 7.2 + j * 1.71;
      if (s === 1 && x > 28.22) continue;
      crag(
        g,
        m,
        rng,
        x,
        -41.51,
        s * (14.957 + rng() * 3.26),
        3.51,
        36 - j * 0.7,
        3.587,
        rng() < 0.24 ? m.moss : m.edge,
        7,
        8,
      );
    }
  }
  for (let i = 0; i < 13; i++) {
    const x = 14.97 + i * 2.381;
    crag(
      g,
      m,
      rng,
      x,
      -46.38,
      -18 - rng() * 6,
      3 + rng() * 2.64,
      35 - i * 0.89,
      4.61,
      m.weathered,
      9,
      9,
    );
  }
  flush('紫金城 · 御道城垣');
  arch(34, -31, 25, 0, '門天南', 4.12, 1.493, m.vermilion);
  // Taihe Palace occupies the saddle below the stone-walled summit.
  hall({
    x: 60,
    y: -49,
    z: 8.192,
    w: 8.16,
    d: 3.905,
    h: 4.611,
    upper: true,
    name: '宮和太',
    ...jade,
  });
  hall({ x: 62, y: -49, z: 25.847, w: 9.17, d: 3.24, h: 4.591, a: PI, name: '殿轉輾', ...jade });
  hall({ x: 72, y: -49, z: 16, w: 4.35, d: 1.94, h: 4.197, a: east, bays: 3, pass: true, ...jade });
  for (const s of sides) {
    const z = 16 + s * 3.167;
    censer(51.947, -49, z, 0.926, false);
    rail([45.311, -49, 16 + s * 3.554], [45.311, -49, 16 + s * 14.74], 2.352, 0.91);
  }
  hall({
    x: 132,
    y: -62,
    z: -43,
    w: 15,
    d: 5.776,
    h: 5.161,
    a: -east,
    upper: true,
    name: '天雲樓',
    plaster: true,
  });
  hall({ x: 91, y: -62, z: -42, w: 12.63, d: 5.35, h: 5.06, a: east, name: '朝聖門', ...jade });
  rail([78.321, -62, -19.242], [107.26, -62, -19.242]);
  rail([115.124, -62, -19.242], [145.572, -62, -19.242]);
  for (let j = 0; j < 4; j++) {
    const x = 9.52 - j * 6;
    const y = height(x, 14.32);
    trees.push([x, y - 0.317, 14.32, 0.81 + rng() * 0.42, 2.45]);
  }
  for (let i = 0; i < 161; i++) {
    const x = rng() * 142 - 42,
      z = rng() * 133 - 65;
    if (
      near(x, z) ||
      areas
        .slice(11)
        .some(([x0, z0, x1, z1]) => x > x0 - 4 && x < x1 + 4 && z > z0 - 4 && z < z1 + 4)
    )
      continue;
    const y = levelAt(x, z, height),
      r = 0.92 + rng() * 2.74;
    if (i % 7 === 2) trees.push([x, y, z, 1.24 + rng() * 0.89, rng() * TAU]);
    else
      crag(g, m, rng, x, y - 0.91, z, r, r * 1.74, r * 0.87, i % 5 === 0 ? m.moss : m.edge, 7, 5);
  }
  flush('天柱峰 · 崖松与岩层');
}
