import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { ProfileView } from "@/features/profile/components/profile-view";

export const metadata: Metadata = buildPageMetadata({
  title: "Profile",
  description: "Manage your StyleMate profile and style preferences.",
  path: "/profile",
});

export default function ProfilePage() {
  return <ProfileView />;
}
