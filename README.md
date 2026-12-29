# Sahoo Technology — CCTV Surveillance Website

Production website for **Sahoo Technology** (CCTV surveillance installation, recorder setup, phone live viewing, repair, and upgrades), based in Kesora, Bhubaneswar, Odisha.

## Verified Business Facts
- **Business:** Sahoo Technology (`Security system installation service`)
- **Owner:** Omm Prakash Sahoo
- **Phone / WhatsApp:** `+91 98611 89394`
- **Email:** `omprakashsahoo5122007@gmail.com`
- **Address:** Jagannath Nibasa, Sainik Nagar, near SBI Colony, Kesora, Bhubaneswar, Odisha 751002
- **Coordinates:** `20.2717085, 85.8754385` (`7VCG+M5 Kesora, Odisha`)
- **Hours:** Open 24 hours (Monday – Sunday)

## Tech Stack
- Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS v4
- Astryx (`@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@stylexjs/stylex`) — accessible inputs, select, textarea, buttons, switch, accordion, and mobile drawer
- React Bits (`SplitText`, `SpotlightCard`, `Magnet`, `TiltedCard`)
- GSAP + `@gsap/react` (`ScrollTrigger`, `SplitText`, `gsap.matchMedia()`)
- Three.js + `@react-three/fiber` + `@react-three/drei` (client-only interactive bullet CCTV camera with DPR cap, off-screen pause, WebGL & reduced-motion fallback)
- `next-themes` (unified Day / Night Vision toggle across Tailwind, Astryx, IR photo filter, and 3D camera IR LEDs)
- Zod v4 + Resend + `@react-email/components`
- Vitest + Testing Library + Playwright

## Local Setup
1. Install dependencies (Node.js 22.13+):
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```
   Variables:
   - `RESEND_API_KEY` — server-only Resend API key
   - `CONTACT_TO_EMAIL` — destination inbox (`omprakashsahoo5122007@gmail.com`)
   - `CONTACT_FROM_EMAIL` — sender address (visitor confirmation emails send **only** when using a verified custom domain, never `resend.dev`)
   - `NEXT_PUBLIC_SITE_URL` — canonical public site origin
3. Run locally:
   ```bash
   npm run dev
   ```

## Scripts
- `npm run typecheck` — TypeScript strict check
- `npm run lint` — ESLint
- `npm run test` — Vitest unit & API tests
- `npm run test:e2e` — Playwright E2E suite (runs against production build)
- `npm run build` — Production Next.js build

## Vercel Deployment
1. Import `https://github.com/Itzjay169/Sahoo` in Vercel.
2. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain and verify your sender domain in Resend to enable visitor confirmation emails.
4. Deploy with the default Next.js build command (`next build`).
