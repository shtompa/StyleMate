"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/shared/safe-image";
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
    <PageContainer className="py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-[28px] bg-[var(--bg-elevated)] shadow-[var(--shadow-float)] lg:grid-cols-12">
        <div className="relative hidden overflow-hidden lg:col-span-6 lg:block">
          <SafeImage
            src="/images/outfits/heritage-bandhgala-evening.jpg"
            alt=""
            width={864}
            height={1152}
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#161412]/78 via-[#161412]/15 to-transparent"
          />
          <div className="absolute inset-x-8 bottom-8 text-white">
            <p className="font-serif text-4xl font-normal leading-tight">
              Your wardrobe, <span className="italic text-[var(--accent-obsidian)]">curated.</span>
            </p>
            <p className="mt-2 text-sm text-white/80">
              Sync saved looks, style preferences, and personalized matches everywhere.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-12 lg:col-span-6">
          <p className="mb-2 text-xs font-medium text-[var(--accent)]">Welcome back</p>
          <h1 className="font-serif text-4xl font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Sign In to StyleMate
          </h1>
          <p className="mt-3 rounded-[14px] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
            Demo account:{" "}
            <span className="font-medium text-[var(--text-primary)]">aarav@stylemate.in</span> /{" "}
            <span className="font-medium text-[var(--text-primary)]">Password123!</span>
          </p>

          {loginMutation.error ? (
            <p
              role="alert"
              className="mt-4 rounded-[14px] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]"
            >
              {loginMutation.error.message}
            </p>
          ) : null}

          <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                {...register("email")}
                aria-invalid={Boolean(errors.email)}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
              {errors.email ? (
                <p className="mt-1.5 text-xs text-[var(--accent)]">{errors.email.message}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                {...register("password")}
                aria-invalid={Boolean(errors.password)}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
              {errors.password ? (
                <p className="mt-1.5 text-xs text-[var(--accent)]">{errors.password.message}</p>
              ) : null}
            </div>

            <Button type="submit" size="lg" disabled={loginMutation.isPending} className="w-full">
              {loginMutation.isPending ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          <p className="mt-6 border-t border-[var(--border)] pt-5 text-center text-sm text-[var(--text-secondary)]">
            New to StyleMate?{" "}
            <Link href="/signup" className="font-medium text-[var(--accent)] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
