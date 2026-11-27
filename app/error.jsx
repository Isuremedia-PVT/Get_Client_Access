"use client";

export default function Error({ reset }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-28 text-center">
      <h1 className="font-display text-4xl font-extrabold">Something went wrong</h1>
      <p className="mt-4 text-foreground/70">This part of the page hit an error. The rest of the site is still working.</p>
      <button type="button" onClick={reset} className="mt-8 rounded-full bg-foreground text-background px-6 py-3 font-semibold">Try again</button>
    </section>
  );
}
