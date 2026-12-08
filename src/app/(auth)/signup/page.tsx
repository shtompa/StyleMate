import type { Metadata } from "next";
import { SignupForm } from "@/features/authentication/components/signup-form";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a StyleMate account to save outfits and personalise recommendations.",
};

export default function SignupPage() {
  return <SignupForm />;
}
