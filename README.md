<div align="center">

# R. Praveen Prakash — Interactive 3D Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live_Site-Vercel-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://praveenprakash.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

</div>

## Problem & Solution

- **Problem:** Static developer resumes fail to showcase engineering craft, interactive frontend architecture, and live full-stack/AI project depth within seconds.
- **Solution:** A production **Next.js 16 + TypeScript** portfolio combining real-time **Three.js** 3D visuals, **Framer Motion** transitions, a typed project & credential catalog (`src/data/portfolio.ts`), a multi-provider server contact API, and automated PDF resume generation (`pdf-lib`).

---

## Key Features

- **Interactive 3D & Motion Architecture:** Custom `Hero3DScene`, `TechSpheres3D`, and reduced-motion-aware `MotionPrimitives` built with Three.js and Framer Motion.
- **Programmatic Resume PDF Pipeline:** Rebuilds `public/R_Praveen_Prakash_Resume.pdf` cleanly from code via `scripts/generate-resume.mjs` (`pdf-lib`).
- **Resilient Contact API (`POST /api/contact`):** Supports Resend, Nodemailer SMTP, and Web3Forms transports via `.env.example`, with a clean `mailto:` fallback when unconfigured.
- **SEO & Accessibility Ready:** Configured OpenGraph/Twitter metadata (`praveenprakash.vercel.app`), skip-to-content navigation, and custom typography (`Plus Jakarta Sans` + `JetBrains Mono`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 16 (App Router), React 19, TypeScript 5 |
| **UI, 3D & Animation** | Tailwind CSS v4, Three.js, Framer Motion, Lucide React |
| **Backend & Tooling** | Next.js Route Handlers, Nodemailer, `pdf-lib`, ESLint |

---

## Local Setup & Quick Start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure contact email environment variables
cp .env.example .env.local

# 3. (Optional) Regenerate downloadable PDF resume
node scripts/generate-resume.mjs

# 4. Run development server (http://localhost:3000)
npm run dev
```

---

## Live Deployment & Author

- **Live Portfolio:** [praveenprakash.vercel.app](https://praveenprakash.vercel.app)
- **Author:** [R. Praveen Prakash](https://github.com/praveen01-pr) · [LinkedIn](https://www.linkedin.com/in/praveenprakash04) · `ryakalapraveen4@gmail.com`
