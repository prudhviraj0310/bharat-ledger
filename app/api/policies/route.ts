import { NextResponse } from "next/server";
import { policies } from "@/data/policies";
import { cacheJson } from "@/lib/integrations/redis";

export const runtime = "nodejs";

export async function GET() {
  const payload = await cacheJson("policies:v1", 60 * 10, async () => ({ policies }));
  return NextResponse.json(payload);
}
