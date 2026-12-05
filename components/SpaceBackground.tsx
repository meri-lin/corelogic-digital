'use client';
import { useEffect, useRef } from 'react';

/* Sfondi i përbashkët i gjithë faqes: yjet (warp) dhe dritat që notojnë.
   Yjet largohen nga pointeri i mausit dhe shkëlqejnë pak kur kalon pranë tyre. */

const RADIUS = 170; // sa larg ndikon mausi (px)
const STRENGTH = 90; // sa fort i shtyn yjet (px)

export default function SpaceBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!,
      ctx = c.getContext('2d')!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = matchMedia('(pointer: fine)').matches; // vetëm pajisje me maus
    const dpr = Math.min(devicePixelRatio, 2);
    const count = innerWidth < 768 ? 180 : 380; // më pak yje në telefon
    let w = 0,
      h = 0,
      id = 0,
      speed = 0.045,
      mx = 0,
      my = 0,
      tx = 0,
      ty = 0;
    // pozicioni i pointerit (px, py), versioni i zbutur (sx, sy) dhe fuqia e efektit (inf)
    let px = 0,
      py = 0,
      sx = 0,
      sy = 0,
      inf = 0,
      near = false,
      seen = false;
    const out = { x: 0, y: 0, t: 0 };

    const reset = (s: { x: number; y: number; z: number }) => {
      s.x = Math.random() * 2 - 1;
      s.y = Math.random() * 2 - 1;
      s.z = 1;
    };
    const stars = Array.from({ length: count }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 0.95 + 0.05,
      p: Math.random(),
    }));
    // Shtyn një pikë larg pointerit; out.t = sa afër ishte (0 deri 1)
    const push = (x: number, y: number) => {
      out.x = x;
      out.y = y;
      out.t = 0;
      if (inf < 0.01) return;
      const dx = x - sx,
        dy = y - sy,
        d = Math.hypot(dx, dy);
      if (d >= RADIUS || d < 0.001) return;
      const t = 1 - d / RADIUS;
      const f = t * t * STRENGTH * inf;
      out.x = x + (dx / d) * f;
      out.y = y + (dy / d) * f;
      out.t = t * inf;
    };

    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth - 0.5) * 60;
      ty = (e.clientY / innerHeight - 0.5) * 40;
      px = e.clientX;
      py = e.clientY;
      near = true;
      if (!seen) {
        sx = px;
        sy = py;
        seen = true;
      }
    };
    const leave = () => {
      near = false;
    };
    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', leave);

    const frame = () => {
      const ready = document.documentElement.hasAttribute('data-ready');
      speed += ((ready ? 0.0016 : 0.045) - speed) * (ready ? 0.025 : 1);
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      inf += ((near && fine ? 1 : 0) - inf) * 0.08;
      sx += (px - sx) * 0.2;
      sy += (py - sy) * 0.2;

      // Në hero yjet duken plot, më poshtë zbehen që teksti të lexohet mirë
      const o = Math.max(0.35, 1 - scrollY / (innerHeight * 1.5));
      c.style.opacity = String(o);

      ctx.clearRect(0, 0, w, h);
      const k = 0.5 * Math.max(w, h);
      for (const s of stars) {
        const pz = s.z;
        s.z -= speed;
        if (s.z <= 0.02) {
          reset(s);
          continue;
        }
        const rx1 = (s.x / pz) * k + w / 2 + mx,
          ry1 = (s.y / pz) * k + h / 2 + my;
        const rx2 = (s.x / s.z) * k + w / 2 + mx,
          ry2 = (s.y / s.z) * k + h / 2 + my;
        if (rx2 < 0 || rx2 > w || ry2 < 0 || ry2 > h) {
          reset(s);
          continue;
        }
        push(rx1, ry1);
        const x1 = out.x,
          y1 = out.y;
        push(rx2, ry2);
        const x2 = out.x,
          y2 = out.y,
          near2 = out.t;

        const a = Math.min(1, 1 - s.z + near2 * 0.7);
        ctx.strokeStyle =
          s.p > 0.5 ? `rgba(92,225,230,${a})` : `rgba(139,123,255,${a})`;
        ctx.lineWidth = (1 - s.z) * 2 + 0.3 + near2 * 1.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      id = requestAnimationFrame(frame);
    };
    frame();
    return () => {
      cancelAnimationFrame(id);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <style>{`
        .bg-glow{animation:bgglow 14s ease-in-out infinite alternate}
        @keyframes bgglow{to{transform:translate(60px,40px) scale(1.15)}}
        @media (prefers-reduced-motion:reduce){.bg-glow{animation:none}}
      `}</style>
      <canvas ref={ref} className="h-full w-full" />
      <div
        className="bg-glow absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, rgba(139,123,255,.28), transparent)',
        }}
      />
      <div
        className="bg-glow absolute top-40 right-0 h-96 w-96 rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, rgba(92,225,230,.22), transparent)',
        }}
      />
    </div>
  );
}
