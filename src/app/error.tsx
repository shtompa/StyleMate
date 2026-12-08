"use client";

import { PageContainer } from "@/components/layout/page-container";
import { ErrorState } from "@/components/shared/error-state";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PageContainer className="py-16">
      <ErrorState
        title="Unable to render this page"
        message={error.message || "An unexpected error occurred."}
        onRetry={reset}
      />
    </PageContainer>
  );
}
