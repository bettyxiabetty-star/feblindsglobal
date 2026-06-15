# FEBlinds Global V2

Modern B2B website for FEBlinds Global, a window coverings manufacturer founded in 2004 with factory operations in Beijing, China.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS v4
- Ready for GitHub + Vercel deployment

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deployment

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL=https://feblindsglobal.com` when the domain is ready.
4. Bind `feblindsglobal.com` in Vercel Domains.

## Expansion Notes

- Product data lives in `src/lib/products.ts`.
- Shared page sections live in `src/components`.
- The contact page is structured for a future inquiry form, CRM handoff, or AI quotation workflow.
