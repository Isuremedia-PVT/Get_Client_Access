import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { CONTACT } from "@/data/site";

export function CtaBand({ title = "Want to talk through your team?", sub = "Call or email Rex directly. The first conversation is about your situation, and there's no sales pitch." }) {
  return (
    <section className="bg-[hsl(var(--accent))] text-accent-foreground">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-[1.02]">{title}</h2>
          <p className="mt-4 text-lg">{sub}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="group inline-flex items-center gap-2 rounded-full bg-[hsl(212_58%_12%)] text-background px-6 py-4 font-semibold hover:bg-[hsl(212_58%_20%)] transition-colors" data-testid="button-cta-contact">Contact Rex <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
          <a href={CONTACT.tel} className="inline-flex items-center gap-2 rounded-full border-2 border-current px-6 py-4 font-semibold hover:bg-white/10 transition-colors" data-testid="button-cta-call"><Phone className="h-4 w-4" />{CONTACT.phone}</a>
        </div>
      </div>
    </section>
  );
}
