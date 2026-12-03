/* Adapted from Aura Clash UI (MIT). Render on demand with one shared canvas. */
(() => {
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function drawStar4(c, x, y, rLong, rShort, rot = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.beginPath();
  c.moveTo(0, -rLong);
  c.quadraticCurveTo(0, 0, rShort, 0);
  c.quadraticCurveTo(0, 0, 0, rLong);
  c.quadraticCurveTo(0, 0, -rShort, 0);
  c.quadraticCurveTo(0, 0, 0, -rLong);
  c.closePath();
  c.restore();
}

class VfxCanvas {
  constructor(host, { z = 6, bleed = 0 } = {}) {
    this.host = host;
    this.bleed = bleed;
    this.cv = document.createElement('canvas');
    Object.assign(this.cv.style, {
      position: 'absolute',
      left: -bleed + 'px',
      top: -bleed + 'px',
      pointerEvents: 'none',
      zIndex: String(z),
    });
    host.appendChild(this.cv);
    this.ctx = this.cv.getContext('2d');
    this.items = [];
    this.persistent = [];
    this.stepped = false;
    this.dark = false;
    this.dirty = false;
    this.visible = true;

    this.running = false;
  }

  size() {
    const w = this.host.clientWidth + this.bleed * 2;
    const h = this.host.clientHeight + this.bleed * 2;
    const d = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(2, Math.round(w * d));
    const H = Math.max(2, Math.round(h * d));
    if (this.cv.width !== W || this.cv.height !== H) {
      this.cv.width = W;
      this.cv.height = H;
      this.cv.style.width = w + 'px';
      this.cv.style.height = h + 'px';
    }
    this.ctx.setTransform(d, 0, 0, d, this.bleed * d, this.bleed * d);
  }

  add(item) {
    item.t0 = performance.now() + (item.delay || 0);
    this.items.push(item);
    if (!this.running) {
      this.running = true;
      const tick = now => {
        this.frame(now);
        if (this.items.length || this.dirty) requestAnimationFrame(tick);
        else this.running = false;
      };
      requestAnimationFrame(tick);
    }
    return item;
  }

  clear() {
    this.items.length = 0;
    this.dirty = true;
  }

  frame(now) {
    const hasWork = this.items.length > 0 || this.persistent.length > 0;
    if (!hasWork) {
      if (this.dirty) {
        this.size();
        this.ctx.clearRect(-this.bleed, -this.bleed, this.host.clientWidth + this.bleed * 2, this.host.clientHeight + this.bleed * 2);
        this.dirty = false;
      }
      return;
    }
    if (!this.visible && this.items.length === 0) return;

    this.size();
    this.dirty = true;
    const c = this.ctx;
    c.clearRect(-this.bleed, -this.bleed, this.host.clientWidth + this.bleed * 2, this.host.clientHeight + this.bleed * 2);
    const T = this.stepped ? Math.floor(now / 83.33) * 83.33 : now;

    for (const fn of this.persistent) fn(c, T, this.dark);

    this.items = this.items.filter((it) => {
      const k = (T - it.t0) / it.dur;
      if (k >= 1) {
        if (it.onDone && !it._done) {
          it._done = true;
          it.onDone();
        }
        return false;
      }
      if (k >= 0) {
        c.save();
        it.draw(c, clamp(k, 0, 1), T, this.dark);
        c.restore();
      }
      return true;
    });
  }

  slash(x1, y1, x2, y2, {
    dur = 280,
    bend = -28,
    width = 16,
    color = '#e8194a',
    midColor = '#ffbe2e',
    coreColor = '#ffffff',
    inkColor = '#2a0918',
    delay = 0,
  } = {}) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const dx = x2 - x1, dy = y2 - y1;
    const L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    const cx = mx + nx * bend, cy = my + ny * bend;

    const ptAt = (u) => {
      const iu = 1 - u;
      return [
        iu * iu * x1 + 2 * iu * u * cx + u * u * x2,
        iu * iu * y1 + 2 * iu * u * cy + u * u * y2,
      ];
    };
    const normAt = (u) => {
      const tx = 2 * (1 - u) * (cx - x1) + 2 * u * (x2 - cx);
      const ty = 2 * (1 - u) * (cy - y1) + 2 * u * (y2 - cy);
      const tl = Math.hypot(tx, ty) || 1;
      return [-ty / tl, tx / tl];
    };

    const drawRibbon = (c, u0, u1, maxW, fill) => {
      const steps = 18;
      const top = [], bot = [];
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const u = u0 + (u1 - u0) * f;
        const [px, py] = ptAt(u);
        const [nnx, nny] = normAt(u);
        // Taper sharply at both ends, swell dramatically slightly ahead of middle (anime blade sweep!)
        const profile = Math.pow(Math.sin(f * Math.PI), 0.72) * (0.65 + 0.55 * f);
        const hw = maxW * profile * 0.5;
        top.push([px + nnx * hw, py + nny * hw]);
        bot.push([px - nnx * hw, py - nny * hw]);
      }
      c.beginPath();
      c.moveTo(top[0][0], top[0][1]);
      for (let i = 1; i < top.length; i++) c.lineTo(top[i][0], top[i][1]);
      for (let i = bot.length - 1; i >= 0; i--) c.lineTo(bot[i][0], bot[i][1]);
      c.closePath();
      c.fillStyle = fill;
      c.fill();
    };

    return this.add({
      dur,
      delay,
      draw(c, k, _T, dark) {
        // Head rockets ahead quickly, tail chases and whips closed
        const head = clamp(Math.pow(k * 1.45, 0.55), 0, 1);
        const tail = clamp((k - 0.16) / 0.84, 0, 1);
        const fade = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
        if (head - tail < 0.02) return;

        const curW = width * (1 - k * 0.45);
        c.save();
        if (dark) {
          c.globalCompositeOperation = 'lighter';
          c.globalAlpha = fade * 0.35;
          drawRibbon(c, tail, head, curW * 2.1, color);
        } else {
          c.globalAlpha = fade * 0.25;
          drawRibbon(c, tail, head, curW * 1.75, color);
          c.globalAlpha = fade * 0.75;
          drawRibbon(c, tail, head, curW * 1.15, inkColor);
        }
        c.globalAlpha = fade * 0.96;
        drawRibbon(c, tail, head, curW, color);
        c.globalAlpha = fade;
        drawRibbon(c, tail, head, curW * 0.62, midColor);
        drawRibbon(c, tail, head, curW * 0.32, coreColor);
        c.restore();
      },
    });
  }

  sparks(x, y, {
    n = 16,
    speed = 240,
    dur = 520,
    colors = ['#ffbe2e', '#ff2855', '#34d8ff', '#ffffff'],
    dir = 0,
    spread = Math.PI * 2,
    size = 4.5,
    gravity = 190,
    debris = false,
    delay = 0,
  } = {}) {
    const ps = [...Array(n)].map((_, i) => {
      const ang = dir + rnd(-spread / 2, spread / 2);
      const spd = speed * rnd(0.38, 1.15);
      return {
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        col: colors[i % colors.length],
        sz: size * rnd(0.65, 1.35),
        rot: rnd(0, Math.PI * 2),
        rotV: rnd(-10, 10),
        isCube: debris && i % 3 === 0,
      };
    });

    return this.add({
      dur,
      delay,
      draw(c, k, _T, dark) {
        const t = (k * dur) / 1000;
        const dragRate = 3.4;
        const dragDist = (1 - Math.exp(-t * dragRate)) / dragRate;
        const velFactor = Math.exp(-t * dragRate);
        const fade = k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45;

        c.save();
        for (const p of ps) {
          const px = x + p.vx * dragDist;
          const py = y + p.vy * dragDist + 0.5 * gravity * t * t;

          if (p.isCube) {
            // Iconic rotating angular impact debris cube!
            const s = p.sz * 1.45 * (1 - k * 0.55);
            c.save();
            c.translate(px, py);
            c.rotate(p.rot + p.rotV * t);
            c.globalAlpha = fade;
            c.fillStyle = dark ? '#2a3048' : '#262033';
            c.fillRect(-s * 0.5, -s * 0.5, s, s * 0.72);
            c.fillStyle = p.col;
            c.fillRect(-s * 0.5, -s * 0.5, s, s * 0.26);
            c.restore();
            continue;
          }

          // Motion-stretched glowing spark streak
          const vxNow = p.vx * velFactor;
          const vyNow = p.vy * velFactor + gravity * t;
          const tailLen = 0.042;
          const tx = px - vxNow * tailLen;
          const ty = py - vyNow * tailLen;

          c.save();
          if (dark) c.globalCompositeOperation = 'lighter';
          c.lineCap = 'round';
          // Outer streak glow
          c.strokeStyle = p.col;
          c.globalAlpha = fade * (dark ? 0.5 : 0.4);
          c.lineWidth = p.sz * 1.65 * (1 - k * 0.5);
          c.beginPath();
          c.moveTo(tx, ty);
          c.lineTo(px, py);
          c.stroke();

          // Vivid mid streak
          c.globalAlpha = fade * 0.95;
          c.lineWidth = p.sz * 0.85 * (1 - k * 0.5);
          c.stroke();

          // White-hot leading head
          c.strokeStyle = '#ffffff';
          c.globalAlpha = fade;
          c.lineWidth = Math.max(0.8, p.sz * 0.38 * (1 - k * 0.5));
          c.beginPath();
          c.moveTo((tx + px) * 0.5, (ty + py) * 0.5);
          c.lineTo(px, py);
          c.stroke();
          c.restore();
        }
        c.restore();
      },
    });
  }

  ring(x, y, {
    r0 = 12,
    r1 = 96,
    dur = 380,
    color = '#ffbe2e',
    outerColor = '#e8194a',
    width = 8,
    aspect = 1.0,
    tilt = 0,
    delay = 0,
  } = {}) {
    return this.add({
      dur,
      delay,
      draw(c, k, _T, dark) {
        const ease = 1 - Math.pow(1 - k, 3);
        const r = r0 + (r1 - r0) * ease;
        const w = Math.max(0.8, width * (1 - k * 0.88));
        const a = 1 - k * k;

        c.save();
        c.translate(x, y);
        c.rotate(tilt);
        c.scale(1, aspect);
        if (dark) c.globalCompositeOperation = 'lighter';

        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);

        // Soft outer luminous bloom (sleeker on light paper so it stays crisp and translucent)
        const paperThin = dark ? 1.0 : 0.68;
        c.strokeStyle = outerColor;
        c.globalAlpha = a * (dark ? 0.34 : 0.20);
        c.lineWidth = w * 2.4 * paperThin;
        c.stroke();

        // Crisp colored plasma shell
        c.strokeStyle = color;
        c.globalAlpha = a * (dark ? 0.94 : 0.85);
        c.lineWidth = w * 1.05 * paperThin;
        c.stroke();

        // Incandescent white-hot inner edge
        c.strokeStyle = '#ffffff';
        c.globalAlpha = a;
        c.lineWidth = Math.max(0.8, w * 0.36 * paperThin);
        c.stroke();
        c.restore();
      },
    });
  }

  glint(x, y, { r = 24, dur = 240, color = '#ffbe2e', rot = 0.25, delay = 0 } = {}) {
    return this.add({
      dur,
      delay,
      draw(c, k, _T, dark) {
        const pop = k < 0.35 ? k / 0.35 : 1 - (k - 0.35) / 0.65;
        c.save();
        if (dark) c.globalCompositeOperation = 'lighter';
        c.globalAlpha = pop * 0.85;
        c.fillStyle = color;
        drawStar4(c, x, y, r * pop * 1.25, r * 0.22 * pop, rot + k * 0.35);
        c.fill();
        c.globalAlpha = pop;
        c.fillStyle = '#ffffff';
        drawStar4(c, x, y, r * pop * 0.85, r * 0.12 * pop, rot + k * 0.35);
        c.fill();
        c.restore();
      },
    });
  }

}
window.AuraClashVfx = VfxCanvas;
})();
