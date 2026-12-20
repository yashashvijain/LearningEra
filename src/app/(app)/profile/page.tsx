import { Suspense } from "react";
import type { Metadata } from "next";
import { ProfileView } from "@/components/app/ProfileView";
import { Loader } from "@/components/lv/bits";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <Suspense fallback={<Loader />}>
      <ProfileView />
    </Suspense>
  );
}
