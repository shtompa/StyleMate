import type { Metadata } from "next";
import { ProfileView } from "@/features/profile/components/profile-view";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your StyleMate profile and style preferences.",
};

export default function ProfilePage() {
  return <ProfileView />;
}
