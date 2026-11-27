"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { CONTACT } from "@/data/site";
import { topics } from "@/data/topics";

const EMPTY = { name: "", email: "", phone: "", company: "", topic: "", message: "", website: "" };

export function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const startedAt = useRef(0);
  const statusRef = useRef(null);

  useEffect(() => { startedAt.current = Date.now(); }, []);
  useEffect(() => { if (status === "sent" || status === "error") statusRef.current?.focus(); }, [status]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Your message didn't go through.");
      setStatus("sent");
      setForm(EMPTY);
    } catch (err) {
      setError(err.message || "Your message didn't go through.");
      setStatus("error");
    }
  };

  const field = "w-full rounded-xl border border-input bg-card px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring";
  const req = <span className="text-[hsl(var(--accent))]" aria-hidden> *</span>;

  if (status === "sent") {
    return (
      <div className="rounded-[28px] border border-border bg-card p-7 md:p-10 self-start" data-testid="form-sent">
        <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden />
        <h2 ref={statusRef} tabIndex={-1} className="mt-4 font-display text-2xl font-bold focus:outline-none" role="status">Thanks. Rex has your message.</h2>
        <p className="mt-3 text-foreground/75">He reads every one himself and will reply by email or phone. If it's urgent, call {CONTACT.phone}.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-semibold text-primary hover:underline">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative rounded-[28px] border border-border bg-card p-7 md:p-10 self-start" aria-describedby="form-note">
      <h2 className="font-display text-2xl font-bold">Write to Rex</h2>
      <p id="form-note" className="mt-2 text-sm text-foreground/75">Your message goes straight to Rex. He'll reply by email or phone.</p>
      <div className="mt-7 grid sm:grid-cols-2 gap-4">
        <label className="block"><span className="text-sm font-semibold">Your name{req}</span><input required maxLength={100} className={`${field} mt-1.5`} value={form.name} onChange={set("name")} autoComplete="name" data-testid="input-name" /></label>
        <label className="block"><span className="text-sm font-semibold">Work email{req}</span><input required type="email" maxLength={200} className={`${field} mt-1.5`} value={form.email} onChange={set("email")} autoComplete="email" data-testid="input-email" /></label>
        <label className="block"><span className="text-sm font-semibold">Phone</span><input type="tel" maxLength={40} className={`${field} mt-1.5`} value={form.phone} onChange={set("phone")} autoComplete="tel" data-testid="input-phone" /></label>
        <label className="block"><span className="text-sm font-semibold">Company</span><input maxLength={150} className={`${field} mt-1.5`} value={form.company} onChange={set("company")} autoComplete="organization" data-testid="input-company" /></label>
      </div>
      <label className="block mt-4"><span className="text-sm font-semibold">Biggest challenge right now</span>
        <select className={`${field} mt-1.5`} value={form.topic} onChange={set("topic")} data-testid="select-topic">
          <option value="">Choose one (optional)</option>
          {topics.map((t) => <option key={t.slug} value={t.short}>{t.short}</option>)}
          <option value="Something else">Something else</option>
        </select>
      </label>
      <label className="block mt-4"><span className="text-sm font-semibold">What's going on?{req}</span>
        <textarea required minLength={10} maxLength={5000} rows={5} className={`${field} mt-1.5 resize-y`} value={form.message} onChange={set("message")} placeholder="Team size, what you've tried, what you'd like to change..." data-testid="input-message" />
      </label>
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label>
      </div>
      <button type="submit" disabled={status === "sending"} className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--accent))] text-accent-foreground px-6 py-4 font-semibold hover:-translate-y-0.5 transition-transform disabled:opacity-70 disabled:hover:translate-y-0" data-testid="button-send">
        {status === "sending" ? <>Sending <Loader2 className="h-4 w-4 animate-spin" /></> : <>Send to Rex <ArrowRight className="h-4 w-4" /></>}
      </button>
      {status === "error" && (
        <p ref={statusRef} tabIndex={-1} className="mt-4 text-sm text-[hsl(var(--accent))] focus:outline-none" role="alert" data-testid="form-error">
          {error} Please try again, email <a className="underline font-semibold" href={CONTACT.mailto}>{CONTACT.email}</a> or call <a className="underline font-semibold" href={CONTACT.tel}>{CONTACT.phone}</a>.
        </p>
      )}
      <p className="mt-4 text-xs text-foreground/75">Rex uses your details only to reply to you. They aren't shared or added to a mailing list.</p>
    </form>
  );
}
