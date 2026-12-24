import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/forms/AuthCard";
import { LoginForm } from "@/components/forms/AuthForms";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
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
      <Suspense fallback={<LoginForm />}>
        <LoginWithParams searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function LoginWithParams({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  const q = await searchParams;
  const next = typeof q.next === "string" ? q.next : undefined;
  return <LoginForm next={next} notice={typeof q.error === "string" ? q.error : undefined} />;
}
