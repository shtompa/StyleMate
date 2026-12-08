import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "accent" | "subtle";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: "border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-secondary)]",
  accent: "border border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-primary)]",
  subtle: "border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)]",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em]",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
