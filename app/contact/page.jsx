import { Phone, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CONTACT, pageOg } from "@/data/site";

const description = "Call or email Rex Brown about your sales team. He'll tell you straight whether he can help and where he'd start.";

export const metadata = {
  title: "Contact Rex Brown",
  description,
  alternates: { canonical: "/contact" },
  ...pageOg("Contact Rex Brown | Get Client Access", description, "/contact"),
};

export default function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 pt-10 pb-24 md:pt-16 grid lg:grid-cols-[1fr_1.1fr] gap-14">
      <div>
        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[0.95]">Talk with Rex</h1>
        <p className="mt-6 text-xl text-foreground/75 max-w-lg">Tell him what's happening with your team. He'll tell you straight whether he can help and where he'd start.</p>
        <div className="mt-10 space-y-3">
          <a href={CONTACT.tel} className="group flex items-center gap-5 rounded-[20px] bg-[hsl(212_58%_14%)] text-background p-6 hover:bg-[hsl(212_58%_20%)] transition-colors" data-testid="link-contact-phone">
            <span className="h-12 w-12 rounded-full bg-[hsl(var(--accent))] grid place-items-center"><Phone className="h-5 w-5" /></span>
            <span><span className="block text-sm text-white/75">Call</span><span className="font-display text-2xl font-bold">{CONTACT.phone}</span></span>
          </a>
          <a href={CONTACT.mailto} className="group flex items-center gap-5 rounded-[22px] border border-border bg-card p-6 hover:border-primary transition-colors" data-testid="link-contact-email">
            <span className="h-12 w-12 rounded-full bg-[hsl(var(--secondary))] grid place-items-center"><Mail className="h-5 w-5 text-primary" /></span>
            <span className="min-w-0"><span className="block text-sm text-foreground/75">Email</span><span className="font-display text-xl md:text-2xl font-bold break-all">{CONTACT.email}</span></span>
          </a>
        </div>
        <p className="mt-8 text-foreground/75">If you're not happy with the services, you can cancel without penalties. There is no long-term agreement.</p>
      </div>

      <ContactForm />
    </section>
  );
}
