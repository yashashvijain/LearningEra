import type { Metadata } from "next";
import { SettingsForm } from "@/components/app/SettingsForm";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Settings</h1>
      <SettingsForm />
    </div>
  );
}
