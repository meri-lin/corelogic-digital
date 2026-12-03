const BG = '/bands/plazh.jpg'; // foto duhet të jetë te public/bands/

const SERVICES = [
  {
    title: 'Video reklama dhe promocione',
    text: 'Nga ideja te videoja e gatshme: spote për marka, klinika, hotele, restorante dhe qytete.',
  },
  {
    title: 'Tur virtual 360°',
    text: 'Hapësira të navigueshme nga çdo telefon: biznese, universitete, qytete dhe hotele.',
  },
  {
    title: 'Video dhe foto 360°',
    text: 'Pamje që ju fusin brenda ambientit, për faqen tuaj, Google Maps dhe rrjetet sociale.',
  },
  {
    title: 'Dron dhe pamje nga ajri',
    text: 'Foto dhe video nga lart për resorte, prona dhe vende turistike.',
  },
  {
    title: 'Foto dhe video profesionale',
    text: 'Fotografi dhe xhirime me aparat për biznese, ambiente dhe produkte.',
  },
  // {
  //   title: 'Montazh video',
  //   text: 'Montazh profesional i videove tuaja, i gatshëm për çdo platformë.',
  // },
  {
    title: 'Marketing për biznese',
    text: 'Përmbajtje dhe ide që e bëjnë biznesin tuaj të dukshëm online.',
  },
  // {
  //   title: 'Logo dhe identitet vizual',
  //   text: 'Logo për biznese të ndryshme, që e dallojnë markën që në shikim të parë.',
  // },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24"
      style={{
        backgroundImage: `linear-gradient(to bottom, #05070F 0%, rgba(5,7,15,0.55) 50%, #05070F 100%), url(${BG})`,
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
          Çfarë bëjmë
        </h2>
        <p className="mt-3 max-w-2xl text-[#E8EEF9]/75">
          Gjithçka që i duhet biznesit tuaj për t’u parë mirë online, në një
          vend.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li
              key={s.title}
              className="rounded-[28px] border border-white/10 bg-[#05070F]/60 p-6 backdrop-blur-md transition hover:border-[#5ce1e6]/60"
            >
              <span
                className="text-sm text-[#5ce1e6]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-[#E8EEF9]/75">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
