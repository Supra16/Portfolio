# Suprathik Vinayakula — Portfolio

A basketball-inspired software engineering portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the deployed canonical URL. The site otherwise defaults to `https://suprathik.dev` for metadata generation.

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

## Deployment

Import the repository into Vercel, use the detected Next.js preset, and optionally configure `NEXT_PUBLIC_SITE_URL` to the production domain.
