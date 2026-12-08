"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/authentication/hooks/use-auth";
import { loginSchema, type LoginInput } from "@/features/authentication/schemas/auth.schema";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/profile";
  const { loginMutation } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginInput) {
    try {
      await loginMutation.mutateAsync(values);
      router.push(redirectTarget);
      router.refresh();
    } catch {
      // Handled via loginMutation.error
    }
  }

  return (
    <PageContainer className="py-12 md:py-20">
      <div className="mx-auto max-w-md border border-[var(--border)] bg-[var(--bg-secondary)] p-8">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
          Welcome Back
        </p>
        <h1 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
          Sign In to StyleMate
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Demo account:{" "}
          <span className="font-medium text-[var(--text-primary)]">aarav@stylemate.in</span> /{" "}
          <span className="font-medium text-[var(--text-primary)]">Password123!</span>
        </p>

        {loginMutation.error ? (
          <p
            role="alert"
            className="mt-4 border border-[var(--accent)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--accent)]"
          >
            {loginMutation.error.message}
          </p>
        ) : null}

        <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)]"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
              className="w-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
            />
            {errors.email ? (
              <p className="mt-1 text-xs text-[var(--accent)]">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)]"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              {...register("password")}
              aria-invalid={Boolean(errors.password)}
              className="w-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
            />
            {errors.password ? (
              <p className="mt-1 text-xs text-[var(--accent)]">{errors.password.message}</p>
            ) : null}
          </div>

          <Button type="submit" disabled={loginMutation.isPending} className="w-full">
            {loginMutation.isPending ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <p className="mt-6 border-t border-[var(--border)] pt-4 text-center text-sm text-[var(--text-secondary)]">
          New to StyleMate?{" "}
          <Link href="/signup" className="font-semibold text-[var(--accent)] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </PageContainer>
  );
}
