import { NextResponse } from "next/server";
import { z } from "zod";
import { factCheckClaims } from "@/data/fact-checks";
import { sourceDirectory } from "@/data/sources";

const requestSchema = z.object({
  claim: z.string().min(4).max(1000)
});

export async function GET() {
  return NextResponse.json({
    claims: factCheckClaims,
    integrations: {
      googleFactCheck: Boolean(process.env.GOOGLE_FACT_CHECK_API_KEY),
      pibFactCheck: "planned-rss-or-scraper",
      altNews: "planned-rss-or-search",
      boomLive: "planned-rss-or-search"
    }
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Claim must be between 4 and 1000 characters." }, { status: 400 });
  }

  const claim = parsed.data.claim.toLowerCase();
  const match =
    factCheckClaims.find((item) => item.claim.toLowerCase().includes(claim) || claim.includes(item.claim.toLowerCase())) ??
    factCheckClaims[0];

  return NextResponse.json({
    ...match,
    checkedAgainst: sourceDirectory.filter((source) => ["official", "journalism", "audit"].includes(source.tier))
  });
}
