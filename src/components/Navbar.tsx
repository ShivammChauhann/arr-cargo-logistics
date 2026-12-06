import { useEffect, useState } from 'react';
import { Menu, Package, X, MessageCircle } from 'lucide-react';
import { NAV_LINKS, TRACK_URL, whatsappUrl } from '@/lib/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-night-950/95 shadow-lg shadow-night-950/30 backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 font-display text-lg font-bold tracking-wide text-white">
            ARR
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-lg font-bold uppercase tracking-wider text-white">
              ARR Cargo
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-brand-300">
              & Logistics Pvt. Ltd.
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-night-100 transition-colors hover:text-brand-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href={TRACK_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
          >
            <Package className="h-4 w-4" />
            Track Docket
          </a>
          <a
            href={whatsappUrl(
              'Hello ARR Cargo & Logistics, I would like to know more about your services.',
            )}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/30 transition-all hover:bg-brand-500"
          >
            <MessageCircle className="h-4 w-4" />
            Get a Quote
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-night-950/95 px-4 pb-6 pt-2 backdrop-blur lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-medium text-night-100 transition-colors hover:bg-white/5 hover:text-brand-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href={TRACK_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Package className="h-4 w-4" />
            Track Docket
          </a>
        </div>
      )}
    </header>
  );
}
