"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/authentication/hooks/use-auth";
import { signupSchema, type SignupInput } from "@/features/authentication/schemas/auth.schema";

export function SignupForm() {
  const router = useRouter();
  const { signupMutation } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  async function onSubmit(values: SignupInput) {
    try {
      await signupMutation.mutateAsync({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      router.push("/profile");
      router.refresh();
    } catch {
      // Handled via signupMutation.error
    }
  }

  return (
    <PageContainer className="py-12 md:py-20">
      <div className="mx-auto max-w-md border border-[var(--border)] bg-[var(--bg-secondary)] p-8">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
          Join StyleMate
        </p>
        <h1 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
          Create Your Account
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Save outfits, sync your wishlist, and manage your personal style preferences.
        </p>

        {signupMutation.error ? (
          <p
            role="alert"
            className="mt-4 border border-[var(--accent)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--accent)]"
          >
            {signupMutation.error.message}
          </p>
        ) : null}

        <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="signup-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)]"
            >
              Full Name
            </label>
            <input
              id="signup-name"
              type="text"
              autoComplete="name"
              {...register("name")}
              className="w-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
            />
            {errors.name ? (
              <p className="mt-1 text-xs text-[var(--accent)]">{errors.name.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)]"
            >
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              {...register("email")}
              className="w-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
            />
            {errors.email ? (
              <p className="mt-1 text-xs text-[var(--accent)]">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)]"
            >
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              {...register("password")}
              className="w-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
            />
            {errors.password ? (
              <p className="mt-1 text-xs text-[var(--accent)]">{errors.password.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="signup-confirm"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)]"
            >
              Confirm Password
            </label>
            <input
              id="signup-confirm"
              type="password"
              autoComplete="new-password"
              {...register("confirmPassword")}
              className="w-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
            />
            {errors.confirmPassword ? (
              <p className="mt-1 text-xs text-[var(--accent)]">{errors.confirmPassword.message}</p>
            ) : null}
          </div>

          <Button type="submit" disabled={signupMutation.isPending} className="w-full">
            {signupMutation.isPending ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        <p className="mt-6 border-t border-[var(--border)] pt-4 text-center text-sm text-[var(--text-secondary)]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[var(--accent)] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </PageContainer>
  );
}
