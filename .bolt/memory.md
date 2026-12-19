# Project memory

## Product intent & audience

- Single-page scrollable marketing site for ARR Cargo & Logistics Pvt. Ltd. (arrcargoandlogistics.com), built from the official company profile.
- Audience: businesses in western Uttar Pradesh & Uttarakhand seeking cargo/supply-chain services (large enterprises + mid/small businesses).
- Company facts: est. 2012 (formerly R.K. Logistics), 20 main offices (updated from 32 per user), 100+ delivery destinations across Western UP & Uttarakhand, 13+ years serving the region; philosophy "Simplifying Your Business".
- Key CTAs: quote form (submits to WhatsApp +91 9811262999 with prefilled message) and Track Docket (redirects to https://arr.erp.logibrisk.com/bookingtracking).
- Contact email: arrcargologistics@gmail.com.

## Brand personality & voice

- Confident, professional logistics/freight tone; emphasizes reliability, transparency, and end-to-end visibility.
- Tagline/hero: "Simplifying Your Business".
- About headline: "20 Main Offices, One Network" — frames inter-state reach with local, customer-proximate handling.

## Visual design & UX direction

- Bold orange-and-navy palette fitting the freight industry.
- Hero with real highway/truck photography + stats strip (13+ years, 20 main offices, 2 states, marquee clients).
- Sections: About (R.K. → ARR story), Services (Express PTL, Express FTL, Warehousing, Advance Technology), Why ARR (6 benefits + Value 4 Money), Platform (ARR HUB modules), Clients, Quote form, footer.
- About section chips: "Cargo" and "3rd Party Warehousing & Logistics" (replaced earlier four chips: Warehousing & Logistics, Pharmaceuticals, Trade & Services, Others).
- Platform technology points: Live tracking, Automated alerts, MIS reports, API Integrated Software (fourth point added per user).
- Clients shown as auto-scrolling marquee (17 names: Herbalife, Sony, Voltas, Havells, WHO, Red Tape, etc.), pauses on hover.
- Track Docket CTA repeated in navbar, hero, platform section, orange band, and footer; floating WhatsApp button site-wide.
- Social sharing metadata (Open Graph + Twitter) uses ARR cargo-truck image, site title, description, and URL, with image alt text for accessibility.
- Fully responsive mobile → desktop.

## Decisions, constraints & rationale

- Form submission via WhatsApp deep link rather than backend/email — no server needed.
- Repeated Track Docket CTAs to maximize portal access from any scroll position.
- Single-page scroll architecture per request; no separate routes.
- Deployment on GitHub Pages: `CNAME` file contains `arrcargoandlogistics.com` (copied into build output); GitHub Actions workflow builds and publishes on push to `main` (with manual trigger). Pages source set to "GitHub Actions".
- GitHub username confirmed as `ShivammChauhann` (lowercase `shivammchauhann.github.io` CNAME is valid).
- SSL: DNS confirmed correct (apex A records 185.199.108–111.153 + `www` CNAME to Pages host). Remaining step is GitHub's DNS check/cert issuance — do not alter DNS or use "Proceed unsafe"; once cert issued, enable Enforce HTTPS. If pending >24h, check registrar for domain forwarding, stray `AAAA`, or restrictive `CAA` records.
- Office count figures are user-controlled factual claims — always update everywhere stats appear (hero, About, contact), not just one spot.

## Open questions & assumptions

- Client logos rendered as names (no logo image assets provided).
- No backend for grievance tracking; site is informational only.
- Social platforms may cache the old preview image temporarily after the OG metadata change.
- Awaiting: GitHub DNS check completion, cert issuance, Enforce HTTPS (up to ~24h propagation).
- Assumption: "20 Main Offices" is the correct current figure; verify no stale "32 offices" references remain in copy.