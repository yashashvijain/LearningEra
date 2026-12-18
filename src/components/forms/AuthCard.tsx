import { Illustration } from "@/components/illustrations/Illustration";

export function AuthCard({
  title,
  intro,
  art,
  children,
  footer,
}: {
  title: string;
  intro?: string;
  art: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-card border border-border bg-surface p-6 sm:p-8">
        <Illustration name={art} size={48} />
        <h1 className="mt-4 text-2xl font-bold tracking-tight">{title}</h1>
        {intro && <p className="mt-2 text-sm text-muted">{intro}</p>}
        <div className="mt-6">{children}</div>
      </div>
      {footer && <div className="mt-5 text-center text-sm text-muted">{footer}</div>}
    </div>
  );
}

export function FormNotice({ tone, children }: { tone: "info" | "error" | "success"; children: React.ReactNode }) {
  const tones = {
    info: "border-border-strong bg-surface-2 text-text",
    error: "border-danger/40 bg-danger-soft text-danger",
    success: "border-success/40 bg-success-soft text-success",
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`anim-rise rounded-[10px] border px-3.5 py-3 text-sm ${tones[tone]}`}>
      {children}
    </div>
  );
}
