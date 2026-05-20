import type { TimelineEvent } from "@/lib/types";
import { byPublisher } from "./sources";

export const timelineEvents: TimelineEvent[] = [
  {
    id: "mauryan-administration",
    era: "Ancient",
    year: "c. 321-185 BCE",
    title: "Mauryan imperial administration scales state capacity",
    context:
      "The Mauryan Empire built one of the subcontinent's earliest large administrative systems, linking revenue, officials, roads, trade, and law enforcement.",
    causes: ["Expansion across regions", "Need for revenue collection", "Trade-route protection"],
    decisions: ["Provincial administration", "Recorded edicts", "Centralized taxation and public works"],
    longTermImpact:
      "Created an early reference point for statecraft, welfare messaging, and ruler accountability through public inscriptions.",
    economicConsequences:
      "Organized agriculture, trade levies, mining, and transport corridors strengthened imperial revenue.",
    publicReactions:
      "Evidence comes mostly from inscriptions and later texts, so public reaction must be inferred cautiously.",
    category: "ancient",
    sources: [byPublisher("Government of India")]
  },
  {
    id: "company-rule-revenue",
    era: "Colonial",
    year: "1765-1858",
    title: "Company rule changes revenue extraction and political authority",
    context:
      "After receiving Diwani rights in Bengal, the East India Company became a revenue-collecting political power before direct Crown rule.",
    causes: ["Military victories", "Company fiscal pressure", "Fragmented regional authority"],
    decisions: ["Permanent Settlement", "Commercial crop incentives", "Administrative centralization"],
    longTermImpact:
      "Land revenue systems reshaped agrarian power, rural debt, famine vulnerability, and colonial governance patterns.",
    economicConsequences:
      "Revenue extraction prioritized fiscal stability for colonial administration over local resilience.",
    publicReactions:
      "Resistance appeared through peasant uprisings, regional rebellions, and later nationalist critique.",
    category: "colonial",
    sources: [byPublisher("Parliament of India")]
  },
  {
    id: "constitution-1950",
    era: "Republic",
    year: "1950",
    title: "Constitution creates democratic governance architecture",
    context:
      "India adopted a constitutional republic with parliamentary democracy, federalism, fundamental rights, and directive principles.",
    causes: ["Independence", "Partition trauma", "Need for democratic legitimacy", "Social justice goals"],
    decisions: ["Universal adult franchise", "Fundamental rights", "Independent judiciary", "Federal distribution of powers"],
    longTermImpact:
      "Established the legal grammar for elections, rights, reservations, emergency powers, judicial review, and welfare policy.",
    economicConsequences:
      "Enabled planned development, land reform debates, public-sector growth, and later market reform within constitutional limits.",
    publicReactions:
      "Broad participation was mediated through elected representation, press debate, and constitutional assembly proceedings.",
    category: "constitutional",
    sources: [byPublisher("Parliament of India"), byPublisher("Supreme Court of India")]
  },
  {
    id: "green-revolution",
    era: "Post-Independence",
    year: "1960s-1970s",
    title: "Green Revolution changes food security and regional inequality",
    context:
      "High-yield seeds, irrigation, procurement, fertilizer, and credit policies transformed foodgrain output in selected regions.",
    causes: ["Food shortages", "Dependence on imports", "Population growth", "Strategic food security concerns"],
    decisions: ["MSP procurement expansion", "Irrigation investment", "Input subsidies", "Research institutions"],
    longTermImpact:
      "Improved food security while deepening debates on groundwater stress, crop concentration, and uneven state benefits.",
    economicConsequences:
      "Raised farm productivity and procurement expenditure; created long-running subsidy and sustainability tradeoffs.",
    publicReactions:
      "Farmers in high-procurement regions benefited, while other regions challenged uneven access to irrigation and markets.",
    category: "economic",
    sources: [byPublisher("Open Government Data Platform India")]
  },
  {
    id: "emergency-1975",
    era: "Republic",
    year: "1975-1977",
    title: "Emergency tests civil liberties and institutional checks",
    context:
      "A national Emergency suspended many democratic freedoms and concentrated executive power.",
    causes: ["Political unrest", "Court judgment against the Prime Minister", "Internal security justification"],
    decisions: ["Press censorship", "Preventive detention", "Constitutional amendments", "Centralized executive action"],
    longTermImpact:
      "Remains a central case study in civil liberties, constitutional safeguards, media freedom, and judicial independence.",
    economicConsequences:
      "Policy execution became more centralized, but the democratic cost dominated later public assessment.",
    publicReactions:
      "Opposition movements, civil liberties groups, and voters responded sharply in the 1977 election.",
    category: "crisis",
    sources: [byPublisher("Parliament of India"), byPublisher("PRS Legislative Research")]
  },
  {
    id: "economic-reforms-1991",
    era: "Liberalization",
    year: "1991",
    title: "Balance-of-payments crisis leads to liberalization reforms",
    context:
      "India faced a severe external payments crisis and adopted reforms that reduced licensing, opened sectors, and changed trade and investment policy.",
    causes: ["Foreign exchange stress", "Fiscal deficit", "Oil shock", "Structural inefficiencies"],
    decisions: ["Industrial delicensing", "Rupee devaluation", "Trade liberalization", "Financial-sector reforms"],
    longTermImpact:
      "Changed the growth model, expanded private enterprise, and created new debates on inequality, labor, and welfare.",
    economicConsequences:
      "Higher growth over later decades, wider global integration, and more exposure to international market volatility.",
    publicReactions:
      "Supporters emphasized growth and opportunity; critics warned about inequality and reduced state protection.",
    category: "economic",
    sources: [byPublisher("Reserve Bank of India"), byPublisher("PRS Legislative Research")]
  },
  {
    id: "gst-2017",
    era: "Contemporary",
    year: "2017",
    title: "GST restructures indirect taxation",
    context:
      "The Goods and Services Tax replaced many central and state indirect taxes with a destination-based tax framework.",
    causes: ["Fragmented tax structure", "Interstate trade friction", "Compliance complexity"],
    decisions: ["GST Council", "Multiple tax slabs", "Input tax credit", "E-way bills"],
    longTermImpact:
      "Created a unified tax architecture while raising continuing questions about compliance burden and state compensation.",
    economicConsequences:
      "Formalization benefits and logistics gains coexist with transition costs for small businesses.",
    publicReactions:
      "Businesses sought simpler filing and rate rationalization; governments negotiated revenue sharing.",
    category: "economic",
    sources: [byPublisher("PRS Legislative Research"), byPublisher("Open Government Data Platform India")]
  }
];
