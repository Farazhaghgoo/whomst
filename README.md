# Whomst

> A viral personality quiz that tells you which cursed character you are.

Whomst matches you to one of 120+ characters via a vector-based scoring engine across 12 trait dimensions. Take ~30 unhinged questions, get a screenshottable result, share it everywhere.

## Status

This is the v1 vertical slice: 5 launch characters, 15 questions, full quiz → result → share flow with dynamic OG images. SEO character pages, landing polish, ads/analytics, E2E tests, and the perf pass land in subsequent phases.

## Tech stack

- **Framework:** Next.js 14 (App Router) + TypeScript strict mode
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL (Neon recommended) via Prisma
- **Cache / rate limit:** Upstash Redis
- **OG images:** `next/og` (edge runtime)
- **Validation:** Zod
- **Tests:** Vitest

## Local setup

Prerequisites: Node 20+, npm (or pnpm if you prefer — package.json works with both).

```bash
# 1. Install deps
npm install

# 2. Copy env template and fill in DB + Redis credentials
cp .env.example .env.local

# 3. Generate Prisma client + run migrations
npm run db:migrate

# 4. Validate content (characters + questions Zod-check)
npm run validate:content

# 5. Run dev server
npm run dev
```

Visit <http://localhost:3000>.

### Required services for local dev

- **Neon** (free tier): create a project, copy the pooled connection string into `DATABASE_URL` and the direct one into `DIRECT_URL`.
- **Upstash Redis** (free tier): create a Redis database, copy the REST URL + token.

Sentry, PostHog, Plausible, Resend, and AdSense are all feature-flagged off — leave their env vars empty for local dev.

## Project structure

```
app/                    Next.js App Router pages + API routes
  api/quiz/start        Sample question IDs for a session
  api/quiz/submit       Score answers, return short share code
  api/og/[code]         Dynamic OG image (edge)
  api/illustration/     Generated SVG illustrations per character
  quiz/                 The quiz runner
  result/[code]/        Shareable result page
components/             React components
  quiz/                 QuizRunner, QuizCard, ProgressBar
  result/               ResultHero, StatGrid, ShareCard, etc.
  ui/                   Generic UI primitives
content/                Quiz content (characters + questions)
  characters/           One file per character
  questions/            One file per question
  index.ts              Aggregates + Zod-validates everything at load
lib/
  quiz/                 Pure scoring engine + sampler
  share/                Short-code encoder
  db/                   Prisma client
  redis/                Upstash + Ratelimit
  analytics/            Event tracking (no-ops without keys)
prisma/
  schema.prisma
scripts/
  validate-content.ts
tests/                  Vitest unit tests
```

## Adding a character

1. Create `content/characters/your-slug.ts` exporting a `Character` object.
2. Fill every required field (the Zod schema enforces this).
3. `bestFriend` and `nemesis` must reference existing character slugs.
4. Run `npm run validate:content` — it'll fail loud if anything is off.
5. The character appears automatically in scoring + on the result page.

## Adding a question

1. Create `content/questions/your-id.ts` exporting a `Question` object with 4 options.
2. Each option carries a partial trait vector (which dimensions it nudges, by how much).
3. Run `npm run validate:content`.

## Notes on tooling

- This codebase uses **npm** by default. The plan called for pnpm — feel free to switch (`corepack enable pnpm && pnpm install`); the lockfile is `.gitignore`d either way.
- TypeScript is strict with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` on. Both are intentional and worth the friction.
- Quiz scoring runs **server-side only**. The client never sees the trait vectors or scoring weights — this prevents reverse-engineering for content farming.
