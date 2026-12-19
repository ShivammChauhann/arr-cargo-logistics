import { Truck, Container, Warehouse, Cpu, ArrowRight } from 'lucide-react';
import { whatsappUrl } from '@/lib/site';

const SERVICES = [
  {
    icon: Truck,
    title: 'Express PTL',
    tag: 'Part Truck Load',
    body: 'Cost-effective shared-truck movement for smaller consignments, with the speed and discipline of an express network.',
    points: ['Daily departures', 'Hub-and-spoke network', 'Door pickup & delivery'],
  },
  {
    icon: Container,
    title: 'Express FTL',
    tag: 'Full Truck Load',
    body: 'Dedicated vehicles for your full loads — direct routings, sealed moves and committed transit times.',
    points: ['Dedicated vehicle', 'Route management', 'On-time, on-budget delivery'],
  },
  {
    icon: Warehouse,
    title: 'Warehousing Solutions',
    tag: 'Storage & Fulfilment',
    body: 'Safe, organized and technology-backed warehousing that streamlines your inventory from first point to last point.',
    points: ['CCTV-monitored facilities', 'Optimized workflows', 'End-to-end visibility'],
  },
  {
    icon: Cpu,
    title: 'Advance Technology',
    tag: 'Digital Operations',
    body: 'Email/SMS notifications, advanced route planning, agent assignment and financial reconciliation — integrated in one platform.',
    points: ['Live tracking', 'Automated alerts', 'MIS reports', 'API Integrated Software'],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-night-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-tag justify-center">Our Services</span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-night-950 sm:text-5xl">
            Everything your supply chain needs
          </h2>
          <p className="mt-4 leading-relaxed text-night-600">
            Streamlined logistics operations from the first point to the last point —
            on time, on budget, every time.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon: Icon, title, tag, body, points }) => (
            <article
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white p-7 shadow-sm ring-1 ring-night-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-night-900/10"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-600 transition-transform duration-300 group-hover:scale-x-100" />
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-night-950 text-brand-400 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <span className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">
                {tag}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase text-night-950">
                {title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-night-600">{body}</p>
              <ul className="mt-5 space-y-2 border-t border-night-100 pt-4">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-xs font-medium text-night-700">
                    <ArrowRight className="h-3.5 w-3.5 text-brand-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={whatsappUrl(
              'Hello ARR Cargo & Logistics, I would like to enquire about your services (Express PTL / Express FTL / Warehousing).',
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Request Service on WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
