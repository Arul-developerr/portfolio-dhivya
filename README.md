# Dhivyadharshini Ramesh — Backend Developer Portfolio

A multi-page personal developer portfolio built with React, TypeScript, Vite, Tailwind CSS, GSAP, Motion, and React Three Fiber.

## Routes

- `/` — Home (asymmetric hero with interactive backend pipeline, verified credibility metrics, about preview, featured projects, skills topology preview, achievements preview, and contact invitation)
- `/about` — Profile, academic standing, career goal, engineering interests, and 3D layered stack view
- `/projects` — Searchable and category-filterable catalogue of all 10 projects
- `/projects/:slug` — Editorial case study pages for every project (distinguishing verified scope from conceptual architecture)
- `/skills` — Interactive system architecture topology & categorized technical skills
- `/showcase` — Interactive 10-project exhibition (perspective drag & keyboard deck on desktop, swipeable scroll-snap cards on mobile)
- `/journey` — 8-chapter chronological learning journey paired with a scroll-synchronized progression dial
- `/achievements` — Verified metrics and certification entries (NPTEL, Oracle, IBM, HackerRank)
- `/resume` — Recruiter-ready HTML résumé with Print/Save-to-PDF and copy-text support
- `/contact` — Location, configurable social destinations, and Zod-validated contact form (ready to bind to a real submission endpoint)

## Centralized Content Configuration

All personal facts, projects, skills, certifications, and configurable links live in `src/data/`:

- `src/data/profile.ts` — Name, education, metrics, summary, and configurable `portraitUrl`, `resumePdfUrl`, `contactEndpoint`, and `socialLinks` (`VITE_GITHUB_URL`, `VITE_LINKEDIN_URL`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_ENDPOINT`)
- `src/data/projects.ts` — All 10 verified project entries, features, confirmed stacks, and conceptual architecture models
- `src/data/skills.ts` — Skill groups and interactive architecture graph connections
- `src/data/journey.ts` — 8 verified learning chapters
- `src/data/achievements.ts` — Certification providers and optional certificate file URLs
- `src/data/assistantFaq.ts` — Deterministic local portfolio guide queries grounded in verified portfolio data

## Development & Build

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Deployment

Both `vercel.json` and `public/_redirects` are included so client-side routes resolve cleanly on static hosts (Vercel, Netlify, Cloudflare Pages) upon direct URL entry or browser refresh.

# portfolio-dhivya
