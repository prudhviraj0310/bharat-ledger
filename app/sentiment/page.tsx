import Link from "next/link";
import { sentimentTopics } from "@/data/sentiment";
import { SourceLinks } from "@/components/source-links";
import { Badge } from "@/components/ui/badge";

export default function SentimentPage() {
  return (
    <main className="min-h-screen bg-ledger-ink px-4 py-10 text-ledger-text">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-ledger-amber hover:text-ledger-text">
          Bharat Ledger
        </Link>
        <h1 className="mt-6 font-display text-4xl font-semibold">Sentiment and Public Voice</h1>
        <p className="mt-3 max-w-3xl text-ledger-muted">
          Public discussion signals from Reddit, LinkedIn, YouTube, and other platforms are shown as sentiment, not as
          verified proof.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {sentimentTopics.map((topic) => (
            <article key={topic.id} className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
              <h2 className="font-display text-2xl font-semibold">{topic.topic}</h2>
              <p className="mt-2 text-sm text-ledger-muted">{topic.region}</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-md bg-white/[0.06] p-3">
                  <p className="text-xs uppercase tracking-[0.12em] text-ledger-muted">Trust</p>
                  <p className="mt-1 font-display text-2xl font-semibold">{topic.trustScore}</p>
                </div>
                <div className="rounded-md bg-white/[0.06] p-3">
                  <p className="text-xs uppercase tracking-[0.12em] text-ledger-muted">Sentiment</p>
                  <p className="mt-1 font-display text-2xl font-semibold">{topic.sentiment}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {topic.concerns.map((concern) => (
                  <Badge key={concern}>{concern}</Badge>
                ))}
              </div>
              <div className="mt-5">
                <SourceLinks sources={topic.discussionLinks} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
