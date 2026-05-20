import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/[0.15] bg-ledger-text px-4 py-2 text-sm font-semibold text-ledger-ink transition hover:border-ledger-amber/70 hover:bg-ledger-amber focus:outline-none focus:ring-2 focus:ring-ledger-amber/60 disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
      {...props}
    />
  );
}
