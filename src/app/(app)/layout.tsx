import { SiteNav } from "@/components/lv/SiteNav";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav app />
      <main id="main">{children}</main>
    </>
  );
}
