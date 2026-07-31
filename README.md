# R. Madhushalini — Portfolio

A premium, dark, glassmorphism portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Design concept — "Vital Line"

The site borrows its visual language from a clinical vitals monitor, tying together the health-informatics and software-engineering sides of the profile:

- **Vital Line** — a heartbeat-waveform rail runs along the page edge (left on desktop, top on mobile) and fills as you scroll, standing in for a normal progress bar.
- **Pulse dividers** — the same ECG waveform reappears as a divider between sections.
- **Palette** — deep navy background (`#080D18`), glass panels, a bio-mint accent (`#34E8C4`) for primary signal, and a coral accent (`#FF6B7A`) for secondary highlights.
- **Type** — Space Grotesk (display), Inter (body), IBM Plex Mono (data/labels — chips, timestamps, eyebrows).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Run with Docker

```bash
docker compose up --build
```

Then open [http://localhost](http://localhost).

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO + Open Graph metadata
  page.tsx           Assembles all sections
  globals.css         Design tokens & utility classes
  icon.svg            Favicon (auto-detected by Next.js)
  api/contact/route.ts  Contact form API endpoint
components/           One component per section (Hero, About, Skills, ...)
lib/data.ts            All content in one place — edit this file to update copy
public/
  cv/                Drop your CV PDF here (see cv/README.txt)
```

## Editing content

Almost everything on the page — name, bio, skills, experience, projects,
education, languages, extracurricular activities, and contact details — is
defined in **`lib/data.ts`**. Update that file and the whole site updates.

## Contact form

`app/api/contact/route.ts` validates and receives submissions from the
Contact section. It currently logs submissions to the server console —
wire it up to an email provider (Resend, Nodemailer, SendGrid) or a
database (MongoDB, PostgreSQL) by filling in the `TODO` in that file.

## Before deploying

- [ ] Replace the initials placeholder in `components/Hero.tsx` with a real profile photo (e.g. `next/image` pointing at `public/images/profile.jpg`)
- [ ] Add `public/cv/R-Madhushalini-CV.pdf`
- [ ] Add a `public/og-image.png` (1200×630) for social share previews
- [ ] Update `siteUrl` in `app/layout.tsx` to your real domain
- [ ] Wire up `app/api/contact/route.ts` to an email or database service
- [ ] Update GitHub project links/demo URLs in `lib/data.ts` with real repos

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons
- API routes (Node.js), ready to connect to MongoDB or PostgreSQL

  updatehe ci /cd
  