import { NextResponse } from "next/server";
import { sentimentTopics } from "@/data/sentiment";

export async function GET() {
  return NextResponse.json({
    topics: sentimentTopics,
    warning: "Public sentiment is a signal of concern, not proof of historical or economic claims."
  });
}
