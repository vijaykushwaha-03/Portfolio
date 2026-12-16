const G = '/assets/echo-workstation-v3.bin',
  Q = '/assets/echo-workstation-v3.bin.gz',
  X = '?v=91f75c89',
  Z = '?v=0ab4d052',
  U = {
    az: -0.73,
    el: 0.23,
    zoom: 1,
    distance: 9.8,
    target: [-0.27, 1.57, 0.38],
    halfHeight: 1.98,
    near: 0.1,
    far: 40,
    lightEye: [-3.8, 7, 4.4],
  },
  it = { centerX: 0.29, deskTopY: 1.65, centerZ: -0.06, width: 1.42 },
  J = {
    light: {
      bg: '#f4f2ec',
      surface: '#e8e6dd',
      surfaceDeep: '#dcd9cd',
      well: '#fcfbf7',
      ink: '#171a16',
      inkMuted: '#4b5246',
      moss: '#435634',
      brass: '#8b6724',
      accentSoft: '#e4ecd2',
      brandOlive: '#6e7b4e',
      warn: '#b84a2e',
      diagramContrastBg: '#1d221c',
      border: '#dad7cd',
    },
    dark: {
      bg: '#151714',
      surface: '#1d201b',
      surfaceDeep: '#272b24',
      well: '#232721',
      ink: '#f2efe7',
      inkMuted: '#aeb5a7',
      moss: '#d5b26e',
      brass: '#d5b26e',
      accentSoft: '#2c3127',
      brandOlive: '#d5b26e',
      warn: '#e07d5f',
      diagramContrastBg: '#242921',
      border: '#3e423a',
    },
  },
  ct = {
    figure: { l: '#faf8f2', d: '#868980', metal: 0, rough: 0.78, metalD: 0, roughD: 0.8, brush: 0, glaze: 0 },
    desk: {
      l: '#cbc8bf',
      d: '#4b5148',
      metal: 0.78,
      rough: 0.25,
      metalD: 0.76,
      roughD: 0.26,
      brush: 0.44,
      glaze: 0.82,
    },
    chair: {
      l: '#384b2c',
      d: '#c2a15f',
      metal: 0.24,
      rough: 0.19,
      metalD: 0.64,
      roughD: 0.2,
      brush: 0.16,
      glaze: 0.92,
    },
    silver: {
      l: '#d4d1c8',
      d: '#5a6056',
      metal: 0.87,
      rough: 0.22,
      metalD: 0.78,
      roughD: 0.24,
      brush: 0.8,
      glaze: 0.84,
    },
    rim: {
      l: '#1d221c',
      d: '#20241e',
      metal: 0.36,
      rough: 0.32,
      metalD: 0.38,
      roughD: 0.32,
      brush: 0.18,
      glaze: 0.42,
    },
    stand: {
      l: '#b5b2a8',
      d: '#454a42',
      metal: 0.76,
      rough: 0.25,
      metalD: 0.68,
      roughD: 0.27,
      brush: 0.58,
      glaze: 0.72,
    },
    screen: { l: '#ffffff', d: '#ffffff', metal: 0, rough: 1, brush: 0, glaze: 0, kind: 1 },
    grille: {
      l: '#ffffff',
      d: '#ffffff',
      metal: 0.62,
      rough: 0.38,
      metalD: 0.58,
      roughD: 0.38,
      brush: 0.35,
      glaze: 0.4,
      kind: 2,
    },
    floor: { l: '#f4f2ec', d: '#151714', metal: 0, rough: 1, brush: 0, glaze: 0, kind: 3 },
    mouse: {
      l: '#5e6457',
      d: '#41473e',
      metal: 0.36,
      rough: 0.27,
      metalD: 0.38,
      roughD: 0.27,
      brush: 0.16,
      glaze: 0.54,
    },
    darkline: {
      l: '#686d61',
      d: '#2e332b',
      metal: 0.44,
      rough: 0.34,
      metalD: 0.46,
      roughD: 0.34,
      brush: 0.28,
      glaze: 0.46,
    },
  };
function at(t) {
  return [
    parseInt(t.slice(1, 3), 16) / 255,
    parseInt(t.slice(3, 5), 16) / 255,
    parseInt(t.slice(5, 7), 16) / 255,
  ];
}
const $ = (t, e) => [t[0] - e[0], t[1] - e[1], t[2] - e[2]],
  tt = (t, e) => [t[0] + e[0], t[1] + e[1], t[2] + e[2]],
  et = (t, e) => [t[0] * e, t[1] * e, t[2] * e],
  j = (t, e) => t[0] * e[0] + t[1] * e[1] + t[2] * e[2],
  q = (t, e) => [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]],
  T = (t) => {
    const e = Math.hypot(t[0], t[1], t[2]) || 1;
    return [t[0] / e, t[1] / e, t[2] / e];
  },
  L = (t, e, n) => Math.max(e, Math.min(n, t));
function B(t, e) {
  const n = new Float32Array(16);
  for (let i = 0; i < 4; i++)
    for (let s = 0; s < 4; s++) {
      let l = 0;
      for (let o = 0; o < 4; o++) l += t[o * 4 + s] * e[i * 4 + o];
      n[i * 4 + s] = l;
    }
  return n;
}
function W(t, e, n = [0, 1, 0]) {
  const i = T($([...t], [...e])),
    s = T(q([...n], i)),
    l = q(i, s);
  return new Float32Array([
    s[0],
    l[0],
    i[0],
    0,
    s[1],
    l[1],
    i[1],
    0,
    s[2],
    l[2],
    i[2],
    0,
    -j(s, [...t]),
    -j(l, [...t]),
    -j(i, [...t]),
    1,
  ]);
}
function Y(t, e, n, i, s, l) {
  return new Float32Array([
    2 / (e - t),
    0,
    0,
    0,
    0,
    2 / (i - n),
    0,
    0,
    0,
    0,
    -2 / (l - s),
    0,
    -(e + t) / (e - t),
    -(i + n) / (i - n),
    -(l + s) / (l - s),
    1,
  ]);
}
function ot() {
  const { az: t, el: e, distance: n, target: i } = U;
  return [i[0] + Math.sin(t) * Math.cos(e) * n, i[1] + Math.sin(e) * n, i[2] + Math.cos(t) * Math.cos(e) * n];
}
function lt(t) {
  const e = Math.max(0.45, t),
    n = U.halfHeight * Math.max(1, 1.28 / e),
    i = ot();
  return B(Y(-n * e, n * e, -n, n, U.near, U.far), W(i, U.target));
}
function ht() {
  return B(Y(-4.2, 4.2, -4.2, 4.2, 0.1, 18), W(U.lightEye, [0, 1, 0]));
}
function H(t) {
  if (!(t instanceof ArrayBuffer) || t.byteLength < 64) throw new Error('Invalid V3 binary buffer length');
  const e = new DataView(t),
    n = String.fromCharCode(e.getUint8(0), e.getUint8(1), e.getUint8(2), e.getUint8(3));
  if (n !== 'EKV3') throw new Error(`Invalid V3 asset magic: ${n}`);
  const i = e.getUint32(4, !0),
    s = e.getUint32(8, !0);
  if (i !== 1 || s !== 3) throw new Error(`Unsupported V3 asset version/count: ${i}/${s}`);
  const l = ['figure', 'desk', 'chair'],
    o = {};
  for (let M = 0; M < l.length; M++) {
    const d = 16 + M * 16,
      E = e.getUint32(d, !0),
      D = e.getUint32(d + 4, !0),
      R = e.getUint32(d + 8, !0),
      r = e.getUint32(d + 12, !0);
    if (E === 0 || D === 0 || D % 3 !== 0 || R % 4 !== 0 || r % 2 !== 0)
      throw new Error(`Malformed directory record for ${l[M]}`);
    if (R + E * 24 > t.byteLength || r + D * 2 > t.byteLength)
      throw new Error(`Out-of-bounds offsets for ${l[M]}`);
    const k = new Float32Array(t, R, E * 3),
      p = new Float32Array(t, R + E * 12, E * 3),
      c = new Uint16Array(t, r, D);
    for (let g = 0; g < k.length; g++)
      if (!Number.isFinite(k[g]) || !Number.isFinite(p[g]))
        throw new Error(`Non-finite vertex attribute in ${l[M]}`);
    for (let g = 0; g < c.length; g++)
      if (c[g] >= E) throw new Error(`Index out of range in ${l[M]}: ${c[g]}`);
    o[l[M]] = { name: l[M], vertCount: E, indexCount: D, positions: k, normals: p, indices: c };
  }
  return o;
}
let _ = null,
  O = null;
async function N(t) {
  const e = await t.arrayBuffer(),
    n = new Uint8Array(e);
  if (n.byteLength >= 2 && n[0] === 31 && n[1] === 139) {
    if (typeof DecompressionStream != 'function')
      throw new Error('DecompressionStream unavailable for .bin.gz');
    const i = new Blob([e]).stream().pipeThrough(new DecompressionStream('gzip')),
      s = await new Response(i).arrayBuffer();
    return H(s);
  }
  return H(e);
}
async function nt(t) {
  if (typeof DecompressionStream == 'function')
    try {
      const n = await fetch(`${Q}${Z}`, { signal: t, credentials: 'same-origin' });
      if (n.ok) return await N(n);
    } catch (n) {
      if (n instanceof DOMException && n.name === 'AbortError') throw n;
    }
  const e = await fetch(`${G}${X}`, { signal: t, credentials: 'same-origin' });
  if (!e.ok) throw new Error(`Workstation asset HTTP ${e.status}`);
  return await N(e);
}
function rt(t, e) {
  return e
    ? e.aborted
      ? Promise.reject(new DOMException('Aborted', 'AbortError'))
      : new Promise((n, i) => {
          const s = () => i(new DOMException('Aborted', 'AbortError'));
          (e.addEventListener('abort', s, { once: !0 }),
            t.then(
              (l) => {
                (e.removeEventListener('abort', s), n(l));
              },
              (l) => {
                (e.removeEventListener('abort', s), i(l));
              },
            ));
        })
    : t;
}
function st() {
  return _
    ? Promise.resolve(_)
    : (O ||
        (O = nt()
          .then((t) => ((_ = t), t))
          .catch((t) => {
            throw ((O = null), t);
          })),
      O);
}
async function ft(t) {
  if (t?.aborted) throw new DOMException('Aborted', 'AbortError');
  return _ || rt(st(), t);
}
function K(t) {
  const e = {},
    n = (r, k) => {
      const p = t ? `${r}:${k}` : k;
      return (e[p] ??= { part: r, matName: k, pos: [], nor: [], uv: [], idx: [] });
    },
    i = (r, k, p, c, g, h, A = [0, 0, 0], m = [1, 1, 1]) => {
      const x = n(r, k),
        V = x.pos.length / 3;
      for (let f = 0; f < p.length; f += 3) {
        x.pos.push(p[f] * m[0] + A[0], p[f + 1] * m[1] + A[1], p[f + 2] * m[2] + A[2]);
        const S = T([c[f] / m[0], c[f + 1] / m[1], c[f + 2] / m[2]]);
        x.nor.push(S[0], S[1], S[2]);
        const y = f / 3;
        x.uv.push(h ? h[y * 2] : 0, h ? h[y * 2 + 1] : 0);
      }
      for (let f = 0; f < g.length; f++) x.idx.push(g[f] + V);
    },
    s = (r, k, p, c, g, h = 10) => {
      const A = Math.min(g, c[0] * 0.5, c[1] * 0.5, c[2] * 0.5),
        m = [c[0] * 0.5, c[1] * 0.5, c[2] * 0.5],
        x = [Math.max(0, m[0] - A), Math.max(0, m[1] - A), Math.max(0, m[2] - A)],
        V = [],
        f = [],
        S = [];
      for (let y = 0; y < 3; y++)
        for (const b of [-1, 1]) {
          const P = (y + 1) % 3,
            C = (y + 2) % 3,
            a = V.length / 3;
          for (let w = 0; w <= h; w++)
            for (let v = 0; v <= h; v++) {
              const u = [0, 0, 0];
              ((u[y] = b * m[y]), (u[P] = ((w / h) * 2 - 1) * m[P]), (u[C] = ((v / h) * 2 - 1) * m[C]));
              const z = [L(u[0], -x[0], x[0]), L(u[1], -x[1], x[1]), L(u[2], -x[2], x[2])],
                I = T($(u, z)),
                F = tt(z, et(I, A));
              (V.push(F[0], F[1], F[2]), f.push(I[0], I[1], I[2]));
            }
          for (let w = 0; w < h; w++)
            for (let v = 0; v < h; v++) {
              const u = a + w * (h + 1) + v;
              b < 0
                ? S.push(u, u + h + 2, u + h + 1, u, u + 1, u + h + 2)
                : S.push(u, u + h + 1, u + h + 2, u, u + h + 2, u + 1);
            }
        }
      i(r, k, V, f, S, null, p);
    },
    l = (r, k, p, c, g = 0, h = 0, A = 40) => {
      const m = [],
        x = [],
        V = [],
        f = Math.cos(g),
        S = Math.sin(g),
        y = Math.cos(h),
        b = Math.sin(h),
        P = (a) => {
          const w = a[0],
            v = a[1] * f - a[2] * S,
            u = a[1] * S + a[2] * f;
          return [w * y + u * b, v, -w * b + u * y];
        };
      for (let a = 0; a <= A; a++)
        for (let w = 0; w <= A * 2; w++) {
          const v = (a / A) * Math.PI,
            u = (w / (A * 2)) * Math.PI * 2,
            z = [Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)];
          (m.push(...P([z[0] * c[0], z[1] * c[1], z[2] * c[2]])),
            x.push(...T(P([z[0] / c[0], z[1] / c[1], z[2] / c[2]]))));
        }
      const C = A * 2 + 1;
      for (let a = 0; a < A; a++)
        for (let w = 0; w < C - 1; w++) {
          const v = a * C + w;
          V.push(v, v + 1, v + C, v + 1, v + C + 1, v + C);
        }
      i(r, k, m, x, V, null, p);
    },
    o = (r, k, p, c, g = 96) => {
      const h = [],
        A = [],
        m = [];
      for (let V = 0; V < c.length; V++) {
        const [f, S] = c[V],
          y = c[Math.max(0, V - 1)],
          b = c[Math.min(c.length - 1, V + 1)],
          P = b[1] - y[1],
          C = y[0] - b[0],
          a = T([P, C, 0]);
        for (let w = 0; w <= g; w++) {
          const v = (w / g) * 2 * Math.PI,
            u = Math.cos(v),
            z = Math.sin(v);
          (h.push(f * u, S, f * z), A.push(a[0] * u, a[1], a[0] * z));
        }
      }
      const x = g + 1;
      for (let V = 0; V < c.length - 1; V++)
        for (let f = 0; f < g; f++) {
          const S = V * x + f;
          m.push(S, S + x, S + 1, S + 1, S + x, S + x + 1);
        }
      i(r, k, h, A, m, null, p);
    },
    M = (r, k, p, c, g, h, A = [0, 0, 1, 0, 1, 1, 0, 1]) => {
      const m = T(q($(c, p), $(g, p)));
      i(r, k, [...p, ...c, ...g, ...h], [...m, ...m, ...m, ...m], [0, 1, 2, 0, 2, 3], A);
    },
    d = (r, k, p, c, g, h, A, m) => {
      const x = [],
        V = [],
        f = [],
        S = [];
      for (let b = 0; b < 4; b++) {
        const P = [1, -1, -1, 1][b] * (c / 2 - h),
          C = [1, 1, -1, -1][b] * (g / 2 - h);
        for (let a = 0; a < 24; a++) {
          const w = (b * Math.PI) / 2 + (a / 23) * (Math.PI / 2);
          S.push([P + h * Math.cos(w), C + h * Math.sin(w), Math.cos(w), Math.sin(w)]);
        }
      }
      const y = S.length;
      for (let b = 0; b < 4; b++) {
        const P = b % 2,
          C = b >= 2;
        for (const a of S)
          (x.push(a[0] - a[2] * A * P, a[1] - a[3] * A * P, ((C ? -1 : 1) * m) / 2),
            V.push(a[2] * (P ? -1 : 1) * 0.85, a[3] * (P ? -1 : 1) * 0.85, (C ? -1 : 1) * 0.53));
      }
      for (let b = 0; b < y; b++) {
        const P = (b + 1) % y;
        for (const [C, a] of [
          [0, 2],
          [1, 3],
          [0, 1],
          [2, 3],
        ])
          f.push(C * y + b, C * y + P, a * y + P, C * y + b, a * y + P, a * y + b);
      }
      i(r, k, x, V, f, null, p);
    };
  (o(
    'chair',
    'chair',
    [0.39, 0, 1.29],
    [
      [0, 0.025],
      [0.26, 0.025],
      [0.36, 0.035],
      [0.4, 0.062],
      [0.402, 0.078],
      [0.39, 0.11],
      [0.34, 0.135],
      [0.25, 0.16],
      [0.16, 0.19],
      [0.098, 0.24],
      [0.066, 0.34],
      [0.057, 0.52],
      [0.064, 0.72],
      [0.085, 0.85],
      [0.12, 0.96],
      [0.16, 1.025],
      [0.16, 1.065],
      [0, 1.07],
    ],
  ),
    s('monitor', 'stand', [0.02, 1.67, -0.73], [0.64, 0.045, 0.38], 0.022, 18),
    s('monitor', 'silver', [0.02, 1.88, -0.83], [0.14, 0.43, 0.13], 0.06, 16),
    s('monitor', 'silver', [0.02, 2.24, -0.84], [1.57, 1.08, 0.115], 0.035, 18),
    s('monitor', 'rim', [0.02, 2.24, -0.773], [1.51, 1.02, 0.035], 0.022, 16),
    M(
      'monitor',
      'screen',
      [-0.7, 1.763, -0.75],
      [0.74, 1.763, -0.75],
      [0.74, 2.717, -0.75],
      [-0.7, 2.717, -0.75],
    ),
    l('mouse', 'mouse', [1.05, 1.705, -0.4], [0.116, 0.063, 0.168], 0, -0.12, 30));
  const E = -1.83,
    D = 0.48;
  (s('tower', 'silver', [E, 0.785, D], [0.75, 1.23, 0.91], 0.105, 28),
    s('tower', 'stand', [E, 0.785, D + 0.464], [0.685, 1.19, 0.025], 0.012, 16),
    M(
      'tower',
      'grille',
      [E - 0.3, 0.235, D + 0.479],
      [E + 0.3, 0.235, D + 0.479],
      [E + 0.3, 1.34, D + 0.479],
      [E - 0.3, 1.34, D + 0.479],
    ),
    d('tower', 'silver', [E, 0.8, D + 0.405], 0.82, 1.55, 0.17, 0.048, 0.16),
    d('tower', 'silver', [E, 0.8, D - 0.405], 0.82, 1.55, 0.17, 0.048, 0.16));
  for (let r = 0; r < 2; r++)
    s('tower', 'silver', [E, 1.15 + r * 0.105, D + 0.493], [0.49, 0.045, 0.014], 0.006, 12);
  s('tower', 'silver', [E - 0.232, 0.4, D + 0.494], [0.064, 0.3, 0.017], 0.007, 10);
  for (let r = 0; r < 4; r++)
    s('tower', 'rim', [E - 0.232, 0.3 + r * 0.052, D + 0.505], [0.034, 0.025, 0.007], 0.003, 5);
  if ((M('floor', 'floor', [-30, 0, 30], [30, 0, 30], [30, 0, -30], [-30, 0, -30]), t))
    return Object.values(e).map((r) => ({
      part: r.part,
      matName: r.matName,
      geo: {
        pos: new Float32Array(r.pos),
        nor: new Float32Array(r.nor),
        uv: new Float32Array(r.uv),
        idx: new Uint32Array(r.idx),
      },
    }));
  const R = {};
  for (const r of Object.values(e))
    R[r.matName] = {
      pos: new Float32Array(r.pos),
      nor: new Float32Array(r.nor),
      uv: new Float32Array(r.uv),
      idx: new Uint32Array(r.idx),
    };
  return R;
}
function ut() {
  return K(!1);
}
function dt() {
  return K(!0);
}
function gt(t, e) {
  (t.width !== 512 && (t.width = 512), t.height !== 1024 && (t.height = 1024));
  const s = t.getContext('2d');
  if (!s) return t;
  ((s.fillStyle = e ? '#4a4f46' : '#a8a69e'), s.fillRect(0, 0, 512, 1024));
  const l = document.createElement('canvas');
  ((l.width = 9), (l.height = 18));
  const o = l.getContext('2d');
  if (o) {
    o.fillStyle = e ? '#1c1f1a' : '#42463d';
    const M = (E, D) => {
      (o.beginPath(), o.arc(E, D, 3, 0, Math.PI * 2), o.fill());
    };
    (M(4, 4), M(8.5, 13), M(-0.5, 13));
    const d = s.createPattern(l, 'repeat');
    if (d) return ((s.fillStyle = d), s.fillRect(0, 0, 512, 1024), t);
  }
  return t;
}
function wt(t, e, n = 'idle', i = !1) {
  (t.width !== 1024 && (t.width = 1024), t.height !== 680 && (t.height = 680));
  const o = t.getContext('2d');
  if (!o) return t;
  const M = e === 'dark',
    d = J[M ? 'dark' : 'light'];
  ((o.fillStyle = d.surface),
    o.fillRect(0, 0, 1024, 680),
    (o.fillStyle = d.well),
    (o.strokeStyle = d.border),
    (o.lineWidth = 2),
    o.beginPath(),
    o.roundRect(1024 * 0.2, 680 * 0.07, 1024 * 0.6, 680 * 0.86, 13),
    o.fill(),
    o.stroke(),
    (o.fillStyle = M ? '#e8e4da' : d.ink),
    (o.font = 'bold 19px system-ui, sans-serif'),
    o.fillText('←   Echo', 1024 * 0.24, 680 * 0.14));
  const E =
    n === 'error'
      ? d.warn
      : n === 'retrieving' || n === 'generating'
        ? d.brass
        : i
          ? M
            ? d.brass
            : '#384b2c'
          : d.inkMuted;
  ((o.fillStyle = E),
    o.beginPath(),
    o.arc(1024 * 0.695, 680 * 0.132, 5, 0, Math.PI * 2),
    o.fill(),
    (o.font = '14px system-ui, sans-serif'),
    (o.fillStyle = d.inkMuted),
    o.fillText('↻', 1024 * 0.73, 680 * 0.14),
    (o.strokeStyle = d.border),
    o.beginPath(),
    o.moveTo(1024 * 0.2, 680 * 0.185),
    o.lineTo(1024 * 0.8, 680 * 0.185),
    o.stroke(),
    (o.fillStyle = d.accentSoft),
    o.beginPath(),
    o.roundRect(1024 * 0.7, 680 * 0.22, 1024 * 0.07, 680 * 0.07, 9),
    o.fill(),
    (o.fillStyle = M ? '#e8e4da' : d.ink),
    (o.font = '14px system-ui, sans-serif'),
    o.fillText('Hi', 1024 * 0.722, 680 * 0.266));
  const D =
    n === 'retrieving'
      ? [
          'Echo: Searching verified portfolio records...',
          'Retrieving grounded engineering evidence,',
          'project documentation, and experience notes.',
        ]
      : n === 'generating'
        ? [
            'Echo: Composing grounded answer...',
            'Synthesizing cited architecture notes and',
            'verified implementation records.',
          ]
        : n === 'error'
          ? [
              'Echo: Response paused due to request error.',
              'You can retry your question or select',
              'one of the portfolio prompts below.',
            ]
          : [
              "Echo: Hi! I'm Faais K's portfolio assistant.",
              'Ask about his AI and backend projects,',
              'internship experience, engineering notes',
              'or availability.',
            ];
  return (
    (o.font = '13px system-ui, sans-serif'),
    D.forEach((r, k) => o.fillText(r, 1024 * 0.24, 680 * 0.34 + k * 19)),
    (o.font = 'bold 12px system-ui, sans-serif'),
    o.fillText('Suggested questions', 1024 * 0.24, 680 * 0.54),
    ['What have you built?', "What's your AI experience?", 'How can a hiring team reach Faais?'].forEach(
      (r, k) => {
        const p = 387.59999999999997 + k * 32;
        ((o.strokeStyle = d.border),
          o.beginPath(),
          o.roundRect(1024 * 0.24, p, 1024 * 0.48, 25, 6),
          o.stroke(),
          (o.font = '12px system-ui, sans-serif'),
          (o.fillStyle = M ? '#dcd8ce' : d.ink),
          o.fillText(r, 1024 * 0.26, p + 17));
      },
    ),
    (o.strokeStyle = d.border),
    o.beginPath(),
    o.roundRect(1024 * 0.24, 680 * 0.84, 1024 * 0.52, 30, 6),
    o.stroke(),
    (o.fillStyle = d.inkMuted),
    o.fillText('>_ Ask a question…', 1024 * 0.26, 680 * 0.84 + 20),
    t
  );
}
export {
  G as V3_ASSET_URL,
  Q as V3_COMPRESSED_ASSET_URL,
  it as V3_KEYBOARD_DOCK,
  ct as V3_MATERIALS,
  U as V3_SOURCE_CAMERA,
  J as V3_WEBSITE_TOKENS,
  wt as buildMonitorScreenCanvas,
  gt as buildV3GrilleCanvas,
  dt as buildV3GroupedAccessories,
  lt as buildV3OrthoVP,
  ut as buildV3ProceduralAccessories,
  ft as fetchV3WorkstationMeshes,
  ot as getV3CameraEye,
  ht as getV3LightVP,
  at as hexToSrgb,
  H as parseAndValidateV3Binary,
  st as preloadV3WorkstationMeshes,
  W as v3LookAt,
  B as v3MatMul4,
  Y as v3Ortho,
};
