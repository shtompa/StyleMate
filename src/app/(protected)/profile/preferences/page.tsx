import type { Metadata } from "next";
import { PreferencesForm } from "@/features/profile/components/preferences-form";

export const metadata: Metadata = {
  title: "Style Preferences",
  description: "Update your preferred fashion styles, occasions, budget, and colours.",
};

export default function PreferencesPage() {
  return <PreferencesForm />;
}
