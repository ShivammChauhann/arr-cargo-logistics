import { ShieldCheck } from 'lucide-react';

const CLIENTS = [
  'Image Marketing',
  'Herbalife',
  'Goyal Sons',
  'Nayyar Sons',
  'Ace Clothing',
  'Kanha International',
  'Sony',
  'Vestige',
  'Voltas – A TATA Enterprise',
  'Red Tape',
  'Lloyd',
  'Sparky',
  'Reliance',
  'Havells',
  'Luxor',
  'World Health Organization',
  'Parker',
];

const list = [...CLIENTS, ...CLIENTS];

export default function Clients() {
  return (
    <section id="clients" className="overflow-hidden bg-night-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-tag justify-center">Our Clients</span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-night-950 sm:text-5xl">
            Trusted by India's leading brands
          </h2>
          <p className="mt-4 leading-relaxed text-night-600">
            From global enterprises to growing businesses — they trust ARR to keep their
            supply chain moving.
          </p>
        </div>
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-night-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-night-50 to-transparent" />
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {list.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center gap-3 whitespace-nowrap rounded-full border border-night-100 bg-white px-7 py-4 shadow-sm"
            >
              <ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" />
              <span className="font-display text-lg font-semibold uppercase tracking-wide text-night-900">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
