# Portfolio Ioni Letellier

Site portfolio construit avec Next.js (App Router), TypeScript et Tailwind CSS.

## Demarrage local

```bash
npm install
npm run dev
```

Le site est accessible sur `http://localhost:3000`.

## Scripts utiles

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## SEO et indexation

Le projet expose nativement :

- `src/app/layout.tsx` : metadata SEO (title, description, Open Graph, Twitter, canonical, robots)
- `src/app/robots.ts` : `robots.txt`
- `src/app/sitemap.ts` : `sitemap.xml`

Tu peux definir l'URL publique avec `NEXT_PUBLIC_SITE_URL` (sinon fallback sur `https://ioni-letellier.fr`).

## Formulaire de contact (Resend)

Copie `.env.example` vers `.env.local`, puis renseigne :

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

Le formulaire envoie ensuite les messages via `POST /api/contact`.

### Configuration Vercel (important)

- Ajoute les variables dans Vercel (`Production`, `Preview`, `Development`) :
  - `RESEND_API_KEY`
  - `CONTACT_TO_EMAIL`
  - `CONTACT_FROM_EMAIL`
- Si tu utilises `onboarding@resend.dev`, Resend peut limiter l'envoi en mode test.
- Pour un envoi stable en production, configure un domaine expéditeur vérifié dans Resend et utilise-le dans `CONTACT_FROM_EMAIL`.
