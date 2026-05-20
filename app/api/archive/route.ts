import { NextResponse } from "next/server";
import { archiveDocuments } from "@/data/archive";

export async function GET() {
  return NextResponse.json({ documents: archiveDocuments });
}
