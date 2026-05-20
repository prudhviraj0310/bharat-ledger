import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "green" | "amber" | "red" | "blue";

const variants: Record<BadgeVariant, string> = {
  neutral: "border-white/[0.12] bg-white/[0.08] text-ledger-text",
  green: "border-ledger-green/30 bg-ledger-green/10 text-ledger-green",
  amber: "border-ledger-amber/[0.35] bg-ledger-amber/10 text-ledger-amber",
  red: "border-ledger-red/[0.35] bg-ledger-red/10 text-ledger-red",
  blue: "border-ledger-blue/[0.35] bg-ledger-blue/10 text-ledger-blue"
};

export function Badge({
  className,
  variant = "neutral",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium uppercase tracking-[0.08em]",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
