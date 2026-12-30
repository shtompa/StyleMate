"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowUpRight, LogOut, Sliders } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { useAuth } from "@/features/authentication/hooks/use-auth";
import { useProfile } from "@/features/profile/hooks/use-profile";
import { FASHION_STYLES, OCCASIONS } from "@/config/taxonomy";

export function ProfileView() {
  const router = useRouter();
  const { user, isLoading, logoutMutation } = useAuth();
  const { updateProfileMutation } = useProfile();

  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [emailDraft, setEmailDraft] = useState<string | null>(null);

  if (isLoading) {
    return (
      <PageContainer className="py-12">
        <div aria-busy="true" className="mx-auto max-w-4xl space-y-4">
          <Skeleton className="h-12 w-64 rounded-full" />
          <Skeleton className="h-44 w-full rounded-[24px]" />
        </div>
      </PageContainer>
    );
  }

  if (!user) {
    return (
      <PageContainer className="py-16">
        <ErrorState
          title="Session expired"
          message="Please sign in again to manage your profile."
          onRetry={() => router.push("/login?redirect=/profile")}
        />
      </PageContainer>
    );
  }

  const displayName = nameDraft ?? user.name;
  const displayEmail = emailDraft ?? user.email;
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    await updateProfileMutation.mutateAsync({ name: displayName, email: displayEmail });
  }

  async function handleLogout() {
    await logoutMutation.mutateAsync();
    router.push("/");
    router.refresh();
  }

  return (
    <PageContainer className="py-10 md:py-14">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-[var(--bg-secondary)] p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--text-primary)] font-serif text-2xl text-[var(--bg-primary)]">
              {initials}
            </div>
            <div>
              <p className="text-xs font-medium text-[var(--accent)]">Member profile</p>
              <h1 className="font-serif text-4xl font-normal tracking-[-0.02em] text-[var(--text-primary)]">
                {user.name}
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">{user.email}</p>
            </div>
          </div>

          <Button variant="outline" onClick={handleLogout} disabled={logoutMutation.isPending}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Logout
          </Button>
        </div>

        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-[24px] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-soft)]"
        >
          <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[var(--text-primary)]">
            Personal Information
          </h2>

          {updateProfileMutation.error ? (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-[14px] bg-[var(--accent-soft)] px-4 py-3 text-sm font-medium text-[var(--accent)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-semibold">Error: </span>
                {updateProfileMutation.error.message}
              </span>
            </p>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-name"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={displayName}
                onChange={(e) => setNameDraft(e.target.value)}
                required
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-base text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                value={displayEmail}
                onChange={(e) => setEmailDraft(e.target.value)}
                required
                className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-base text-[var(--text-primary)] transition-colors focus:bg-[var(--bg-primary)] sm:text-sm"
              />
            </div>
          </div>

          <Button type="submit" disabled={updateProfileMutation.isPending}>
            {updateProfileMutation.isPending ? "Saving..." : "Save Profile"}
          </Button>
        </form>

        <section className="rounded-[24px] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-soft)]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[var(--text-primary)]">
              Saved Style Preferences
            </h2>
            <Link
              href="/profile/preferences"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--bg-secondary)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
            >
              <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Preferences
            </Link>
          </div>

          {user.preferences ? (
            <div className="space-y-4 text-sm">
              <div>
                <span className="text-xs font-medium text-[var(--text-tertiary)]">Styles</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {user.preferences.styles.map((id) => (
                    <Badge key={id} variant="accent">
                      {FASHION_STYLES.find((s) => s.id === id)?.label ?? id}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs font-medium text-[var(--text-tertiary)]">Occasions</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {user.preferences.occasions.map((id) => (
                    <Badge key={id}>{OCCASIONS.find((o) => o.id === id)?.label ?? id}</Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">
              No saved preferences yet. Update your style preferences or take the Style Quiz.
            </p>
          )}
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/wishlist"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--bg-secondary)] px-6 py-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
          >
            View Saved Wishlist
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/recommendations"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--bg-secondary)] px-6 py-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
          >
            View Personalised Looks
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </PageContainer>
  );
}
