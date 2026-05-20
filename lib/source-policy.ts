import type { EvidenceTier, SourceRef } from "@/lib/types";

export const evidenceWeights: Record<EvidenceTier, number> = {
  official: 0.92,
  audit: 0.84,
  archive: 0.78,
  journalism: 0.68,
  "public-discussion": 0.36
};

export function scoreSources(sources: SourceRef[]) {
  if (sources.length === 0) return 0;
  const score = sources.reduce((sum, source) => sum + evidenceWeights[source.tier], 0) / sources.length;
  return Number(score.toFixed(2));
}

export function separateEvidence(sources: SourceRef[]) {
  return {
    proof: sources.filter((source) => source.tier !== "public-discussion"),
    publicVoice: sources.filter((source) => source.tier === "public-discussion")
  };
}

export const aiGuardrails = [
  "Do not produce political propaganda.",
  "Use neutral language and avoid party promotion.",
  "Separate facts, interpretations, and opinions.",
  "Cite source titles and publishers.",
  "Show confidence and uncertainty.",
  "Include opposing viewpoints when evidence is disputed.",
  "Never treat public sentiment as verified proof."
];
