import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountPanel } from "@/components/app/AccountPanel";
import { SettingsForm } from "@/components/app/SettingsForm";
import { PageHead } from "@/components/lv/PageHead";
import { Loader } from "@/components/lv/bits";
import { requireLearner } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
    <PageHead title="Settings" sub="Your name, your daily goal and your account." />
    <section className="band tinted">
      <div className="wrap">
        <Suspense fallback={<Loader />}>
          <Settings />
        </Suspense>
      </div>
    </section>
    </>
  );
}

async function Settings() {
  const me = await requireLearner("/settings");
  const {
    data: { user },
  } = await (await createClient()).auth.getUser();
  return (
    <>
      <div className="settings">
        <SettingsForm displayName={me.displayName} dailyGoal={me.dailyGoalMinutes} username={me.username} email={user?.email ?? ""} />
      </div>
      <div style={{ marginTop: 30 }}>
        <AccountPanel username={me.username} />
      </div>
    </>
  );
}
