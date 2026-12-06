# Project memory

## Product intent & audience

- Single-page scrollable marketing site for ARR Cargo & Logistics Pvt. Ltd. (arrcargoandlogistics.com), built from the official company profile.
- Audience: businesses in western Uttar Pradesh & Uttarakhand seeking cargo/supply-chain services (large enterprises + mid/small businesses).
- Company facts: est. 2012 (formerly R.K. Logistics), 32 offices, core philosophy "Simplifying Your Business", 13+ years serving the region.
- Key CTAs: quote form (submits to WhatsApp +91 9811262999 with prefilled message) and Track Docket (redirects to https://arr.erp.logibrisk.com/bookingtracking).
- Contact email: arrcargologistics@gmail.com.

## Brand personality & voice

- Confident, professional logistics/freight tone; emphasizes reliability, transparency, and end-to-end visibility.
- Tagline/hero: "Simplifying Your Business".

## Visual design & UX direction

- Bold orange-and-navy palette fitting the freight industry.
- Hero with real highway/truck photography + stats strip (13+ years, 32 offices, 2 states, marquee clients).
- Sections: About (R.K. → ARR story), Services (Express PTL, Express FTL, Warehousing, Advance Technology), Why ARR (6 benefits + Value 4 Money), Platform (flagship ARR modules via ARR HUB), Clients, Quote form, footer.
- Clients shown as auto-scrolling marquee (17 names: Herbalife, Sony, Voltas, Havells, WHO, Red Tape, etc.), pauses on hover.
- Track Docket CTA repeated in navbar, hero, platform section, orange band, and footer; floating WhatsApp button site-wide.
- Fully responsive mobile → desktop.

## Decisions, constraints & rationale

- Form submission via WhatsApp deep link rather than backend/email — no server needed.
- Repeated Track Docket CTAs to maximize portal access from any scroll position.
- Single-page scroll architecture per request; no separate routes.
- Deployment on GitHub Pages: `CNAME` file contains `arrcargoandlogistics.com` (copied into build output); GitHub Actions workflow builds and publishes on push to `main` (with manual trigger). Pages source set to "GitHub Actions".
- GitHub username confirmed as `ShivammChauhann` (case-insensitive in DNS, so lowercase `shivammchauhann.github.io` CNAME is valid).
- SSL status: DNS confirmed correctly configured (apex A records 185.199.108–111.153 + `www` CNAME to the Pages host). Remaining issue is GitHub's DNS check / certificate provisioning, not DNS or code. Do not alter DNS or use "Proceed unsafe"; wait for cert issuance, then enable Enforce HTTPS. If pending >24h, check registrar for domain forwarding, stray `AAAA` records, or restrictive `CAA` records.

## Open questions & assumptions

- Client logos rendered as names (no logo image assets provided).
- No backend for grievance tracking; site is informational only.
- Awaiting: GitHub DNS check completion, cert issuance, Enforce HTTPS (up to ~24h propagation).