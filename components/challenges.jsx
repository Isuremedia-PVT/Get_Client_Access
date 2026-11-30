"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { topics } from "@/data/topics";

export function Challenges() {
  const [active, setActive] = useState(topics[0].slug);
  const t = topics.find((x) => x.slug === active) ?? topics[0];
  const principle = t.principle.find((b) => b.kind === "p");
  return (
    <section id="challenges" className="bg-[hsl(212_58%_14%)] text-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="font-display text-4xl md:text-6xl font-extrabold max-w-3xl leading-[1]">Fifteen problems almost every head of sales has.</h2>
        <p className="mt-5 text-lg text-white/75 max-w-2xl">Pick the one that keeps you up. Each has a plain-language principle and steps you can run with your team this week.</p>
        <div className="mt-12 grid lg:grid-cols-[1.1fr_1fr] gap-8">
          <ul className="grid sm:grid-cols-2 gap-2">
            {topics.map((x) => (
              <li key={x.slug}>
                <button onClick={() => setActive(x.slug)} aria-pressed={active === x.slug} data-testid={`button-challenge-${x.slug}`}
                  className={`w-full text-left rounded-xl px-4 py-3 font-semibold transition-colors ${active === x.slug ? "bg-[hsl(var(--accent))] text-white" : "bg-white/5 hover:bg-white/10"}`}>
                  {x.short}
                </button>
              </li>
            ))}
          </ul>
          <div className="rounded-[20px] bg-background text-foreground p-8 md:p-10 lg:sticky lg:top-28 self-start" aria-live="polite">
            <span className="text-sm font-semibold text-primary">{t.category}</span>
            <h3 className="font-display text-3xl md:text-4xl font-bold mt-2 leading-tight">{t.question}</h3>
            <p className="mt-4 text-foreground/75">{t.symptom}</p>
            {principle && (
              <div className="mt-6 border-l-4 border-[hsl(var(--chart-2))] pl-5">
                <p className="text-sm font-semibold text-foreground/75">The principle</p>
                <p className="mt-1 text-lg">{principle.text}</p>
              </div>
            )}
            <Link href={`/resources/${t.slug}`} className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:text-[hsl(var(--accent))] transition-colors" data-testid={`link-challenge-read-${t.slug}`}>Read the playbook <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
