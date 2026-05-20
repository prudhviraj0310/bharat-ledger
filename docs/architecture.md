# Bharat Ledger Architecture

## Product Layers

1. Evidence archive
   - Speeches, Parliament records, judgments, budget speeches, RTI documents, policy papers, historical documents.
   - Stored in PostgreSQL with source references and optional vector IDs.

2. Search and retrieval
   - Elasticsearch indexes titles, summaries, tags, extracted text, and source metadata.
   - Vector database support can be added for semantic retrieval. The current `lib/ai/rag.ts` file is a lexical scaffold.

3. Civic intelligence APIs
   - `/api/timeline` returns governance timeline events.
   - `/api/indicators` returns public reality dashboard series.
   - `/api/fact-check` returns claim review records and accepts claim checks.
   - `/api/search` searches archive, policy, and timeline data.
   - `/api/assistant` returns an evidence-bound AI answer.

4. AI layer
   - Retrieval pulls relevant context.
   - The assistant receives source-tiered evidence.
   - The answer contract requires facts, opinions, opposing viewpoints, confidence, and citations.

5. Public voice layer
   - Reddit, YouTube, LinkedIn, and similar sources are stored as sentiment signals.
   - They should never override official evidence.

## Source Tiers

- Official: government, courts, RBI, ECI, official datasets.
- Audit: PRS, CAG, parliamentary committees, independent audits.
- Archive: historical records and digitized primary material.
- Journalism: fact-checking and reporting organizations.
- Public discussion: Reddit, LinkedIn, YouTube, comments, public debate.

## Production Ingestion Flow

1. Fetch data from source adapter.
2. Store raw payload with timestamp and checksum.
3. Normalize into domain tables.
4. Attach source references and quote-level citations.
5. Index in Elasticsearch.
6. Generate embeddings for RAG.
7. Run contradiction checks against existing claims.
8. Mark confidence and unresolved disputes.

## Political Neutrality Rules

- No party-positive or party-negative framing without evidence.
- No claim should be marked verified from a single public discussion source.
- Every policy record must show criticism and success metrics together.
- Economic comparisons must normalize date, geography, taxes, currency, and subsidy status.
- AI output must preserve uncertainty where evidence is incomplete.
