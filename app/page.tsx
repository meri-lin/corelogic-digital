'use client';
import { useEffect, useState, FormEvent } from 'react';
import Intro from './Intro';
import Hero from './Hero';
import Image from 'next/image';
import Partners from './Partners';
import PanoViewer from '@/components/PanoViewer';
import emailjs from '@emailjs/browser';
import Services from './Services';
import SpaceBackground from '@/components/SpaceBackground';
import CustomCursor from '@/components/CustomCursor';
// import PhotoBand from './PhotoBand';

/* ---------- Të dhënat: ndrysho projektet te data/projects.ts ---------- */
import { projects, type Project } from '@/data/projects';

const PAGE_SIZE = 9; // sa projekte shfaqen çdo herë

const CATS = [
  { id: 'all', label: 'Të gjitha' },
  { id: 'production', label: 'Video' },
  { id: 'video-360', label: 'Video 360°' },
  { id: 'virtual-tour', label: 'Tur virtual' },
] as const;

/* Projekt me link të jashtëm (tourUrl) ose me YouTube */
const embed = (p: Project) =>
  p.tourUrl ??
  `https://www.youtube.com/embed/${p.youtubeId}?autoplay=1&rel=0${
    p.start ? `&start=${p.start}` : ''
  }`;
const watch = (p: Project) =>
  p.tourUrl ??
  `https://www.youtube.com/watch?v=${p.youtubeId}${
    p.start ? `&t=${p.start}s` : ''
  }`;
const thumb = (p: Project) =>
  p.image ?? `https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg`;

function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>(
    'idle'
  );
  const [err, setErr] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;

    // honeypot: nëse është plotësuar, është bot
    if (f.website) {
      setState('ok');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(f.email)) {
      setErr('Shkruani një email të vlefshëm.');
      return;
    }

    setErr('');
    setState('sending');
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: f.name,
          email: f.email,
          type: f.type,
          message: f.message,
        },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! }
      );
      setState('ok');
    } catch (error) {
      console.error('EmailJS error:', error);
      setState('error');
    }
  }

  const field =
    'w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[#E8EEF9] placeholder:text-[#E8EEF9]/40 focus:border-[#5ce1e6] focus:outline-none';
  const opt = { backgroundColor: '#0d1a3a', color: '#E8EEF9' };

  if (state === 'ok')
    return (
      <p className="rounded-2xl border border-[#6ef3b0]/40 p-6 text-[#6ef3b0]">
        Faleminderit, mesazhi arriti. Do t’ju shkruajmë së shpejti.
      </p>
    );

  return (
    <form onSubmit={submit} className="grid gap-4" noValidate>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          required
          placeholder="Emri juaj"
          aria-label="Emri juaj"
          className={field}
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Email-i juaj"
          aria-label="Email-i juaj"
          className={field}
        />
      </div>
      <select
        name="type"
        aria-label="Çfarë ju intereson?"
        className={field}
        style={{ colorScheme: 'dark' }}
        defaultValue={CATS[1].label}
      >
        {CATS.filter((c) => c.id !== 'all').map((c) => (
          <option key={c.id} value={c.label} style={opt}>
            {c.label}
          </option>
        ))}
        <option value="Tjetër" style={opt}>
          Tjetër
        </option>
      </select>
      <textarea
        name="message"
        required
        rows={5}
        placeholder="Çfarë hapësire keni dhe çfarë dëshironi të tregojë turi?"
        aria-label="Mesazhi"
        className={field}
      />
      {err && (
        <p role="alert" className="text-[#ff7aa8]">
          {err}
        </p>
      )}
      {state === 'error' && (
        <p role="alert" className="text-[#ff7aa8]">
          Mesazhi nuk u dërgua. Provoni përsëri ose na shkruani direkt me email.
        </p>
      )}
      <button
        disabled={state === 'sending'}
        className="justify-self-start rounded-full bg-[#5ce1e6] px-8 py-3 font-semibold text-[#05070F] transition hover:bg-white disabled:opacity-60"
      >
        {state === 'sending' ? 'Po dërgohet…' : 'Dërgo'}
      </button>
    </form>
  );
}

export default function Home() {
  const [cat, setCat] = useState<(typeof CATS)[number]['id']>('all');
  const [open, setOpen] = useState<Project | null>(null);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const list = projects.filter((p) => cat === 'all' || p.category === cat);
  const shown = list.slice(0, visible);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, []);

  return (
    <main
      className="isolate bg-[#05070F] text-[#E8EEF9]"
      style={{ fontFamily: 'var(--font-body)' }}
    >
      <SpaceBackground />
      <CustomCursor />
      <Intro />
      <style>{`
      a:focus-visible,button:focus-visible,[tabindex]:focus-visible{outline:2px solid #5ce1e6;outline-offset:3px}`}</style>

      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#05070F]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            aria-label="Corelogic Digital"
            className="rounded-xl bg-white px-3 py-1.5"
          >
            <Image
              src="/logo.png"
              alt="Corelogic Digital"
              width={160}
              height={40}
              priority
              className="h-7 w-auto"
            />
          </a>
          <nav className="hidden gap-8 text-sm text-[#E8EEF9]/70 md:flex">
            <a href="#services" className="hover:text-white">
              Shërbimet
            </a>
            <a href="#projects" className="hover:text-white">
              Projektet
            </a>
            <a href="#process" className="hover:text-white">
              Si punojmë
            </a>
            <a href="#contact" className="hover:text-white">
              Kontakt
            </a>
          </nav>
          <a
            href="#contact"
            className="rounded-full border border-[#5ce1e6]/60 px-5 py-2 text-sm text-[#5ce1e6] hover:bg-[#5ce1e6] hover:text-[#05070F]"
          >
            Na shkruani
          </a>
        </div>
      </header>

      <Hero>
        <PanoViewer />
      </Hero>
      <Services />
      <Partners />

      <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
        <h2
          className="text-3xl font-bold sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Eksploroni projektet tona
        </h2>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {CATS.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => {
                setCat(c.id);
                setVisible(PAGE_SIZE);
              }}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                cat === c.id
                  ? 'border-[#5ce1e6] bg-[#5ce1e6] text-[#05070F]'
                  : 'border-white/15 text-[#E8EEF9]/70 hover:border-white/40'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <button
              key={p.slug}
              onClick={() => setOpen(p)}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] text-left transition hover:border-[#5ce1e6]/60"
            >
              <div className="relative h-48 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumb(p)}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                {p.is360 && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#05070F]/70 px-3 py-1 text-xs text-[#5ce1e6] backdrop-blur">
                    360°
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-[#E8EEF9]/60">
                  {p.description ?? (p.is360 ? 'Tur virtual 360°' : 'Video')}
                </p>
              </div>
            </button>
          ))}
        </div>

        {list.length > visible && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-full border border-[#5ce1e6]/60 px-8 py-3 text-sm text-[#5ce1e6] transition hover:bg-[#5ce1e6] hover:text-[#05070F]"
            >
              Shiko më shumë
            </button>
          </div>
        )}

        {list.length === 0 && (
          <p className="mt-10 text-[#E8EEF9]/60">
            Këtu nuk ka ende punë. Po i përgatisim.
          </p>
        )}
      </section>

      <section
        id="process"
        className="py-24"
        style={{
          backgroundImage: `linear-gradient(to bottom, #05070F 0%, rgba(5,7,15,0.6) 50%, #05070F 100%), url(/bands/restorant.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <h2
            className="text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Tri hapa nga ideja te ekrani
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              [
                'Vijmë te ju',
                'Bisedojmë për hapësirën dhe çfarë dëshironi të shihet, pastaj vijmë në vendin tuaj me kamerë 360°.',
              ],
              [
                'Nga shkrepja te turi',
                'Shkrepje 360° në HDR, bashkim i pamjeve (stitching) dhe implementim në një virtual tour të gatshëm.',
              ],
              [
                'Turi del online',
                'Merrni linkun dhe kodin për faqen tuaj, Google Maps dhe rrjetet sociale.',
              ],
            ].map(([t, d], i) => (
              <li
                key={t}
                className="rounded-[28px] border border-white/10 bg-[#05070F]/60 p-6 backdrop-blur-md"
              >
                <span
                  className="text-[#5ce1e6]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-[#E8EEF9]/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
        <h2
          className="text-3xl font-bold sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Fillojmë me një bisedë
        </h2>
        <p className="mt-3 mb-8 text-[#E8EEF9]/65">
          Na thoni çfarë hapësire keni dhe çfarë dëshironi të shihet. Pak fjalë
          mjaftojnë. Pjesën tjetër e bisedojmë bashkë.
        </p>
        <Contact />
      </section>

      <footer className="border-t border-white/5 px-6 py-8 text-center text-sm text-[#E8EEF9]/50">
        <p>
          <a
            href="tel:+355XXXXXXXXX"
            className="text-[#E8EEF9]/80 transition hover:text-[#5ce1e6]"
          >
            +355672001043
          </a>
        </p>
        <p className="mt-4">© 2026 Corelogic Digital</p>
        <p className="mt-1">Të gjitha të drejtat e rezervuara.</p>
      </footer>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          className="fixed inset-0 z-50 flex flex-col bg-[#05070F]/95 p-4 backdrop-blur"
          onClick={() => setOpen(null)}
        >
          <div
            className="mb-3 flex items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-semibold">{open.title}</h3>
            <div className="flex gap-3">
              <a
                href={watch(open)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-sm hover:border-white"
              >
                {open.tourUrl ? 'Hap në faqe të plotë' : 'Hap në YouTube'}
              </a>
              <button
                onClick={() => setOpen(null)}
                className="rounded-full bg-white px-4 py-2 text-sm text-[#05070F]"
              >
                Mbyll
              </button>
            </div>
          </div>
          <iframe
            src={embed(open)}
            title={open.title}
            allow="autoplay; fullscreen; encrypted-media; gyroscope; accelerometer; picture-in-picture"
            allowFullScreen
            className="w-full flex-1 rounded-2xl border border-white/10 bg-black"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
