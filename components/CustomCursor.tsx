'use client';
import { useEffect, useRef } from 'react';

/* Kursor i personalizuar: pikë e vogël + rreth që e ndjek me vonesë të lehtë.
   - Mbi butona, linqe dhe tab-e: rrethi zmadhohet.
   - Mbi element me data-cursor-label="Shiko": rrethi bëhet i madh dhe shfaq tekstin.
   - Mbi formular, viewer 360° dhe iframe: kursori origjinal mbetet i dukshëm.
   - Në telefon / tablet (pa maus): nuk aktivizohet fare. */

const HOVER = 'a, button, [role="tab"], summary, label';
const NATIVE = 'input, textarea, select, iframe, .psv-container';

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const d = dot.current!,
      r = ring.current!,
      l = label.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      scale = 1,
      target = 1,
      id = 0,
      visible = false,
      hidden = false,
      out = false,
      pressed = false,
      hasLabel = false;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      out = false;
      if (!visible) {
        rx = x;
        ry = y;
        visible = true;
      }
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || !t.closest) return;
      hidden = !!t.closest(NATIVE);
      const lab = t.closest('[data-cursor-label]');
      hasLabel = !!lab;
      l.textContent = lab ? lab.getAttribute('data-cursor-label') : '';
      const hov = !!t.closest(HOVER);
      target = lab ? 3.2 : hov ? 1.8 : 1;
      r.dataset.state = lab ? 'label' : hov ? 'hover' : '';
    };
    const down = () => (pressed = true);
    const up = () => (pressed = false);
    const leave = () => (out = true);

    addEventListener('pointermove', move);
    addEventListener('pointerover', over);
    addEventListener('pointerdown', down);
    addEventListener('pointerup', up);
    root.addEventListener('pointerleave', leave);

    const tick = () => {
      const k = reduce ? 1 : 0.18;
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      scale += (target * (pressed ? 0.8 : 1) - scale) * 0.2;
      const show = visible && !hidden && !out;
      d.style.transform = `translate3d(${x}px,${y}px,0)`;
      r.style.transform = `translate3d(${rx}px,${ry}px,0) scale(${scale})`;
      l.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      d.style.opacity = show && target === 1 ? '1' : '0';
      r.style.opacity = show ? '1' : '0';
      l.style.opacity = show && hasLabel ? '1' : '0';
      id = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(id);
      root.classList.remove('has-cursor');
      removeEventListener('pointermove', move);
      removeEventListener('pointerover', over);
      removeEventListener('pointerdown', down);
      removeEventListener('pointerup', up);
      root.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <>
      <style>{`
        html.has-cursor, html.has-cursor a, html.has-cursor button,
        html.has-cursor [role="tab"], html.has-cursor label, html.has-cursor summary { cursor: none; }
        .cc{position:fixed;top:0;left:0;z-index:9999;pointer-events:none;opacity:0;transition:opacity .2s}
        .cc-dot{width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:9999px;background:#5ce1e6}
        .cc-ring{width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:9999px;border:1.5px solid rgba(92,225,230,.7);transition:opacity .2s,background-color .25s,border-color .25s}
        .cc-ring[data-state="hover"]{background:rgba(92,225,230,.12);border-color:#5ce1e6}
        .cc-ring[data-state="label"]{background:rgba(5,7,15,.55);border-color:#5ce1e6;backdrop-filter:blur(2px)}
        .cc-label{width:80px;margin:-9px 0 0 -40px;text-align:center;font-size:13px;font-weight:600;color:#5ce1e6;letter-spacing:.02em}
        @media (hover:none),(pointer:coarse){.cc{display:none}}
      `}</style>
      <div ref={ring} className="cc cc-ring" aria-hidden />
      <div ref={dot} className="cc cc-dot" aria-hidden />
      <div ref={label} className="cc cc-label" aria-hidden />
    </>
  );
}
