import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getTopic, topics } from "@/data/topics";
import { Blocks } from "@/components/topic-blocks";
import { CtaBand } from "@/components/cta-band";
import { pageOg, SITE_URL } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = getTopic(slug);
  return t ? { title: t.question, description: t.symptom, alternates: { canonical: `/resources/${t.slug}` }, ...pageOg(t.question, t.symptom, `/resources/${t.slug}`) } : {};
}

export default async function Article({ params }) {
  const { slug } = await params;
  const t = getTopic(slug);
  if (!t) notFound();
  const idx = topics.indexOf(t);
  const prev = topics[(idx - 1 + topics.length) % topics.length];
  const next = topics[(idx + 1) % topics.length];
  const sections = [
    { id: "issue", label: "The issue", blocks: t.issue },
    { id: "principle", label: "The principle", blocks: t.principle },
    { id: "practice", label: "Put it into practice", blocks: t.practice },
  ];

  const url = `${SITE_URL}/resources/${t.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: t.question,
      description: t.symptom,
      articleSection: t.category,
      url,
      mainEntityOfPage: url,
      image: `${SITE_URL}/og.png`,
      author: { "@type": "Person", name: "Rex Brown" },
      publisher: { "@type": "Organization", name: "Get Client Access", logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo@2x.png` } },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources` },
        { "@type": "ListItem", position: 3, name: t.question, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <header className="bg-[hsl(212_58%_14%)] text-background">
          <div className="mx-auto max-w-5xl px-5 md:px-8 pt-10 pb-16 md:pt-14 md:pb-20">
            <Link href="/resources" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white" data-testid="link-back-resources"><ArrowLeft className="h-4 w-4" />All playbooks</Link>
            <p className="mt-8 text-sm font-semibold text-[hsl(193_100%_60%)]">Playbook {t.n} of 15 &middot; {t.category}</p>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mt-4 leading-[1]" data-testid="text-article-title">{t.question}</h1>
            <p className="mt-5 text-xl text-white/75">{t.symptom}</p>
          </div>
        </header>
        <div className="mx-auto max-w-5xl px-5 md:px-8 py-14 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-10">
          <nav aria-label="On this page" className="hidden md:block">
            <ul className="sticky top-28 space-y-3 text-sm">
              {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-foreground/75 hover:text-primary">{s.label}</a></li>)}
              <li className="pt-4 border-t border-border"><span className="text-foreground/75">Related service</span><p className="mt-1 font-semibold">{t.service}</p></li>
            </ul>
          </nav>
          <div className="min-w-0 space-y-14 max-w-2xl">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className={s.id === "principle" ? "rounded-[22px] bg-[hsl(var(--secondary))] p-7 md:p-9" : ""}>
                <h2 className="font-display text-2xl font-bold">{s.label}</h2>
                <div className="mt-4"><Blocks blocks={s.blocks} /></div>
              </section>
            ))}
            <aside className="rounded-[22px] border-2 border-foreground p-7">
              <p className="font-display text-2xl font-bold">Want help running this?</p>
              <p className="mt-2 text-foreground/75">Rex can sit in on calls, run the session and coach your managers through it. Related service: <strong>{t.service}</strong>.</p>
              <Link href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] text-accent-foreground px-5 py-3 font-semibold hover:-translate-y-0.5 transition-transform" data-testid="button-article-contact">Talk with Rex <ArrowRight className="h-4 w-4" /></Link>
            </aside>
          </div>
        </div>
        <nav aria-label="More playbooks" className="mx-auto max-w-5xl px-5 md:px-8 pb-20 grid sm:grid-cols-2 gap-4">
          <Link href={`/resources/${prev.slug}`} className="group rounded-[20px] border border-border p-6 hover:border-primary transition-colors" data-testid="link-prev-article"><span className="text-sm text-foreground/75 inline-flex items-center gap-1"><ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />Previous</span><p className="font-display font-bold text-lg mt-2">{prev.question}</p></Link>
          <Link href={`/resources/${next.slug}`} className="group rounded-[20px] border border-border p-6 sm:text-right hover:border-primary transition-colors" data-testid="link-next-article"><span className="text-sm text-foreground/75 inline-flex items-center gap-1">Next<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span><p className="font-display font-bold text-lg mt-2">{next.question}</p></Link>
        </nav>
      </article>
      <CtaBand />
    </>
  );
}
