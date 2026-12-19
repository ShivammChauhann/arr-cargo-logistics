import { Truck, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from '@/lib/site';

const SERVICE_LINKS = ['Express PTL', 'Express FTL', 'Warehousing Solutions', 'Advance Technology'];
const COMPANY_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Why Choose ARR', href: '#why' },
  { label: 'Our Platform', href: '#platform' },
  { label: 'Our Clients', href: '#clients' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-600 font-display text-lg font-bold tracking-wide text-white">
                ARR
              </span>
              <div className="leading-tight">
                <p className="font-display text-xl font-bold uppercase tracking-wider text-white">
                  ARR Cargo &amp; Logistics
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-brand-300">
                  Pvt. Ltd. · Simplifying Your Business
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-night-300">
              Premier cargo, supply chain and logistics management company serving Western
              Uttar Pradesh &amp; Uttarakhand since 2012 — formerly R.K. Logistics.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl('Hello ARR Cargo & Logistics!')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
              >
                <MessageCircle className="h-4 w-4" />
                {WHATSAPP_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-night-200 transition-colors hover:text-brand-300">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">Company</h3>
            <ul className="mt-5 space-y-3">
              {COMPANY_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-sm text-night-200 transition-colors hover:text-brand-300">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://arr.erp.logibrisk.com/bookingtracking"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-night-200 transition-colors hover:text-brand-300"
                >
                  Track Docket
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-night-400">
            © 2025 ARR Cargo &amp; Logistics Pvt. Ltd. All rights reserved. · Document Copyright © 2025
          </p>
          <p className="flex items-center gap-2 whitespace-nowrap text-xs text-night-400">
            <Truck className="h-3.5 w-3.5 animate-truck text-brand-400" />
            Simplifying Your Business
          </p>
        </div>
      </div>
    </footer>
  );
}
