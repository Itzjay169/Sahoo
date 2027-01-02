# Sahoo Technology — CCTV Surveillance Website

Production website for **Sahoo Technology**, a CCTV surveillance sales, installation, setup, repair, and upgrade business based in Kesora, Bhubaneswar, Odisha.

## Verified Business Details
| Field | Value |
|---|---|
| Business name | Sahoo Technology |
| Category | Security system installation service (CCTV surveillance) |
| Owner | Omm Prakash Sahoo |
| Phone / WhatsApp | `+91 98611 89394` |
| Email | `omprakashsahoo5122007@gmail.com` |
| Address | Jagannath Nibasa, Sainik Nagar, near SBI Colony, Kesora, Bhubaneswar, Odisha 751002 |
| Coordinates | `20.2717085, 85.8754385` |
| Plus Code | `7VCG+M5 Kesora, Odisha` |
| Listed hours | Open 24 hours (Monday – Sunday) |
| Google Maps | [Sahoo Technology listing](https://share.google/xM113rEnxbM7FEgER) |

> Only verified facts from the owner and the Google Maps listing are shown on the site. No invented metrics, ratings, review counts, testimonials, prices, warranties, or certifications are displayed.

## Pages & Layout Matrix
| Route | Summary | Detailed Footer |
|---|---|---|
| `/` | Asymmetric hero with interactive 3D bullet CCTV camera, `SpotlightCard` services preview, pinned 5-step installation sequence, Focus-Pull gallery, CTA band | No |
| `/about` | Business details, `TiltedCard` real equipment frames, owner block (`Omm Prakash Sahoo`, phone, email), 3 working principles, Visit Us lazy-loaded Google Map & directions | Yes |
| `/services` | All 8 services including biometric installation (who it suits, what is included, `/contact?service=slug` link), interactive SVG Coverage Planner (Home / Shop / Office, labelled as an illustration), FAQ accordion, CTA band | No |
| `/contact` | Shared Zod v4 enquiry form via Resend, Call / WhatsApp / Email / Directions cards, lazy-loaded Google Map at listing coordinates | Yes |
| `/api/contact` | POST handler with payload cap, sliding-window IP rate limiter, honeypot, min fill time, Zod v4 validation, and React Email delivery via Resend | — |

## Key Interactions & Design System
- **Art direction ("seen through the lens"):** Navy `#002858`, shield blue `#1070D0`, and signal orange `#C24C00`/`#F57000` sampled from the Sahoo Technology logo over cool slate neutrals. Red is reserved strictly for the blinking `REC` dot and error states.
- **Typography:** `Archivo` (variable-width display headlines), `IBM Plex Sans` (body), and `IBM Plex Mono` (camera timestamps only).
- **3D Hero Bullet Camera:** Built in React Three Fiber from Three.js primitives (mount plate, swivel arm, body, open-top sunshade hood, bezel, glass lens, 12-LED IR ring, layered field-of-view beam). Smoothly tracks pointer/touch, runs a short power-on sweep, caps DPR at 1.5, pauses off-screen, and falls back to a static image when WebGL is unavailable or `prefers-reduced-motion` is enabled.
- **Day / Night Vision Toggle:** Unified `next-themes` + Astryx `<Theme>` state shared across Tailwind v4 tokens, Astryx controls, monochrome emerald IR photo filtering, and 3D camera IR LEDs.
- **Focus Lock & Focus Pull:** Corner brackets snap inward and camera timestamps highlight on hover, focus, and tap; gallery frames sharpen from slight blur on scroll via GSAP `ScrollTrigger`.
- **Responsive Call / WhatsApp Actions:** Docked bottom two-button bar on phones (`< 768px`, with matching `<main>` bottom padding so nothing is covered) and floating right-gutter buttons on tablet and desktop.

## Tech Stack
- Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, Tailwind CSS v4
- Astryx (`@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@stylexjs/stylex` — exact pinned versions)
- React Bits (`SplitText`, `SpotlightCard`, `Magnet`, `TiltedCard`)
- GSAP + `@gsap/react` (`ScrollTrigger`, `SplitText`, `gsap.matchMedia()`)
- Three.js + `@react-three/fiber` + `@react-three/drei`
- `next-themes`, `lucide-react`
- Zod v4, Resend, `@react-email/components`
- Vitest, Testing Library, Playwright

## Project Structure
```text
├── app/
│   ├── about/page.tsx
│   ├── api/contact/route.ts
│   ├── contact/page.tsx
│   ├── services/page.tsx
│   ├── layout.tsx              # Fonts, ThemeBridge, Header, FloatingActions, JSON-LD
│   ├── globals.css             # Tailwind v4 + Astryx bridge + logo palette + IR filters
│   ├── page.tsx                # Home
│   ├── sitemap.ts / robots.ts  # Dynamic SEO endpoints
│   └── icon.png / apple-icon.png / opengraph-image.png
├── assets/                     # Original untouched uploads
├── public/images/              # Descriptive web copies + un-recoloured logo crops
├── components/
│   ├── layout/                 # Header, MobileMenu, ThemeVisionSwitch, Footer, FloatingActions
│   ├── sections/               # Hero, ServicesPreview, InstallSequence, FocusPullGallery, etc.
│   ├── three/                  # BulletCameraCanvas, BulletCameraScene, CameraFallback
│   ├── forms/                  # ContactForm
│   └── ui/                     # ViewfinderFrame, BrandLogo, RecIndicator, ThemeBridge, React Bits
├── content/site.ts             # Single typed source of truth for facts, services, FAQs, planner
├── lib/                        # contact-schema.ts, rate-limit.ts, env.ts, utils.ts
├── emails/                     # ContactNotification.tsx, ContactConfirmation.tsx
└── tests/
    ├── unit/                   # Vitest schema & API handler tests
    └── e2e/                    # Playwright E2E checks
```

## Security & Anti-Spam Protections
- **Contact API (`/api/contact`):**
  - 16 KB max request payload check
  - In-memory sliding window rate limit: 5 requests per 10 minutes per IP (`429` + `Retry-After`)
  - Shared Zod v4 validation (10-digit Indian mobile starting 6–9, optional `+91`)
  - Hidden `website` honeypot trap and 2.5-second minimum form fill-time check
  - Visitor confirmation emails sent **only** when `CONTACT_FROM_EMAIL` uses a verified custom domain (never `resend.dev`)
  - Explicit handling of Resend `error` objects, keeping typed form inputs intact on failure
- **HTTP headers (`next.config.ts`):** `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security`.
- **Secrets:** `.env` and `.env.*` are strictly ignored by `.gitignore`; only `.env.example` is tracked.

## Local Setup
Requires **Node.js 22.13+**.

```bash
npm install
cp .env.example .env.local
```

Configure `.env.local`:
```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=omprakashsahoo5122007@gmail.com
CONTACT_FROM_EMAIL="Sahoo Technology <onboarding@resend.dev>"
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start the dev server:
```bash
npm run dev
```

Open `http://localhost:3000`.

## Verification Commands
```bash
npm run typecheck     # TypeScript strict check
npm run lint          # ESLint
npm run test          # Vitest unit & API route tests (12 tests)
npm run build         # Production Next.js build
npm run test:e2e      # Playwright E2E suite (5 tests against production server)
npx @astryxdesign/cli doctor --built .next
```

## Vercel Deployment
1. Push this repository to GitHub (`https://github.com/Itzjay169/Sahoo`) without committing `.env` or `.env.local`.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Set `NEXT_PUBLIC_SITE_URL` to your production URL so canonical links, Open Graph previews, `sitemap.xml`, `robots.txt`, and `LocalBusiness` JSON-LD resolve correctly.
5. Verify a custom domain in Resend and update `CONTACT_FROM_EMAIL` when you want automatic visitor confirmation emails enabled.
6. Deploy using the default `next build` command.

## Photo & Logo Notes
- All photos in `assets/` and `public/images/` are owner-supplied photographs (no stock or AI-generated imagery). Captions describe only what is visibly shown.
- `sahoo-logo-lockup.png` and `sahoo-logo-mark.png` are exact, un-recoloured crops from `sahoo-technology-banner.jpg` displayed on a white optical plate for Night Vision contrast. Swap them for standalone transparent SVG/PNG files when available.
