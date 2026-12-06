import { MessageCircle, Package } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Why from '@/components/Why';
import Platform from '@/components/Platform';
import Clients from '@/components/Clients';
import Quote from '@/components/Quote';
import Footer from '@/components/Footer';
import { whatsappUrl } from '@/lib/site';

function TrackBand() {
  return (
    <section id="track-band" className="relative overflow-hidden bg-gradient-to-r from-brand-700 via-brand-600 to-brand-700">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <h2 className="font-display text-3xl font-bold uppercase text-white">
            Have a docket number?
          </h2>
          <p className="mt-1 text-sm text-brand-100">
            Follow your shipment in real time on our tracking portal.
          </p>
        </div>
        <a
          href="https://arr.erp.logibrisk.com/bookingtracking"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
        >
          <Package className="h-4 w-4" />
          Track Docket
        </a>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl('Hello ARR Cargo & Logistics!')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-xl shadow-black/20 transition-all duration-300 hover:scale-110"
    >
      <MessageCircle className="h-7 w-7 text-white" />
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-night-950 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Why />
        <Platform />
        <Clients />
        <TrackBand />
        <Quote />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
