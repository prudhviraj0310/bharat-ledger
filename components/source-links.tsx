import type { SourceRef } from "@/lib/types";
import { Badge } from "./ui/badge";

const tierVariant = {
  official: "green",
  audit: "blue",
  journalism: "amber",
  archive: "neutral",
  "public-discussion": "red"
} as const;

export function SourceLinks({ sources }: { sources: SourceRef[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {sources.map((source) => (
        <a
          key={`${source.publisher}-${source.title}`}
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-ledger-muted transition hover:border-ledger-amber/50 hover:text-ledger-text"
        >
          <Badge variant={tierVariant[source.tier]} className="px-2 py-0.5 text-[10px]">
            {source.tier.replace("-", " ")}
          </Badge>
          <span>{source.publisher}</span>
        </a>
      ))}
    </div>
  );
}
