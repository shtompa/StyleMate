"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Sliders } from "lucide-react";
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
        <div aria-busy="true" className="mx-auto max-w-3xl space-y-4">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-40 w-full" />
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
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
              Member Profile
            </p>
            <h1 className="font-serif text-4xl font-medium text-[var(--text-primary)]">
              {user.name}
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{user.email}</p>
          </div>

          <Button variant="outline" onClick={handleLogout} disabled={logoutMutation.isPending}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Logout
          </Button>
        </div>

        <form
          onSubmit={handleSave}
          className="space-y-5 border border-[var(--border)] bg-[var(--bg-secondary)] p-6"
        >
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em]"
              >
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={displayName}
                onChange={(e) => setNameDraft(e.target.value)}
                required
                className="w-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em]"
              >
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                value={displayEmail}
                onChange={(e) => setEmailDraft(e.target.value)}
                required
                className="w-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <Button type="submit" disabled={updateProfileMutation.isPending}>
            {updateProfileMutation.isPending ? "Saving..." : "Save Profile"}
          </Button>
        </form>

        <section className="border border-[var(--border)] bg-[var(--bg-primary)] p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              Saved Style Preferences
            </h2>
            <Link
              href="/profile/preferences"
              className="inline-flex items-center gap-1.5 border border-[var(--text-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] hover:bg-[var(--bg-secondary)]"
            >
              <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Preferences
            </Link>
          </div>

          {user.preferences ? (
            <div className="space-y-4 text-sm">
              <div>
                <span className="mr-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                  Styles:
                </span>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {user.preferences.styles.map((id) => (
                    <Badge key={id}>{FASHION_STYLES.find((s) => s.id === id)?.label ?? id}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <span className="mr-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                  Occasions:
                </span>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {user.preferences.occasions.map((id) => (
                    <Badge key={id} variant="subtle">
                      {OCCASIONS.find((o) => o.id === id)?.label ?? id}
                    </Badge>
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

        <div className="flex flex-wrap gap-4">
          <Link
            href="/wishlist"
            className="border border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] hover:border-[var(--text-primary)]"
          >
            View Saved Wishlist
          </Link>
          <Link
            href="/recommendations"
            className="border border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] hover:border-[var(--text-primary)]"
          >
            View Personalised Looks
          </Link>
        </div>
      </div>
    </PageContainer>
  );
}
