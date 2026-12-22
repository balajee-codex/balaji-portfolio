# Balaji Kanagarasu — Portfolio

Personal portfolio of **Balaji Kanagarasu**, a Full-Stack Developer with 3.8 years of
experience in React.js, Node.js, TypeScript, MongoDB and AWS integrations, based in
Chennai, India. Immediate joiner, open to full-time roles in Chennai, Bengaluru,
Coimbatore and remote.

Live site: https://balaji-portfolio-orpin.vercel.app
LinkedIn: https://www.linkedin.com/in/balaji-kanagarasu-b15968239
GitHub: https://github.com/balajee-codex

## What's on the site

- Hero with immediate-joiner availability, location preferences and one-tap
  Email / LinkedIn / GitHub / Résumé actions
- About with professional strengths
- Searchable, grouped technical skills
- Filterable production projects (AI / Full-Stack / Backend / Frontend):
  Smart Editorial Operations (AI newsroom), GovMod government portals,
  Digital Marketing & Campaign Automation, Trames shipping platform
  (50,000+ monthly shipments) and HR Performance Management System
- Experience timeline, awards and education
- Printable résumé page at `/resume` (Print / Save as PDF)
- Contact section with copy-email and a form that composes an email in the
  visitor's own mail app (no fake backend)
- Sticky header with scroll progress and active-section highlighting, mobile
  menu, dark/light/system theme, back-to-top, reveal-on-scroll animations that
  respect `prefers-reduced-motion`, skip link and visible focus states

All portfolio content lives in `src/lib/data.ts`. The résumé is a printable
page at `/resume` (Print / Save as PDF in the browser), generated from the
same data, so the site and résumé never drift.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 3, shadcn-style UI primitives (Radix), lucide-react icons
- next-themes for dark/light mode

## Run locally

```bash
npm ci
npm run dev        # http://localhost:9002
```

## Verify

```bash
npm run typecheck  # tsc --noEmit
npm run build      # production build; type errors fail the build
npm run start      # serve the production build
```

Note: `next lint` was removed in Next.js 16 and this repo has no ESLint config,
so there is no `lint` script. Type checking plus a production build are the
verification gates.

## Deploy

The site is a standard Next.js app and deploys as-is on Vercel:

1. Push to GitHub (`balajee-codex/balaji-portfolio`).
2. Vercel builds with `npm run build` and serves `next start` output.
3. No environment variables are required.

When the résumé changes, update `src/lib/data.ts`; the home page and the
printable `/resume` page both read from it.
