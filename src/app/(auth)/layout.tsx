import { Scape } from "@/components/lv/Scape";
import { SiteNav } from "@/components/lv/SiteNav";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav />
      <main id="main" className="start">
        <Scape name="home" />
        {children}
      </main>
    </>
  );
}
