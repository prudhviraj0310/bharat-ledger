import { NextResponse } from "next/server";
import { z } from "zod";
import { answerCivicQuestion } from "@/lib/ai/civic-assistant";

export const runtime = "nodejs";

const requestSchema = z.object({
  question: z.string().min(3).max(1200)
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Question must be between 3 and 1200 characters." }, { status: 400 });
  }

  const answer = await answerCivicQuestion(parsed.data);
  return NextResponse.json(answer);
}
