import Image from 'next/image';

type Partner = {
  name: string;
  logo: string;
  tone?: 'light' | 'dark'; // 'dark' për logot e bardha
};

const PARTNERS: Partner[] = [
  { name: 'Bashkia Krujë', logo: '/logo/bashkia_kruje-logo.png' },
  { name: 'Dea Studio', logo: '/logo/dea_studio.png', tone: 'dark' },
  { name: 'ENT Clinic', logo: '/logo/ent-clinic-logo.png' },
  { name: 'Green Coast', logo: '/logo/green-coast-logo.png' },
  { name: 'NGA Group', logo: '/logo/nga_group-logo.png' },
  { name: 'PronaR Al', logo: '/logo/proanar_al.png' },
  { name: 'Xheko Imperial', logo: '/logo/xheko_imperial-logo.png' },
  { name: 'Eatech', logo: '/logo/eatech-logo.svg' },
  { name: 'Bashkia Elbasan', logo: '/logo/bashkia-elb-logo.png' },
  { name: 'Dinasty Hotel', logo: '/logo/dinasty-hotel-logo.jpeg' },
  { name: 'Growpreneur', logo: '/logo/growpreneur_logo.png' },
  { name: 'Mssc', logo: '/logo/mssc-logo.jpeg' },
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
          transition: transform .3s;
        }
        .partner:hover{animation-play-state:paused; transform:scale(1.05)}
        @keyframes partner-in{
          from{opacity:0;transform:translateY(24px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes partner-float{
          from{transform:translateY(0)}
          to{transform:translateY(-6px)}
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

      <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 px-6 md:grid-cols-5">
        {PARTNERS.map((p, i) => (
          <li
            key={p.name}
            className={`partner flex h-24 items-center justify-center rounded-2xl p-4 ${
              p.tone === 'dark'
                ? 'border border-white/10 bg-[#0d1a3a]'
                : 'bg-white'
            }`}
            style={{ ['--d' as string]: `${i * 0.25}s` }}
          >
            <div className="relative h-full w-full">
              <Image
                src={p.logo}
                alt={p.name}
                fill
                sizes="(max-width: 768px) 45vw, 200px"
                className="object-contain"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
