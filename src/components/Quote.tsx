import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  MessageCircle,
  Send,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Truck,
} from 'lucide-react';
import { EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from '@/lib/site';

const SERVICE_OPTIONS = ['Express PTL', 'Express FTL', 'Warehousing', 'Other'];
const CITIES = ['Delhi NCR', 'Meerut', 'Muzaffarnagar', 'Dehradun', 'Haridwar', 'Bareilly', 'Other'];

export default function Quote() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    service: SERVICE_OPTIONS[0],
    from: CITIES[0],
    to: CITIES[0],
    details: '',
  });

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      'Hello ARR Cargo & Logistics, I would like a quote.',
      '',
      `Name: ${form.name}`,
      form.company && `Company: ${form.company}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Route: ${form.from} to ${form.to}`,
      form.details && `Details: ${form.details}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(whatsappUrl(message), '_blank', 'noopener');
    setSent(true);
  };

  const inputClass =
    'w-full rounded-xl border border-night-200 bg-white px-4 py-3 text-sm text-night-900 placeholder:text-night-400 outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20';

  return (
    <section id="quote" className="relative overflow-hidden bg-night-950 py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid-dark" />
      <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-brand-600/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="section-tag text-brand-400">Get a Quote</span>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-tight tracking-tight text-white sm:text-5xl">
              Let's move your business forward
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-night-200">
              Share your requirement and our team will get back with the best rate. For a
              detailed discovery call or meeting, write to us — or simply send the form and
              it opens directly in WhatsApp.
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600/20 text-brand-400">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-night-300">WhatsApp / Call</p>
                  <a
                    href={whatsappUrl('Hello ARR Cargo & Logistics!')}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-white transition-colors hover:text-brand-300"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600/20 text-brand-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-night-300">Email</p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-semibold text-white transition-colors hover:text-brand-300"
                  >
                    {EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600/20 text-brand-400">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-night-300">Presence</p>
                  <p className="break-words font-semibold leading-relaxed text-white">
                    Western Uttar Pradesh &amp; Uttarakhand · 20 Main Offices
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600/20 text-brand-400">
                  <Truck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-night-300">Track a Shipment</p>
                  <a
                    href="https://arr.erp.logibrisk.com/bookingtracking"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-white underline decoration-brand-500 underline-offset-4 transition-colors hover:text-brand-300"
                  >
                    Open Docket Tracking
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-2xl shadow-black/30 sm:p-10">
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <h3 className="mt-6 font-display text-3xl font-bold uppercase text-night-950">
                  Almost there!
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-night-600">
                  WhatsApp should have opened with your quote request. Just press send and our
                  team will reply shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="btn-primary mt-8"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-night-700">
                      Full Name *
                    </label>
                    <input id="name" required value={form.name} onChange={update('name')} placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-night-700">
                      Company
                    </label>
                    <input id="company" value={form.company} onChange={update('company')} placeholder="Company name" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-night-700">
                    Phone Number *
                  </label>
                  <input id="phone" required type="tel" value={form.phone} onChange={update('phone')} placeholder="+91 ..." className={inputClass} />
                </div>
                <div>
                  <label htmlFor="service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-night-700">
                    Service Required
                  </label>
                  <select id="service" value={form.service} onChange={update('service')} className={inputClass}>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="from" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-night-700">
                      Pickup From
                    </label>
                    <select id="from" value={form.from} onChange={update('from')} className={inputClass}>
                      {CITIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="to" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-night-700">
                      Deliver To
                    </label>
                    <select id="to" value={form.to} onChange={update('to')} className={inputClass}>
                      {CITIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="details" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-night-700">
                    Shipment Details
                  </label>
                  <textarea id="details" rows={3} value={form.details} onChange={update('details')} placeholder="Approx. weight, volume, frequency..." className={inputClass} />
                </div>
                <button type="submit" className="btn-primary w-full">
                  <Send className="h-4 w-4" />
                  Send via WhatsApp
                </button>
                <p className="text-center text-xs text-night-400">
                  Opens WhatsApp chat with {WHATSAPP_DISPLAY} — no message is sent until you press send.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
