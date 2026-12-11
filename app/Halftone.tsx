"use client";
import { useEffect, useRef } from "react";

// Ocean made of dots. Long swells roll across the canvas on their own;
// moving the cursor drops ripples, and clicking or tapping drops a bigger one.
// With reduced motion enabled, it draws a single still frame.

const STEP = 8;            // dot spacing in px
const RIPPLE_SPEED = 220;  // px per second
const RIPPLE_LIFE = 2.8;   // seconds before a ripple fades out
const RIPPLE_REACH = 90;   // how far from the ring a ripple still affects dots
const MAX_RIPPLES = 8;
const DEEP = [28, 92, 170];   // dot color in the troughs
const FOAM = [150, 226, 252]; // dot color on the crests
const BUCKETS = 10;           // more steps = smoother color gradient

// wave trains: direction (degrees) and distance between crests (px).
// Similar directions + long wavelengths = long flowing crest lines, not blobs.
const wave = (deg: number, len: number) => {
  const a = (deg * Math.PI) / 180, k = (2 * Math.PI) / len;
  return [Math.cos(a) * k, Math.sin(a) * k];
};
const [W1x, W1y] = wave(20, 320);
const [W2x, W2y] = wave(38, 200);
const [W3x, W3y] = wave(-6, 130);

const COLORS = Array.from({ length: BUCKETS }, (_, b) => {
  const k = (b + 0.5) / BUCKETS;
  const c = DEEP.map((d, i) => Math.round(d + (FOAM[i] - d) * k));
  return `rgba(${c[0]},${c[1]},${c[2]},${(0.28 + k * 0.7).toFixed(2)})`;
});

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x: number, y: number) => {
  let t = 0, amp = 0.5, f = 1;
  for (let i = 0; i < 3; i++) { t += amp * noise(x * f, y * f); f *= 2; amp *= 0.5; }
  return t;
};

type Ripple = { x: number; y: number; t0: number; amp: number };

export default function Halftone() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, cols = 0, rows = 0;
    let depth = new Float32Array(0);  // static noise: swell strength varies across the sea
    let warpA = new Float32Array(0);  // two noise fields we cross-fade between over time,
    let warpB = new Float32Array(0);  // so the crest lines slowly bend and drift
    let spark = new Uint8Array(0);
    let level = new Float32Array(0);
    let bucket = new Int8Array(0);
    const ripples: Ripple[] = [];
    let raf = 0, visible = true;
    let lastX = -999, lastY = -999, lastT = 0;

    const now = () => performance.now() / 1000;
    const spawn = (x: number, y: number, amp: number) => {
      ripples.push({ x, y, t0: now(), amp });
      if (ripples.length > MAX_RIPPLES) ripples.shift();
    };

    const build = () => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / STEP); rows = Math.ceil(h / STEP);
      const n = cols * rows;
      depth = new Float32Array(n); warpA = new Float32Array(n); warpB = new Float32Array(n);
      spark = new Uint8Array(n); level = new Float32Array(n); bucket = new Int8Array(n);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * STEP, y = j * STEP, idx = j * cols + i;
          depth[idx] = fbm(x / 360 + 3.1, y / 360 + 7.7);
          warpA[idx] = (fbm(x / 380 + 11.3, y / 380 + 2.1) - 0.5) * 2;   // roughly -1..1
          warpB[idx] = (fbm(x / 380 + 40.7, y / 380 + 19.9) - 0.5) * 2;
          spark[idx] = hash(i, j) > 0.95 ? 1 : 0;
        }
      }
    };

    const render = (t: number) => {
      while (ripples.length && t - ripples[0].t0 > RIPPLE_LIFE) ripples.shift();
      const act = ripples.map((r) => {
        const life = 1 - (t - r.t0) / RIPPLE_LIFE;
        return { x: r.x, y: r.y, r: (t - r.t0) * RIPPLE_SPEED, a: r.amp * life * life };
      });

      const tau = t * 0.12;
      const cA = Math.cos(tau), cB = Math.sin(tau);

      for (let j = 0; j < rows; j++) {
        const y = j * STEP;
        for (let i = 0; i < cols; i++) {
          const x = i * STEP, idx = j * cols + i;

          // slowly evolving phase warp: this is what makes crests meander instead of
          // forming a rigid stripe pattern
          const warp = (warpA[idx] * cA + warpB[idx] * cB) * 4.5;

          // three swells heading roughly the same way, summed to -1..1
          const sw =
            Math.sin(x * W1x + y * W1y - t * 0.8 + warp) * 0.55 +
            Math.sin(x * W2x + y * W2y - t * 0.55 + warp * 1.4 + 1.7) * 0.3 +
            Math.sin(x * W3x + y * W3y - t * 1.1 + warp * 0.7) * 0.15;

          // soft crest: wide gradient from small dots (trough) to big dots (crest)
          const s01 = sw * 0.5 + 0.5;
          const crest = Math.pow(s01, 2.2);
          let lv = 0.1 + crest * (0.5 + depth[idx] * 0.9);

          // ripples: a ring that travels outward and fades
          for (const r of act) {
            const dx = x - r.x, dy = y - r.y;
            const reach = r.r + RIPPLE_REACH;
            if (dx > reach || dx < -reach || dy > reach || dy < -reach) continue;
            const delta = Math.sqrt(dx * dx + dy * dy) - r.r;
            if (delta > RIPPLE_REACH || delta < -RIPPLE_REACH) continue;
            lv += r.a * 0.9 * Math.exp(-(delta * delta) / 1800) * Math.cos(delta * 0.18);
          }

          let v = lv + (spark[idx] ? 0.08 : 0);
          v = v < 0 ? 0 : v > 1 ? 1 : v;
          level[idx] = v;
          bucket[idx] = v < 0.06 ? -1 : Math.min(BUCKETS - 1, Math.floor(v * BUCKETS));
        }
      }

      ctx.clearRect(0, 0, w, h);
      const n = cols * rows;
      for (let b = 0; b < BUCKETS; b++) {
        ctx.fillStyle = COLORS[b];
        ctx.beginPath();
        for (let idx = 0; idx < n; idx++) {
          if (bucket[idx] !== b) continue;
          const s = level[idx] * (STEP - 1.5);
          const off = (STEP - s) / 2; // center the dot in its cell so sizes grow evenly
          ctx.rect((idx % cols) * STEP + off, ((idx / cols) | 0) * STEP + off, s, s);
        }
        ctx.fill();
      }
    };

    const frame = () => {
      raf = 0;
      if (!visible) return;
      render(now());
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && !still) raf = requestAnimationFrame(frame); };

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      return x >= 0 && x <= r.width && y >= 0 && y <= r.height ? { x, y } : null;
    };
    const onMove = (e: PointerEvent) => {
      const p = local(e);
      if (!p) return;
      const t = now();
      if (Math.hypot(p.x - lastX, p.y - lastY) > 30 && t - lastT > 0.06) {
        spawn(p.x, p.y, 0.6);
        lastX = p.x; lastY = p.y; lastT = t;
      }
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      if (p) spawn(p.x, p.y, 1);
    };

    build();
    if (still) {
      render(0);
    } else {
      spawn(w * 0.5, h * 0.48, 0.9);
      setTimeout(() => spawn(w * 0.3, h * 0.6, 0.6), 700);
      start();
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerdown", onDown);
    }
    const ro = new ResizeObserver(() => { build(); if (still) render(0); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}