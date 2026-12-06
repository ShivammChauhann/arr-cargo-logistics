import {
  ClipboardList,
  Truck,
  PackageCheck,
  Sunset,
  Headset,
  BarChart3,
  MapPin,
  MonitorSmartphone,
  MessageSquareWarning,
  ScanLine,
  FileCheck2,
  Mail,
} from 'lucide-react';

const MODULES = [
  {
    icon: ClipboardList,
    title: 'Booking Module',
    body: 'Counter booking, pickup advice, manifest, route module and pricebook — the complete first mile.',
  },
  {
    icon: Truck,
    title: 'Delivery Module',
    body: 'Consolidated consignments, article scanning, demurrage handling and mobile-enabled delivery at the counter.',
  },
  {
    icon: Sunset,
    title: 'End of Day Module',
    body: 'Orderly closure of daily counter operations with a summary of transactions, cash flow and consignments.',
  },
  {
    icon: Headset,
    title: 'Customer Grievance',
    body: 'Multi-channel grievance logging with 24x7 telephony integration, tracked by our backend call centre team.',
  },
  {
    icon: BarChart3,
    title: 'Finance & MIS Reports',
    body: 'Financial reconciliation, API-based external integrations and management information reports.',
  },
  {
    icon: MapPin,
    title: 'Last-Mile Agent Module',
    body: 'Agent delivery, indent/delivery orders, trip planning and POD — all coordinated through the ARR HUB.',
  },
];

const DELIVERY_FEATURES = [
  { icon: ScanLine, text: 'Article scanning & demurrage handling' },
  { icon: MonitorSmartphone, text: 'Mobile-enabled delivery process' },
  { icon: FileCheck2, text: 'Proof of Delivery via SMS to sender & receiver' },
  { icon: Mail, text: 'Automatic end-of-day email summaries to stakeholders' },
];

export default function Platform() {
  return (
    <section id="platform" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-tag justify-center">Our Flagship Platform</span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-night-950 sm:text-5xl">
            Efficiency at your fingertips
          </h2>
          <p className="mt-4 leading-relaxed text-night-600">
            Our mobile tools let you track shipments and get a quote with a single click.
            Every module connects through one central system — the{' '}
            <span className="font-semibold text-brand-600">ARR HUB</span>.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl bg-night-50 p-7 ring-1 ring-night-100 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-night-900/10"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-night-950 text-brand-400 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold uppercase text-night-950">
                  {title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-night-600">{body}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 grid overflow-hidden rounded-3xl bg-night-950 lg:grid-cols-2">
          <div className="relative min-h-[280px]">
            <img
              src="https://images.pexels.com/photos/1267329/pexels-photo-1267329.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Warehouse employee operating a forklift"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-night-950/40 to-night-950 lg:bg-gradient-to-r lg:from-night-950 lg:to-transparent" />
          </div>
          <div className="p-8 sm:p-12">
            <h3 className="font-display text-3xl font-bold uppercase text-white">
              Delivery you can prove
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-night-200">
              Every article in a consignment is consolidated into a single package for easier
              handling and tracking, and every handover happens at the counter — with digital
              proof at every step.
            </p>
            <ul className="mt-8 space-y-4">
              {DELIVERY_FEATURES.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600/20 text-brand-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-night-100">{text}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://arr.erp.logibrisk.com/bookingtracking"
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-8"
            >
              <PackageCheck className="h-4 w-4" />
              Track Your Docket
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
