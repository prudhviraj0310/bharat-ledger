import { NextResponse } from "next/server";
import { manifestoPromises } from "@/data/manifestos";

export async function GET() {
  return NextResponse.json({ promises: manifestoPromises });
}
