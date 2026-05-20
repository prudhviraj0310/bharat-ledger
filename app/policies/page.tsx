import Link from "next/link";
import { policies } from "@/data/policies";
import { SourceLinks } from "@/components/source-links";
import { Badge } from "@/components/ui/badge";

export default function PoliciesPage() {
  return (
    <main className="min-h-screen bg-ledger-ink px-4 py-10 text-ledger-text">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-ledger-amber hover:text-ledger-text">
          Bharat Ledger
        </Link>
        <h1 className="mt-6 font-display text-4xl font-semibold">Policy Impact Engine</h1>
        <p className="mt-3 max-w-3xl text-ledger-muted">
          Policies are stored as evidence files with objectives, promises, budgets, audits, criticism, success metrics,
          state-wise impact, and update timelines.
        </p>
        <div className="mt-8 grid gap-5">
          {policies.map((policy) => (
            <article key={policy.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge variant={policy.status === "Active" ? "green" : "amber"}>{policy.status}</Badge>
                <span className="text-sm text-ledger-muted">{policy.updates.at(-1)?.date}</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold">{policy.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ledger-muted">{policy.objective}</p>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-ledger-amber">Manifesto link</p>
                  <p className="mt-2 text-sm leading-6 text-ledger-text/85">{policy.manifestoPromise}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-ledger-amber">Beneficiaries</p>
                  <p className="mt-2 text-sm leading-6 text-ledger-text/85">{policy.beneficiaries}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-ledger-amber">Criticism</p>
                  <p className="mt-2 text-sm leading-6 text-ledger-text/85">{policy.criticism.join(", ")}</p>
                </div>
              </div>
              <div className="mt-5">
                <SourceLinks sources={policy.sources} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
