import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function confidenceLabel(value: number) {
  if (value >= 0.8) return "High";
  if (value >= 0.6) return "Medium";
  return "Low";
}
