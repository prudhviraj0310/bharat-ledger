# Bharat Ledger

AI-powered civic intelligence and governance transparency platform for India.

Bharat Ledger is designed as a neutral public accountability dashboard that connects Indian history, governance evolution, policy decisions, manifesto promises, public schemes, economic changes, parliament and judiciary activity, fact-checking, and public sentiment.

## What Is Built

- Next.js 15 app router frontend with TypeScript and TailwindCSS
- Cinematic investigative dashboard landing page
- Governance timeline, policy impact engine, public reality dashboard, fact-check cards, manifesto tracker, AI assistant, archive, and sentiment views
- API routes for assistant, timeline, indicators, search, and fact-check workflows
- Prisma schema for PostgreSQL
- Redis cache helper
- Elasticsearch indexing helper
- OpenAI-backed civic assistant with no-key fallback
- Source-tier model that separates official evidence, audits, journalism, archives, and public discussion
- Docker Compose for PostgreSQL, Redis, and Elasticsearch

## Run Locally

```bash
npm install
cp .env.example .env
npm run dev
```

Optional infrastructure:

```bash
docker compose up -d
npm run prisma:generate
npm run prisma:migrate
npm run seed
```

## Important Integrity Rule

The current economic indicator values are demo-seeded for product development. Production ingestion must pull dated values from official sources such as PPAC, oil-marketing companies, RBI, MOSPI, data.gov.in, Nepal Oil Corporation, and preserve retrieval timestamps.

## AI Safety Contract

Every AI answer should:

- show sources
- indicate confidence
- provide opposing viewpoints
- separate facts from opinions
- avoid political propaganda
- treat Reddit, YouTube, LinkedIn, and other public sentiment as public voice, not proof

## Core Data Sources

- data.gov.in
- RBI DBIE
- Election Commission of India
- Parliament Digital Library
- Supreme Court judgments
- PRS Legislative Research
- PPAC
- PIB Fact Check
- Alt News
- BOOM Live
- Reddit and LinkedIn as discussion signals only
