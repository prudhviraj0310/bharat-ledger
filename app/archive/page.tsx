import Link from "next/link";
import { archiveDocuments } from "@/data/archive";
import { SourceLinks } from "@/components/source-links";
import { Badge } from "@/components/ui/badge";

export default function ArchivePage() {
  return (
    <main className="min-h-screen bg-ledger-ink px-4 py-10 text-ledger-text">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-ledger-amber hover:text-ledger-text">
          Bharat Ledger
        </Link>
        <h1 className="mt-6 font-display text-4xl font-semibold">History Archive</h1>
        <p className="mt-3 max-w-3xl text-ledger-muted">
          A searchable archive model for speeches, parliament records, judgments, budget speeches, RTI files, policy
          papers, and historical documents.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {archiveDocuments.map((document) => (
            <article key={document.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
              <div className="flex flex-wrap gap-2">
                <Badge variant="neutral">{document.type}</Badge>
                <Badge variant="amber">{document.year}</Badge>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold">{document.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ledger-muted">{document.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {document.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-ledger-muted">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5">
                <SourceLinks sources={document.sources} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
