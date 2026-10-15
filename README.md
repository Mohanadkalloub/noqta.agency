# Noqta — Agency Website

Bilingual (English / Arabic RTL) agency site built with **Next.js 16**, **TypeScript** and **Tailwind CSS v4**.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en or /ar
npm run build      # production build
```

## Where things live

| What | File |
| --- | --- |
| All page text (EN / AR) | `src/i18n/dictionaries/en.ts`, `ar.ts` |
| WhatsApp, Calendly, social platforms | `src/lib/site.ts` |
| Colors & fonts | `src/app/globals.css` (`@theme`) |
| Pages | `src/app/[lang]/…` |
| Language redirect | `src/proxy.ts` |
| Contact form handler | `src/app/[lang]/contact/actions.ts` |

`ar.ts` is typed against `en.ts`, so TypeScript flags any missing translation.

## Environment variables

See `.env.example`. Set `NEXT_PUBLIC_SITE_URL` to your domain. To receive contact form
submissions by email, add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (free at resend.com);
without them, submissions only appear in the server / Vercel logs.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel → **Add New → Project** → import the repo (framework auto-detected).
3. Add the environment variables, then **Deploy**.
