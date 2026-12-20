import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="start">
      <div className="start-card" style={{ textAlign: "center" }}>
        <p className="cjk" style={{ fontSize: 64, margin: 0 }} aria-hidden>
          ？
        </p>
        <h1>We couldn&apos;t find that page</h1>
        <p className="sub" style={{ margin: "0 auto 1.4em" }}>
          It may have moved, or the link may be wrong.
        </p>
        <Link href="/" className="btn btn-lg">
          Back to home
        </Link>
      </div>
    </main>
  );
}
