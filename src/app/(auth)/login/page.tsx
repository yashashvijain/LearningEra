import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/forms/AuthCard";
import { LoginForm } from "@/components/forms/AuthForms";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      intro="Log in to continue where you left off."
      art="book"
      footer={
        <>
          New here?{" "}
          <Link href="/signup" className="font-semibold text-accent-ink hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}
