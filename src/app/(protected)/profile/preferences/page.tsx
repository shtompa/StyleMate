import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { PreferencesForm } from "@/features/profile/components/preferences-form";

export const metadata: Metadata = buildPageMetadata({
  title: "Style Preferences",
  description: "Update your preferred fashion styles, occasions, budget, and colours.",
  path: "/profile/preferences",
});

export default function PreferencesPage() {
  return <PreferencesForm />;
}
