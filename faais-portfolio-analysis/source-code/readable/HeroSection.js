const Lo = 'modulepreload',
  ko = function (t) {
    return '/' + t;
  },
  Nn = {},
  Hn = function (a, c, o) {
    let f = Promise.resolve();
    if (c && c.length > 0) {
      let d = function (e) {
        return Promise.all(
          e.map((h) =>
            Promise.resolve(h).then(
              (P) => ({ status: 'fulfilled', value: P }),
              (P) => ({ status: 'rejected', reason: P }),
            ),
          ),
        );
      };
      document.getElementsByTagName('link');
      const R = document.querySelector('meta[property=csp-nonce]'),
        L = R?.nonce || R?.getAttribute('nonce');
      f = d(
        c.map((e) => {
          if (((e = ko(e)), e in Nn)) return;
          Nn[e] = !0;
          const h = e.endsWith('.css'),
            P = h ? '[rel="stylesheet"]' : '';
          if (document.querySelector(`link[href="${e}"]${P}`)) return;
          const U = document.createElement('link');
          if (
            ((U.rel = h ? 'stylesheet' : Lo),
            h || (U.as = 'script'),
            (U.crossOrigin = ''),
            (U.href = e),
            L && U.setAttribute('nonce', L),
            document.head.appendChild(U),
            h)
          )
            return new Promise((w, M) => {
              (U.addEventListener('load', w),
                U.addEventListener('error', () => M(new Error(`Unable to preload CSS for ${e}`))));
            });
        }),
      );
    }
    function s(d) {
      const R = new Event('vite:preloadError', { cancelable: !0 });
      if (((R.payload = d), window.dispatchEvent(R), !R.defaultPrevented)) throw d;
    }
    return f.then((d) => {
      for (const R of d || []) R.status === 'rejected' && s(R.reason);
      return a().catch(s);
    });
  },
  Bn = {
    light: {
      caseBase: [0.235, 0.252, 0.225],
      caseTop: [0.848, 0.842, 0.816],
      plate: [0.715, 0.738, 0.688],
      alphaCap: [0.932, 0.918, 0.888],
      modCap: [0.798, 0.828, 0.762],
      accentCap: [0.255, 0.34, 0.198],
      brassAccent: [0.79, 0.67, 0.43],
      underglow: [0.56, 0.66, 0.44],
      legendAlpha: [0.14, 0.16, 0.13],
      legendMod: [0.14, 0.18, 0.13],
      legendAccent: [0.985, 0.98, 0.96],
    },
    dark: {
      caseBase: [0.088, 0.094, 0.086],
      caseTop: [0.16, 0.17, 0.154],
      plate: [0.58, 0.47, 0.29],
      alphaCap: [0.165, 0.175, 0.16],
      modCap: [0.232, 0.244, 0.222],
      accentCap: [0.805, 0.672, 0.415],
      brassAccent: [0.86, 0.73, 0.46],
      underglow: [0.78, 0.64, 0.36],
      legendAlpha: [0.9, 0.88, 0.83],
      legendMod: [0.85, 0.83, 0.77],
      legendAccent: [0.1, 0.11, 0.09],
    },
  };
function _o(t) {
  return {
    caseBase: [...t.caseBase],
    caseTop: [...t.caseTop],
    plate: [...t.plate],
    alphaCap: [...t.alphaCap],
    modCap: [...t.modCap],
    accentCap: [...t.accentCap],
    brassAccent: [...t.brassAccent],
    underglow: [...t.underglow],
    legendAlpha: [...t.legendAlpha],
    legendMod: [...t.legendMod],
    legendAccent: [...t.legendAccent],
  };
}
function Fo(t, a) {
  ((t.caseBase = [...a.caseBase]),
    (t.caseTop = [...a.caseTop]),
    (t.plate = [...a.plate]),
    (t.alphaCap = [...a.alphaCap]),
    (t.modCap = [...a.modCap]),
    (t.accentCap = [...a.accentCap]),
    (t.brassAccent = [...a.brassAccent]),
    (t.underglow = [...a.underglow]),
    (t.legendAlpha = [...a.legendAlpha]),
    (t.legendMod = [...a.legendMod]),
    (t.legendAccent = [...a.legendAccent]));
}
function Ye(t, a, c) {
  let o = !1;
  for (let f = 0; f < 3; f++) {
    const s = a[f] - t[f];
    Math.abs(s) > 0.002 ? ((t[f] += s * c), (o = !0)) : (t[f] = a[f]);
  }
  return o;
}
const Co = {
    Escape: { main: 'ESC' },
    F1: { main: 'F1' },
    F2: { main: 'F2' },
    F3: { main: 'F3' },
    F4: { main: 'F4' },
    F5: { main: 'F5' },
    F6: { main: 'F6' },
    F7: { main: 'F7' },
    F8: { main: 'F8' },
    F9: { main: 'F9' },
    F10: { main: 'F10' },
    F11: { main: 'F11' },
    F12: { main: 'F12' },
    PrintScreen: { main: 'PRT' },
    ScrollLock: { main: 'SCR' },
    Pause: { main: 'BRK' },
    Backquote: { main: '`', sub: '~' },
    Digit1: { main: '1', sub: '!' },
    Digit2: { main: '2', sub: '@' },
    Digit3: { main: '3', sub: '#' },
    Digit4: { main: '4', sub: '$' },
    Digit5: { main: '5', sub: '%' },
    Digit6: { main: '6', sub: '^' },
    Digit7: { main: '7', sub: '&' },
    Digit8: { main: '8', sub: '*' },
    Digit9: { main: '9', sub: '(' },
    Digit0: { main: '0', sub: ')' },
    Minus: { main: '-', sub: '_' },
    Equal: { main: '=', sub: '+' },
    Backspace: { main: 'BKSP' },
    Insert: { main: 'INS' },
    Home: { main: 'HOME' },
    PageUp: { main: 'PGUP' },
    NumLock: { main: 'NUM' },
    NumpadDivide: { main: '/' },
    NumpadMultiply: { main: '*' },
    NumpadSubtract: { main: '-' },
    Tab: { main: 'TAB' },
    KeyQ: { main: 'Q' },
    KeyW: { main: 'W' },
    KeyE: { main: 'E' },
    KeyR: { main: 'R' },
    KeyT: { main: 'T' },
    KeyY: { main: 'Y' },
    KeyU: { main: 'U' },
    KeyI: { main: 'I' },
    KeyO: { main: 'O' },
    KeyP: { main: 'P' },
    BracketLeft: { main: '[', sub: '{' },
    BracketRight: { main: ']', sub: '}' },
    Backslash: { main: '\\', sub: '|' },
    Delete: { main: 'DEL' },
    End: { main: 'END' },
    PageDown: { main: 'PGDN' },
    Numpad7: { main: '7' },
    Numpad8: { main: '8' },
    Numpad9: { main: '9' },
    NumpadAdd: { main: '+' },
    CapsLock: { main: 'CAPS' },
    KeyA: { main: 'A' },
    KeyS: { main: 'S' },
    KeyD: { main: 'D' },
    KeyF: { main: 'F' },
    KeyG: { main: 'G' },
    KeyH: { main: 'H' },
    KeyJ: { main: 'J' },
    KeyK: { main: 'K' },
    KeyL: { main: 'L' },
    Semicolon: { main: ';', sub: ':' },
    Quote: { main: "'", sub: '"' },
    Enter: { main: 'ENTER' },
    Numpad4: { main: '4' },
    Numpad5: { main: '5' },
    Numpad6: { main: '6' },
    ShiftLeft: { main: 'SHIFT' },
    KeyZ: { main: 'Z' },
    KeyX: { main: 'X' },
    KeyC: { main: 'C' },
    KeyV: { main: 'V' },
    KeyB: { main: 'B' },
    KeyN: { main: 'N' },
    KeyM: { main: 'M' },
    Comma: { main: ',', sub: '<' },
    Period: { main: '.', sub: '>' },
    Slash: { main: '/', sub: '?' },
    ShiftRight: { main: 'SHIFT' },
    ArrowUp: { main: '', arrow: 'up' },
    Numpad1: { main: '1' },
    Numpad2: { main: '2' },
    Numpad3: { main: '3' },
    NumpadEnter: { main: 'ENT' },
    ControlLeft: { main: 'CTRL' },
    MetaLeft: { main: 'CMD' },
    AltLeft: { main: 'ALT' },
    Space: { main: '' },
    AltRight: { main: 'ALT' },
    Fn: { main: 'FN' },
    ContextMenu: { main: 'MENU' },
    ControlRight: { main: 'CTRL' },
    ArrowLeft: { main: '', arrow: 'left' },
    ArrowDown: { main: '', arrow: 'down' },
    ArrowRight: { main: '', arrow: 'right' },
    Numpad0: { main: '0' },
    NumpadDecimal: { main: '.' },
  },
  _a = 12,
  Yn = 7;
function Po() {
  const t = [],
    L = [
      -2.8408800000000003, -1.55928, -0.49128000000000005, 0.5767200000000001, 1.6447200000000002, 2.71272,
    ],
    e = (l, g, m, A, _, D, I) => {
      const S = t.length,
        z = Co[l] || { main: '' },
        ue =
          g > -8.616 + 15.952 - 1.068 * 1.1 && (D >= 4 || g >= 8.116 - 0.1) ? 'nav' : D === 0 ? 'fn' : 'main';
      t.push({
        id: l,
        main: z.main,
        sub: z.sub,
        arrow: z.arrow,
        x: g,
        z: m,
        w: A,
        d: _,
        row: D,
        kind: I,
        group: ue,
        press: 0,
        targetPress: 0,
        atlasCol: S % _a,
        atlasRow: Math.floor(S / _a),
        staggerOrder: 0,
      });
    },
    h = (l, g) => {
      let m = -8.616;
      for (const [A, _, D, I] of g) {
        if (I !== void 0) {
          m += I;
          continue;
        }
        const S = _ * 1 + (_ - 1) * 0.068;
        (e(A, m + S * 0.5, L[l], S, 0.92 * 1, l, D), (m += S + 0.068));
      }
    },
    P = (1 + 4 * 0.068) * 0.25;
  (h(0, [
    ['Escape', 1, 'accent'],
    ['', 0, 'mod', P],
    ['F1', 1, 'alpha'],
    ['F2', 1, 'alpha'],
    ['F3', 1, 'alpha'],
    ['F4', 1, 'alpha'],
    ['', 0, 'mod', P],
    ['F5', 1, 'mod'],
    ['F6', 1, 'mod'],
    ['F7', 1, 'mod'],
    ['F8', 1, 'mod'],
    ['', 0, 'mod', P],
    ['F9', 1, 'alpha'],
    ['F10', 1, 'alpha'],
    ['F11', 1, 'alpha'],
    ['F12', 1, 'alpha'],
    ['', 0, 'mod', P],
    ['PrintScreen', 1, 'mod'],
  ]),
    e('Delete', 8.116, L[0], 1, 0.92 * 1, 0, 'mod'),
    h(1, [
      ['Backquote', 1, 'mod'],
      ['Digit1', 1, 'alpha'],
      ['Digit2', 1, 'alpha'],
      ['Digit3', 1, 'alpha'],
      ['Digit4', 1, 'alpha'],
      ['Digit5', 1, 'alpha'],
      ['Digit6', 1, 'alpha'],
      ['Digit7', 1, 'alpha'],
      ['Digit8', 1, 'alpha'],
      ['Digit9', 1, 'alpha'],
      ['Digit0', 1, 'alpha'],
      ['Minus', 1, 'alpha'],
      ['Equal', 1, 'alpha'],
      ['Backspace', 2, 'mod'],
    ]),
    e('Home', 8.116, L[1], 1, 0.92 * 1, 1, 'mod'),
    h(2, [
      ['Tab', 1.5, 'mod'],
      ['KeyQ', 1, 'alpha'],
      ['KeyW', 1, 'alpha'],
      ['KeyE', 1, 'alpha'],
      ['KeyR', 1, 'alpha'],
      ['KeyT', 1, 'alpha'],
      ['KeyY', 1, 'alpha'],
      ['KeyU', 1, 'alpha'],
      ['KeyI', 1, 'alpha'],
      ['KeyO', 1, 'alpha'],
      ['KeyP', 1, 'alpha'],
      ['BracketLeft', 1, 'alpha'],
      ['BracketRight', 1, 'alpha'],
      ['Backslash', 1.5, 'mod'],
    ]),
    e('PageUp', 8.116, L[2], 1, 0.92 * 1, 2, 'mod'),
    h(3, [
      ['CapsLock', 1.75, 'mod'],
      ['KeyA', 1, 'alpha'],
      ['KeyS', 1, 'alpha'],
      ['KeyD', 1, 'alpha'],
      ['KeyF', 1, 'alpha'],
      ['KeyG', 1, 'alpha'],
      ['KeyH', 1, 'alpha'],
      ['KeyJ', 1, 'alpha'],
      ['KeyK', 1, 'alpha'],
      ['KeyL', 1, 'alpha'],
      ['Semicolon', 1, 'alpha'],
      ['Quote', 1, 'alpha'],
      ['Enter', 2.25, 'accent'],
    ]),
    e('PageDown', 8.116, L[3], 1, 0.92 * 1, 3, 'mod'),
    h(4, [
      ['ShiftLeft', 2.25, 'mod'],
      ['KeyZ', 1, 'alpha'],
      ['KeyX', 1, 'alpha'],
      ['KeyC', 1, 'alpha'],
      ['KeyV', 1, 'alpha'],
      ['KeyB', 1, 'alpha'],
      ['KeyN', 1, 'alpha'],
      ['KeyM', 1, 'alpha'],
      ['Comma', 1, 'alpha'],
      ['Period', 1, 'alpha'],
      ['Slash', 1, 'alpha'],
      ['ShiftRight', 1.75, 'mod'],
    ]));
  const U = 8.116 - 1.068,
    w = 8.116 - 2 * 1.068,
    M = 8.116;
  (e('ArrowUp', U, L[4], 1, 0.92 * 1, 4, 'accent'),
    e('End', 8.116, L[4], 1, 0.92 * 1, 4, 'mod'),
    h(5, [
      ['ControlLeft', 1.25, 'mod'],
      ['MetaLeft', 1.25, 'mod'],
      ['AltLeft', 1.25, 'mod'],
      ['Space', 6.25, 'mod'],
      ['AltRight', 1, 'mod'],
      ['Fn', 1, 'mod'],
      ['ControlRight', 1, 'mod'],
    ]),
    e('ArrowLeft', w, L[5], 1, 0.92 * 1, 5, 'mod'),
    e('ArrowDown', U, L[5], 1, 0.92 * 1, 5, 'mod'),
    e('ArrowRight', M, L[5], 1, 0.92 * 1, 5, 'mod'));
  let E = 1 / 0,
    O = -1 / 0,
    de = 1 / 0,
    C = -1 / 0;
  for (const l of t)
    ((E = Math.min(E, l.x - l.w * 0.5)),
      (O = Math.max(O, l.x + l.w * 0.5)),
      (de = Math.min(de, l.z - l.d * 0.5)),
      (C = Math.max(C, l.z + l.d * 0.5)));
  const p = Math.max(1, O - E);
  for (const l of t) l.staggerOrder = ((l.x - E) / p) * 0.68 + (l.row / 5) * 0.32;
  return {
    keys: t,
    boundsX: [E, O],
    boundsZ: [de, C],
    navBlockerX: w - 1 * 0.5 - 0.28 * 0.5,
    blockerZ: L[5],
  };
}
let $a = null;
function Do(t) {
  if ($a) return $a;
  const a = _a,
    c = Yn,
    o = 192,
    f = document.createElement('canvas');
  ((f.width = a * o), (f.height = c * o));
  const s = f.getContext('2d');
  if (!s) return f;
  ((s.fillStyle = '#000000'), s.fillRect(0, 0, f.width, f.height));
  for (const d of t) {
    if (d.id === 'Space') continue;
    const R = d.atlasCol * o,
      L = d.atlasRow * o,
      e = Math.max(0.65, d.w / d.d);
    if (
      (s.save(),
      s.beginPath(),
      s.rect(R + 6, L + 6, o - 12, o - 12),
      s.clip(),
      (s.fillStyle = '#ffffff'),
      (s.strokeStyle = '#ffffff'),
      (s.textBaseline = 'middle'),
      d.arrow)
    ) {
      const P = R + o * 0.5,
        U = L + o * 0.5;
      (s.translate(P, U), s.scale(1 / e, 1), s.beginPath());
      const w = 22;
      (d.arrow === 'up'
        ? (s.moveTo(0, -w), s.lineTo(w * 0.85, w * 0.72), s.lineTo(-w * 0.85, w * 0.72))
        : d.arrow === 'down'
          ? (s.moveTo(0, w), s.lineTo(w * 0.85, -w * 0.72), s.lineTo(-w * 0.85, -w * 0.72))
          : d.arrow === 'left'
            ? (s.moveTo(-w, 0), s.lineTo(w * 0.72, -w * 0.85), s.lineTo(w * 0.72, w * 0.85))
            : (s.moveTo(w, 0), s.lineTo(-w * 0.72, -w * 0.85), s.lineTo(-w * 0.72, w * 0.85)),
        s.closePath(),
        s.fill(),
        s.restore());
      continue;
    }
    (s.translate(R + o * 0.5, L + o * 0.5), s.scale(1 / e, 1));
    const h = (o - 32) * e;
    if (d.sub)
      ((s.textAlign = 'center'),
        (s.font = '600 42px "Space Grotesk", "Manrope", Arial, sans-serif'),
        s.fillText(d.sub, 0, -34, h),
        (s.font = '700 50px "Space Grotesk", "Manrope", Arial, sans-serif'),
        s.fillText(d.main, 0, 31, h));
    else if (d.main.length > 2) {
      s.textAlign = 'center';
      const P = d.main.length >= 5 ? 36 : 42;
      ((s.font = `600 ${P}px "Space Grotesk", "Manrope", Arial, sans-serif`), s.fillText(d.main, 0, 2, h));
    } else
      d.main.length === 2
        ? ((s.textAlign = 'center'),
          (s.font = '700 48px "Space Grotesk", "Manrope", Arial, sans-serif'),
          s.fillText(d.main, 0, 2, h))
        : d.main.length === 1 &&
          ((s.textAlign = 'center'),
          (s.font = '700 68px "Space Grotesk", "Manrope", Arial, sans-serif'),
          s.fillText(d.main, 0, 2, h));
    s.restore();
  }
  return (($a = f), f);
}
function Io() {
  const t = [],
    a = (C, p, l, g, m, A, _, D, I, S, z, Me) => {
      t.push(
        C[0],
        C[1],
        C[2],
        p[0],
        p[1],
        p[2],
        l[0],
        l[1],
        g,
        m[0],
        m[1],
        m[2],
        A[0],
        A[1],
        A[2],
        _[0],
        _[1],
        D,
        I[0],
        I[1],
        I[2],
        S[0],
        S[1],
        S[2],
        z[0],
        z[1],
        Me,
      );
    },
    c = (C, p) => {
      const l = Math.min(p, C * 0.45),
        g = C - l,
        m = 3,
        A = [],
        _ = [
          { cx: g, cz: g, aStart: 0, aEnd: Math.PI * 0.5 },
          { cx: g, cz: -g, aStart: Math.PI * 0.5, aEnd: Math.PI },
          { cx: -g, cz: -g, aStart: Math.PI, aEnd: Math.PI * 1.5 },
          { cx: -g, cz: g, aStart: Math.PI * 1.5, aEnd: Math.PI * 2 },
        ];
      for (const D of _)
        for (let I = 0; I <= m; I++) {
          const S = D.aStart + ((D.aEnd - D.aStart) * I) / m,
            z = Math.sin(S),
            Me = Math.cos(S);
          A.push({ x: D.cx + z * l, z: D.cz + Me * l, nx: z, nz: Me });
        }
      return A;
    },
    h = (C, p) => {
      const l = Math.min(1, Math.abs(C) / 0.348),
        g = Math.min(1, Math.abs(p) / 0.348);
      return 0.5 - 0.056 * (1 - l * l) * (1 - 0.14 * g * g);
    },
    P = c(0.5, 0.09),
    U = c(0.405, 0.09),
    w = c(0.348, 0.085),
    M = (C, p, l, g, m, A, _ = !1) => {
      const D = C.length,
        I = Math.sqrt(Math.max(0.01, 1 - l * l)),
        S = Math.sqrt(Math.max(0.01, 1 - A * A));
      for (let z = 0; z < D; z++) {
        const Me = (z + 1) % D,
          ue = C[z],
          Se = C[Me],
          ge = g[z],
          K = g[Me],
          zt = _ ? h(ge.x, ge.z) : m,
          At = _ ? h(K.x, K.z) : m,
          pt = [ue.nx * I, l, ue.nz * I],
          Ca = [Se.nx * I, l, Se.nz * I],
          Pa = [ge.nx * S, A, ge.nz * S],
          Vt = [K.nx * S, A, K.nz * S],
          ct = [0, 0];
        (a([ue.x, p, ue.z], pt, ct, 0, [Se.x, p, Se.z], Ca, ct, 0, [K.x, At, K.z], Vt, ct, 0),
          a([ue.x, p, ue.z], pt, ct, 0, [K.x, At, K.z], Vt, ct, 0, [ge.x, zt, ge.z], Pa, ct, 0));
      }
    };
  (M(P, -0.5, 0.23, U, 0.31, 0.25, !1), M(U, 0.31, 0.68, w, 0.5, 0.84, !0));
  const E = 8,
    O = 4,
    de = (C, p) => {
      const l = C / E,
        g = p / O,
        m = -0.348 + l * (2 * 0.348),
        A = -0.348 + g * (2 * 0.348),
        _ = h(m, A),
        D = (2 * 0.056 * m) / (0.348 * 0.348),
        I = (0.28 * 0.056 * A) / (0.348 * 0.348),
        S = Math.hypot(-D, 1, -I);
      return { p: [m, _, A], n: [-D / S, 1 / S, -I / S], uv: [l, g] };
    };
  for (let C = 0; C < E; C++)
    for (let p = 0; p < O; p++) {
      const l = de(C, p),
        g = de(C + 1, p),
        m = de(C + 1, p + 1),
        A = de(C, p + 1);
      (a(l.p, l.n, l.uv, 1, A.p, A.n, A.uv, 1, m.p, m.n, m.uv, 1),
        a(l.p, l.n, l.uv, 1, m.p, m.n, m.uv, 1, g.p, g.n, g.uv, 1));
    }
  return { data: new Float32Array(t), vertexCount: t.length / 9 };
}
function No(t = 0.045) {
  const a = [],
    c = (p, l, g, m, A, _) => {
      a.push(
        p[0],
        p[1],
        p[2],
        l[0],
        l[1],
        l[2],
        0,
        0,
        0,
        g[0],
        g[1],
        g[2],
        m[0],
        m[1],
        m[2],
        0,
        0,
        0,
        A[0],
        A[1],
        A[2],
        _[0],
        _[1],
        _[2],
        0,
        0,
        0,
      );
    },
    s = 0.5 - t * 0.45,
    d = 0.5 - t,
    R = (p) => {
      const l = p - 0.032,
        g = [],
        m = [
          { cx: l, cz: l, aStart: 0, aEnd: Math.PI * 0.5 },
          { cx: l, cz: -l, aStart: Math.PI * 0.5, aEnd: Math.PI },
          { cx: -l, cz: -l, aStart: Math.PI, aEnd: Math.PI * 1.5 },
          { cx: -l, cz: l, aStart: Math.PI * 1.5, aEnd: Math.PI * 2 },
        ];
      for (const A of m)
        for (let _ = 0; _ <= 2; _++) {
          const D = A.aStart + ((A.aEnd - A.aStart) * _) / 2,
            I = Math.sin(D),
            S = Math.cos(D);
          g.push({ x: A.cx + I * 0.032, z: A.cz + S * 0.032, nx: I, nz: S });
        }
      return g;
    },
    L = R(0.5),
    e = R(s),
    h = R(d),
    P = -0.5,
    U = 0.34,
    w = 0.5,
    M = (p, l, g, m, A, _) => {
      const D = Math.sqrt(Math.max(0.01, 1 - g * g)),
        I = Math.sqrt(Math.max(0.01, 1 - _ * _));
      for (let S = 0; S < p.length; S++) {
        const z = (S + 1) % p.length,
          Me = [p[S].x, l, p[S].z],
          ue = [p[z].x, l, p[z].z],
          Se = [m[S].x, A, m[S].z],
          ge = [m[z].x, A, m[z].z],
          K = [p[S].nx * D, g, p[S].nz * D],
          zt = [p[z].nx * D, g, p[z].nz * D],
          At = [m[S].nx * I, _, m[S].nz * I],
          pt = [m[z].nx * I, _, m[z].nz * I];
        (c(Me, K, ue, zt, ge, pt), c(Me, K, ge, pt, Se, At));
      }
    };
  (M(L, P, 0.14, e, U, 0.18), M(e, U, 0.72, h, w, 0.88));
  const E = [0, 1, 0],
    O = [0, -1, 0],
    de = [0, w, 0],
    C = [0, P, 0];
  for (let p = 0; p < h.length; p++) {
    const l = (p + 1) % h.length;
    (c(de, E, [h[p].x, w, h[p].z], E, [h[l].x, w, h[l].z], E),
      c(C, O, [L[l].x, P, L[l].z], O, [L[p].x, P, L[p].z], O));
  }
  return { data: new Float32Array(a), vertexCount: a.length / 9 };
}
function Za(t, a) {
  const c = new Float32Array(16);
  for (let o = 0; o < 4; o++)
    for (let f = 0; f < 4; f++)
      c[o * 4 + f] =
        t[f] * a[o * 4] + t[4 + f] * a[o * 4 + 1] + t[8 + f] * a[o * 4 + 2] + t[12 + f] * a[o * 4 + 3];
  return c;
}
function Un(t, a, c, o) {
  const f = 1 / Math.tan(t / 2),
    s = 1 / (c - o),
    d = new Float32Array(16);
  return ((d[0] = f / a), (d[5] = f), (d[10] = (o + c) * s), (d[11] = -1), (d[14] = 2 * o * c * s), d);
}
function Kn(t, a) {
  const c = a[0] - t[0],
    o = a[1] - t[1],
    f = a[2] - t[2],
    s = Math.hypot(c, o, f) || 1,
    d = [c / s, o / s, f / s];
  let R = -d[2],
    L = 0,
    e = d[0];
  const h = Math.hypot(R, e) || 1;
  ((R /= h), (e /= h));
  const P = L * d[2] - e * d[1],
    U = e * d[0] - R * d[2],
    w = R * d[1] - L * d[0],
    M = new Float32Array(16);
  return (
    (M[0] = R),
    (M[4] = L),
    (M[8] = e),
    (M[1] = P),
    (M[5] = U),
    (M[9] = w),
    (M[2] = -d[0]),
    (M[6] = -d[1]),
    (M[10] = -d[2]),
    (M[12] = -(R * t[0] + L * t[1] + e * t[2])),
    (M[13] = -(P * t[0] + U * t[1] + w * t[2])),
    (M[14] = d[0] * t[0] + d[1] * t[1] + d[2] * t[2]),
    (M[15] = 1),
    M
  );
}
class Bo {
  ctx = null;
  noiseBuf = null;
  enabled = !1;
  getHost() {
    return typeof window > 'u' ? null : window.__STUDIO_AUDIO__ || null;
  }
  setEnabled(a) {
    this.enabled = !!a;
    const c = this.getHost();
    if (c) {
      this.enabled || c.suspendIfDisabled?.();
      return;
    }
    !this.enabled && this.ctx && this.ctx.state === 'running' && this.ctx.suspend().catch(() => {});
  }
  unlockFromGesture(a) {
    if (a && !a.isTrusted) return !1;
    const c = this.getHost();
    if (c?.unlockFromGesture) return !!c.unlockFromGesture(a);
    if (!this.enabled || typeof window > 'u') return !1;
    const o = window.AudioContext || window.webkitAudioContext;
    if (!o) return !1;
    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new o();
      const f = Math.floor(this.ctx.sampleRate * 0.018),
        s = this.ctx.createBuffer(1, f, this.ctx.sampleRate),
        d = s.getChannelData(0);
      for (let R = 0; R < f; R++) {
        const L = Math.exp(-R / (this.ctx.sampleRate * 0.0032));
        d[R] = (Math.random() * 2 - 1) * L;
      }
      this.noiseBuf = s;
    }
    return (
      this.ctx.state === 'suspended' && this.ctx.resume().catch(() => {}),
      this.ctx.state === 'running'
    );
  }
  playKey(a = !1) {
    if (!this.enabled) return;
    const c = this.getHost();
    if (c?.playKey) {
      c.playKey(a);
      return;
    }
    const o = this.ctx;
    if (!o || o.state !== 'running') return;
    const f = o.currentTime,
      s = o.createOscillator(),
      d = o.createGain();
    s.type = 'triangle';
    const R = a ? 175 : 225 + (Math.random() - 0.5) * 28,
      L = a ? 68 : 92;
    if (
      (s.frequency.setValueAtTime(R, f),
      s.frequency.exponentialRampToValueAtTime(L, f + (a ? 0.048 : 0.032)),
      d.gain.setValueAtTime(a ? 0.14 : 0.095, f),
      d.gain.exponentialRampToValueAtTime(0.001, f + (a ? 0.055 : 0.038)),
      s.connect(d),
      d.connect(o.destination),
      s.start(f),
      s.stop(f + 0.06),
      this.noiseBuf)
    ) {
      const e = o.createBufferSource();
      e.buffer = this.noiseBuf;
      const h = o.createBiquadFilter();
      ((h.type = 'bandpass'),
        h.frequency.setValueAtTime(a ? 1450 : 2100 + (Math.random() - 0.5) * 300, f),
        h.Q.setValueAtTime(1.8, f));
      const P = o.createGain();
      (P.gain.setValueAtTime(a ? 0.11 : 0.075, f),
        P.gain.exponentialRampToValueAtTime(0.001, f + 0.018),
        e.connect(h),
        h.connect(P),
        P.connect(o.destination),
        e.start(f));
    }
  }
}
function qn(t = {}) {
  const a = performance.now(),
    c = document.getElementById(t.stageId || 'kb-stage'),
    o = document.getElementById(t.canvasId || 'kb-canvas');
  if (!c || !o) return null;
  const f = (n) => {
      (c.setAttribute('data-kb-state', n),
        n === 'ready' || n === 'first-frame'
          ? c.setAttribute('data-render-mode', 'webgl')
          : n === 'fallback' && (c.setAttribute('data-render-mode', 'image'), t.onFallback?.()));
    },
    s = t.enableWorkstation !== !1;
  let d = s && !!t.initialStudioMode;
  f('initializing');
  const R = s ? new AbortController() : null,
    L =
      s && R
        ? Hn(() => import('./workstation3d.C5kzcr2T.js'), []).then(async (n) => ({
            mod: n,
            loaded: await n.fetchV3WorkstationMeshes(R.signal),
          }))
        : null,
    e = o.getContext('webgl2', {
      antialias: !0,
      alpha: !0,
      premultipliedAlpha: !0,
      powerPreference: 'high-performance',
    });
  let h = !1;
  const P = Number((performance.now() - a).toFixed(2));
  if (!e) return (f('fallback'), null);
  const U = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'),
    w = () => {
      const n = window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        v = document.documentElement.dataset.motion === 'reduced';
      return n || v;
    };
  let M = Bn[U()];
  const E = _o(M),
    { keys: O, boundsX: de, boundsZ: C, navBlockerX: p, blockerZ: l } = Po(),
    g = (de[0] + de[1]) * 0.5,
    m = (C[0] + C[1]) * 0.5,
    A = de[1] - de[0] + 0.96,
    _ = C[1] - C[0] + 0.92,
    D = de[0] + 15 * 1.068 - 0.068 + 0.14,
    I = new Bo(),
    S = performance.now(),
    z = `#version 300 es
  layout(location=0) in vec3 aPos;
  layout(location=1) in vec3 aNormal;
  layout(location=2) in vec2 aUv;
  layout(location=3) in float aTopMask;

  layout(location=4) in vec3 iOffset;
  layout(location=5) in vec3 iScale;
  layout(location=6) in vec3 iColor;
  layout(location=7) in vec3 iLegendColor;
  layout(location=8) in vec4 iAtlasRect;
  layout(location=9) in float iGlow;

  uniform mat4 uVP;
  uniform mat4 uModel;

  out vec3 vNormal;
  out vec3 vWorldPos;
  out vec3 vColor;
  out vec3 vLegendColor;
  out vec2 vAtlasUv;
  out vec2 vShadowUv;
  out float vTopMask;
  out float vShadowMask;
  out float vMetal;
  out float vGlow;
  out float vLocalY;

  void main() {
    vec3 local = aPos * iScale + iOffset;
    vec4 world = uModel * vec4(local, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(uModel) * aNormal);
    vColor = iColor;
    vLegendColor = iLegendColor;
    vAtlasUv = iAtlasRect.xy + aUv * iAtlasRect.zw;
    vShadowUv = vec2(aPos.x * 2.0, aPos.z * 2.0);
    vTopMask = iAtlasRect.z > 0.0 ? aTopMask : 0.0;
    vShadowMask = iAtlasRect.z < -1.5 ? 1.0 : 0.0;
    vMetal = iAtlasRect.w < -1.5 ? 1.0 : 0.0;
    vGlow = iGlow;
    vLocalY = aPos.y;
    gl_Position = uVP * world;
  }`,
    Me = `#version 300 es
  precision highp float;
  in vec3 vNormal;
  in vec3 vWorldPos;
  in vec3 vColor;
  in vec3 vLegendColor;
  in vec2 vAtlasUv;
  in vec2 vShadowUv;
  in float vTopMask;
  in float vShadowMask;
  in float vMetal;
  in float vGlow;
  in float vLocalY;

  uniform vec3 uEye;
  uniform vec3 uGlowColor;
  uniform float uIsLight;
  uniform sampler2D uAtlas;
  out vec4 fragColor;

  void main() {
    if (vShadowMask > 0.5) {
      if (vNormal.y < 0.4) discard;
      vec2 q = max(abs(vShadowUv) - vec2(0.76, 0.70), 0.0);
      float d = length(q) / 0.28;
      float alpha = pow(clamp(1.0 - d, 0.0, 1.0), 3.1) * mix(0.17, 0.115, uIsLight);
      vec3 shadowCol = mix(vec3(0.03, 0.035, 0.028), vec3(0.10, 0.11, 0.09), uIsLight);
      fragColor = vec4(shadowCol * alpha, alpha);
      return;
    }

    vec3 N = normalize(vNormal);
    vec3 V = normalize(uEye - vWorldPos);
    vec3 L1 = normalize(vec3(-0.48, 0.92, 0.56));
    vec3 L2 = normalize(vec3(0.76, 0.46, -0.44));
    vec3 L3 = normalize(vec3(0.12, 0.52, -0.84));
    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float diff3 = max(dot(N, L3), 0.0);

    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float specPow = mix(34.0, 62.0, vMetal);
    float specInt = mix(0.14, 0.34, vMetal);
    float spec = pow(max(dot(N, H1), 0.0), specPow) * specInt
               + pow(max(dot(N, H2), 0.0), 28.0) * (specInt * 0.45);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1) * mix(0.08, 0.16, vMetal);

    // Calibrated studio exposure in Light preserves bevel highlights without white clipping; Dark stays untouched
    float ao = mix(mix(0.84, 0.87, uIsLight), 1.0, smoothstep(-0.5, 0.32, vLocalY));
    float hemi = mix(0.36 + 0.14 * clamp(N.y * 0.5 + 0.5, 0.0, 1.0), 0.42 + 0.14 * clamp(N.y * 0.5 + 0.5, 0.0, 1.0), uIsLight);
    float direct = mix(0.54, 0.38, uIsLight) * diff1 + mix(0.22, 0.21, uIsLight) * diff2 + mix(0.15, 0.14, uIsLight) * diff3;
    vec3 studioBounce = uIsLight * vec3(0.036, 0.034, 0.028) * (1.0 - clamp(N.y, 0.0, 1.0));

    vec3 baseCol = vColor * ao * (hemi + direct) + studioBounce + vec3(spec) + uGlowColor * (fresnel * mix(0.52, 0.24, uIsLight) + vGlow * mix(0.20, 0.14, uIsLight));

    if (vTopMask > 0.5) {
      float rawLeg = texture(uAtlas, vAtlasUv).r;
      float fw = max(0.020, fwidth(rawLeg));
      float leg = smoothstep(0.42 - fw, 0.42 + fw, rawLeg);
      vec3 legLit = vLegendColor * (0.86 + 0.14 * diff1);
      baseCol = mix(baseCol, legLit, leg * 0.97);
    }

    fragColor = vec4(baseCol, 1.0);
  }`,
    ue = (n, v) => {
      const i = e.createShader(n);
      return i
        ? (e.shaderSource(i, v),
          e.compileShader(i),
          e.getShaderParameter(i, e.COMPILE_STATUS) ? i : (e.deleteShader(i), null))
        : null;
    },
    Se = ue(e.VERTEX_SHADER, z),
    ge = ue(e.FRAGMENT_SHADER, Me),
    K = e.createProgram();
  if (!Se || !ge || !K)
    return (Se && e.deleteShader(Se), ge && e.deleteShader(ge), K && e.deleteProgram(K), f('fallback'), null);
  if (
    (e.attachShader(K, Se),
    e.attachShader(K, ge),
    e.linkProgram(K),
    e.detachShader(K, Se),
    e.detachShader(K, ge),
    e.deleteShader(Se),
    e.deleteShader(ge),
    !e.getProgramParameter(K, e.LINK_STATUS))
  )
    return (e.deleteProgram(K), f('fallback'), null);
  const zt = Number((performance.now() - S).toFixed(2)),
    At = e.getUniformLocation(K, 'uVP'),
    pt = e.getUniformLocation(K, 'uModel'),
    Ca = e.getUniformLocation(K, 'uEye'),
    Pa = e.getUniformLocation(K, 'uGlowColor'),
    Vt = e.getUniformLocation(K, 'uIsLight'),
    ct = e.getUniformLocation(K, 'uAtlas'),
    ao = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 aPos;
  layout(location=1) in vec3 aNor;
  layout(location=2) in vec2 aUV;
  uniform mat4 uVP, uLight;
  uniform vec2 uArmTap;
  uniform float uIsFigure;
  uniform vec3 uPartOffset;
  out vec3 vP, vN;
  out vec2 vUV;
  out vec4 vShadow;
  void main() {
    vec3 p = aPos + uPartOffset;
    if (uIsFigure > 0.5 && (uArmTap.x > 0.001 || uArmTap.y > 0.001)) {
      float zW = smoothstep(0.40, 0.14, p.z);
      float yW = smoothstep(2.04, 1.88, p.y) * smoothstep(1.66, 1.72, p.y);
      float sideTap = p.x < 0.35 ? uArmTap.x : uArmTap.y;
      p.y -= sideTap * 0.030 * zW * yW;
    }
    vP = p;
    vN = aNor;
    vUV = aUV;
    vShadow = uLight * vec4(p, 1.0);
    gl_Position = uVP * vec4(p, 1.0);
  }`,
    no = `#version 300 es
  precision highp float;
  in vec3 vP, vN;
  in vec2 vUV;
  in vec4 vShadow;
  uniform vec3 uColor, uEye, uLightDir;
  uniform float uMetal, uRough, uBrush, uGlaze, uIsFigure, uKind, uDark, uEnvAlpha;
  uniform sampler2D uShadow, uTex;
  out vec4 frag;
  float sat(float a) { return clamp(a, 0.0, 1.0); }
  float shad(vec3 N) {
    vec3 p = vShadow.xyz / vShadow.w * 0.5 + 0.5;
    if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0 || p.z > 1.0) return 1.0;
    float bias = max(0.0012, 0.0022 * (1.0 - dot(N, uLightDir)));
    float s = 0.0;
    for (int x = -2; x <= 2; x++) {
      for (int y = -2; y <= 2; y++) {
        float z = texture(uShadow, p.xy + vec2(float(x), float(y)) * 0.0025).r;
        s += step(p.z - bias, z);
      }
    }
    return s / 25.0;
  }
  vec3 enc(vec3 x) { return pow(max(x, vec3(0.0)), vec3(1.0 / 2.2)); }
  float ellipse(vec2 p, vec2 c, vec2 s) { vec2 q = (p - c) / s; return exp(-dot(q, q) * 2.0); }
  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(uEye - vP);
    vec3 L = uLightDir;
    float ndl = sat(dot(N, L)), ndv = sat(dot(N, V));
    float sh = shad(N);
    if (uKind < 0.5 && N.y > 0.98 && abs(vP.y - 1.65) < 0.025) { sh = max(sh, 0.91); }
    vec3 base = pow(uColor, vec3(2.2));
    if (uKind > 0.5 && uKind < 2.5) {
      vec4 t = texture(uTex, vUV);
      if (t.a < 0.3) discard;
      base = pow(t.rgb, vec3(2.2));
      if (uKind < 1.5) {
        frag = vec4(t.rgb * uEnvAlpha, uEnvAlpha);
        return;
      }
    }
    float darkFig = step(0.5, uIsFigure) * step(0.5, uDark);
    float hemi = mix(mix(0.67, 0.64, uDark), 0.50, darkFig) + mix(mix(0.33, 0.36, uDark), 0.46, darkFig) * N.y;
    float fill = sat(dot(N, normalize(vec3(4.0, 2.0, -3.0))));
    float back = sat(dot(N, normalize(vec3(1.0, 3.0, -5.0))));
    float ao = 1.0;
    if (uKind > 2.5) {
      float a = ellipse(vP.xz, vec2(-1.80, 0.45), vec2(0.52, 0.72));
      float b = ellipse(vP.xz, vec2(0.39, 1.42), vec2(0.56, 0.49));
      float c = ellipse(vP.xz, vec2(-1.35, -0.26), vec2(0.25, 0.90));
      float d = ellipse(vP.xz, vec2(1.35, -0.26), vec2(0.25, 0.90));
      ao = 1.0 - 0.28 * max(max(a, b), max(c, d));
      float shadeFactor = clamp((0.91 + 0.09 * sh) * ao, 0.0, 1.0);
      float radialMask = smoothstep(3.6, 1.9, length(vP.xz - vec2(-0.45, 0.35)));
      float alpha = clamp((1.0 - shadeFactor) * 1.48, 0.0, 0.75) * radialMask * uEnvAlpha;
      vec3 shTint = mix(vec3(0.06, 0.065, 0.055), vec3(0.015, 0.018, 0.014), uDark);
      frag = vec4(shTint * alpha, alpha);
      return;
    } else {
      float under = exp(-pow((vP.y - 1.06) * 5.0, 2.0));
      ao = 1.0 - 0.10 * under;
    }
    vec3 R = reflect(-V, N);
    float hardSurface = 1.0 - step(0.5, uIsFigure);
    float glaze = uGlaze * hardSurface;
    float sky = sat(R.y * 0.5 + 0.5);
    float horiz = smoothstep(-0.34, 0.58, R.y);
    float stripSoft = pow(sat(dot(R, normalize(vec3(-0.36, 0.82, 0.44)))), 4.2);
    float stripLeft = pow(sat(dot(R, normalize(vec3(-0.66, 0.44, 0.61)))), 6.0);
    float stripRight = pow(sat(dot(R, normalize(vec3(0.68, 0.54, -0.49)))), 5.2);
    float stripRear = pow(sat(dot(R, normalize(vec3(0.62, 0.38, 0.68)))), 5.5);
    float stripSheen = pow(sat(dot(R, normalize(vec3(0.28, 0.76, -0.58)))), mix(15.0, 5.2, uRough));
    vec3 envTint = mix(vec3(1.01, 1.00, 0.96), vec3(0.96, 0.95, 0.91), uDark);
    float strip = pow(sat(dot(R, normalize(vec3(-0.6, 0.9, 0.5)))), 6.0);
    float stripe = pow(sat(dot(R, normalize(vec3(0.75, 0.7, -0.4)))), 10.0);
    vec3 envMatte = (vec3(0.38 + 0.60 * sky) + vec3(0.45 * strip + 0.28 * stripe)) * envTint;
    float sharpness = 1.0 - uRough * 0.50;
    vec3 envGlazed = (vec3(0.18 + 0.74 * horiz) + vec3(0.40 * stripSoft + 0.34 * stripLeft + 0.34 * stripRight + 0.36 * stripRear + 0.30 * stripSheen * sharpness)) * envTint;
    vec3 env = mix(envMatte, envGlazed, hardSurface);

    vec3 H = normalize(V + L);
    float nh = sat(dot(N, H));
    vec3 L2 = normalize(vec3(0.66, 0.68, -0.32));
    vec3 H2 = normalize(V + L2);
    float nh2 = sat(dot(N, H2));
    vec3 L3 = normalize(vec3(0.52, 0.48, 0.70));
    vec3 H3 = normalize(V + L3);
    float nh3 = sat(dot(N, H3));
    // Analytical anisotropic brushed lobe (zero high-frequency noise or moire) + dual satin/crisp highlights
    vec3 refAxis = abs(N.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
    vec3 tang = normalize(cross(refAxis, N));
    float th = dot(tang, H);
    float specCrisp = pow(nh, mix(92.0, 15.0, uRough));
    float specBroad = pow(nh, mix(18.0, 5.0, uRough));
    float anisoLobe = exp(-pow(th / (0.14 + uRough * 0.30), 2.0) * 1.35) * smoothstep(0.0, 0.35, nh);
    float specMix = mix(specCrisp * 0.66 + specBroad * 0.34, anisoLobe * 0.66 + specCrisp * 0.34, uBrush);
    float fillSpec = pow(nh2, mix(30.0, 7.0, uRough)) * 0.55 + pow(nh2, mix(12.0, 4.2, uRough)) * 0.45
                   + pow(nh3, mix(22.0, 6.0, uRough)) * 0.42;
    float rim = pow(1.0 - ndv, 4.0);
    float fresnel = mix(0.03, 0.52, uMetal) * pow(1.0 - ndv, 3.2);
    float keyWeight = mix(0.46, 0.54, darkFig);
    float hemiWeight = mix(0.57, 0.48, darkFig);
    float shFloor = mix(0.32, 0.23, darkFig);
    float lighting = (hemiWeight * hemi + keyWeight * ndl * mix(shFloor, 1.0, sh) + mix(0.14, 0.12, darkFig) * fill + mix(0.10, 0.13, darkFig) * back) * ao;
    vec3 diffuse = base * lighting;
    vec3 metallic = base * env * (0.62 + 0.38 * sh + fresnel * 0.38) * ao;
    vec3 result = mix(diffuse, metallic, uMetal);
    vec3 specTint = mix(vec3(1.0), base * 1.45 + vec3(0.22), uMetal * 0.78);
    float primarySpecAmp = mix(0.135, 0.30, glaze) * (1.0 - uRough * 0.58) * (0.38 + 0.62 * sh);
    float fillSpecAmp = (0.115 * glaze) * (1.0 - uRough * 0.52) * (0.45 + 0.55 * sh);
    result += specTint * (specMix * primarySpecAmp + fillSpec * fillSpecAmp);
    float coatFresnel = (0.030 + 0.215 * pow(1.0 - ndv, 3.4)) * glaze;
    vec3 coatTint = mix(envTint, base * 0.85 + envTint * 0.62, uMetal);
    result += coatTint * env * coatFresnel * ao * (0.42 + 0.58 * sh);
    result += envTint * (rim * mix(0.045, 0.065, darkFig) * (1.0 - uMetal * 0.65));
    frag = vec4(enc(result) * uEnvAlpha, uEnvAlpha);
  }`,
    oo = `#version 300 es
  layout(location=0) in vec3 aPos;
  uniform mat4 uLight;
  void main() { gl_Position = uLight * vec4(aPos, 1.0); }`,
    so = `#version 300 es
  precision highp float;
  void main() {}`,
    io = `#version 300 es
  layout(location=0) in vec3 aPos;
  layout(location=4) in vec3 iOffset;
  layout(location=5) in vec3 iScale;
  uniform mat4 uLightModel;
  void main() {
    gl_Position = uLightModel * vec4(aPos * iScale + iOffset, 1.0);
  }`,
    ro = performance.now(),
    lo = Do(O),
    Da = e.createTexture();
  (e.bindTexture(e.TEXTURE_2D, Da),
    e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0),
    e.texImage2D(e.TEXTURE_2D, 0, e.R8, e.RED, e.UNSIGNED_BYTE, lo),
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR),
    e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR),
    e.generateMipmap(e.TEXTURE_2D));
  const Ia =
    e.getExtension('EXT_texture_filter_anisotropic') ||
    e.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
  if (Ia) {
    const n = e.getParameter(Ia.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 4;
    e.texParameterf(e.TEXTURE_2D, Ia.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, n));
  }
  const co = Number((performance.now() - ro).toFixed(2)),
    uo = performance.now(),
    Xt = No(0.045),
    Na = Io(),
    Gt = 9,
    fo = Gt + O.length,
    Ot = 17,
    le = new Float32Array(fo * Ot),
    da = e.createBuffer();
  (e.bindBuffer(e.ARRAY_BUFFER, da), e.bufferData(e.ARRAY_BUFFER, le.byteLength, e.DYNAMIC_DRAW));
  const Ba = (n, v = 0) => {
      const i = e.createVertexArray();
      e.bindVertexArray(i);
      const F = e.createBuffer();
      (e.bindBuffer(e.ARRAY_BUFFER, F),
        e.bufferData(e.ARRAY_BUFFER, n, e.STATIC_DRAW),
        e.enableVertexAttribArray(0),
        e.vertexAttribPointer(0, 3, e.FLOAT, !1, 36, 0),
        e.enableVertexAttribArray(1),
        e.vertexAttribPointer(1, 3, e.FLOAT, !1, 36, 12),
        e.enableVertexAttribArray(2),
        e.vertexAttribPointer(2, 2, e.FLOAT, !1, 36, 24),
        e.enableVertexAttribArray(3),
        e.vertexAttribPointer(3, 1, e.FLOAT, !1, 36, 32),
        e.bindBuffer(e.ARRAY_BUFFER, da));
      const b = (T, B, oe) => {
        (e.enableVertexAttribArray(T),
          e.vertexAttribPointer(T, B, e.FLOAT, !1, Ot * 4, v + oe * 4),
          e.vertexAttribDivisor(T, 1));
      };
      return (b(4, 3, 0), b(5, 3, 3), b(6, 3, 6), b(7, 3, 9), b(8, 4, 12), b(9, 1, 16), { vao: i, vbo: F });
    },
    Wt = Ba(Xt.data, 0),
    Tt = Ba(Xt.data, Ot * 4),
    Mt = Ba(Na.data, Gt * Ot * 4),
    mo = Number((performance.now() - uo).toFixed(2));
  let cn = 0,
    ne = null,
    Y = null,
    St = !1,
    dn = !1,
    un = R,
    Ht = null;
  const Ua = { centerX: 0.29, deskTopY: 1.65, centerZ: -0.06, width: 1.42 },
    qe = Ua.width / A,
    fn = (n, v) => {
      const i = ne?.V3_KEYBOARD_DOCK ?? Ua,
        F = Math.cos(v),
        b = Math.sin(v),
        T = i.centerX - g * qe,
        B = (m * b + 0.55) * qe + i.deskTopY + n,
        oe = -m * F * qe + i.centerZ;
      return new Float32Array([qe, 0, 0, 0, 0, qe * F, qe * b, 0, 0, -qe * b, qe * F, 0, T, B, oe, 1]);
    },
    ho = (n) => {
      if (!n.shadowFbo || n.shadowBuilt || !ne) return;
      n.shadowBuilt = !0;
      const v = ne.getV3LightVP(),
        i = 2048,
        F = o.width,
        b = o.height;
      (e.bindFramebuffer(e.FRAMEBUFFER, n.shadowFbo),
        e.viewport(0, 0, i, i),
        e.enable(e.DEPTH_TEST),
        e.depthMask(!0),
        e.disable(e.BLEND),
        e.disable(e.CULL_FACE),
        e.clear(e.DEPTH_BUFFER_BIT),
        e.useProgram(n.shadowProg),
        e.uniformMatrix4fv(e.getUniformLocation(n.shadowProg, 'uLight'), !1, v));
      for (const B of n.drawables)
        B.matName === 'floor' ||
          B.matName === 'grille' ||
          (e.bindVertexArray(B.vao), e.drawElements(e.TRIANGLES, B.count, B.idxType, 0));
      const T = Za(v, fn(0, 0));
      (e.useProgram(n.kbShadowProg),
        e.uniformMatrix4fv(e.getUniformLocation(n.kbShadowProg, 'uLightModel'), !1, T),
        e.bindVertexArray(Tt.vao),
        e.drawArraysInstanced(e.TRIANGLES, 0, Xt.vertexCount, Gt - 1),
        e.bindVertexArray(Mt.vao),
        e.drawArraysInstanced(e.TRIANGLES, 0, Na.vertexCount, O.length),
        e.bindFramebuffer(e.FRAMEBUFFER, null),
        e.viewport(0, 0, F, b));
    },
    mn = () =>
      !s || !L
        ? null
        : Y ||
          (St ||
            h ||
            dn ||
            ((dn = !0),
            L.then(({ mod: n, loaded: v }) => {
              if (((ne = n), h || Re === 'fallback' || e.isContextLost())) return;
              const i = (F) => {
                Ht = window.setTimeout(() => {
                  ((Ht = null), !h && !e.isContextLost() && Re !== 'fallback' && F());
                }, 0);
              };
              i(() => {
                const F = ue(e.VERTEX_SHADER, ao),
                  b = ue(e.FRAGMENT_SHADER, no),
                  T = e.createProgram(),
                  B = ue(e.VERTEX_SHADER, oo),
                  oe = ue(e.FRAGMENT_SHADER, so),
                  ve = e.createProgram(),
                  Le = ue(e.VERTEX_SHADER, io),
                  ke = e.createProgram();
                if (!F || !b || !T || !B || !oe || !ve || !Le || !ke) {
                  St = !0;
                  return;
                }
                const We = (j, Be, we) => (
                    e.attachShader(j, Be),
                    e.attachShader(j, we),
                    e.linkProgram(j),
                    e.detachShader(j, Be),
                    e.detachShader(j, we),
                    !!e.getProgramParameter(j, e.LINK_STATUS)
                  ),
                  vt = We(T, F, b),
                  Ne = We(ve, B, oe),
                  H = We(ke, Le, oe);
                if (
                  (e.deleteShader(F),
                  e.deleteShader(b),
                  e.deleteShader(B),
                  e.deleteShader(oe),
                  e.deleteShader(Le),
                  !vt || !Ne || !H)
                ) {
                  (e.deleteProgram(T), e.deleteProgram(ve), e.deleteProgram(ke), (St = !0));
                  return;
                }
                const ye = [],
                  _e = (j, Be, we, Ze, Ue, Ke, Fe) => {
                    const je = e.createVertexArray();
                    e.bindVertexArray(je);
                    const Q = [],
                      ze = e.createBuffer();
                    (e.bindBuffer(e.ARRAY_BUFFER, ze),
                      e.bufferData(e.ARRAY_BUFFER, Ze, e.STATIC_DRAW),
                      e.enableVertexAttribArray(0),
                      e.vertexAttribPointer(0, 3, e.FLOAT, !1, 0, 0),
                      Q.push(ze));
                    const N = e.createBuffer();
                    if (
                      (e.bindBuffer(e.ARRAY_BUFFER, N),
                      e.bufferData(e.ARRAY_BUFFER, Ue, e.STATIC_DRAW),
                      e.enableVertexAttribArray(1),
                      e.vertexAttribPointer(1, 3, e.FLOAT, !1, 0, 0),
                      Q.push(N),
                      Ke)
                    ) {
                      const me = e.createBuffer();
                      (e.bindBuffer(e.ARRAY_BUFFER, me),
                        e.bufferData(e.ARRAY_BUFFER, Ke, e.STATIC_DRAW),
                        e.enableVertexAttribArray(2),
                        e.vertexAttribPointer(2, 2, e.FLOAT, !1, 0, 0),
                        Q.push(me));
                    } else (e.disableVertexAttribArray(2), e.vertexAttrib2f(2, 0, 0));
                    const X = e.createBuffer();
                    (e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, X),
                      e.bufferData(e.ELEMENT_ARRAY_BUFFER, Fe, e.STATIC_DRAW),
                      Q.push(X),
                      ye.push({
                        part: j,
                        matName: Be,
                        isFigure: we,
                        vao: je,
                        buffers: Q,
                        idxType: Fe instanceof Uint16Array ? e.UNSIGNED_SHORT : e.UNSIGNED_INT,
                        count: Fe.length,
                      }));
                  };
                i(() => {
                  (_e('figure', 'figure', !0, v.figure.positions, v.figure.normals, null, v.figure.indices),
                    _e('desk', 'desk', !1, v.desk.positions, v.desk.normals, null, v.desk.indices),
                    _e('chair', 'chair', !1, v.chair.positions, v.chair.normals, null, v.chair.indices),
                    i(() => {
                      const j = n.buildV3GroupedAccessories();
                      for (const X of j) _e(X.part, X.matName, !1, X.geo.pos, X.geo.nor, X.geo.uv, X.geo.idx);
                      const Be = 2048,
                        we = e.createTexture();
                      (e.bindTexture(e.TEXTURE_2D, we),
                        e.texImage2D(
                          e.TEXTURE_2D,
                          0,
                          e.DEPTH_COMPONENT24,
                          Be,
                          Be,
                          0,
                          e.DEPTH_COMPONENT,
                          e.UNSIGNED_INT,
                          null,
                        ),
                        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST),
                        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST),
                        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
                        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE));
                      const Ze = e.createFramebuffer();
                      if (
                        (e.bindFramebuffer(e.FRAMEBUFFER, Ze),
                        e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, we, 0),
                        e.drawBuffers([e.NONE]),
                        e.readBuffer(e.NONE),
                        e.checkFramebufferStatus(e.FRAMEBUFFER) !== e.FRAMEBUFFER_COMPLETE)
                      ) {
                        (e.bindFramebuffer(e.FRAMEBUFFER, null), (St = !0));
                        return;
                      }
                      e.bindFramebuffer(e.FRAMEBUFFER, null);
                      const Ue = U(),
                        Ke = document.createElement('canvas'),
                        Fe = document.createElement('canvas');
                      (n.buildMonitorScreenCanvas(Ke, Ue, nt, Lt), n.buildV3GrilleCanvas(Fe, Ue === 'dark'));
                      const je = (X) => {
                          const me = e.createTexture();
                          return (
                            e.bindTexture(e.TEXTURE_2D, me),
                            e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, 1),
                            e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, X),
                            e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, 0),
                            e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR),
                            e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR),
                            e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
                            e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
                            e.generateMipmap(e.TEXTURE_2D),
                            me
                          );
                        },
                        Q = je(Ke),
                        ze = je(Fe),
                        N = {
                          prog: T,
                          shadowProg: ve,
                          kbShadowProg: ke,
                          drawables: ye,
                          shadowTex: we,
                          shadowFbo: Ze,
                          scrTex: Q,
                          grilleTex: ze,
                          scrCanvas: Ke,
                          grilleCanvas: Fe,
                          uVP: e.getUniformLocation(T, 'uVP'),
                          uLight: e.getUniformLocation(T, 'uLight'),
                          uColor: e.getUniformLocation(T, 'uColor'),
                          uEye: e.getUniformLocation(T, 'uEye'),
                          uLightDir: e.getUniformLocation(T, 'uLightDir'),
                          uMetal: e.getUniformLocation(T, 'uMetal'),
                          uRough: e.getUniformLocation(T, 'uRough'),
                          uBrush: e.getUniformLocation(T, 'uBrush'),
                          uGlaze: e.getUniformLocation(T, 'uGlaze'),
                          uKind: e.getUniformLocation(T, 'uKind'),
                          uDark: e.getUniformLocation(T, 'uDark'),
                          uEnvAlpha: e.getUniformLocation(T, 'uEnvAlpha'),
                          uShadow: e.getUniformLocation(T, 'uShadow'),
                          uTex: e.getUniformLocation(T, 'uTex'),
                          uArmTap: e.getUniformLocation(T, 'uArmTap'),
                          uIsFigure: e.getUniformLocation(T, 'uIsFigure'),
                          uPartOffset: e.getUniformLocation(T, 'uPartOffset'),
                          lastThemeKey: Ue,
                          lastScreenKey: `${Ue}|${nt}|${Lt}`,
                          shadowBuilt: !1,
                          loadedAtMs: performance.now(),
                        };
                      i(() => {
                        if ((ho(N), N.drawables.length > 0)) {
                          const X = N.drawables[0];
                          (e.colorMask(!1, !1, !1, !1),
                            e.depthMask(!1),
                            e.useProgram(N.prog),
                            e.uniformMatrix4fv(N.uVP, !1, n.getV3LightVP()),
                            e.uniformMatrix4fv(N.uLight, !1, n.getV3LightVP()),
                            e.uniform3f(N.uEye, 0, 5, 5),
                            e.uniform3f(N.uLightDir, 0, 1, 0),
                            e.uniform1f(N.uDark, 0),
                            e.uniform2f(N.uArmTap, 0, 0),
                            e.uniform1f(N.uEnvAlpha, 1),
                            e.uniform3f(N.uPartOffset, 0, 0, 0),
                            e.uniform1f(N.uIsFigure, 0),
                            e.uniform3f(N.uColor, 0.5, 0.5, 0.5),
                            e.uniform1f(N.uMetal, 0),
                            e.uniform1f(N.uRough, 0.5),
                            e.uniform1f(N.uBrush, 0),
                            e.uniform1f(N.uGlaze, 0),
                            e.uniform1f(N.uKind, 0),
                            e.activeTexture(e.TEXTURE0),
                            e.bindTexture(e.TEXTURE_2D, N.shadowTex),
                            e.uniform1i(N.uShadow, 0),
                            e.uniform1i(N.uTex, 1),
                            e.activeTexture(e.TEXTURE1),
                            e.bindTexture(e.TEXTURE_2D, N.scrTex),
                            e.bindVertexArray(X.vao),
                            e.drawElements(e.TRIANGLES, Math.min(3, X.count), X.idxType, 0),
                            e.colorMask(!0, !0, !0, !0),
                            e.depthMask(!0));
                        }
                        ((Y = N), kt && t.onWorkstationReady?.(kt), W());
                      });
                    }));
                });
              });
            }).catch(() => {
              ((St = !0), d && Re === 'initializing' && ((Re = 'fallback'), f('fallback')), W());
            })),
          null),
    $e = (n, v, i, F, b, T, B, oe, ve, Le, ke, We, vt, Ne = 0) => {
      const H = n * Ot;
      ((le[H] = v),
        (le[H + 1] = i),
        (le[H + 2] = F),
        (le[H + 3] = b),
        (le[H + 4] = T),
        (le[H + 5] = B),
        (le[H + 6] = oe[0]),
        (le[H + 7] = oe[1]),
        (le[H + 8] = oe[2]),
        (le[H + 9] = ve[0]),
        (le[H + 10] = ve[1]),
        (le[H + 11] = ve[2]),
        (le[H + 12] = Le),
        (le[H + 13] = ke),
        (le[H + 14] = We),
        (le[H + 15] = vt),
        (le[H + 16] = Ne));
    },
    ua = t.defaultYaw ?? -0.22,
    fa = t.defaultPitch ?? 0.56;
  let ma = ua,
    ha = fa,
    pa = ua,
    ga = fa,
    Yt = !1,
    Rt = 2,
    hn = 1,
    va = 0,
    Ka = 0,
    ya = 0,
    at = 22,
    pn = 0,
    gn = 0,
    wa = !!t.initialStudioMode,
    fe = wa ? 1 : 0,
    dt = wa ? 1 : 0,
    vn = 0,
    za = fe,
    qt = 0,
    nt = 'idle',
    Lt = !1,
    Ea = !1,
    ot = 0,
    st = 0,
    kt = null,
    Va = !1,
    Re = 'initializing',
    _t = !0,
    $t = !1,
    Z = null,
    Ft = null,
    ba = -9999,
    Xa = 0,
    gt = -1,
    Zt = 'full',
    De = 940,
    Ie = !1,
    ut = -1,
    Ga = 1780,
    ft = !1;
  const po = {
      floor: [0, 0.48, 0, 0, 0],
      desk: [0, 0.34, -0.2, -0.34, 0.16],
      tower: [0.1, 0.44, -0.38, 0.14, 0.22],
      monitor: [0.2, 0.54, 0, 0.36, -0.2],
      mouse: [0.42, 0.72, 0.22, 0.12, -0.1],
      chair: [0.54, 0.84, 0.28, 0, 0.38],
      figure: [0.66, 0.98, 0.12, 0.2, 0.24],
    },
    go = new Float32Array(16),
    yn = new Map(),
    wn = (n) => {
      let v = yn.get(n);
      return (!v && ne && ((v = ne.hexToSrgb(n)), yn.set(n, v)), v || [0.5, 0.5, 0.5]);
    },
    xa = new Set(),
    vo = document.getElementById('assistant'),
    yo = () => vo?.getAttribute('data-chat-active') === 'true',
    Ct = () => yo() && window.innerWidth <= 959,
    Oa = () => document.documentElement.classList.contains('is-theme-waving'),
    Oe = () => {
      Ft !== null && (window.clearTimeout(Ft), (Ft = null));
    },
    be = () => {
      (Oe(),
        !(w() || Yt) &&
          (Ft = window.setTimeout(() => {
            ((Ft = null), !document.hidden && _t && !Ct() && !Oa() && !w() && !Ie && !Yt ? Wa() : be());
          }, 15e3)));
    },
    Wa = () => {
      w() || ((ba = performance.now()), (Xa += 1), be(), W());
    },
    wo = (n, v) => {
      ((Yt = !0), (pa = n), (ga = Math.max(0.16, Math.min(1.22, v))), Oe(), W());
    },
    Eo = () => {
      ((Yt = !1), (pa = ua), (ga = fa), W(), be());
    },
    bo = (n, v = 0) => {
      const i = n ? 1 : 0;
      ((wa = n),
        v <= 0 || w()
          ? ((dt = i), (fe = i), (qt = 0))
          : (dt !== i || fe !== i) && ((za = fe), (dt = i), (vn = performance.now()), (qt = v)),
        W());
    },
    xo = (n, v) => {
      (nt !== n || Lt !== v) && ((nt = n), (Lt = v), (Ea = !0), W());
    },
    En = (n) => {
      w() || (n === 'left' ? (ot = 1) : (st = 1), W());
    },
    bn = (n, v = 130, i = !1) => {
      const F = O.find((oe) => oe.id === n) || O[Math.floor(Math.random() * O.length)];
      if (!F) return;
      F.targetPress = 1;
      const b = n === 'Enter' || n === 'NumpadEnter',
        T = F.x >= g ? 'right' : 'left';
      (En(T), t.onTypingPulse?.(T, b), i && I.playKey(b));
      const B = window.setTimeout(() => {
        (xa.delete(B), (F.targetPress = 0), W());
      }, v);
      (xa.add(B), be(), W());
    },
    Ao = (n = 'full') => {
      if (w()) {
        ((Ie = !1), (gt = -1), W());
        return;
      }
      ((Zt = n), (De = n === 'refresh' ? 1780 : 940), (gt = performance.now()), (Ie = !0), Oe(), W());
    },
    To = (n = 1520) => {
      if (!s || w()) {
        ((ft = !1), (ut = -1), W());
        return;
      }
      ((Ga = Math.max(400, n)), (ut = performance.now()), (ft = !0), W());
    },
    Mo = (n = 1780) => {
      if (!s || w()) {
        Ha(!1);
        return;
      }
      const v = Math.max(900, n),
        i = performance.now();
      ((Zt = 'refresh'), (De = v), (gt = i), (Ie = !0), (Ga = v), (ut = i), (ft = !0), Oe(), W());
    },
    So = () => {
      h ||
        e.isContextLost() ||
        ((d = !1),
        Y || ((ft = !1), (ut = -1)),
        Re !== 'ready' && !e.isContextLost() && ((Re = 'ready'), f('ready')),
        Qt(),
        W());
    },
    Ha = (n = !1) => {
      ((Ie = !1), (gt = -1), (ft = !1), (ut = -1), (Yt = !1), (pa = ua), (ga = fa), (ot = 0), (st = 0));
      for (const v of O) ((v.targetPress = 0), (v.press = 0));
      (n && !w() ? Wa() : W(), be());
    },
    xn = (n) => {
      (n.preventDefault(),
        Z !== null && (cancelAnimationFrame(Z), (Z = null)),
        Oe(),
        (Re = 'fallback'),
        f('fallback'));
    },
    An = () => {
      ((Re = 'fallback'), f('fallback'));
    };
  (o.addEventListener('webglcontextlost', xn), o.addEventListener('webglcontextrestored', An));
  const Tn = document.getElementById(t.typingInputId || 'prompt-input'),
    Mn = (n) => {
      Ct() || w() || (!n.ctrlKey && !n.metaKey && !n.altKey && bn(n.code, 125, !1));
    };
  Tn?.addEventListener('keydown', Mn);
  const Ro = (n, v, i, F, b) => {
    const T = Math.tan(F),
      B = T * Math.max(0.45, i),
      oe = b ? (i < 1 ? 0.88 : 0.87) : i < 1 ? 0.93 : 0.92,
      ve = 0.1,
      Le = Math.cos(ve),
      ke = Math.sin(ve),
      We = Math.cos(v),
      vt = Math.sin(v),
      Ne = Math.cos(n),
      ye = [-Math.sin(n) * We, -vt, -Ne * We];
    let _e = -ye[2],
      j = ye[0];
    const Be = Math.hypot(_e, j) || 1;
    ((_e /= Be), (j /= Be));
    const we = -j * ye[1],
      Ze = j * ye[0] - _e * ye[2],
      Ue = _e * ye[1],
      Ke = A * 0.5 + 0.08,
      Fe = 0.6,
      je = _ * 0.5 + 0.1,
      Q = -Ke + (b ? b.minX : 0),
      ze = Ke + (b ? b.maxX : 0),
      N = -Fe + (b ? b.minY : 0),
      X = Fe + (b ? b.maxY : 0),
      me = -je + (b ? b.minZ : 0),
      mt = je + (b ? b.maxZ : 0),
      se = g,
      Jt = -m * ke,
      ea = m * Le;
    let ht = 8.4;
    for (const Ma of [Q, ze])
      for (const Sa of [N, X])
        for (const yt of [me, mt]) {
          const Qe = g + Ma,
            wt = Sa,
            Dt = m + yt,
            x = Qe,
            r = wt * Le - Dt * ke,
            Ee = wt * ke + Dt * Le,
            ie = x - se,
            J = r - Jt,
            y = Ee - ea,
            G = Math.abs(ie * _e + y * j),
            te = Math.abs(ie * we + J * Ze + y * Ue),
            V = -(ie * ye[0] + J * ye[1] + y * ye[2]),
            ce = V + G / (oe * B),
            xe = V + te / (oe * T);
          (ce > ht && (ht = ce), xe > ht && (ht = xe));
        }
    return ht;
  };
  let jt = ma,
    Pt = ha;
  const Aa = (n) => {
    if (h || e.isContextLost()) return !1;
    if (va > 0 && n - va < 85 && ((Ka += n - va), (ya += 1), ya >= 24)) {
      const x = Ka / ya;
      (x > 21 && Rt > 1.35 ? (Rt = 1.35) : x > 28 && Rt > 1.05 && (Rt = 1.05), (Ka = 0), (ya = 0));
    }
    if (((va = n), !Qt())) return !1;
    s && !Y && mn();
    const i = s && (fe > 0.001 || dt > 0) ? Y : null;
    if (d && !i) return (St && ((Re = 'fallback'), f('fallback')), !1);
    if (Re === 'initializing' && (!d || (i && i.shadowBuilt))) {
      if (((cn = Number((performance.now() - a).toFixed(2))), (Re = 'ready'), f('ready'), kt)) {
        if ((t.onFirstValidFrame?.(kt), h || e.isContextLost())) return !1;
      } else Va = !0;
      be();
    }
    if ($t) {
      const x = w() || Oa() ? 1 : 0.24;
      let r = !1;
      ((r = Ye(E.caseBase, M.caseBase, x) || r),
        (r = Ye(E.caseTop, M.caseTop, x) || r),
        (r = Ye(E.plate, M.plate, x) || r),
        (r = Ye(E.alphaCap, M.alphaCap, x) || r),
        (r = Ye(E.modCap, M.modCap, x) || r),
        (r = Ye(E.accentCap, M.accentCap, x) || r),
        (r = Ye(E.brassAccent, M.brassAccent, x) || r),
        (r = Ye(E.underglow, M.underglow, x) || r),
        (r = Ye(E.legendAlpha, M.legendAlpha, x) || r),
        (r = Ye(E.legendMod, M.legendMod, x) || r),
        (r = Ye(E.legendAccent, M.legendAccent, x) || r),
        ($t = r));
    }
    let F = 0,
      b = 0,
      T = 0,
      B = 0,
      oe;
    if (Ie && gt >= 0) {
      B = n - gt;
      const x = Zt === 'refresh',
        r = x ? Math.max(0, B - De * 0.22) : B,
        Ee = Math.min(1, Math.max(0, r / (x ? De * 0.26 : 480))),
        ie = 1 - Math.pow(1 - Ee, 3),
        J = x ? 0.28 : 1,
        y = o.width / Math.max(1, o.height) < 1.1 ? 0.72 : 1;
      ((F = x ? (1 - ie) * 0.88 * y : (1 - ie) * -2.25 * J * y),
        (b = x ? (1 - ie) * 0.72 * y : (1 - ie) * 2.15 * J * y));
      const G = Math.min(1, Math.max(0, (r - 60) / (x ? De * 0.24 : 440)));
      T = Math.pow(1 - G, 3) * (x ? 0.55 : 1.95 * J) * y;
      const te = Math.min(1, Math.max(0, (r - (x ? 40 : 110)) / (x ? De * 0.26 : 420))),
        V = Math.pow(1 - te, 3),
        ce = J * y * V,
        xe = Math.sin(Math.min(1, r / Math.max(1, x ? De * 0.34 : De)) * Math.PI) * (x ? 0.14 : 0.65) * y;
      ((oe = {
        minX: -2.95 * ce - 0.35,
        maxX: 3.15 * ce + 0.35,
        minY: Math.min(-0.4, F - 0.3),
        maxY: 2.85 * ce + xe + 0.45,
        minZ: -2.95 * ce - 0.35,
        maxZ: Math.max(b, 2.05 * ce) + 0.35,
      }),
        B >= De && ((Ie = !1), Zt === 'refresh' && !w() && ((ba = n), (Xa += 1)), be()));
    }
    const ve = n - ba,
      Le = 1080,
      ke = !w() && ve >= 0 && ve < Le;
    ba > 0 && ve >= Le && Ft === null && be();
    let We = !1;
    if (qt > 0) {
      const x = Math.min(1, Math.max(0, (n - vn) / qt)),
        r = 1 - Math.pow(1 - x, 3);
      ((fe = za + (dt - za) * r), x >= 1 ? ((fe = dt), (qt = 0)) : (We = !0));
    } else fe !== dt && (fe = dt);
    (ot > 0.002 ? ((ot *= 0.8), ot < 0.005 && (ot = 0)) : (ot = 0),
      st > 0.002 ? ((st *= 0.8), st < 0.005 && (st = 0)) : (st = 0));
    const vt = fe > 0.5 && !w() && !document.hidden && _t && (nt === 'retrieving' || nt === 'generating'),
      Ne = o.width / Math.max(1, o.height),
      H = 0.265,
      ye = pa - ma,
      _e = ga - ha;
    ((ma += ye * 0.16), (ha += _e * 0.16), (jt = ma), (Pt = Math.max(0.16, Math.min(1.22, ha))));
    const j = Ro(jt, Pt, Ne, H, oe);
    Ie && B < 60 && Math.abs(at - j) > 0.01
      ? (at = j)
      : Math.abs(at - j) > 0.004
        ? (at += (j - at) * 0.18)
        : (at = j);
    const Be = fe > 0.001 ? Math.min(1, Math.max(0, (fe - 0.12) / 0.68)) : 0;
    ($e(
      0,
      g,
      -0.61 + 0.065 * fe + F * 0.2,
      m + b,
      A + 0.36,
      0.02,
      _ + 0.38,
      E.caseBase,
      E.legendMod,
      -2,
      -2,
      -2,
      0,
      0,
    ),
      $e(1, g, -0.34 + F, m + b, A, 0.42, _, E.caseBase, E.legendMod, -1, -1, 0, -2, 0.01),
      $e(2, g, -0.05 + F + T, m + b, A - 0.14, 0.22, _ - 0.14, E.caseTop, E.legendMod, -1, -1, 0, -2, 0.03),
      $e(3, g, 0.09 + F, m + b, A - 0.76, 0.06, _ - 0.72, E.plate, E.legendMod, -1, -1, 0, -2, 0.12),
      $e(
        4,
        g,
        -0.05 + F + T * 0.5,
        C[1] + 0.16 + b,
        A - 0.86,
        0.13,
        0.1,
        E.brassAccent,
        E.legendMod,
        -1,
        -1,
        0,
        -2,
        0.16,
      ),
      $e(5, p, 0.18 + F + T, l + b, 0.2, 0.14, 0.88, E.brassAccent, E.legendMod, -1, -1, 0, -2, 0.18),
      $e(6, D, 0.13 + F, m - 0.55 + b, 0.08, 0.045, 0.42, E.accentCap, E.legendAccent, -1, -1, 0, 0, 0.42),
      $e(7, D, 0.13 + F, m + 0.05 + b, 0.08, 0.045, 0.42, E.brassAccent, E.legendAccent, -1, -1, 0, 0, 0.35),
      $e(8, D, 0.13 + F, m + 0.65 + b, 0.08, 0.045, 0.42, E.plate, E.legendAccent, -1, -1, 0, 0, 0.22));
    let we =
      $t ||
      Ie ||
      ke ||
      We ||
      ot > 0.002 ||
      st > 0.002 ||
      vt ||
      Math.abs(ye) > 0.0012 ||
      Math.abs(_e) > 0.0012 ||
      Math.abs(at - j) > 0.008;
    const Ze = 1 / _a,
      Ue = 1 / Yn,
      Ke = Ze * (6 / 192),
      Fe = Ue * (6 / 192);
    for (let x = 0; x < O.length; x++) {
      const r = O[x];
      let Ee = 0;
      if (ke) {
        const He = de[0] - 0.6 + (ve / Le) * (A + 1.2),
          Et = Math.abs(r.x - He - r.z * 0.18);
        (Et < 2.2 && (Ee = Math.cos((Et / 2.2) * (Math.PI * 0.5)) * 0.78), (we = !0));
      }
      const ie = Math.max(r.targetPress, Ee);
      ((r.press += (ie - r.press) * 0.36), Math.abs(r.press - ie) > 0.008 && (we = !0));
      let J = 0,
        y = 0,
        G = 0;
      if (Ie && gt >= 0) {
        const He = Zt === 'refresh',
          Et = He ? Math.max(0, B - De * 0.22) : B,
          Ya = He ? 24 : 110,
          aa = He ? De * 0.12 : 320,
          qa = He ? De * 0.22 : 420,
          Nt = r.kind === 'accent' ? (He ? 30 : 140) : 0,
          rt = (r.group === 'fn' ? 35 : r.group === 'nav' ? 60 : 0) + Nt,
          Ra = r.staggerOrder * aa + Ya + rt,
          La = Math.min(1, Math.max(0, (Et - Ra) / Math.max(1, qa))),
          re = Math.pow(1 - La, 3),
          na = Math.sin(La * Math.PI) * (He ? 0.14 : 0.85),
          Ce = (He ? 0.22 : 1) * (Ne < 1.1 ? 0.72 : 1);
        r.kind === 'accent'
          ? ((y = (re * 2.75 + na * 0.75) * Ce), (G = re * -0.95 * Ce))
          : r.group === 'fn'
            ? ((y = (re * 2.45 + na * 0.6) * Ce), (G = re * -2.75 * Ce))
            : r.group === 'nav'
              ? ((J = re * 2.95 * Ce), (y = (re * 2.1 + na * 0.65) * Ce), (G = re * -1.45 * Ce))
              : r.x < g - 0.8
                ? ((J = re * -2.75 * Ce), (y = (re * 1.95 + na * 0.75) * Ce), (G = re * -1.15 * Ce))
                : ((J = re * 2.65 * Ce), (y = (re * 1.9 + na * 0.75) * Ce), (G = re * 1.75 * Ce));
      }
      const te = r.kind === 'accent' ? E.accentCap : r.kind === 'mod' ? E.modCap : E.alphaCap,
        V = r.kind === 'accent' ? E.legendAccent : r.kind === 'mod' ? E.legendMod : E.legendAlpha,
        ce = r.row === 0 ? 0.42 : r.row === 1 ? 0.38 : r.row === 2 ? 0.35 : r.row === 3 ? 0.36 : 0.39,
        xe = 0.25 + ce * 0.5 - r.press * 0.148 + y,
        Ve = r.atlasCol * Ze + Ke,
        It = r.atlasRow * Ue + Fe,
        it = Ze - Ke * 2,
        ta = Ue - Fe * 2;
      $e(Gt + x, r.x + J, xe, r.z + G, r.w, ce, r.d, te, V, Ve, It, it, ta, r.press * 0.72);
    }
    (e.bindBuffer(e.ARRAY_BUFFER, da),
      e.bufferSubData(e.ARRAY_BUFFER, 0, le),
      e.viewport(0, 0, o.width, o.height),
      e.clearColor(0, 0, 0, 0),
      e.clear(e.COLOR_BUFFER_BIT | e.DEPTH_BUFFER_BIT),
      e.enable(e.DEPTH_TEST),
      e.enable(e.CULL_FACE));
    const je = 0.1 * (1 - fe),
      Q = fn(0, je),
      ze = at * qe,
      N = ne?.V3_KEYBOARD_DOCK ?? Ua,
      X = [N.centerX, N.deskTopY + 0.55 * qe, N.centerZ],
      me = [Math.sin(jt) * Math.cos(Pt), Math.sin(Pt), Math.cos(jt) * Math.cos(Pt)];
    let mt, se;
    if (!s || !ne || fe <= 5e-4)
      ((mt = [X[0] + me[0] * ze, X[1] + me[1] * ze, X[2] + me[2] * ze]),
        (se = Za(Un(H * 2, Ne, 0.05, 50), Kn(mt, X))));
    else {
      const x = ne.getV3CameraEye(),
        r = ne.V3_SOURCE_CAMERA.target,
        Ee = ne.buildV3OrthoVP(Ne),
        ie = Math.max(0.45, Ne),
        J = ne.V3_SOURCE_CAMERA.halfHeight * Math.max(1, 1.28 / ie);
      if (fe >= 0.9995) ((mt = x), (se = Ee));
      else {
        const y = fe,
          G = x[0] - r[0],
          te = x[1] - r[1],
          V = x[2] - r[2],
          ce = Math.hypot(G, te, V) || 1,
          xe = [G / ce, te / ce, V / ce];
        let Ve = me[0] + (xe[0] - me[0]) * y,
          It = me[1] + (xe[1] - me[1]) * y,
          it = me[2] + (xe[2] - me[2]) * y;
        const ta = Math.hypot(Ve, It, it) || 1;
        ((Ve /= ta), (It /= ta), (it /= ta));
        const He = Math.min(1, y / 0.85),
          Et = H * 2 + (0.14 - H * 2) * He,
          Ya = J / Math.tan(Et * 0.5),
          aa = ze + (Ya - ze) * y,
          qa = Math.sin(y * Math.PI) * 0.2,
          Nt = [X[0] + (r[0] - X[0]) * y, X[1] + (r[1] - X[1]) * y, X[2] + (r[2] - X[2]) * y],
          rt = [Nt[0] + Ve * aa, Nt[1] + It * aa + qa, Nt[2] + it * aa],
          Ra = Za(Un(Et, Ne, 0.05, 160), Kn(rt, Nt)),
          La = y <= 0.72 ? 0 : Math.pow((y - 0.72) / 0.28, 2) * (3 - 2 * ((y - 0.72) / 0.28));
        se = go;
        for (let re = 0; re < 16; re++) se[re] = Ra[re] + (Ee[re] - Ra[re]) * La;
        mt = [rt[0] + (x[0] - rt[0]) * y, rt[1] + (x[1] - rt[1]) * y, rt[2] + (x[2] - rt[2]) * y];
      }
    }
    let Jt = 0,
      ea = 0;
    const ht = A * 0.5,
      Ma = 0.58,
      Sa = _ * 0.5;
    for (const x of [-ht, ht])
      for (const r of [-Ma, Ma])
        for (const Ee of [-Sa, Sa]) {
          const ie = g + x,
            J = r,
            y = m + Ee,
            G = Q[0] * ie + Q[4] * J + Q[8] * y + Q[12],
            te = Q[1] * ie + Q[5] * J + Q[9] * y + Q[13],
            V = Q[2] * ie + Q[6] * J + Q[10] * y + Q[14],
            ce = se[0] * G + se[4] * te + se[8] * V + se[12],
            xe = se[1] * G + se[5] * te + se[9] * V + se[13],
            Ve = se[3] * G + se[7] * te + se[11] * V + se[15];
          Math.abs(Ve) > 1e-4 &&
            ((Jt = Math.max(Jt, Math.abs(ce / Ve))), (ea = Math.max(ea, Math.abs(xe / Ve))));
        }
    ((pn = Number(Jt.toFixed(4))), (gn = Number(ea.toFixed(4))));
    const yt = U(),
      Qe = yt === 'dark';
    let wt = 1;
    if (ft && ut >= 0) {
      const x = n - ut;
      ((wt = Math.min(1, Math.max(0, x / Math.max(1, Ga)))), wt >= 1 ? ((ft = !1), (ut = -1)) : (we = !0));
    }
    const Dt = Be;
    if (i && ne && Dt > 0.002) {
      const x = `${yt}|${nt}|${Lt}`;
      ((Ea || i.lastScreenKey !== x) &&
        ((Ea = !1),
        (i.lastScreenKey = x),
        ne.buildMonitorScreenCanvas(i.scrCanvas, yt, nt, Lt),
        e.bindTexture(e.TEXTURE_2D, i.scrTex),
        e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, 1),
        e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, i.scrCanvas),
        e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, 0),
        e.generateMipmap(e.TEXTURE_2D)),
        i.lastThemeKey !== yt &&
          ((i.lastThemeKey = yt),
          ne.buildV3GrilleCanvas(i.grilleCanvas, Qe),
          e.bindTexture(e.TEXTURE_2D, i.grilleTex),
          e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, 1),
          e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, i.grilleCanvas),
          e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, 0),
          e.generateMipmap(e.TEXTURE_2D)),
        e.useProgram(i.prog),
        e.disable(e.CULL_FACE),
        e.enable(e.DEPTH_TEST),
        e.uniformMatrix4fv(i.uVP, !1, se),
        e.uniformMatrix4fv(i.uLight, !1, ne.getV3LightVP()),
        e.uniform3fv(i.uEye, mt));
      const r = ne.V3_SOURCE_CAMERA.lightEye,
        Ee = Math.hypot(r[0], r[1], r[2]) || 1;
      (e.uniform3fv(i.uLightDir, [r[0] / Ee, r[1] / Ee, r[2] / Ee]),
        e.uniform1f(i.uDark, Qe ? 1 : 0),
        e.uniform2f(i.uArmTap, ot, st),
        e.activeTexture(e.TEXTURE0),
        e.bindTexture(e.TEXTURE_2D, i.shadowTex),
        e.uniform1i(i.uShadow, 0),
        e.uniform1i(i.uTex, 1));
      const ie = (y) => {
          if (!ft || wt >= 1) return { ox: 0, oy: 0, oz: 0, alpha: 1 };
          const [G, te, V, ce, xe] = po[y],
            Ve = Math.min(1, Math.max(0, (wt - G) / Math.max(0.01, te - G))),
            it = 1 - (1 - Math.pow(1 - Ve, 3));
          return { ox: V * it, oy: ce * it, oz: xe * it, alpha: Math.min(1, Ve * 1.45) };
        },
        J = i.drawables.find((y) => y.matName === 'floor');
      if (J) {
        const y = ne.V3_MATERIALS.floor,
          G = ie('floor'),
          te = Dt * G.alpha;
        te > 0.002 &&
          (e.enable(e.BLEND),
          e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA),
          e.depthMask(!1),
          e.uniform1f(i.uEnvAlpha, te),
          e.uniform3f(i.uPartOffset, 0, 0, 0),
          e.uniform1f(i.uIsFigure, 0),
          e.uniform3fv(i.uColor, wn(Qe ? y.d : y.l)),
          e.uniform1f(i.uMetal, y.metal),
          e.uniform1f(i.uRough, y.rough),
          e.uniform1f(i.uBrush, 0),
          e.uniform1f(i.uGlaze, 0),
          e.uniform1f(i.uKind, y.kind || 3),
          e.bindVertexArray(J.vao),
          e.drawElements(e.TRIANGLES, J.count, J.idxType, 0));
      }
      e.depthMask(!0);
      for (const y of i.drawables) {
        if (y.matName === 'floor') continue;
        const G = ie(y.part),
          te = Dt * G.alpha;
        if (te <= 0.002) continue;
        te >= 0.998 ? e.disable(e.BLEND) : (e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA));
        const V = ne.V3_MATERIALS[y.matName] || ne.V3_MATERIALS.silver;
        (e.uniform1f(i.uEnvAlpha, te),
          e.uniform3f(i.uPartOffset, G.ox, G.oy, G.oz),
          e.uniform1f(i.uIsFigure, y.isFigure ? 1 : 0),
          e.uniform3fv(i.uColor, wn(Qe ? V.d : V.l)),
          e.uniform1f(i.uMetal, Qe && V.metalD !== void 0 ? V.metalD : V.metal),
          e.uniform1f(i.uRough, Qe && V.roughD !== void 0 ? V.roughD : V.rough),
          e.uniform1f(i.uBrush, V.brush || 0),
          e.uniform1f(i.uGlaze, Qe && V.glazeD !== void 0 ? V.glazeD : V.glaze || 0),
          e.uniform1f(i.uKind, V.kind || 0),
          e.activeTexture(e.TEXTURE1),
          e.bindTexture(e.TEXTURE_2D, y.matName === 'grille' ? i.grilleTex : i.scrTex),
          e.bindVertexArray(y.vao),
          e.drawElements(e.TRIANGLES, y.count, y.idxType, 0));
      }
      e.disable(e.BLEND);
    }
    return (
      e.enable(e.CULL_FACE),
      e.useProgram(K),
      e.uniformMatrix4fv(At, !1, se),
      e.uniformMatrix4fv(pt, !1, Q),
      e.uniform3fv(Ca, mt),
      e.uniform3fv(Pa, E.underglow),
      Vt && e.uniform1f(Vt, Qe ? 0 : 1),
      e.activeTexture(e.TEXTURE0),
      e.bindTexture(e.TEXTURE_2D, Da),
      e.uniform1i(ct, 0),
      e.enable(e.BLEND),
      e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA),
      e.depthMask(!1),
      e.bindVertexArray(Wt.vao),
      e.drawArraysInstanced(e.TRIANGLES, 0, Xt.vertexCount, 1),
      e.disable(e.BLEND),
      e.depthMask(!0),
      e.bindVertexArray(Tt.vao),
      e.drawArraysInstanced(e.TRIANGLES, 0, Xt.vertexCount, Gt - 1),
      e.bindVertexArray(Mt.vao),
      e.drawArraysInstanced(e.TRIANGLES, 0, Na.vertexCount, O.length),
      we
    );
  };
  function Qt() {
    const n = c.clientWidth || c.getBoundingClientRect().width,
      v = c.clientHeight || c.getBoundingClientRect().height;
    if (n < 10 || v < 10) return !1;
    const i = n < 360 && window.innerWidth >= 960 ? 1.65 : 1,
      F = s ? Rt : Math.min(Rt, 1.5),
      b = Math.min(Math.max(window.devicePixelRatio || 1, i), F);
    hn = b;
    const T = Math.max(260, Math.round(n * b)),
      B = Math.max(180, Math.round(v * b));
    return ((o.width !== T || o.height !== B) && ((o.width = T), (o.height = B)), !0);
  }
  const Sn = (n) => {
    if (document.hidden || Ct() || !_t) {
      Z = null;
      return;
    }
    Aa(n) ? (Z = requestAnimationFrame(Sn)) : (Z = null);
  };
  function W() {
    !e ||
      h ||
      e.isContextLost() ||
      (Re === 'fallback' && !d) ||
      (Z === null && !document.hidden && !Ct() && _t && (Z = requestAnimationFrame(Sn)));
  }
  const Rn = () => {
    h ||
      e.isContextLost() ||
      ((M = Bn[U()]),
      (Ea = !0),
      Oa() || w() ? (Fo(E, M), ($t = !1), Aa(performance.now())) : (($t = !0), W()),
      be());
  };
  window.addEventListener('studio:theme-change', Rn);
  const Ln = () => {
    h || e.isContextLost() || (w() ? (Oe(), Ha(!1)) : (be(), W()));
  };
  window.addEventListener('studio:motion-change', Ln);
  const kn = () => {
    h ||
      e.isContextLost() ||
      (Ct() ? (Oe(), Z !== null && (cancelAnimationFrame(Z), (Z = null))) : (Qt(), be(), W()));
  };
  window.addEventListener('studio:chat-active-change', kn);
  const _n = () => {
    h ||
      e.isContextLost() ||
      (document.hidden ? (Oe(), Z !== null && (cancelAnimationFrame(Z), (Z = null))) : (be(), W()));
  };
  document.addEventListener('visibilitychange', _n);
  const Fn = new IntersectionObserver(
    (n) => {
      if (h || e.isContextLost()) return;
      const v = n.some((i) => i.isIntersecting);
      ((_t = v), v ? (be(), W()) : (Oe(), Z !== null && (cancelAnimationFrame(Z), (Z = null))));
    },
    { threshold: 0.05 },
  );
  Fn.observe(c);
  const Cn = new ResizeObserver(() => {
    h || e.isContextLost() || (Qt() && W());
  });
  Cn.observe(c);
  const Pn = () => {
      if (!h) {
        ((h = !0),
          un?.abort(),
          (un = null),
          Ht !== null && (window.clearTimeout(Ht), (Ht = null)),
          Oe(),
          Z !== null && (cancelAnimationFrame(Z), (Z = null)));
        for (const n of xa) clearTimeout(n);
        if (
          (xa.clear(),
          o.removeEventListener('webglcontextlost', xn),
          o.removeEventListener('webglcontextrestored', An),
          window.removeEventListener('studio:theme-change', Rn),
          window.removeEventListener('studio:motion-change', Ln),
          window.removeEventListener('studio:chat-active-change', kn),
          document.removeEventListener('visibilitychange', _n),
          Tn?.removeEventListener('keydown', Mn),
          Fn.disconnect(),
          Cn.disconnect(),
          e.isContextLost() ||
            (e.bindFramebuffer(e.FRAMEBUFFER, null), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT)),
          window.__KB_CTRL__ === kt && delete window.__KB_CTRL__,
          e.deleteTexture(Da),
          e.deleteBuffer(da),
          Wt.vbo && e.deleteBuffer(Wt.vbo),
          Wt.vao && e.deleteVertexArray(Wt.vao),
          Tt.vbo && e.deleteBuffer(Tt.vbo),
          Tt.vao && e.deleteVertexArray(Tt.vao),
          Mt.vbo && e.deleteBuffer(Mt.vbo),
          Mt.vao && e.deleteVertexArray(Mt.vao),
          e.deleteProgram(K),
          Y)
        ) {
          for (const n of Y.drawables) {
            for (const v of n.buffers) e.deleteBuffer(v);
            n.vao && e.deleteVertexArray(n.vao);
          }
          (Y.shadowTex && e.deleteTexture(Y.shadowTex),
            Y.shadowFbo && e.deleteFramebuffer(Y.shadowFbo),
            Y.scrTex && e.deleteTexture(Y.scrTex),
            Y.grilleTex && e.deleteTexture(Y.grilleTex),
            e.deleteProgram(Y.prog),
            e.deleteProgram(Y.shadowProg),
            e.deleteProgram(Y.kbShadowProg),
            (Y = null));
        }
        (window.removeEventListener('pagehide', Dn), window.removeEventListener('pageshow', In));
      }
    },
    Dn = (n) => {
      (Oe(), n.persisted ? Z !== null && (cancelAnimationFrame(Z), (Z = null)) : Pn());
    },
    In = (n) => {
      h || e.isContextLost() || (n.persisted && (be(), W()));
    };
  (window.addEventListener('pagehide', Dn), window.addEventListener('pageshow', In));
  const Ta = {
    keyCount: O.length,
    cleanup: Pn,
    pulseKey: bn,
    pulseArmTap: En,
    startAssemblyIntro: Ao,
    startWorkstationAssembly: To,
    startRefreshAssembly: Mo,
    prepareForKeyboardIntro: So,
    isWorkstationReady: () => !!(Y && Y.shadowBuilt),
    finishIntroImmediate: () => Ha(!1),
    setCameraPose: wo,
    resetCameraPose: Eo,
    setStudioMode: bo,
    setMonitorState: xo,
    triggerWave: Wa,
    renderFrameSync: () => {
      Aa(performance.now());
    },
    setSoundEnabled: (n) => I.setEnabled(n),
    getState: () => ({
      readiness: Re,
      workstationReady: !!(Y && Y.shadowBuilt),
      yaw: Number(jt.toFixed(4)),
      pitch: Number(Pt.toFixed(4)),
      radius: Number(at.toFixed(3)),
      studioMode: wa,
      studioBlend: Number(fe.toFixed(3)),
      echoState: nt,
      waveCount: Xa,
      maxCornerNdcX: pn,
      maxCornerNdcY: gn,
      soundEnabled: I.enabled,
      idleActive: !document.hidden && _t && !Ct() && !w() && !Ie,
      isAssembling: Ie,
      dpr: hn,
      timing: { contextMs: P, atlasMs: co, shaderMs: zt, geometryMs: mo, firstFrameMs: cn },
    }),
  };
  return (
    (kt = Ta),
    (window.__KB_CTRL__ = Ta),
    Qt(),
    s && mn(),
    Aa(performance.now()),
    Va && ((Va = !1), t.onFirstValidFrame?.(Ta)),
    W(),
    Ta
  );
}
const ee = document.documentElement;
ee.dataset.introOwner = 'hero';
const ae = document.getElementById('assistant'),
  k = document.getElementById('kb-stage'),
  he = document.getElementById('hero-intro-head'),
  zn = document.getElementById('hero-shell'),
  Je = document.getElementById('intro-controls'),
  Uo = document.getElementById('skip-intro-btn'),
  Ge = document.getElementById('prompt-input'),
  ra = Array.from(document.querySelectorAll('.intro-char')),
  $ = window.matchMedia('(min-width: 960px)'),
  $n = () => window.__STUDIO_AUDIO__ || null;
Ge?.addEventListener('focus', () => ae?.classList.add('is-composer-focused'));
Ge?.addEventListener('blur', () => ae?.classList.remove('is-composer-focused'));
const Qa = (t) => {
  et() && $n()?.unlockFromGesture?.(t);
};
Ge?.addEventListener('pointerdown', Qa, { passive: !0 });
Ge?.addEventListener('touchstart', Qa, { passive: !0 });
let Vn = 0,
  Xn = 0,
  Fa = !1;
const Ut = (t = !1) => {
  if (!et()) return;
  const a = performance.now();
  a - Xn < 45 || ((Xn = a), $n()?.playKey?.(t));
};
Ge?.addEventListener('compositionstart', () => {
  Fa = !0;
});
Ge?.addEventListener('compositionend', () => {
  ((Fa = !1), Ut(!1));
});
Ge?.addEventListener('keydown', (t) => {
  t.isComposing ||
    Fa ||
    t.ctrlKey ||
    t.metaKey ||
    t.altKey ||
    (Qa(t), (t.key === 'Enter' || t.key === 'Backspace' || t.key.length === 1) && Ut(t.key === 'Enter'));
});
Ge?.addEventListener('beforeinput', (t) => {
  if (Fa || t.isComposing) return;
  const a = t.inputType || '';
  if (a === 'insertFromPaste' || a === 'insertFromDrop') {
    Ut(!1);
    return;
  }
  if (a === 'insertLineBreak' || a === 'insertParagraph') {
    Ut(!0);
    return;
  }
  (a === 'deleteContentBackward' || a.startsWith('insert')) && Ut(!1);
});
Ge?.addEventListener('input', () => {
  const t = performance.now();
  (Ut(!1),
    !(!$.matches && ae?.getAttribute('data-chat-active') === 'true') &&
      t - Vn > 95 &&
      ((Vn = t), u?.pulseArmTap(Math.random() > 0.48 ? 'right' : 'left')));
});
const Zn = [
    { keys: ['ShiftLeft', 'KeyH'], step: 0, delayMs: 0 },
    { keys: ['KeyI'], step: 1, delayMs: 42 },
    { keys: ['Comma'], step: 2, delayMs: 84 },
    { keys: ['Space'], step: 3, delayMs: 126 },
    { keys: ['ShiftLeft', 'KeyI'], step: 4, delayMs: 170 },
    { keys: ['Space'], step: 5, delayMs: 212 },
    { keys: ['KeyA'], step: 6, delayMs: 254 },
    { keys: ['KeyM'], step: 7, delayMs: 296 },
    { keys: ['Space'], step: 8, delayMs: 338 },
    { keys: ['ShiftLeft', 'KeyF'], step: 9, delayMs: 386 },
    { keys: ['KeyA'], step: 10, delayMs: 428 },
    { keys: ['KeyA'], step: 11, delayMs: 470 },
    { keys: ['KeyI'], step: 12, delayMs: 512 },
    { keys: ['KeyS'], step: 13, delayMs: 554 },
    { keys: ['ShiftLeft', 'KeyA'], step: 14, delayMs: 740 },
    { keys: ['ShiftLeft', 'KeyI'], step: 15, delayMs: 780 },
    { keys: ['Space'], step: 16, delayMs: 820 },
    { keys: ['ShiftLeft', 'Digit7'], step: 17, delayMs: 862 },
    { keys: ['Space'], step: 18, delayMs: 904 },
    { keys: ['ShiftLeft', 'KeyB'], step: 19, delayMs: 948 },
    { keys: ['KeyA'], step: 20, delayMs: 984 },
    { keys: ['KeyC'], step: 21, delayMs: 1020 },
    { keys: ['KeyK'], step: 22, delayMs: 1056 },
    { keys: ['KeyE'], step: 23, delayMs: 1092 },
    { keys: ['KeyN'], step: 24, delayMs: 1128 },
    { keys: ['KeyD'], step: 25, delayMs: 1164 },
    { keys: ['Space'], step: 26, delayMs: 1200 },
    { keys: ['ShiftLeft', 'KeyE'], step: 27, delayMs: 1244 },
    { keys: ['KeyN'], step: 28, delayMs: 1280 },
    { keys: ['KeyG'], step: 29, delayMs: 1316 },
    { keys: ['KeyI'], step: 30, delayMs: 1352 },
    { keys: ['KeyN'], step: 31, delayMs: 1388 },
    { keys: ['KeyE'], step: 32, delayMs: 1424 },
    { keys: ['KeyE'], step: 33, delayMs: 1460 },
    { keys: ['KeyR'], step: 34, delayMs: 1496 },
  ],
  Ko = 820,
  jn = 630,
  zo = 2400,
  Vo = 3980;
let Ae = [],
  oa = null,
  u = null,
  lt = !1,
  Te = 0,
  q = !1,
  tt = !1,
  la = !1,
  ka = !1,
  Gn = !1,
  sa = null,
  ia = null;
const Bt = () => {
    oa !== null && (window.clearTimeout(oa), (oa = null));
  },
  et = () => window.__STUDIO_SOUND__?.isEnabled?.() ?? !1,
  Xe = () => ee.dataset.motion === 'reduced' || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  Kt = () => {
    if ($.matches) return !1;
    const t = window.innerWidth || document.documentElement.clientWidth || 0,
      a = window.innerHeight || document.documentElement.clientHeight || 0;
    return a < 560 || (t > a && a <= 620);
  },
  ca = () => {
    for (const t of Ae) window.clearTimeout(t);
    Ae = [];
  },
  Ja = () => {
    for (const t of ra) t.classList.add('is-typed');
  },
  Xo = () => {
    try {
      sessionStorage.setItem('fk_intro_seen', '1');
    } catch {}
  },
  en = () => {
    (window.removeEventListener('wheel', tn),
      window.removeEventListener('scroll', an),
      window.removeEventListener('keydown', sn),
      k?.removeEventListener('pointerdown', on),
      Ge?.removeEventListener('focus', nn));
  },
  Go = () => {
    ((Te += 1), u && !$.matches && (u.cleanup(), (u = null), (lt = !1), delete window.__KB_CTRL__));
  },
  pe = (t = !1) => {
    const a = tt || !$.matches;
    if (
      ((q = !1),
      (tt = !1),
      (la = !1),
      ca(),
      en(),
      sa?.cancel(),
      (sa = null),
      ia?.cancel(),
      (ia = null),
      Xo(),
      Ja(),
      k && ((k.style.transition = ''), (k.style.transform = '')),
      he && ((he.style.transition = ''), (he.style.transform = '')),
      Je && (Je.hidden = !0),
      (ee.dataset.introMode = 'settled'),
      ee.classList.add('intro-settled'),
      a)
    ) {
      (Go(), bt());
      return;
    }
    (Bt(), u?.setStudioMode($.matches, 0), u?.finishIntroImmediate(), t && u?.triggerWave());
  };
function tn() {
  q && pe(!1);
}
function an() {
  q && (window.scrollY || 0) > 24 && pe(!1);
}
function nn() {
  q && pe(!1);
}
function on() {
  q && pe(!1);
}
function sn(t) {
  if (!q) return;
  const a = t.target;
  if (!(a && a.closest('[data-sound-toggle]'))) {
    if (a && a.id === 'prompt-input') {
      pe(!1);
      return;
    }
    (t.key === 'Escape' || t.key === ' ' || t.key === 'Enter') && pe(!1);
  }
}
const ja = (t) => {
    if (!k || !he || Xe() || Kt() || ae?.getAttribute('data-chat-active') === 'true') {
      pe(!1);
      return;
    }
    (ca(), (q = !0), (tt = !0));
    for (const c of ra) c.classList.remove('is-typed');
    (ee.classList.remove('intro-settled'),
      (ee.dataset.introMode = 'assembly'),
      Je && (Je.hidden = !1),
      window.addEventListener('wheel', tn, { passive: !0 }),
      window.addEventListener('scroll', an, { passive: !0 }),
      window.addEventListener('keydown', sn),
      k.addEventListener('pointerdown', on, { passive: !0 }),
      Ge?.addEventListener('focus', nn, { once: !0 }),
      t.prepareForKeyboardIntro(),
      t.setSoundEnabled(et()),
      t.setStudioMode(!1, 0),
      t.setCameraPose(0, 0.68),
      t.startAssemblyIntro('full'),
      Ae.push(
        window.setTimeout(() => {
          if (!(!q || !tt)) {
            ((ee.dataset.introMode = 'typing'),
              Ae.push(
                window.setTimeout(
                  () => {
                    !q || !u || (u.setSoundEnabled(et()), u.pulseKey('Enter', 160, !0));
                  },
                  Math.round(jn * 0.82),
                ),
              ));
            for (const c of Zn)
              Ae.push(
                window.setTimeout(
                  () => {
                    if (!q || !u) return;
                    (u.setSoundEnabled(et()),
                      c.keys.forEach((f, s) => {
                        u?.pulseKey(f, 90, s === c.keys.length - 1);
                      }));
                    const o = ra[c.step];
                    o && o.classList.add('is-typed');
                  },
                  Math.round(c.delayMs * 0.82),
                ),
              );
          }
        }, 380),
      ));
    const a = () => {
      if (!(!q || !u || !k)) {
        if (
          (u.setSoundEnabled(et()),
          u.pulseKey('Enter', 180, !0),
          Ja(),
          (ee.dataset.introMode = 'settling'),
          Je && (Je.hidden = !0),
          !Pe || (Pe.complete && Pe.naturalWidth === 0))
        ) {
          xt();
          return;
        }
        (k.setAttribute('data-kb-state', 'morphing'),
          Ae.push(
            window.setTimeout(() => {
              pe(!1);
            }, 440),
          ));
      }
    };
    Ae.push(
      window.setTimeout(() => {
        if (!(!q || !u || !k)) {
          if (Pe && !Pe.complete && typeof Pe.decode == 'function') {
            let c = !1;
            const o = () => {
              c || ((c = !0), a());
            };
            (Pe.decode().then(o, o), Ae.push(window.setTimeout(o, 450)));
            return;
          }
          a();
        }
      }, 1780),
    );
  },
  Qn = () => {
    if (!$.matches) {
      u && ja(u);
      return;
    }
    if (!u || !k || !he || !zn) {
      pe(!1);
      return;
    }
    if (Xe()) {
      pe(!1);
      return;
    }
    (ca(),
      Bt(),
      sa?.cancel(),
      (sa = null),
      ia?.cancel(),
      (ia = null),
      (q = !0),
      (tt = !1),
      (la = !1),
      (ka = !1));
    for (const p of ra) p.classList.remove('is-typed');
    ((k.style.transition = 'none'),
      (k.style.transform = ''),
      (he.style.transition = 'none'),
      (he.style.transform = ''),
      ee.classList.remove('intro-settled'),
      (ee.dataset.introMode = 'settled'));
    const t = zn.getBoundingClientRect(),
      a = k.getBoundingClientRect();
    ee.dataset.introMode = 'assembly';
    const c = he.getBoundingClientRect(),
      o = Math.min(t.width * 0.56, 600),
      f = Math.max(170, window.innerHeight * 0.42),
      s = Math.min(1.08, o / Math.max(1, a.width), f / Math.max(1, a.height)),
      d = Math.max(0.72, Number(s.toFixed(3))),
      R = Math.max(0.68, Number((d * 0.94).toFixed(3))),
      L = a.height * d,
      e = a.height * R,
      h = 72,
      P = Math.max(h + L * 0.5 + 42, Math.min(window.innerHeight * 0.5, t.top + t.height * 0.48)),
      U = t.left + t.width * 0.5 - (a.left + a.width * 0.5),
      w = P - (a.top + a.height * 0.5),
      M = Math.min(window.innerHeight - e * 0.5 - 64, P + Math.max(66, Math.round(c.height * 0.72))),
      E = M - (a.top + a.height * 0.5),
      O = t.left + t.width * 0.5 - (c.left + c.width * 0.5),
      C = Math.max(h + 18, M - e * 0.5 - c.height - 24) - c.top;
    ((k.style.transform = `translate3d(${U.toFixed(1)}px, ${w.toFixed(1)}px, 0) scale(${d})`),
      (he.style.transform = `translate3d(${O.toFixed(1)}px, ${C.toFixed(1)}px, 0)`),
      Je && (Je.hidden = !1),
      window.addEventListener('wheel', tn, { passive: !0 }),
      window.addEventListener('scroll', an, { passive: !0 }),
      window.addEventListener('keydown', sn),
      k.addEventListener('pointerdown', on, { passive: !0 }),
      Ge?.addEventListener('focus', nn, { once: !0 }),
      u.setSoundEnabled(et()),
      u.prepareForKeyboardIntro(),
      u.setStudioMode(!1, 0),
      u.setCameraPose(0, 0.72),
      u.startAssemblyIntro('full'),
      Ae.push(
        window.setTimeout(() => {
          if (!(!q || !k)) {
            ((ee.dataset.introMode = 'typing'),
              (k.style.transition = 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)'),
              (k.style.transform = `translate3d(${U.toFixed(1)}px, ${E.toFixed(1)}px, 0) scale(${R})`),
              Ae.push(
                window.setTimeout(() => {
                  !q || !u || (u.setSoundEnabled(et()), u.pulseKey('Enter', 175, !0));
                }, jn),
              ));
            for (const p of Zn)
              Ae.push(
                window.setTimeout(() => {
                  if (!q || !u) return;
                  (u.setSoundEnabled(et()),
                    p.keys.forEach((g, m) => {
                      u?.pulseKey(g, 102, m === p.keys.length - 1);
                    }));
                  const l = ra[p.step];
                  l && l.classList.add('is-typed');
                }, p.delayMs),
              );
          }
        }, Ko),
      ),
      Ae.push(
        window.setTimeout(() => {
          !q ||
            !u ||
            !k ||
            !he ||
            (u.setSoundEnabled(et()),
            u.pulseKey('Enter', 210, !0),
            Ae.push(
              window.setTimeout(() => {
                if (!q || !k || !he || !u) return;
                const p = he.getBoundingClientRect(),
                  l = k.getBoundingClientRect();
                (u.resetCameraPose(),
                  u.setStudioMode(!0, 780),
                  u.isWorkstationReady() ? u.startWorkstationAssembly(1320) : (la = !0),
                  (ee.dataset.introMode = 'settling'),
                  Je && (Je.hidden = !0),
                  (k.style.transition = 'none'),
                  (k.style.transform = ''),
                  (he.style.transition = 'none'),
                  (he.style.transform = ''));
                const g = he.getBoundingClientRect(),
                  m = k.getBoundingClientRect(),
                  A = l.left + l.width * 0.5 - (m.left + m.width * 0.5),
                  _ = l.top + l.height * 0.5 - (m.top + m.height * 0.5),
                  D = l.width / Math.max(1, m.width),
                  I = ((D + 1) * 0.52).toFixed(3),
                  S = p.left - g.left,
                  z = p.top - g.top;
                (typeof k.animate == 'function' &&
                  (sa = k.animate(
                    [
                      {
                        transform: `translate3d(${A.toFixed(1)}px, ${_.toFixed(1)}px, 0) scale(${D.toFixed(3)})`,
                      },
                      {
                        transform: `translate3d(${(A * 0.42).toFixed(1)}px, ${(_ * 0.42 - 14).toFixed(1)}px, 0) scale(${I})`,
                        offset: 0.44,
                      },
                      { transform: 'translate3d(0px, 0px, 0px) scale(1)' },
                    ],
                    { duration: 780, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
                  )),
                  typeof he.animate == 'function' &&
                    (ia = he.animate(
                      [
                        { transform: `translate3d(${S.toFixed(1)}px, ${z.toFixed(1)}px, 0)` },
                        {
                          transform: `translate3d(${(S * 0.45).toFixed(1)}px, ${(z * 0.45 - 10).toFixed(1)}px, 0)`,
                          offset: 0.42,
                        },
                        { transform: 'translate3d(0px, 0px, 0px)' },
                      ],
                      { duration: 720, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
                    )));
              }, 120),
            ));
        }, zo),
      ),
      Ae.push(
        window.setTimeout(() => {
          pe(!0);
        }, Vo),
      ));
  };
Uo?.addEventListener('click', () => pe(!1));
window.addEventListener('studio:sound-change', (t) => {
  const a = t.detail;
  u?.setSoundEnabled(!!a?.enabled);
});
window.addEventListener('studio:motion-change', (t) => {
  (t.detail?.reduced || Xe()) && q && pe(!1);
});
window.addEventListener('studio:chat-active-change', (t) => {
  t.detail?.active && q && pe(!1);
});
document.querySelectorAll('[data-replay-intro]').forEach((t) => {
  t.addEventListener('click', (a) => {
    if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
      if ((a.preventDefault(), Xe())) return;
      try {
        sessionStorage.removeItem('fk_intro_seen');
      } catch {}
      if (
        (window.__STUDIO_LENIS__?.scrollTo?.(0, { immediate: !0 }),
        window.scrollTo({ top: 0, behavior: 'auto' }),
        $.matches)
      )
        u ? Qn() : ((ee.dataset.introMode = 'pending'), ln());
      else {
        if (ae?.getAttribute('data-chat-active') === 'true' || Kt()) return;
        ((ee.dataset.introMode = 'pending'), eo());
      }
    }
  });
});
const Jn = () => {
  const t = ae?.getAttribute('data-stream-state') || 'idle',
    a = ae?.getAttribute('data-chat-active') === 'true';
  u?.setMonitorState(t, a);
};
ae &&
  new MutationObserver(Jn).observe(ae, {
    attributes: !0,
    attributeFilter: ['data-chat-active', 'data-stream-state'],
  });
const Pe = document.querySelector('#kb-fallback img'),
  bt = (t = !1) => {
    if (!ae || !k) return;
    if (!t && u && $.matches && k.getAttribute('data-kb-state') !== 'fallback') {
      ae.classList.remove('is-workstation-unavailable');
      return;
    }
    const a = !Pe || (Pe.complete && Pe.naturalWidth === 0);
    (ae.classList.toggle('is-workstation-unavailable', a),
      k.setAttribute('data-kb-state', a ? 'hidden' : 'fallback'),
      k.setAttribute('data-render-mode', 'image'));
  };
Pe?.addEventListener('error', () => {
  (u && $.matches && k?.getAttribute('data-kb-state') !== 'fallback') ||
    (ae?.classList.add('is-workstation-unavailable'),
    k?.setAttribute('data-kb-state', 'hidden'),
    k?.setAttribute('data-render-mode', 'image'));
});
Pe?.addEventListener('load', () => {
  Pe.naturalWidth > 0 &&
    (ae?.classList.remove('is-workstation-unavailable'),
    ((!$.matches && !tt) || k?.getAttribute('data-kb-state') === 'hidden') &&
      (k?.setAttribute('data-kb-state', 'fallback'), k?.setAttribute('data-render-mode', 'image')));
});
const xt = () => {
    ((Te += 1),
      (q = !1),
      (tt = !1),
      ca(),
      en(),
      u && (u.cleanup(), (u = null), delete window.__KB_CTRL__),
      k?.setAttribute('aria-label', 'Echo 3D studio workstation with compact 75% CNC mechanical keyboard.'),
      bt(),
      pe(!1));
  },
  rn = () => {
    $.matches ||
      ((ee.dataset.introMode === 'settled' ||
        Xe() ||
        Kt() ||
        ae?.getAttribute('data-chat-active') === 'true') &&
        (u || q || tt ? xt() : bt()));
  },
  eo = () => {
    if ($.matches) return;
    if (!(
      ee.dataset.introMode === 'pending' &&
      !Xe() &&
      !Kt() &&
      ae?.getAttribute('data-chat-active') !== 'true'
    )) {
      xt();
      return;
    }
    if (u) {
      ja(u);
      return;
    }
    const a = ++Te;
    (ae?.classList.remove('is-workstation-unavailable'),
      k?.setAttribute(
        'aria-label',
        'Animated compact 75% CNC mechanical keyboard introduction settling into the Echo 3D studio workstation.',
      ));
    const c = qn({
      stageId: 'kb-stage',
      canvasId: 'kb-canvas',
      typingInputId: 'prompt-input',
      defaultYaw: -0.22,
      defaultPitch: 0.6,
      initialStudioMode: !1,
      enableWorkstation: !1,
      onFirstValidFrame: (o) => {
        if (
          a !== Te ||
          $.matches ||
          ee.dataset.introMode === 'settled' ||
          Xe() ||
          Kt() ||
          ae?.getAttribute('data-chat-active') === 'true'
        ) {
          ((Te += 1), o.cleanup(), u === o && ((u = null), (lt = !1)), $.matches || bt());
          return;
        }
        ((u = o), (lt = !1), ja(o));
      },
      onFallback: () => {
        a === Te && !$.matches && xt();
      },
    });
    if (c && a !== Te) {
      c.cleanup();
      return;
    }
    ((u = c), (lt = !1), u || xt());
  },
  ln = () => {
    if (!$.matches || u) return;
    const t = ++Te;
    (ae?.classList.remove('is-workstation-unavailable'),
      k?.setAttribute(
        'aria-label',
        'Interactive 3D Echo studio workstation with compact 75% CNC mechanical keyboard.',
      ));
    const a = ee.dataset.introMode === 'pending';
    (Bt(),
      (ka = !1),
      a ||
        (oa = window.setTimeout(() => {
          ((oa = null),
            ee.dataset.introMode === 'settled' && u && !u.isWorkstationReady() && ((ka = !0), bt(!0)));
        }, 900)));
    const c = qn({
      stageId: 'kb-stage',
      canvasId: 'kb-canvas',
      typingInputId: 'prompt-input',
      defaultYaw: -0.22,
      defaultPitch: 0.56,
      initialStudioMode: !a,
      enableWorkstation: !0,
      onWorkstationReady: (o) => {
        t === Te && u === o && la && !Xe() && ((la = !1), o.startWorkstationAssembly(1280));
      },
      onFirstValidFrame: (o) => {
        if (t !== Te || !$.matches) {
          ((Te += 1), o.cleanup(), u === o && ((u = null), (lt = !1)));
          return;
        }
        if (((u = o), (lt = !0), Bt(), Jn(), ee.dataset.introMode === 'pending' && $.matches)) Qn();
        else {
          const s =
              (performance.getEntriesByType ? performance.getEntriesByType('navigation') : [])[0]?.type ||
              'navigate',
            d =
              !ka &&
              !Gn &&
              !Xe() &&
              !document.hidden &&
              s !== 'back_forward' &&
              ae?.getAttribute('data-chat-active') !== 'true' &&
              !window.location.hash;
          (o.setStudioMode(!0, 0),
            Ja(),
            d
              ? ((Gn = !0), o.startRefreshAssembly(1780))
              : !Xe() &&
                !document.hidden &&
                window.setTimeout(() => {
                  !document.hidden && u === o && o.triggerWave();
                }, 260));
        }
      },
      onFallback: () => {
        t === Te && (Bt(), pe(!1), bt());
      },
    });
    if (c && t !== Te) {
      c.cleanup();
      return;
    }
    ((u = c), (lt = !!c), u || (Bt(), pe(!1), bt()));
  };
let On = !1;
const to = () => {
    On ||
      !$.matches ||
      Xe() ||
      ((On = !0),
      Hn(() => import('./workstation3d.C5kzcr2T.js'), [])
        .then((t) => t.preloadV3WorkstationMeshes())
        .catch(() => {}));
  },
  Wn = (t) => {
    window.setTimeout(t, 0);
  };
$.addEventListener('change', (t) => {
  ((Te += 1),
    t.matches
      ? ((tt || (u && !lt)) && ((q = !1), (tt = !1), ca(), en(), u?.cleanup(), (u = null), (lt = !1)),
        to(),
        u ? q || u.setStudioMode(!0, 0) : ln())
      : xt());
});
window.addEventListener(
  'resize',
  () => {
    $.matches || rn();
  },
  { passive: !0 },
);
window.addEventListener(
  'orientationchange',
  () => {
    $.matches || rn();
  },
  { passive: !0 },
);
document.addEventListener('visibilitychange', () => {
  !document.hidden && !$.matches && rn();
});
$.matches
  ? (to(), Wn(ln))
  : ee.dataset.introMode === 'pending' && !Xe() && !Kt() && ae?.getAttribute('data-chat-active') !== 'true'
    ? Wn(eo)
    : xt();
