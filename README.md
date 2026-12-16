# portfolio-dhivya

A luxury-editorial, high-performance portfolio for **Dhivyadharshini Ramesh** (*Aspiring Backend Developer*), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis, Matter.js, and lazy-loaded Three.js / React Three Fiber.

## Running Locally

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Editing Portfolio Content

Edit `src/data/portfolioData.ts` to update:
- Personal details, rotating roles, portrait image path (`portraitUrl`), and downloadable résumé path (`resumePdfUrl`)
- All 10 projects (`coverImage`, `githubUrl`, `liveDemoUrl`, features, and tech stack)
- Skills, Experience & Education timeline, 8 Journey chapters, Certificates (`imageUrl` for lightbox), and Contact destinations (`email`, `linkedin`, `github`, `formEndpoint`)

## Deployment (Vercel / Netlify)

- **Vercel**: Connect the repository (`vercel.json` is already configured). Build command: `npm run build`, output directory: `dist`.
- **Netlify**: Drag-and-drop `dist/` or connect GitHub (`public/_redirects` is configured). Build command: `npm run build`, publish directory: `dist`.

## Optional Android APK Packaging (Capacitor)

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Dhivya Portfolio" "dev.dhivya.portfolio" --web-dir dist
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
