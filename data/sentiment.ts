import type { SentimentTopic } from "@/lib/types";
import { byPublisher } from "./sources";

export const sentimentTopics: SentimentTopic[] = [
  {
    id: "fuel-price-burden",
    topic: "Fuel price burden",
    trustScore: 42,
    sentiment: -31,
    region: "National / urban commuter-heavy states",
    concerns: ["Tax breakup clarity", "Crude pass-through", "Neighbor-country price comparison"],
    discussionLinks: [byPublisher("Reddit"), byPublisher("LinkedIn")]
  },
  {
    id: "jobs-and-exams",
    topic: "Jobs, recruitment, and exams",
    trustScore: 38,
    sentiment: -44,
    region: "Hindi belt, metro aspirant clusters",
    concerns: ["Vacancy delays", "Exam integrity", "Skill mismatch"],
    discussionLinks: [byPublisher("Reddit"), byPublisher("LinkedIn")]
  },
  {
    id: "digital-governance",
    topic: "Digital governance",
    trustScore: 63,
    sentiment: 18,
    region: "Urban and high-connectivity districts",
    concerns: ["Service access", "Privacy", "Exclusion of offline citizens"],
    discussionLinks: [byPublisher("Reddit"), byPublisher("LinkedIn")]
  }
];
