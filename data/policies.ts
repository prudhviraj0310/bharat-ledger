import type { PolicyRecord } from "@/lib/types";
import { byPublisher } from "./sources";

export const policies: PolicyRecord[] = [
  {
    id: "gst",
    title: "Goods and Services Tax",
    status: "Active",
    objective: "Create a unified indirect tax system and reduce cascading taxes across states.",
    manifestoPromise: "Tax reform and simpler national market commitments appeared across multiple political manifestos.",
    implementationStatus: "Implemented nationally with continuing rate, compliance, and council-led updates.",
    budgetAllocated: "Tax administration and compensation flows are tracked through Union and state budget documents.",
    beneficiaries: "Businesses using input credits, logistics networks, and consumers where cascading taxes reduced.",
    audits: ["CAG and parliamentary committee observations should be linked when ingested."],
    criticism: ["Multiple slabs", "Small-business compliance burden", "State compensation disputes"],
    successMetrics: ["Monthly GST collections", "Return filing compliance", "Logistics time reduction", "Tax-base expansion"],
    stateWiseImpact: [
      { state: "Maharashtra", impact: 78, note: "Large formal economy and high GST collection base." },
      { state: "Tamil Nadu", impact: 72, note: "Manufacturing-heavy state with rate and credit concerns." },
      { state: "Bihar", impact: 55, note: "Consumption-state benefits require fiscal transfer analysis." }
    ],
    summary:
      "GST is best judged as an institutional reform: it simplified some interstate trade barriers, but compliance design and federal revenue sharing remain disputed.",
    updates: [
      { date: "2017-07-01", note: "GST launched nationally." },
      { date: "2020-2022", note: "Compensation and pandemic-era revenue stress became major federal issues." }
    ],
    sources: [byPublisher("PRS Legislative Research"), byPublisher("Open Government Data Platform India")]
  },
  {
    id: "demonetization",
    title: "Demonetization",
    status: "Completed",
    objective: "Withdraw specified high-value currency notes to target black money, counterfeit notes, and cash-driven illicit activity.",
    manifestoPromise: "Linked to anti-corruption and formalization goals rather than a simple one-line manifesto promise.",
    implementationStatus: "Executed in 2016; aftereffects are assessed through RBI, economic surveys, and independent research.",
    budgetAllocated: "Operational costs appeared across printing, banking, cash logistics, and lost activity estimates.",
    beneficiaries: "Digital payment firms and formal channels saw adoption gains; informal workers faced disruption.",
    audits: ["RBI annual reports and parliamentary debate records are core sources."],
    criticism: ["Cash shortage", "Informal-sector damage", "Most currency returned to banks", "Unclear black-money impact"],
    successMetrics: ["Currency returned", "Digital transaction growth", "Tax-base changes", "Counterfeit detection"],
    stateWiseImpact: [
      { state: "Uttar Pradesh", impact: 60, note: "Large informal economy affected by cash withdrawal." },
      { state: "Kerala", impact: 52, note: "Remittance and banking penetration changed household impact patterns." },
      { state: "Delhi", impact: 68, note: "Digital adoption and service-sector disruption both visible." }
    ],
    summary:
      "The evidence record is mixed: digital transactions accelerated, but disruption costs and the black-money outcome require careful source-by-source separation.",
    updates: [
      { date: "2016-11-08", note: "Specified banknotes withdrawn." },
      { date: "2017-2018", note: "RBI return and printing data shaped the public evaluation." }
    ],
    sources: [byPublisher("Reserve Bank of India"), byPublisher("Parliament of India")]
  },
  {
    id: "aadhaar",
    title: "Aadhaar-linked welfare delivery",
    status: "Active",
    objective: "Use biometric identity to improve direct benefit transfers and reduce duplicate beneficiaries.",
    manifestoPromise: "Governments across terms linked digital identity to leakage reduction and welfare targeting.",
    implementationStatus: "Active across many schemes, with legal limits and privacy conditions shaped by court rulings.",
    budgetAllocated: "Scheme-level budgets vary; delivery impact should be traced by ministry and state.",
    beneficiaries: "Welfare recipients, DBT programs, banks, and administrative agencies.",
    audits: ["Supreme Court judgments", "CAG reports", "scheme audits", "academic field studies"],
    criticism: ["Exclusion risk", "Authentication failure", "Privacy concerns", "Centralized data governance"],
    successMetrics: ["DBT coverage", "Leakage reduction claims", "Authentication success", "Exclusion complaints"],
    stateWiseImpact: [
      { state: "Jharkhand", impact: 49, note: "Exclusion debates around food security and authentication." },
      { state: "Andhra Pradesh", impact: 74, note: "Early digital welfare infrastructure influenced delivery." },
      { state: "Rajasthan", impact: 58, note: "Field reports highlight both efficiency and denial risks." }
    ],
    summary:
      "Aadhaar policy cannot be scored only by savings claims; it needs a dual lens of delivery efficiency and rights-based exclusion safeguards.",
    updates: [
      { date: "2009", note: "UIDAI project initiated." },
      { date: "2018", note: "Supreme Court judgment set constitutional limits." }
    ],
    sources: [byPublisher("Supreme Court of India"), byPublisher("Open Government Data Platform India")]
  },
  {
    id: "nep-2020",
    title: "National Education Policy 2020",
    status: "Partially Implemented",
    objective: "Reform school and higher education structure, language policy, skills, and institutional governance.",
    manifestoPromise: "Education reform and learning outcomes were recurring manifesto commitments.",
    implementationStatus: "Framework announced; state and institution-level implementation varies.",
    budgetAllocated: "Education spending requires Union, state, and scheme-level tracking.",
    beneficiaries: "Students, teachers, higher education institutions, vocational learners, and research systems.",
    audits: ["Parliamentary questions", "state implementation reports", "education ministry releases"],
    criticism: ["Federal implementation gaps", "Language-policy concerns", "Funding gap", "Teacher capacity"],
    successMetrics: ["Learning outcomes", "GER in higher education", "dropout reduction", "teacher training coverage"],
    stateWiseImpact: [
      { state: "Karnataka", impact: 63, note: "Early higher-education implementation activity." },
      { state: "West Bengal", impact: 38, note: "Political and federal disagreement affected rollout." },
      { state: "Gujarat", impact: 61, note: "Skills and school reforms need district-level evidence." }
    ],
    summary:
      "NEP's real impact depends less on announcement quality and more on financing, state capacity, teacher training, and measurable learning outcomes.",
    updates: [
      { date: "2020-07-29", note: "NEP approved by Union Cabinet." },
      { date: "2023-2025", note: "Curriculum and university changes continued unevenly across states." }
    ],
    sources: [byPublisher("Open Government Data Platform India"), byPublisher("PRS Legislative Research")]
  }
];
