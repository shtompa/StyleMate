import { formatINR } from "@/lib/utils";

interface PriceDisplayProps {
  amount: number;
  label?: string;
  className?: string;
}

export function PriceDisplay({ amount, label, className = "" }: PriceDisplayProps) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 ${className}`}>
      {label ? (
        <span className="text-xs font-medium uppercase tracking-[0.06em] text-[var(--text-secondary)]">
          {label}
        </span>
      ) : null}
      <span className="font-medium text-[var(--text-primary)]">{formatINR(amount)}</span>
    </span>
  );
}
