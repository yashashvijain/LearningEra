import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountPanel } from "@/components/app/AccountPanel";
import { SettingsForm } from "@/components/app/SettingsForm";
import { Loader } from "@/components/lv/bits";
import { requireLearner } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <section className="band">
      <div className="wrap">
        <h1 style={{ fontSize: "clamp(36px, 5vw, 52px)" }}>Settings</h1>
        <Suspense fallback={<Loader />}>
          <Settings />
        </Suspense>
      </div>
    </section>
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
