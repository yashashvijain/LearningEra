import { SiteNav } from "@/components/lv/SiteNav";
import { Footer } from "@/components/lv/Footer";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteNav />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
