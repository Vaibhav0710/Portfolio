import Link from "next/link";
import { PERSON } from "@/lib/constants";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-16">
      <div className="card flex w-full max-w-xl flex-col items-start gap-4">
        <p className="label text-accent-text">404</p>
        <h1 className="font-display text-4xl font-semibold">Page not found</h1>
        <p className="text-muted">This address doesn&apos;t match anything on {PERSON.name}&apos;s site.</p>
        <Link href="/" className="btn btn-primary">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
