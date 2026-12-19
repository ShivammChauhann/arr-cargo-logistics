import { ShieldCheck } from 'lucide-react';

const CLIENTS = [
  'Image Marketing',
  'Goyal Sons',
  'Nayyar Sons',
  'Ace Clothing',
  'Kanha International',
  'Sony',
  'Voltas – A TATA Enterprise',
  'Sparky',
  'Reliance',
  'Havells',
  'World Health Organization',
];

type ClientItem =
  | { type: 'name'; name: string }
  | { type: 'logo'; name: string; src: string };

const logoModules = import.meta.glob('/src/assets/client-logos/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const LOGOS: ClientItem[] = Object.entries(logoModules).map(([path, src]) => ({
  type: 'logo',
  name: path
    .split('/')
    .pop()
    ?.replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ') ?? 'Client logo',
  src,
}));

const list: ClientItem[] = [
  ...CLIENTS.map((name): ClientItem => ({ type: 'name', name })),
  ...LOGOS,
];
const marqueeItems = [...list, ...list];

export default function Clients() {
  return (
    <section id="clients" className="overflow-hidden bg-night-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-tag justify-center">Our Clients</span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-night-950 sm:text-5xl">
            Trusted by India&apos;s leading brands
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
          {marqueeItems.map((client, i) => (
            <div
              key={`${client.type}-${client.name}-${i}`}
              className={`flex items-center justify-center whitespace-nowrap rounded-full border border-night-100 bg-white shadow-sm ${
                client.type === 'logo' ? 'h-20 w-52 px-6 py-3' : 'gap-3 px-7 py-4'
              }`}
            >
              {client.type === 'logo' ? (
                <img
                  src={client.src}
                  alt={`${client.name} logo`}
                  className="max-h-12 max-w-full object-contain"
                />
              ) : (
                <>
                  <ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" />
                  <span className="font-display text-lg font-semibold uppercase tracking-wide text-night-900">
                    {client.name}
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
