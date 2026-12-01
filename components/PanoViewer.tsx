'use client';
import { useEffect, useRef, useState } from 'react';
import type { Viewer as PSViewer } from '@photo-sphere-viewer/core';
import '@photo-sphere-viewer/core/index.css';

/* ---------- Foto 360: shto ose hiq këtu (1 deri 3 foto) ----------
   Skedarët vendosen te /public/panos/. Foto duhet të jetë equirectangular (raport 2:1).
   yaw = këndi ku hapet pamja fillimisht (në gradë). */
type Pano = { id: string; label: string; src: string; yaw?: number };

const PANOS: Pano[] = [
  {
    id: 'frontera-recepsioni',
    label: 'Recepsioni',
    src: '/panos/frontera-spa-recepsioni.jpg',
    yaw: 20,
  },
  {
    id: 'spa-kati-4-scrub',
    label: 'SPA',
    src: '/panos/spa-kati-4-scrub.jpg',
    yaw: -100,
  },
  // {
  //   id: 'foto-3',
  //   label: 'Emri i ambientit',
  //   src: '/panos/foto-3.jpg',
  // },
];

export default function PanoViewer() {
  const box = useRef<HTMLDivElement>(null);
  const viewer = useRef<PSViewer | null>(null);
  const first = useRef(true);
  const [active, setActive] = useState(0);

  // Krijo viewer-in një herë
  useEffect(() => {
    let destroyed = false;
    (async () => {
      const [{ Viewer }, { AutorotatePlugin }] = await Promise.all([
        import('@photo-sphere-viewer/core'),
        import('@photo-sphere-viewer/autorotate-plugin'),
      ]);
      if (destroyed || !box.current) return;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      viewer.current = new Viewer({
        container: box.current,
        panorama: PANOS[0].src,
        defaultYaw: `${PANOS[0].yaw ?? 0}deg`,
        defaultPitch: 0,
        navbar: ['zoom', 'fullscreen'],
        loadingTxt: 'Po ngarkohet…',
        plugins: reduce
          ? []
          : [
              [
                AutorotatePlugin,
                { autorotateSpeed: '0.6rpm', autostartDelay: 2000 },
              ],
            ],
      });
    })();
    return () => {
      destroyed = true;
      viewer.current?.destroy();
      viewer.current = null;
    };
  }, []);

  // Ndërro foton kur klikohet një buton
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const p = PANOS[active];
    viewer.current?.setPanorama(p.src, {
      position: { yaw: `${p.yaw ?? 0}deg`, pitch: 0 },
      transition: true,
    });
  }, [active]);

  // Ngarko paraprakisht fotot e tjera pasi faqja të jetë ngarkuar
  useEffect(() => {
    const t = setTimeout(() => {
      PANOS.slice(1).forEach((p) => {
        const img = new window.Image();
        img.src = p.src;
      });
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#0a1020]">
      <div
        ref={box}
        className="h-full w-full"
        role="application"
        aria-label={`Pamje 360°: ${PANOS[active].label}. Tërhiqe për të parë përreth.`}
      />

      <div className="pointer-events-none absolute bottom-14 left-4 max-w-[calc(100%-2rem)] rounded-full bg-[#05070F]/70 px-4 py-1.5 text-xs text-[#E8EEF9]/80 backdrop-blur sm:text-sm">
        {PANOS[active].label} · Tërhiqe për të parë përreth
      </div>

      {PANOS.length > 1 && (
        <div
          className="absolute right-4 top-4 flex flex-wrap justify-end gap-2"
          role="tablist"
          aria-label="Ndërro ambientin"
        >
          {PANOS.map((p, i) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-1.5 text-sm backdrop-blur transition ${
                active === i
                  ? 'border-[#5ce1e6] bg-[#5ce1e6] text-[#05070F]'
                  : 'border-white/20 bg-[#05070F]/70 text-[#E8EEF9]/80 hover:border-white/60'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
