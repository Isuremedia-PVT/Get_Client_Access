import Link from "next/link";
import Image from "next/image";
import salesMeeting from "@/public/images/sales-meeting.webp";
import handshake from "@/public/images/handshake.webp";
import teamPlanning from "@/public/images/team-planning.webp";
import { ArrowRight, Check, Phone, Mail, ClipboardCheck, GraduationCap, Users, Workflow, TrendingUp, ShieldCheck } from "lucide-react";
import { Challenges } from "@/components/challenges";
import { services, approach, CONTACT } from "@/data/site";

export const metadata = { alternates: { canonical: "/" } };

const NAVY = "bg-[hsl(212_58%_14%)]";
const CYAN = "text-[hsl(193_100%_60%)]";
const SECTION = "py-24 md:py-32";
const WRAP = "mx-auto max-w-7xl px-5 md:px-8";
const H2 = "font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.02] tracking-tight";
const SERVICE_ICONS = { assessment: ClipboardCheck, training: GraduationCap, coaching: Users, smos: Workflow, forecasting: TrendingUp };

function Rule({ light = false }) {
  return <span className={`mb-6 block h-1 w-12 rounded-full ${light ? "bg-[hsl(193_100%_60%)]" : "bg-[hsl(var(--accent))]"}`} aria-hidden />;
}

function Hero() {
  const milestones = ["The buyer agreed there's a serious need", "The buyer said they're ready to change", "The buyer compared options", "The buyer made a decision"];
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(55%_65%_at_90%_15%,hsl(var(--secondary))_0%,transparent_70%)]" aria-hidden />
      <div className={`${WRAP} pt-12 pb-24 md:pt-20 md:pb-32 grid lg:grid-cols-[1.05fr_1fr] gap-16 lg:gap-12 items-center`}>
        <div className="rise">
          <h1 className="font-display font-extrabold text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[0.98] tracking-tight">
            Your sales team doesn't need <span className="whitespace-nowrap"><span className="relative inline-block whitespace-normal">another course<svg className="absolute left-0 top-1/2 w-full h-4 -translate-y-1/2" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden><path className="draw" d="M2 10 C80 2 200 14 298 5" stroke="hsl(var(--accent))" strokeWidth="5" fill="none" strokeLinecap="round" /></svg></span>.</span>
            <span className="block text-primary mt-3">It needs a partner in the field.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl leading-relaxed text-foreground/75 max-w-xl">
            Rex Brown works directly with heads of sales and sales training managers to diagnose what's actually stalling results, then develops and provides the right tools, and coaches your managers and reps on your own deals until the new habits hold.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="group inline-flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] text-accent-foreground px-7 py-4 font-semibold shadow-[0_14px_28px_-14px_hsl(12_78%_43%/0.8)] hover:bg-[hsl(12_78%_38%)] transition-colors" data-testid="button-hero-contact">Talk with Rex <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
            <a href="#challenges" className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/80 px-7 py-4 font-semibold hover:bg-foreground hover:text-background transition-colors" data-testid="button-hero-challenges">See common problems</a>
          </div>
        </div>

        <div className="relative lg:pl-12 pb-4 lg:pb-16">
          <Image src={teamPlanning} preload sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw" alt="A team reviewing sales charts around a table" className="w-full aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] object-cover rounded-[28px]" />
          <div className={`relative -mt-28 mx-4 sm:mx-10 lg:absolute lg:m-0 lg:left-0 lg:bottom-0 lg:w-[340px] rounded-[22px] ${NAVY} text-background p-6 md:p-7 shadow-[0_30px_60px_-20px_hsl(212_58%_14%/0.55)]`}>
            <p className="font-display text-xl font-bold leading-snug">Is that deal really in the pipeline?</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">Rex sets pipeline stages by what the buyer has done. Count a deal only when you can check the box.</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {milestones.map((m, i) => (
                <li key={m} className="flex gap-3 items-start border-t border-white/10 pt-3">
                  {i < 2
                    ? <span className="mt-0.5 h-5 w-5 shrink-0 rounded bg-[hsl(193_100%_60%)] grid place-items-center" aria-hidden><Check className="h-3.5 w-3.5 text-[hsl(212_58%_14%)]" strokeWidth={3} /></span>
                    : <span className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-[hsl(193_100%_60%)]" aria-hidden />}
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Difference() {
  const points = [
    "Starts with an assessment of your team and your buyers",
    "Uses your deals, your customers and your language",
    "Rex sits in on calls afterward and debriefs with your reps",
    "Managers get a coaching model and help using it",
    "One or two changes at a time so they stick",
  ];
  return (
    <section className={SECTION}>
      <div className={`${WRAP} grid lg:grid-cols-2 gap-14 lg:gap-20 items-center`}>
        <Image src={handshake} sizes="(min-width: 1280px) 570px, (min-width: 1024px) 45vw, 100vw" alt="Business people shaking hands in an office" className="order-last lg:order-first w-full aspect-[4/3] lg:aspect-[4/5] object-cover object-[50%_35%] rounded-[28px]" />
        <div>
          <Rule />
          <h2 className={H2}>Why Rex doesn't sell a standard course</h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/75">Off-the-shelf programs rarely fit the business, and salespeople can tell. Rex starts with how your customers buy and where your team gets stuck. Then he builds only the training and coaching that fixes it.</p>
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {points.map((p) => (
              <li key={p} className="flex gap-4 py-4 text-lg">
                <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-[hsl(var(--secondary))] text-primary grid place-items-center" aria-hidden><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ServiceBody({ s, dark }) {
  return (
    <>
      <p className={dark ? "text-white/75 leading-relaxed" : "text-foreground/75 leading-relaxed"}>{s.body}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {s.out.map((o) => <li key={o} className={`text-sm rounded-full px-3 py-1.5 ${dark ? "bg-white/10" : "bg-[hsl(var(--secondary))]"}`}>{o}</li>)}
      </ul>
    </>
  );
}

function Services() {
  const [first, ...rest] = services;
  const FirstIcon = SERVICE_ICONS[first.id];
  return (
    <section id="services" className={`${SECTION} bg-[hsl(var(--muted))]`}>
      <div className={WRAP}>
        <div className="grid md:grid-cols-[1fr_auto] gap-6 md:gap-12 items-end">
          <div><Rule /><h2 className={H2}>Five ways in. One plan.</h2></div>
          <p className="max-w-sm text-lg leading-relaxed text-foreground/75">Most engagements combine a few of these. Which ones, and in what order, comes out of the assessment.</p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-5">
          <article id={`service-${first.id}`} className={`md:col-span-2 rounded-[28px] ${NAVY} text-background p-8 md:p-12 grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-16`} data-testid={`card-service-${first.id}`}>
            <div>
              <span className="h-14 w-14 rounded-2xl bg-white/10 grid place-items-center" aria-hidden><FirstIcon className={`h-6 w-6 ${CYAN}`} /></span>
              <h3 className="mt-6 font-display text-3xl md:text-4xl font-bold leading-tight">{first.title}</h3>
              <p className={`mt-3 text-lg font-semibold ${CYAN}`}>{first.line}</p>
            </div>
            <div className="lg:pt-2"><ServiceBody s={first} dark /></div>
          </article>

          {rest.map((s) => {
            const Icon = SERVICE_ICONS[s.id] || Check;
            return (
              <article key={s.id} id={`service-${s.id}`} className="group rounded-[28px] bg-card border border-border p-8 md:p-10 flex flex-col hover:border-primary/40 hover:shadow-[0_24px_48px_-28px_hsl(212_58%_14%/0.4)] transition-[border-color,box-shadow] duration-300" data-testid={`card-service-${s.id}`}>
                <span className="h-12 w-12 rounded-2xl bg-[hsl(var(--secondary))] text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors" aria-hidden><Icon className="h-5 w-5" /></span>
                <h3 className="mt-6 font-display text-2xl md:text-[1.75rem] font-bold leading-tight">{s.title}</h3>
                <p className="mt-2 mb-5 text-primary font-semibold">{s.line}</p>
                <ServiceBody s={s} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className={SECTION}>
      <span id="Program" aria-hidden />
      <div className={`${WRAP} grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-24 items-start`}>
        <div className="lg:sticky lg:top-32">
          <Rule />
          <h2 className={H2}>Assess. Plan. Develop. Reinforce.</h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/75">Every topic Rex works on follows the same honest logic: name the issue, apply a principle, and put it into practice with your people.</p>
          <Image src={salesMeeting} sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw" alt="Sales leaders reviewing pipeline charts in a meeting" className="mt-10 w-full aspect-[4/3] object-cover object-[50%_60%] rounded-[28px]" />
        </div>
        <ol className="relative">
          <span className="absolute left-7 top-7 bottom-7 w-px bg-border" aria-hidden />
          {approach.map((a, i) => (
            <li key={a.k} className="relative flex gap-7 pb-12 last:pb-0">
              <span className={`relative z-10 h-14 w-14 shrink-0 rounded-full grid place-items-center font-display text-xl font-bold ${i === 0 ? "bg-[hsl(var(--accent))] text-accent-foreground" : "bg-background border-2 border-border text-primary"}`}>{i + 1}</span>
              <div className="pt-2.5">
                <p className="text-sm font-semibold text-primary">Step {i + 1}</p>
                <h3 className="mt-1 font-display text-3xl font-bold">{a.k}</h3>
                <p className="mt-3 text-lg leading-relaxed text-foreground/75 max-w-lg">{a.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={`${SECTION} bg-[hsl(var(--secondary))]`}>
      <span id="AboutUs" aria-hidden />
      <div className={`${WRAP} grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-24 items-start`}>
        <div className="lg:sticky lg:top-32">
          <Rule />
          <h2 className={H2}>About Rex Brown</h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
          <p>Rex founded Get Client Access to help owners and heads of B2B sales get more from the team they already have. He has worked with many sales organizations over nearly three decades.</p>
          <p>His view is simple. Most sales problems have a cause you can find, a principle that fixes it and a few steps your people can practice. He'd rather change two things that stick than ten that fade.</p>
          <p>When your managers don't have time to sit in on every call or coach every deal, Rex fills the gap and leaves them with routines they can keep running.</p>
          <p className="border-l-4 border-[hsl(var(--accent))] pl-5 font-display text-xl md:text-2xl font-bold leading-snug text-foreground">You work with Rex himself. He doesn't hand clients off to junior facilitators or a video library.</p>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section id="Guarantee" className={SECTION}>
      <div id="contact" className={WRAP}>
        <div className={`relative overflow-hidden rounded-[32px] ${NAVY} text-background px-7 py-14 md:px-16 md:py-20`}>
          <div className="absolute -right-24 -top-24 h-48 w-48 md:-right-28 md:-top-28 md:h-96 md:w-96 rounded-full bg-[hsl(var(--accent))]" aria-hidden />
          <div className="absolute right-20 top-56 h-24 w-24 rounded-full border-2 border-[hsl(193_100%_60%)] opacity-60 hidden lg:block" aria-hidden />
          <div className="relative max-w-2xl">
            <h2 className={H2}>Want to talk through your team?</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">Call or email Rex directly. The first conversation is about your situation, and there's no sales pitch.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact" className="group inline-flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] text-accent-foreground px-7 py-4 font-semibold hover:bg-[hsl(12_78%_38%)] transition-colors" data-testid="button-cta-contact">Contact Rex <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
              <a href={CONTACT.tel} className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-7 py-4 font-semibold hover:bg-white/10 transition-colors" data-testid="button-cta-call"><Phone className="h-4 w-4" />{CONTACT.phone}</a>
            </div>
            <div className="mt-12 flex gap-4 items-start border-t border-white/15 pt-8">
              <ShieldCheck className={`h-7 w-7 shrink-0 ${CYAN}`} aria-hidden />
              <div>
                <p className="font-display text-xl font-bold">Cancel anytime without penalty</p>
                <p className="mt-2 leading-relaxed text-white/75">If you're not happy with the services at any point, you can cancel without penalties. There is no long-term agreement.</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                  <a href={CONTACT.tel} className="inline-flex items-center gap-2 hover:text-[hsl(193_100%_60%)]" data-testid="link-promise-call"><Phone className="h-4 w-4" />{CONTACT.phone}</a>
                  <a href={CONTACT.mailto} className="inline-flex items-center gap-2 hover:text-[hsl(193_100%_60%)]" data-testid="link-promise-email"><Mail className="h-4 w-4" />{CONTACT.email}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Challenges />
      <Difference />
      <Services />
      <Approach />
      <About />
      <Closing />
    </>
  );
}
