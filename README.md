# R. Praveen Prakash — Personal Portfolio

A minimal, production-ready portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Resume PDF

The downloadable resume is served from `public/R_Praveen_Prakash_Resume.pdf` (generated via `scripts/generate-resume.mjs`). You can replace that file directly with any updated PDF keeping the same filename, or regenerate it via:

```bash
node scripts/generate-resume.mjs
```

## Contact Form Email Delivery (Vercel / Production)

`POST /api/contact` supports three server-side email transports via environment variables (see `.env.example`):

1. **Resend** (`RESEND_API_KEY`, optional `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`)
2. **SMTP / Nodemailer** (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`)
3. **Web3Forms** (`WEB3FORMS_ACCESS_KEY`)

If no provider credentials are set, the API returns HTTP `503` (`MAIL_NOT_CONFIGURED`) and the UI offers a pre-filled `mailto:` fallback so visitors can still send their message directly.

## Deploy on Vercel

Push to GitHub and import the repository into [Vercel](https://vercel.com/). Add your preferred contact environment variables in **Project Settings → Environment Variables**.
