import type { SourceRef } from "@/lib/types";

export const sourceDirectory: SourceRef[] = [
  {
    title: "Open Government Data Platform India",
    url: "https://data.gov.in/",
    publisher: "Government of India",
    tier: "official"
  },
  {
    title: "Petroleum Planning & Analysis Cell",
    url: "https://ppac.gov.in/",
    publisher: "Ministry of Petroleum and Natural Gas",
    tier: "official"
  },
  {
    title: "Reserve Bank of India Database on Indian Economy",
    url: "https://dbie.rbi.org.in/",
    publisher: "Reserve Bank of India",
    tier: "official"
  },
  {
    title: "Election Commission of India",
    url: "https://www.eci.gov.in/",
    publisher: "Election Commission of India",
    tier: "official"
  },
  {
    title: "Parliament Digital Library",
    url: "https://eparlib.nic.in/",
    publisher: "Parliament of India",
    tier: "archive"
  },
  {
    title: "Supreme Court of India Judgments",
    url: "https://www.sci.gov.in/judgements/",
    publisher: "Supreme Court of India",
    tier: "official"
  },
  {
    title: "PRS Legislative Research",
    url: "https://prsindia.org/",
    publisher: "PRS Legislative Research",
    tier: "audit"
  },
  {
    title: "PIB Fact Check",
    url: "https://factcheck.pib.gov.in/",
    publisher: "Press Information Bureau",
    tier: "official"
  },
  {
    title: "Alt News",
    url: "https://www.altnews.in/",
    publisher: "Alt News",
    tier: "journalism"
  },
  {
    title: "BOOM Live Fact Check",
    url: "https://www.boomlive.in/fact-check",
    publisher: "BOOM Live",
    tier: "journalism"
  },
  {
    title: "India governance discussions on Reddit",
    url: "https://www.reddit.com/search/?q=india%20governance%20policy",
    publisher: "Reddit",
    tier: "public-discussion"
  },
  {
    title: "Indian policy analysis on LinkedIn",
    url: "https://www.linkedin.com/search/results/content/?keywords=India%20governance%20policy",
    publisher: "LinkedIn",
    tier: "public-discussion"
  }
];

export function byPublisher(publisher: string) {
  return sourceDirectory.find((source) => source.publisher === publisher) ?? sourceDirectory[0];
}
