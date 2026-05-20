import { archiveDocuments } from "@/data/archive";
import { factCheckClaims } from "@/data/fact-checks";
import { policies } from "@/data/policies";
import { timelineEvents } from "@/data/timeline";
import type { SourceRef } from "@/lib/types";
import { scoreSources } from "@/lib/source-policy";

export type RetrievalHit = {
  id: string;
  title: string;
  body: string;
  sources: SourceRef[];
  score: number;
};

const corpus: RetrievalHit[] = [
  ...timelineEvents.map((event) => ({
    id: event.id,
    title: event.title,
    body: `${event.context} ${event.causes.join(" ")} ${event.decisions.join(" ")} ${event.longTermImpact} ${event.economicConsequences}`,
    sources: event.sources,
    score: scoreSources(event.sources)
  })),
  ...policies.map((policy) => ({
    id: policy.id,
    title: policy.title,
    body: `${policy.objective} ${policy.manifestoPromise} ${policy.implementationStatus} ${policy.summary} ${policy.criticism.join(" ")}`,
    sources: policy.sources,
    score: scoreSources(policy.sources)
  })),
  ...factCheckClaims.map((claim) => ({
    id: claim.id,
    title: claim.claim,
    body: `${claim.evidenceSummary} ${claim.opposingViewpoints.join(" ")}`,
    sources: claim.sources,
    score: scoreSources(claim.sources)
  })),
  ...archiveDocuments.map((document) => ({
    id: document.id,
    title: document.title,
    body: `${document.summary} ${document.tags.join(" ")}`,
    sources: document.sources,
    score: scoreSources(document.sources)
  }))
];

export function retrieveCivicContext(query: string, limit = 5) {
  const terms = query
    .toLowerCase()
    .split(/\W+/)
    .filter((term) => term.length > 2);

  return corpus
    .map((hit) => {
      const text = `${hit.title} ${hit.body}`.toLowerCase();
      const lexicalScore = terms.reduce((sum, term) => sum + (text.includes(term) ? 1 : 0), 0);
      return { ...hit, score: Number((hit.score + lexicalScore / Math.max(terms.length, 1)).toFixed(2)) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
