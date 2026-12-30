import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { PageContainer } from "@/components/layout/page-container";
import { EmptyState } from "@/components/shared/empty-state";

export const metadata: Metadata = buildPageMetadata({
  title: "Page Not Found",
  description: "The look or page you were looking for could not be found on StyleMate.",
  path: "/not-found",
});

export default function NotFoundPage() {
  return (
    <PageContainer className="py-20">
      <EmptyState
        title="Page not found"
        description="The look or page you were looking for could not be found."
        actionHref="/explore"
        actionLabel="Explore Outfits"
      />
    </PageContainer>
  );
}
