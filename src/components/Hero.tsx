import Image from 'next/image';

import type { Car } from '@/content/car';

export function Hero({ car }: { car: Car }) {
  return (
    <>
      <div className="fixed inset-0 -z-10 h-[100svh] w-full overflow-hidden bg-black">
        <Image
          src={car.images.background.src}
          alt={car.images.background.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_45%] sm:object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
      </div>

      <section className="relative isolate flex min-h-[100svh] flex-col justify-end px-6 pb-16 pt-28 text-white sm:px-10 sm:pb-20 lg:px-16">
        <div className="mx-auto w-full max-w-5xl">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
            {car.make} · {car.trim}
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl">
            {car.model}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85 sm:text-xl">{car.tagline}</p>
          <p className="mt-1 text-sm text-white/55">{car.ownerNote}</p>
          <p className="mt-5 max-w-2xl font-display text-base font-medium text-white/80 sm:text-lg">
            {car.intro}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4">
            {car.heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-medium sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wide text-white/60">{stat.label}</div>
                {stat.note && <div className="text-xs text-white/40">{stat.note}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
