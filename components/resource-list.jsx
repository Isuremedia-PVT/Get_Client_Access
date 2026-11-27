"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, X } from "lucide-react";
import { topics, categories } from "@/data/topics";

const text = (bs) => bs.map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : [...b.head, ...b.rows.flat()].join(" "))).join(" ");

export function ResourceList() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return topics.filter((t) => (cat === "All" || t.category === cat) && (!s || `${t.question} ${t.short} ${t.symptom} ${text(t.issue)} ${text(t.principle)} ${text(t.practice)}`.toLowerCase().includes(s)));
  }, [q, cat]);

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 md:px-8 pt-10 pb-12 md:pt-16">
        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[0.95] max-w-4xl">15 sales problems and how to fix them</h1>
        <p className="mt-6 text-xl text-foreground/75 max-w-2xl">Each playbook covers the issue, the principle behind the fix and steps to run with your team.</p>
        <div className="mt-10 flex flex-col lg:flex-row gap-4 lg:items-center">
          <label className="relative flex-1 max-w-xl">
            <span className="sr-only">Search playbooks</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/75" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: forecast, referrals, ROI..." className="w-full rounded-full border border-input bg-card pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-ring" data-testid="input-search" />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {["All", ...categories].map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${cat === c ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"}`} data-testid={`button-filter-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{c}</button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm text-foreground/75" aria-live="polite">{list.length} of {topics.length} playbooks</p>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 pb-24">
        {list.length === 0 ? (
          <div className="rounded-[24px] border-2 border-dashed border-border p-12 text-center">
            <p className="font-display text-2xl font-bold">No playbooks match that search.</p>
            <p className="mt-2 text-foreground/75">Try another word or ask Rex about your situation.</p>
            <button onClick={() => { setQ(""); setCat("All"); }} className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 font-semibold" data-testid="button-clear-filters"><X className="h-4 w-4" />Clear filters</button>
          </div>
        ) : (
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {list.map((t) => (
              <li key={t.slug}>
                <Link href={`/resources/${t.slug}`} className="group h-full flex flex-col rounded-[20px] border border-border bg-card p-7 hover:border-primary transition-colors" data-testid={`card-resource-${t.slug}`}>
                  <span className="text-sm font-semibold text-primary">{t.category}</span>
                  <h2 className="font-display text-2xl font-bold mt-3 leading-tight group-hover:text-primary transition-colors">{t.question}</h2>
                  <p className="mt-4 text-foreground/75">{t.symptom}</p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-1 font-semibold text-primary">Read playbook <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
