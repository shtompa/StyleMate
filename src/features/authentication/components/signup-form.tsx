"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/shared/field-error";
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
      <div className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-[28px] bg-[var(--bg-elevated)] shadow-[var(--shadow-float)] lg:grid-cols-12">
        <div className="relative hidden overflow-hidden lg:col-span-6 lg:block">
          <SafeImage
            src="/images/outfits/riviera-linen-atelier.jpg"
            alt=""
            width={864}
            height={1152}
            className="h-full w-full object-cover object-top"
          />
          <div aria-hidden="true" className="scrim-editorial-bottom absolute inset-0" />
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
              className="mt-4 flex items-start gap-2 rounded-[14px] bg-[var(--accent-soft)] px-4 py-3 text-sm font-medium text-[var(--accent)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-semibold">Error: </span>
                {signupMutation.error.message}
              </span>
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
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "signup-name-error" : undefined}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-base text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] sm:text-sm"
              />
              <FieldError id="signup-name-error" message={errors.name?.message} />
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
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "signup-email-error" : undefined}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-base text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] sm:text-sm"
              />
              <FieldError id="signup-email-error" message={errors.email?.message} />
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
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "signup-password-error" : undefined}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-base text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] sm:text-sm"
              />
              <FieldError id="signup-password-error" message={errors.password?.message} />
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
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={errors.confirmPassword ? "signup-confirm-error" : undefined}
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-base text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] sm:text-sm"
              />
              <FieldError id="signup-confirm-error" message={errors.confirmPassword?.message} />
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
