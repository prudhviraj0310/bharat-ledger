import type { ManifestoPromise } from "@/lib/types";
import { byPublisher } from "./sources";

export const manifestoPromises: ManifestoPromise[] = [
  {
    id: "housing-for-all",
    party: "BJP",
    election: "2014",
    promise: "Housing and basic services expansion for lower-income households.",
    status: "Partially Fulfilled",
    fulfilledPercent: 72,
    governmentAction: "PMAY and related housing programs expanded with state co-implementation.",
    publicResponse: "Beneficiary satisfaction varies by state, land status, completion quality, and urban service access.",
    evidence: [byPublisher("Open Government Data Platform India"), byPublisher("PRS Legislative Research")]
  },
  {
    id: "nyay-income-support",
    party: "INC",
    election: "2019",
    promise: "Minimum income support proposal for poor households.",
    status: "Not Started",
    fulfilledPercent: 0,
    governmentAction: "Not implemented nationally because the party did not form the Union government.",
    publicResponse: "Debate focused on fiscal cost, targeting, and welfare consolidation.",
    evidence: [byPublisher("Election Commission of India"), byPublisher("PRS Legislative Research")]
  },
  {
    id: "state-electricity-subsidy",
    party: "Regional",
    election: "State elections",
    promise: "Subsidized electricity or direct household relief.",
    status: "Unclear",
    fulfilledPercent: 44,
    governmentAction: "Implementation varies across states and requires state budget verification.",
    publicResponse: "Popular among households but contested on fiscal sustainability and distribution-company losses.",
    evidence: [byPublisher("Open Government Data Platform India")]
  }
];
