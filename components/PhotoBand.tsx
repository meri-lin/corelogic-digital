import Image from 'next/image';

export default function PhotoBand({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[320px] items-center justify-center overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      {/* overlay: errëson fotot e ndritshme dhe i përzien me sfondin e faqes */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#05070F] via-[#05070F]/55 to-[#05070F]"
      />
      {children && (
        <p
          className="px-6 text-center text-2xl font-bold sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {children}
        </p>
      )}
    </section>
  );
}
