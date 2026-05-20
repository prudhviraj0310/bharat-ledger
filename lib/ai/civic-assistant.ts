import OpenAI from "openai";
import { aiGuardrails } from "@/lib/source-policy";
import { retrieveCivicContext } from "./rag";

export type CivicAssistantPayload = {
  question: string;
};

export type CivicAssistantAnswer = {
  answer: string;
  confidence: number;
  facts: string[];
  opinions: string[];
  opposingViewpoints: string[];
  sources: Array<{ title: string; url: string; publisher: string }>;
};

const fallbackAnswer: CivicAssistantAnswer = {
  answer:
    "Retail fuel prices cannot be explained by crude price alone. A citizen-facing answer should compare crude cost, exchange rate, refining and freight, central excise, state VAT, dealer commission, subsidy decisions, and neighboring-country tax structures before making a political conclusion.",
  confidence: 0.72,
  facts: [
    "Pump prices combine market costs and taxes.",
    "Fuel comparisons with Nepal require currency, tax, subsidy, transport, and date normalization.",
    "Government revenue and consumer burden can both be true at the same time."
  ],
  opinions: [
    "Some citizens view high fuel tax as unfair during crude-price declines.",
    "Some policymakers defend fuel taxes as a revenue source for welfare and infrastructure."
  ],
  opposingViewpoints: [
    "Tax-policy view: high fuel duties stabilize public revenue.",
    "Consumer view: pump prices should fall faster when crude prices fall."
  ],
  sources: [
    {
      title: "Petroleum Planning & Analysis Cell",
      url: "https://ppac.gov.in/",
      publisher: "Ministry of Petroleum and Natural Gas"
    },
    {
      title: "Reserve Bank of India Database on Indian Economy",
      url: "https://dbie.rbi.org.in/",
      publisher: "Reserve Bank of India"
    }
  ]
};

export async function answerCivicQuestion({ question }: CivicAssistantPayload): Promise<CivicAssistantAnswer> {
  const context = retrieveCivicContext(question);
  const sources = context.flatMap((hit) => hit.sources).slice(0, 6);

  if (!process.env.OPENAI_API_KEY) {
    return {
      ...fallbackAnswer,
      sources: sources.map((source) => ({
        title: source.title,
        url: source.url,
        publisher: source.publisher
      }))
    };
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    temperature: 0.2,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: [
          "You are Bharat Ledger, a neutral civic intelligence assistant for India.",
          ...aiGuardrails,
          "Return only valid JSON with keys: answer, confidence, facts, opinions, opposingViewpoints."
        ].join("\n")
      },
      {
        role: "user",
        content: JSON.stringify({
          question,
          retrievedContext: context.map((hit) => ({
            title: hit.title,
            body: hit.body,
            score: hit.score,
            sources: hit.sources.map((source) => ({
              title: source.title,
              publisher: source.publisher,
              tier: source.tier,
              url: source.url
            }))
          }))
        })
      }
    ]
  });

  const parsed = JSON.parse(completion.choices[0]?.message.content ?? "{}") as Partial<CivicAssistantAnswer>;

  return {
    answer: parsed.answer ?? fallbackAnswer.answer,
    confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0.62,
    facts: parsed.facts ?? fallbackAnswer.facts,
    opinions: parsed.opinions ?? fallbackAnswer.opinions,
    opposingViewpoints: parsed.opposingViewpoints ?? fallbackAnswer.opposingViewpoints,
    sources: sources.map((source) => ({
      title: source.title,
      url: source.url,
      publisher: source.publisher
    }))
  };
}
