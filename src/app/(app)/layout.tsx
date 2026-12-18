import { AppBottomNav, AppTopBar } from "@/components/app/AppNav";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <AppTopBar />
      <div className="border-b border-border bg-surface-2 px-5 py-2 text-center text-xs text-muted">
        <span className="font-semibold text-text">Preview with sample data.</span> Accounts and saved progress are connected
        in Phase 3.
      </div>
      <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-28 pt-8 sm:px-8 md:pb-16">
        {children}
      </main>
      <AppBottomNav />
    </>
  );
}
