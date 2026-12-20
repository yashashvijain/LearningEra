import { SiteNav } from "@/components/lv/SiteNav";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav />
      <main id="main" className="start">
        {children}
      </main>
    </>
  );
}
