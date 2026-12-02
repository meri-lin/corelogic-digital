import Image from 'next/image';

const PARTNERS: { name: string; logo: string }[] = [
  { name: 'Bashkia Krujë', logo: '/logo/bashkia_kruje-logo.png' },
  // { name: 'Dea Studio', logo: '/logo/dea_studio.png' },
  { name: 'ENT Clinic', logo: '/logo/ent-clinic-logo.png' },
  { name: 'Green Coast', logo: '/logo/green-coast-logo.png' },
  { name: 'NGA Group', logo: '/logo/nga_group-logo.png' },
  { name: 'PronaR Al', logo: '/logo/proanar_al.png' },
  { name: 'Xheko Imperial', logo: '/logo/xheko_imperial-logo.png' },
  { name: 'Eatech', logo: '/logo/eatech-logo.svg' },
  { name: 'Bashkia Elbasan', logo: '/logo/bashkia-elb-logo.png' },
  { name: 'Dinasty Hotel', logo: '/logo/dinasty-hotel-logo.jpeg' },
];

const TITLE = 'Bashkëpunimet tona';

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
          opacity:.9;
          transition:opacity .3s, transform .3s;
        }
        .partner:hover img{
          opacity:1;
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
        className="px-6 text-center text-sm uppercase tracking-[0.3em] text-[#E8EEF9]/70"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {TITLE}
      </h2>

      <ul className="mx-auto mt-12 flex max-w-5xl flex-wrap items-center justify-center gap-x-14 gap-y-10 px-6">
        {PARTNERS.map((p, i) => (
          <li
            key={p.name}
            className="partner flex items-center justify-center rounded-2xl bg-white px-6 py-3"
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
