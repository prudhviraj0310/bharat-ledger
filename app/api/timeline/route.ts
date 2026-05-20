import { NextResponse } from "next/server";
import { timelineEvents } from "@/data/timeline";
import { cacheJson } from "@/lib/integrations/redis";

export const runtime = "nodejs";

export async function GET() {
  const events = await cacheJson("timeline:v1", 60 * 10, async () => timelineEvents);
  return NextResponse.json({ events });
}
