import { ArrowRight, Package, Truck, MapPin, Clock } from 'lucide-react';

const STATS = [
  { icon: Clock, value: '13+', label: 'Years of Service' },
  { icon: MapPin, value: '32', label: 'Offices' },
  { icon: Truck, value: '2', label: 'States Covered' },
  { icon: Package, value: '17+', label: 'Marquee Clients' },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-night-950">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/29057949/pexels-photo-29057949.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Freight truck on a highway in Uttar Pradesh"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-night-950 via-night-950/85 to-night-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-transparent to-night-950/60" />
        <div className="absolute inset-0 bg-grid-dark" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-600/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-300 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            Since 2012 · Formerly R.K. Logistics
          </div>

          <h1
            className="animate-fade-up mt-6 font-display text-6xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-8xl"
            style={{ animationDelay: '0.1s' }}
          >
            Simplifying
            <span className="block text-brand-400">Your Business</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-night-100"
            style={{ animationDelay: '0.2s' }}
          >
            A totally supply chain solutions company. Premier cargo, supply chain and
            logistics management across Western Uttar Pradesh &amp; Uttarakhand —
            with 32 offices working as one network.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '0.3s' }}
          >
            <a href="#quote" className="btn-primary">
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              id="track"
              href="https://arr.erp.logibrisk.com/bookingtracking"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <Package className="h-4 w-4" />
              Track Docket
            </a>
          </div>

          <dl
            className="animate-fade-up mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-4"
            style={{ animationDelay: '0.4s' }}
          >
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="rounded-lg bg-white/5 p-2 text-brand-400">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <dd className="font-display text-3xl font-bold text-white">{value}</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-night-200">
                    {label}
                  </dt>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
