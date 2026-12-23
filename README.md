# Dinesh S — AI/ML & Full Stack Developer

Portfolio 2.0 is a responsive, animated redesign of the existing Next.js portfolio. It keeps the existing Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, GitHub repository and Vercel deployment configuration.

## Features

- Animated multicolor typography, aurora lighting, portrait parallax and scroll progress.
- Responsive navigation, keyboard quick navigation (Ctrl/Cmd + K), light/dark themes, and reduced-motion support.
- Five filterable project cards with accessible case-study dialogs and clearly labeled conceptual illustrations.
- Education, experience, skills and development activity.
- Server-side GitHub and LeetCode metrics with clear unavailable states instead of fabricated fallback values.

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

Production verification:

```bash
npm run lint
npm run build
npm start
```

## Content and assets

- `src/components/project-data.ts`: project details, technology tags, statuses, source links and concept workflows.
- `src/app/page.tsx`: education, experience, about, skills and contact links.
- `src/components/Hero.tsx`: introduction, headline and profile links.
- `public/assets/profile-v2.webp`: supplied portrait.
- `src/app/globals.css`: layout, color system and animation behavior.

Review the institution, previous experience, and project status information before publishing. The new internship is not represented as confirmed experience. Project illustrations are conceptual, not screenshots; no unofficial model metrics or fabricated live data are displayed. The prior resume file was a placeholder and is no longer linked or served in this version. Add a verified, privacy-reviewed resume and credential links when available.

## Live stats

`GET /api/stats` retrieves public GitHub profile/repository and LeetCode data. Both providers may rate-limit or reject requests. Each result is shown independently; unavailable data is represented honestly as a dash and status feedback. The optional server-only Vercel environment variable `GITHUB_TOKEN` can help with GitHub access. Do not commit secrets or expose the token to the client.

## Deploy with Vercel

Develop and test on a separate branch. Push the branch to the existing repository to create a Vercel preview (if Git integration and preview deployments are enabled). Review the preview before merging through GitHub; Vercel's configured production branch will determine the live deployment. No new project or domain is necessary.
