export const WHATSAPP_NUMBER = '919811262999';
export const WHATSAPP_DISPLAY = '+91 98112 62999';
export const EMAIL = 'arrcargologistics@gmail.com';
export const TRACK_URL = 'https://arr.erp.logibrisk.com/bookingtracking';

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why ARR', href: '#why' },
  { label: 'Platform', href: '#platform' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#quote' },
];
