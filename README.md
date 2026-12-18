# Franck NKOMA — Personal Portfolio

Personal portfolio of Franck Nkoma Bayema, full-stack software engineer based in Poitiers, open to permanent and fixed-term roles anywhere in France. Built to present my work, technical stack, and background to clients, engineering teams and recruiters.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion, CSS scroll-driven animations, View Transitions API
- **Theme:** light and dark, all colors defined at the top of `app/globals.css`
- **Deployment:** Docker / Docker Compose

## Sections

- **Hero** — Pitch, call to action, and a demo site that builds itself for the chosen project type
- **About** — Background, strengths, and positioning
- **Stack** — Technologies grouped by domain
- **Projects** — Four spotlight projects (`SPOTLIGHT` in `components/sections/Projects.tsx`), the others in a list
- **Certifications** and **Education**
- **Highlights** — Key capabilities and focus areas
- **News & Events** — Meetups, hackathons, and milestones
- **Contact** — Email, LinkedIn, GitHub

## Getting started

### With Docker (recommended)

```bash
docker compose up
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Without Docker

```bash
npm install
npm run dev
```

## Project structure

```
.
├── app/                    # Next.js App Router entry point
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── hero/               # Self-building demo site
│   ├── projects/           # Project dialog and illustration
│   ├── sections/           # One component per page section
│   └── ui/                 # Reusable UI atoms
├── data/                   # Static content (projects, stack, events)
├── context/                # Language and project choice
├── hooks/                  # useActiveSection, useReducedMotion
├── lib/                    # Translations, contact details, media helpers
├── public/                 # Static assets and event photos
└── types/                  # Shared TypeScript types
```

## Updating content

All content is stored in `data/` as plain TypeScript files — no CMS or database required.

| File | What it controls |
|------|-----------------|
| `data/projects.ts` | Featured projects |
| `data/stack.ts` | Tech stack, in four steps |
| `data/tech-icons.ts` | Tech icons and highlighted techs |
| `lib/contact.ts` | Email, phone, links, CV files |
| `lib/i18n.ts` | All French and English texts |
| `data/highlights.ts` | Key metrics and strength tags |
| `data/news.ts` | Events and milestones |

To add a project: open `data/projects.ts` and append a new entry following the `Project` type from `types/index.ts`.

To add an event photo: drop the image in `public/images/events/` and reference the path in `data/news.ts`.

## Contact

[brondonbayema@gmail.com](mailto:brondonbayema@gmail.com) — [GitHub](https://github.com/FranckBG1)
