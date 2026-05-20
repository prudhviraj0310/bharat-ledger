import type { FactCheckClaim } from "@/lib/types";
import { byPublisher } from "./sources";

export const factCheckClaims: FactCheckClaim[] = [
  {
    id: "fuel-tax-components",
    claim: "Petrol is expensive only because crude oil is expensive.",
    label: "Context Missing",
    confidence: 0.78,
    evidenceSummary:
      "Retail fuel prices include crude costs, refining, freight, dealer commission, central excise, and state VAT. Crude matters, but tax structure and currency movements can materially change the pump price.",
    opposingViewpoints: [
      "Government view: taxes fund welfare and infrastructure, and volatility must be smoothed.",
      "Consumer view: tax pass-through can keep prices high even when crude prices soften."
    ],
    sources: [byPublisher("Ministry of Petroleum and Natural Gas"), byPublisher("Reserve Bank of India")]
  },
  {
    id: "gst-one-tax",
    claim: "GST made India a single-tax economy.",
    label: "Misleading",
    confidence: 0.71,
    evidenceSummary:
      "GST unified many indirect taxes, but India still has multiple slabs, cess categories, customs duties, local charges, income tax, and fuel products largely outside GST.",
    opposingViewpoints: [
      "Supporters point to a common market and input tax credit.",
      "Critics point to slab complexity and excluded items."
    ],
    sources: [byPublisher("PRS Legislative Research"), byPublisher("Open Government Data Platform India")]
  },
  {
    id: "1991-reforms-growth",
    claim: "The 1991 reforms alone created modern Indian growth.",
    label: "Context Missing",
    confidence: 0.69,
    evidenceSummary:
      "The reforms were a major structural break, but growth also depended on earlier public investments, demographics, global markets, services exports, and later policy choices.",
    opposingViewpoints: [
      "Market reform view: delicensing and openness unlocked productivity.",
      "Historical-institution view: earlier education, industry, and state capacity also mattered."
    ],
    sources: [byPublisher("Reserve Bank of India"), byPublisher("PRS Legislative Research")]
  }
];
