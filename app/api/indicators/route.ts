import { NextResponse } from "next/server";
import { indicatorCaveat, indicatorSeries } from "@/data/indicators";
import { byPublisher } from "@/data/sources";
import { cacheJson } from "@/lib/integrations/redis";

export const runtime = "nodejs";

export async function GET() {
  const payload = await cacheJson("indicators:v1", 60 * 5, async () => ({
    caveat: indicatorCaveat,
    series: indicatorSeries,
    sources: [
      byPublisher("Ministry of Petroleum and Natural Gas"),
      byPublisher("Reserve Bank of India"),
      byPublisher("Open Government Data Platform India")
    ],
    status: "demo-seeded"
  }));

  return NextResponse.json(payload);
}
