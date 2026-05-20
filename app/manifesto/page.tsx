import Link from "next/link";
import { manifestoPromises } from "@/data/manifestos";
import { SourceLinks } from "@/components/source-links";
import { Badge } from "@/components/ui/badge";

export default function ManifestoPage() {
  return (
    <main className="min-h-screen bg-ledger-ink px-4 py-10 text-ledger-text">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-ledger-amber hover:text-ledger-text">
          Bharat Ledger
        </Link>
        <h1 className="mt-6 font-display text-4xl font-semibold">Manifesto Tracker</h1>
        <p className="mt-3 max-w-3xl text-ledger-muted">
          Political promises are compared against government action, budgets, public response, and evidence records.
        </p>
        <div className="mt-8 grid gap-5">
          {manifestoPromises.map((promise) => (
            <article key={promise.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="blue">{promise.party}</Badge>
                <Badge variant={promise.status === "Fulfilled" ? "green" : promise.status === "Not Started" ? "red" : "amber"}>
                  {promise.status}
                </Badge>
                <span className="text-sm text-ledger-muted">{promise.election}</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold">{promise.promise}</h2>
              <div className="mt-5 h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-ledger-green" style={{ width: `${promise.fulfilledPercent}%` }} />
              </div>
              <p className="mt-4 text-sm leading-6 text-ledger-muted">{promise.governmentAction}</p>
              <p className="mt-2 text-sm leading-6 text-ledger-text/85">{promise.publicResponse}</p>
              <div className="mt-5">
                <SourceLinks sources={promise.evidence} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
