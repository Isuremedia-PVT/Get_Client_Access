import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-28 text-center">
      <h1 className="font-display text-5xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-foreground/75">This link may be out of date. Try the home page or the playbooks.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="rounded-full bg-foreground text-background px-6 py-3 font-semibold" data-testid="link-404-home">Home</Link>
        <Link href="/resources" className="rounded-full border-2 border-foreground px-6 py-3 font-semibold" data-testid="link-404-resources">Playbooks</Link>
      </div>
    </section>
  );
}
