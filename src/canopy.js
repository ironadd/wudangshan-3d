import * as T from 'three';
// A solid cluster of lobed crowns for ray tracing. In path tracers, distant
// alpha cards accumulate opacity at their crossing planes.
export function canopy(seed, conifer = false) {
  const g = new T.BufferGeometry(),
    p = [],
    rgba = [],
    indices = [];
  const r = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  function lobe(x, y, z, w, h, n) {
    const base = p.length / 3;
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < n; i++) {
        const t = ((i + 0.32 * j + r() * 0.16) * Math.PI * 2) / n;
        const d = w * (0.67 + r() * 0.49) * [0.61, 1, conifer ? 0.45 : 0.71][j];
        const light = [0.23, 0.75, 1.22][j] * (0.64 + 0.52 * r());
        rgba.push(light * 1.03, light, light * 0.81);
        p.push(
          x + d * Math.sin(t),
          y + h * ([-0.41, -0.09, 0.29][j] + 0.23 * (r() - 0.5)),
          z + d * Math.cos(t),
        );
        if (j > 0) {
          const a = base + (j - 1) * n + i,
            b = base + (j - 1) * n + ((i + 1) % n);
          indices.push(a, b, a + n, b, b + n, a + n);
        }
      }
    const top = p.length / 3;
    p.push(x + w * 0.085, y + h * 0.5, z, x, y - h * 0.55, z);
    rgba.push(1.41, 1.39, 1.03, 0.2, 0.22, 0.17);
    for (let i = 0; i < n; i++)
      indices.push(
        base + n * 2 + i,
        base + n * 2 + ((i + 1) % n),
        top,
        base + ((i + 1) % n),
        base + i,
        top + 1,
      );
  }
  lobe(0, 0.445, 0, conifer ? 0.238 : 0.306, 1, 7);
  if (!conifer)
    for (let i = 0; i < 3; i++)
      lobe(
        0.227 * Math.cos(2.09 * i),
        0.24 + 0.28 * r(),
        0.229 * Math.sin(2.09 * i),
        0.186,
        0.55,
        4,
      );
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(rgba, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
export function crownMaterial() {
  return new T.MeshStandardMaterial({ name: '林冠', vertexColors: true, roughness: 0.9 });
}

// Foreground fir in unit coordinates. Each needle cluster grows out along
// a lateral branch. Forks have irregular silhouettes seen either from above
// or from the walking path. All surfaces export as indexed geometry.
export function mountainFir(seed) {
  const g = new T.BufferGeometry(),
    pos = [],
    col = [],
    idx = [];
  const rnd = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const { sin, cos, PI } = Math;
  function vertex(x, y, z, shade, bark = false) {
    pos.push(x, y, z);
    if (bark) col.push(0.81 * shade, 0.346 * shade, 0.213 * shade);
    else col.push(0.833 * shade, 1.04 * shade, 0.762 * shade);
    return pos.length / 3 - 1;
  }
  function link(a, b, n) {
    for (let j = 0; j < n; j++) {
      const k = (j + 1) % n;
      idx.push(a + j, a + k, b + j, a + k, b + k, b + j);
    }
  }
  const drift = 0.037 * (rnd() - 0.5);
  for (let i = 0; i < 5; i++) {
    const y = i * 0.25 - 0.054,
      rad = 0.0218 - 0.0049 * i;
    for (let j = 0; j < 6; j++) {
      const a = (PI * j) / 3;
      vertex(drift * y + rad * sin(a), y, rad * cos(a), 0.42 + 0.34 * rnd(), true);
    }
    if (i) link(6 * (i - 1), 6 * i, 6);
  }
  for (let j = 0; j < 19; j++) {
    const t = j / 19,
      theta = j * 2.403 + 0.527 * rnd(),
      h = 0.219 + 0.683 * t;
    const length = (0.247 - 0.128 * t) * (0.79 + 0.443 * rnd());
    const dx = cos(theta),
      dz = sin(theta);
    const base = vertex(drift * h, h - 0.014, 0, 0.49, true);
    vertex(drift * h, h + 0.014, 0, 0.49, true);
    vertex(drift * h + length * 0.84 * dx, h + 0.037, length * 0.84 * dz, 0.33, true);
    idx.push(base, base + 1, base + 2, base + 2, base + 1, base);
    for (let k = -1; k <= 1; k++) {
      const a = theta + k * (0.506 + 0.192 * rnd()),
        b = cos(a),
        c = sin(a);
      const start = k === 0 ? 0.269 : 0.317 + 0.293 * rnd();
      const s = length * (k === 0 ? 0.794 : 0.587) * (0.811 + 0.215 * rnd());
      const x = drift * h + start * dx * length,
        y = h + 0.036 * start,
        z = dz * length * start;
      const light = 0.692 + 0.459 * t + 0.241 * rnd();
      const root = vertex(x, y, z, light * 0.27);
      for (let i = 0; i < 5; i++) {
        const phi = i * PI * 0.4,
          width = s * (0.198 + 0.348 * rnd()),
          q = 0.37 + 0.349 * rnd();
        const side = cos(phi) * width;
        vertex(
          x + q * b * s - c * side,
          y + (0.076 + sin(phi) * 0.297) * s,
          z + q * c * s + b * side,
          light * (0.91 + 0.32 * sin(phi)),
        );
      }
      const tip = vertex(x + s * b, y + s * (0.172 + 0.56 * rnd()), z + s * c, light * 1.152);
      for (let i = 0; i < 5; i++)
        idx.push(
          root,
          root + 1 + i,
          root + 1 + ((i + 1) % 5),
          tip,
          root + 1 + ((i + 1) % 5),
          root + 1 + i,
        );
    }
  }
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
