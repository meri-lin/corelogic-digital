import Image from 'next/image';

const PARTNERS: { name: string; logo: string }[] = [
  { name: 'Bashkia Krujë', logo: '/logo/bashkia_kruje.png' },
  { name: 'Dea Studio', logo: '/logo/dea_studio.png' },
  { name: 'Elite Dental', logo: '/logo/elite-dental.png' },
  { name: 'Green Coast', logo: '/logo/Green-coast-logo.png' },
  { name: 'NGA Group', logo: '/logo/nga_group.png' },
  { name: 'PronaR Al', logo: '/logo/proanar_al.png' },
  { name: 'Xheko Imperial', logo: '/logo/xheko_imperial.png' },
];

const TITLE = 'Të besuar nga biznese dhe institucione';

export default function Partners() {
  return (
    <section aria-label={TITLE} className="border-y border-white/5 py-16">
      <style>{`
        .partner{
          animation:
            partner-in .8s cubic-bezier(.2,.7,.2,1) both,
            partner-float 4s ease-in-out infinite alternate;
          animation-delay: var(--d), calc(var(--d) + .8s);
        }
        .partner:hover{animation-play-state:paused}
        .partner img{
          opacity:.55;
          filter:brightness(0) invert(1);
          transition:opacity .3s, filter .3s, transform .3s;
        }
        .partner:hover img{
          opacity:1;
          filter:none;
          transform:scale(1.08);
        }
        @keyframes partner-in{
          from{opacity:0;transform:translateY(24px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes partner-float{
          from{transform:translateY(0)}
          to{transform:translateY(-10px)}
        }
        @media (prefers-reduced-motion:reduce){
          .partner{animation:none}
        }
      `}</style>

      <h2
        className="px-6 text-center text-xl text-[#E8EEF9]/80 sm:text-2xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {TITLE}
      </h2>

      <ul className="mx-auto mt-12 flex max-w-5xl flex-wrap items-center justify-center gap-x-14 gap-y-10 px-6">
        {PARTNERS.map((p, i) => (
          <li
            key={p.name}
            className="partner flex justify-center"
            style={{ ['--d' as string]: `${i * 0.35}s` }}
          >
            <Image
              src={p.logo}
              alt={p.name}
              width={160}
              height={56}
              className="h-12 w-auto"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
