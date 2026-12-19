import { CheckCircle2, Building2, MapPin, History, Target } from 'lucide-react';

const PILLARS = [
  {
    icon: History,
    title: 'A new name, a stronger goal',
    body: 'R.K. Logistics served Western Uttar Pradesh & Uttarakhand for years. In 2012 the company was established with expanded ambition — today it moves forward as ARR Cargo & Logistics Pvt. Ltd.',
  },
  {
    icon: Building2,
    title: '20 Main Offices, One Network',
    body: 'An inter-state organization with 20 main offices and over 100 delivery destinations across Western Uttar Pradesh and Uttarakhand, so every pickup, linehaul and delivery is handled by people close to the customer.',
  },
  {
    icon: Target,
    title: 'Built on modern infrastructure',
    body: 'Shipment delivery solutions are feature-rich and built on state-of-the-art technology infrastructure, serving large enterprises as well as mid and small-scale businesses.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-night-900/20">
              <img
                src="https://images.pexels.com/photos/4483556/pexels-photo-4483556.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Warehouse team coordinating logistics"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden rounded-2xl bg-night-950 p-6 shadow-xl sm:block lg:-right-8">
              <p className="font-display text-5xl font-bold text-brand-400">2012</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-widest text-night-200">
                Established
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="section-tag">
              <MapPin className="h-4 w-4" />
              Company Overview
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-tight tracking-tight text-night-950 sm:text-5xl">
              Premier cargo &amp; supply chain partner of North India
            </h2>
            <p className="mt-6 leading-relaxed text-night-600">
              ARR Cargo &amp; Logistics Pvt. Ltd. is a premier cargo, supply chain and
              logistics management company. Our core philosophy —{' '}
              <span className="font-semibold text-night-900">"Simplifying Your Business"</span>{' '}
              — drives us to deliver exceptional solutions with innovation, reliability and
              excellence, redefining the standards of the cargo supply chain and logistics
              industry.
            </p>

            <ul className="mt-8 space-y-6">
              {PILLARS.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-night-950">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-night-600">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {[
                'Cargo',
                '3rd Party Warehousing & Logistics',
              ].map((sector) => (
                <span
                  key={sector}
                  className="inline-flex items-center gap-1.5 rounded-full bg-night-50 px-4 py-1.5 text-xs font-semibold text-night-700 ring-1 ring-night-100"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-600" />
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
