'use client';
import { ReactNode, CSSProperties } from 'react';

/* Yjet dhe dritat tani jetojnë te components/SpaceBackground.tsx (sfond i përbashkët). */

const HEADLINE = 'Pamja e parë vendos. Le ta bëjmë të paharrueshme.'.split(' ');

export default function Hero({ children }: { children: ReactNode }) {
  return (
    <section
      className="hero relative overflow-hidden px-6 pt-20 pb-24"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      <style>{`
        .hero::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(520px circle at var(--mx,50%) var(--my,20%),#5ce1e61f,transparent 70%)}
        .w{display:inline-block;transform:translateY(112%)}
        html[data-ready] .w{animation:up .9s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*70ms)}
        @keyframes up{to{transform:none}}
        .rise{opacity:0;transform:translateY(24px)}
        html[data-ready] .rise{animation:rise .9s ease forwards;animation-delay:var(--d)}
        @keyframes rise{to{opacity:1;transform:none}}
        .pop{opacity:0;transform:translateY(40px) scale(.94);filter:blur(12px)}
        html[data-ready] .pop{animation:pop 1.2s cubic-bezier(.2,.8,.2,1) 1.4s forwards}
        @keyframes pop{to{opacity:1;transform:none;filter:blur(0)}}
        @media (prefers-reduced-motion:reduce){.w,.rise,.pop{opacity:1;transform:none;filter:none;animation:none!important}}
      `}</style>

      <div className="relative mx-auto max-w-6xl">
        <h1
          className="max-w-4xl text-4xl leading-[1.15] font-bold sm:text-6xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {HEADLINE.map((word, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden pb-[0.12em] align-bottom"
            >
              <span className="w" style={{ '--i': i } as CSSProperties}>
                {word}
              </span>
              {'\u00A0'}
            </span>
          ))}
        </h1>
        <p
          className="rise mt-6 max-w-xl text-lg text-[#E8EEF9]/70"
          style={{ '--d': '1s' } as CSSProperties}
        >
          Tur virtual 360°, video, foto me dron dhe marketing për hotele,
          klinika, restorante, universitete dhe qytete. Ne e bëjmë biznesin tuaj
          të duket më bukur, më i madh dhe më i besueshëm.
        </p>
        <div
          className="rise mt-8 flex flex-wrap gap-4"
          style={{ '--d': '1.2s' } as CSSProperties}
        >
          <a
            href="#contact"
            className="rounded-full bg-[#5ce1e6] px-8 py-3 font-semibold text-[#05070F] hover:bg-white"
          >
            Na shkruani
          </a>
          <a
            href="#projects"
            className="rounded-full border border-white/20 px-8 py-3 hover:border-white"
          >
            Punët tona
          </a>
        </div>
        <div className="pop mt-14">{children}</div>
      </div>
    </section>
  );
}
