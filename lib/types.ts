export type EvidenceTier = "official" | "audit" | "journalism" | "archive" | "public-discussion";

export type SourceRef = {
  title: string;
  url: string;
  publisher: string;
  tier: EvidenceTier;
  lastChecked?: string;
};

export type TimelineEvent = {
  id: string;
  era: string;
  year: string;
  title: string;
  context: string;
  causes: string[];
  decisions: string[];
  longTermImpact: string;
  economicConsequences: string;
  publicReactions: string;
  category: "ancient" | "colonial" | "post-independence" | "constitutional" | "economic" | "judiciary" | "election" | "crisis";
  sources: SourceRef[];
};

export type PolicyRecord = {
  id: string;
  title: string;
  status: "Active" | "Repealed" | "Partially Implemented" | "Under Review" | "Completed";
  objective: string;
  manifestoPromise: string;
  implementationStatus: string;
  budgetAllocated: string;
  beneficiaries: string;
  audits: string[];
  criticism: string[];
  successMetrics: string[];
  stateWiseImpact: Array<{ state: string; impact: number; note: string }>;
  summary: string;
  updates: Array<{ date: string; note: string }>;
  sources: SourceRef[];
};

export type IndicatorPoint = {
  year: string;
  petrolDelhi: number;
  petrolNepal: number;
  cpiInflation: number;
  unemployment: number;
  lpgCylinder: number;
};

export type FactCheckClaim = {
  id: string;
  claim: string;
  label: "Verified" | "Misleading" | "Disputed" | "Context Missing" | "False";
  confidence: number;
  evidenceSummary: string;
  opposingViewpoints: string[];
  sources: SourceRef[];
};

export type ManifestoPromise = {
  id: string;
  party: "BJP" | "INC" | "Regional";
  election: string;
  promise: string;
  status: "Fulfilled" | "Partially Fulfilled" | "Not Started" | "Unclear";
  fulfilledPercent: number;
  governmentAction: string;
  publicResponse: string;
  evidence: SourceRef[];
};

export type ArchiveDocument = {
  id: string;
  title: string;
  type: "Speech" | "Parliament Record" | "Court Judgment" | "Budget Speech" | "RTI" | "Policy Paper" | "Historical Document";
  year: string;
  summary: string;
  tags: string[];
  sources: SourceRef[];
};

export type SentimentTopic = {
  id: string;
  topic: string;
  trustScore: number;
  sentiment: number;
  region: string;
  concerns: string[];
  discussionLinks: SourceRef[];
};
