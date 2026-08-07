# Kindshell Global

A Next.js App Router prototype for Kindshell Global: public marketing pages, student experience, mock AI Career Coach, jobs, mentorship and a CMS-style admin overview.

## Run locally

1. Install Node.js 20+ and run `npm install`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` plus the relevant provider keys.
3. Run `npx prisma generate && npx prisma db push`.
4. Run `npm run dev` and visit `http://localhost:3000`.

## Production integration points

- **Authentication:** add Auth.js and enforce roles in middleware for `/dashboard` and `/admin`.
- **Database/CMS:** `prisma/schema.prisma` supplies relational models for learning, credentials, jobs, booking, forum and editable content.
- **Payments, AI, and storage:** connect Stripe, a server-side LLM route, and Supabase Storage/Cloudinary/S3 with the included environment variables.

## Deployment

Deploy to Vercel and use Supabase, Neon or Railway PostgreSQL. Add every variable in `.env.example` to Vercel. No secrets are committed.

## Prototype scope

All public navigation, services and article routes work. The portal, chat, forms, job tracking and admin interface are functional demonstrations; connect the production integrations above before handling real user data, payments, or persisting content.
