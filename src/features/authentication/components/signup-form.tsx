"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/shared/safe-image";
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
    <PageContainer className="py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-[28px] bg-[var(--bg-elevated)] shadow-[var(--shadow-float)] lg:grid-cols-12">
        <div className="relative hidden overflow-hidden lg:col-span-6 lg:block">
          <SafeImage
            src="/images/outfits/riviera-linen-atelier.jpg"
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
              Build your <span className="italic text-[var(--accent-obsidian)]">signature</span>{" "}
              wardrobe.
            </p>
            <p className="mt-2 text-sm text-white/80">
              Save complete outfit formulas and get tailored matches for every season.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-12 lg:col-span-6">
          <p className="mb-2 text-xs font-medium text-[var(--accent)]">Join StyleMate</p>
          <h1 className="font-serif text-4xl font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Create Your Account
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Save outfits, sync your wishlist, and manage your personal style preferences.
          </p>

          {signupMutation.error ? (
            <p
              role="alert"
              className="mt-4 rounded-[14px] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]"
            >
              {signupMutation.error.message}
            </p>
          ) : null}

          <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                {...register("name")}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
              {errors.name ? (
                <p className="mt-1.5 text-xs text-[var(--accent)]">{errors.name.message}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                {...register("email")}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
              {errors.email ? (
                <p className="mt-1.5 text-xs text-[var(--accent)]">{errors.email.message}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                {...register("password")}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
              {errors.password ? (
                <p className="mt-1.5 text-xs text-[var(--accent)]">{errors.password.message}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="signup-confirm"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Confirm Password
              </label>
              <input
                id="signup-confirm"
                type="password"
                autoComplete="new-password"
                {...register("confirmPassword")}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
              />
              {errors.confirmPassword ? (
                <p className="mt-1.5 text-xs text-[var(--accent)]">
                  {errors.confirmPassword.message}
                </p>
              ) : null}
            </div>

            <Button type="submit" size="lg" disabled={signupMutation.isPending} className="w-full">
              {signupMutation.isPending ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 border-t border-[var(--border)] pt-5 text-center text-sm text-[var(--text-secondary)]">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-[var(--accent)] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
