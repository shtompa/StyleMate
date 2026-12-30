import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { SignupForm } from "@/features/authentication/components/signup-form";

export const metadata: Metadata = buildPageMetadata({
  title: "Sign Up",
  description: "Create a StyleMate account to save outfits and personalise recommendations.",
  path: "/signup",
});

export default function SignupPage() {
  return <SignupForm />;
}
