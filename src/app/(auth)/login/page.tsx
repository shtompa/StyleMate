import type { Metadata } from "next";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Skeleton } from "@/components/ui/skeleton";
import { LoginForm } from "@/features/authentication/components/login-form";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your StyleMate account.",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <PageContainer className="py-16">
          <Skeleton className="mx-auto h-80 max-w-md" />
        </PageContainer>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
