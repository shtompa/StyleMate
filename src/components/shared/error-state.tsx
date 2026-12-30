import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ title = "Something went wrong", message, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-[var(--radius-card)] bg-[var(--accent-soft)]/70 px-6 py-12 text-center"
    >
      <AlertCircle className="mx-auto mb-3 h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
      <h3 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[var(--text-primary)]">
        <span className="sr-only">Error: </span>
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">{message}</p>
      {onRetry ? (
        <div className="mt-6">
          <Button variant="primary" onClick={onRetry}>
            Try again
          </Button>
        </div>
      ) : null}
    </div>
  );
}
