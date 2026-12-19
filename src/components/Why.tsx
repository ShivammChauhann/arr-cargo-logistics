import {
  IndianRupee,
  Gauge,
  Boxes,
  Eye,
  Scale,
  BellRing,
  TrendingUp,
  Route,
  Wallet,
  Smile,
  Zap,
  MapPinned,
} from 'lucide-react';

const REASONS = [
  { icon: IndianRupee, title: 'Transparency in Pricing', body: 'Clear, honest rates with no hidden charges.' },
  { icon: Gauge, title: 'Streamlined Operations', body: 'Processes tuned for speed across 20 Main Offices.' },
  { icon: Boxes, title: 'Optimized Resource Allocation', body: 'The right vehicle, route and team for every load.' },
  { icon: Eye, title: 'End to End Visibility', body: 'From pickup advice to proof of delivery.' },
  { icon: Scale, title: 'Revalidation', body: 'Accurate billing by revalidating weight and volume.' },
  { icon: BellRing, title: 'Communication', body: 'Email/SMS notifications to CCTV staff on pickup & delivery advice.' },
];

const IMPACTS = [
  { icon: TrendingUp, label: 'Higher Profitability' },
  { icon: Zap, label: 'Greater Productivity & Delivery Efficiency' },
  { icon: Wallet, label: 'Reduced Operational Expenses' },
  { icon: Smile, label: 'Increased Customer Satisfaction' },
  { icon: Gauge, label: 'Improved Operational Efficiency' },
  { icon: MapPinned, label: 'Advanced Route Planning' },
];

export default function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-night-950 py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid-dark" />
      <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-tag justify-center text-brand-400">Key Benefits</span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            Why choose ARR Cargo &amp; Logistics
          </h2>
          <p className="mt-4 leading-relaxed text-night-200">
            Serving businesses for 13+ years across Western Uttar Pradesh and Uttarakhand
            with feature-rich solutions on state-of-the-art technology.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-300 hover:border-brand-500/50 hover:bg-white/[0.07]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600/20 text-brand-400">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-night-200">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-brand-500/25 bg-gradient-to-br from-brand-600/15 via-transparent to-transparent p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <h3 className="font-display text-3xl font-bold uppercase text-white">
                Value 4 Money
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-night-200">
                Solutions that strengthen your core functions for greater impact — on-time,
                on-budget project delivery, every time.
              </p>
            </div>
            <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:max-w-3xl">
              {IMPACTS.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-night-100">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
