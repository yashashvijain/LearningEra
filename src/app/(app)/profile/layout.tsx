import { Suspense } from "react";
import { ProfileHead } from "@/components/app/ProfileHead";
import { Scape } from "@/components/lv/Scape";
import { Loader } from "@/components/lv/bits";
import { requireLearner } from "@/lib/auth";

export default function ProfileLayout({ children }: LayoutProps<"/profile">) {
  return (
    <>
      <section className="page-head">
        <Scape name="home" />
        <div className="wrap">
          <Suspense fallback={<div style={{ height: 170 }} />}>
            <Head />
          </Suspense>
        </div>
      </section>
      <section className="band-tight tinted">
        <div className="wrap">
          <Suspense fallback={<Loader />}>{children}</Suspense>
        </div>
      </section>
    </>
  );
}

async function Head() {
  const me = await requireLearner("/profile");
  return <ProfileHead name={me.displayName} username={me.username} level={me.level} joined={me.joined} avatarUrl={me.avatarUrl} />;
}
