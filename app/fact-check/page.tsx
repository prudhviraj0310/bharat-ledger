import Link from "next/link";
import { factCheckClaims } from "@/data/fact-checks";
import { SourceLinks } from "@/components/source-links";
import { Badge } from "@/components/ui/badge";
import { confidenceLabel } from "@/lib/utils";

export default function FactCheckPage() {
  return (
    <main className="min-h-screen bg-ledger-ink px-4 py-10 text-ledger-text">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-ledger-amber hover:text-ledger-text">
          Bharat Ledger
        </Link>
        <h1 className="mt-6 font-display text-4xl font-semibold">Fact-checking System</h1>
        <p className="mt-3 max-w-3xl text-ledger-muted">
          Claims are evaluated with transparent labels, confidence levels, evidence summaries, and opposing viewpoints.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {factCheckClaims.map((claim) => (
            <article key={claim.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge variant={claim.label === "False" ? "red" : claim.label === "Verified" ? "green" : "amber"}>
                  {claim.label}
                </Badge>
                <span className="text-sm text-ledger-muted">{confidenceLabel(claim.confidence)}</span>
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold leading-snug">{claim.claim}</h2>
              <p className="mt-3 text-sm leading-6 text-ledger-muted">{claim.evidenceSummary}</p>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-[0.12em] text-ledger-amber">Opposing viewpoints</p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-ledger-text/85">
                  {claim.opposingViewpoints.map((viewpoint) => (
                    <li key={viewpoint}>{viewpoint}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-5">
                <SourceLinks sources={claim.sources} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
