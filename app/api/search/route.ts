import { NextResponse } from "next/server";
import { archiveDocuments } from "@/data/archive";
import { policies } from "@/data/policies";
import { timelineEvents } from "@/data/timeline";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").toLowerCase();
  const corpus = [
    ...archiveDocuments.map((item) => ({ type: "archive", id: item.id, title: item.title, summary: item.summary })),
    ...policies.map((item) => ({ type: "policy", id: item.id, title: item.title, summary: item.summary })),
    ...timelineEvents.map((item) => ({ type: "timeline", id: item.id, title: item.title, summary: item.context }))
  ];

  const results = q
    ? corpus.filter((item) => `${item.title} ${item.summary}`.toLowerCase().includes(q)).slice(0, 20)
    : corpus.slice(0, 20);

  return NextResponse.json({ query: q, results });
}
