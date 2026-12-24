import { SiteNav } from "@/components/lv/SiteNav";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav />
      <main id="main">{children}</main>
    </>
  );
}
