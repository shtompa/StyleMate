import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "accent" | "subtle" | "glass";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: "bg-[var(--bg-secondary)] text-[var(--text-secondary)]",
  accent: "bg-[var(--accent-soft)] text-[var(--accent)]",
  subtle: "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]",
  glass:
    "bg-[var(--glass-light)] text-[var(--text-primary)] backdrop-blur-md shadow-[var(--shadow-soft)]",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium tracking-[-0.005em]",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
