import type { Metadata } from "next";
import { AuthCard } from "@/components/forms/AuthCard";
import { ResetForm } from "@/components/forms/AuthForms";

export const metadata: Metadata = { title: "Choose a new password" };

export default function ResetPasswordPage() {
  return (
    <AuthCard title="Choose a new password" intro="You'll use it the next time you log in." art="name">
      <ResetForm />
    </AuthCard>
  );
}
