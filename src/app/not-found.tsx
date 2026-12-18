import { Mascot } from "@/components/mascot/Mascot";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh flex-col items-center justify-center gap-4 px-5 text-center">
      <Mascot mood="confused" size={88} />
      <h1 className="text-2xl font-bold">We couldn&apos;t find that page</h1>
      <p className="text-muted">It may have moved, or the link may be wrong.</p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </main>
  );
}
