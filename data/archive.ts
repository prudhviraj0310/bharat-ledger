import type { ArchiveDocument } from "@/lib/types";
import { byPublisher } from "./sources";

export const archiveDocuments: ArchiveDocument[] = [
  {
    id: "constituent-assembly-debates",
    title: "Constituent Assembly Debates",
    type: "Historical Document",
    year: "1946-1950",
    summary:
      "Debates documenting constitutional design choices around rights, federalism, reservations, language, and institutions.",
    tags: ["constitution", "federalism", "rights"],
    sources: [byPublisher("Parliament of India")]
  },
  {
    id: "kesavananda-bharati",
    title: "Kesavananda Bharati v. State of Kerala",
    type: "Court Judgment",
    year: "1973",
    summary:
      "Landmark judgment establishing the basic structure doctrine, shaping the boundary between Parliament's amendment power and constitutional identity.",
    tags: ["judiciary", "constitution", "basic structure"],
    sources: [byPublisher("Supreme Court of India")]
  },
  {
    id: "1991-budget-speech",
    title: "1991 Budget Speech",
    type: "Budget Speech",
    year: "1991",
    summary:
      "A central document for understanding liberalization-era fiscal and industrial policy changes.",
    tags: ["economy", "liberalization", "budget"],
    sources: [byPublisher("Parliament of India"), byPublisher("Reserve Bank of India")]
  },
  {
    id: "gst-bill-records",
    title: "GST Legislative Records",
    type: "Parliament Record",
    year: "2016-2017",
    summary:
      "Parliamentary debates, constitutional amendment records, and council architecture behind GST rollout.",
    tags: ["tax", "federalism", "gst"],
    sources: [byPublisher("Parliament of India"), byPublisher("PRS Legislative Research")]
  }
];
