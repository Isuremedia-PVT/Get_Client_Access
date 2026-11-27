"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/brand/logo@2x.png";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/data/site";

const nav = [
  { label: "Services", href: "/#services" },
  { label: "Approach", href: "/#approach" },
  { label: "About Rex", href: "/#about" },
  { label: "Resources", href: "/resources" },
];

function NavItem({ href, label, onClick, className }) {
  const pathname = usePathname();
  const testId = `link-nav-${label.toLowerCase().replace(/\s/g, "-")}`;
  if (href.startsWith("/#")) {
    // Close the mobile menu before scrolling, otherwise the target moves once the menu collapses.
    // The menu locks body scroll; unlock it first so the unlock doesn't cancel the smooth scroll.
    // From other pages, Link navigates home and Next scrolls to the hash itself.
    const go = (e) => {
      onClick?.();
      if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      setTimeout(() => {
        document.body.style.overflow = "";
        document.querySelector(href.slice(1))?.scrollIntoView();
        history.pushState(null, "", href);
      }, 0);
    };
    return <Link href={href} onClick={go} className={className} data-testid={testId}>{label}</Link>;
  }
  return <Link href={href} onClick={onClick} className={className} data-testid={testId}>{label}</Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${scrolled || open ? "bg-background/95 backdrop-blur shadow-[0_1px_0_hsl(var(--border))]" : "bg-transparent"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 bg-primary text-primary-foreground px-3 py-2 rounded">Skip to content</a>
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-[88px] flex items-center justify-between gap-6">
        <Link href="/" className="shrink-0" data-testid="link-home" aria-label="Get Client Access home">
          <Image src={logo} width={137} height={64} sizes="137px" loading="eager" alt="Get Client Access" className="h-14 md:h-16 w-auto" />
        </Link>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-[15px] font-semibold">
          {nav.map((n) => (
            <NavItem key={n.href} {...n} className="relative text-foreground/80 hover:text-foreground transition-colors after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-[hsl(var(--accent))] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform" />
          ))}
          <Link href="/contact" data-testid="button-header-contact" className="rounded-full bg-[hsl(var(--foreground))] text-background px-5 py-2.5 hover:bg-primary transition-colors">Talk with Rex</Link>
        </nav>
        <button className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-border" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} data-testid="button-mobile-menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="md:hidden border-t border-border bg-background min-h-[calc(100dvh-88px)] px-5 py-8 rise">
          <ul className="space-y-1">
            {nav.map((n) => (
              <li key={n.href}><NavItem {...n} onClick={() => setOpen(false)} className="block font-display text-3xl font-bold py-3 border-b border-border" /></li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href="/contact" onClick={() => setOpen(false)} className="rounded-full bg-[hsl(var(--accent))] text-accent-foreground px-5 py-4 text-center font-semibold" data-testid="button-mobile-contact">Talk with Rex</Link>
            <a href={CONTACT.tel} className="rounded-full border border-border px-5 py-4 text-center font-semibold">Call {CONTACT.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[hsl(212_58%_11%)] text-[hsl(40_30%_92%)]">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-bold">Get Client Access</p>
          <p className="mt-4 text-[hsl(40_20%_75%)] max-w-md">Get Client Access is Rex Brown's sales management practice for heads of B2B sales and heads of sales training at medium and large organizations.</p>
        </div>
        <div>
          <p className="font-semibold text-[hsl(193_100%_60%)]">Explore</p>
          <ul className="mt-4 space-y-2">
            {nav.map((n) => <li key={n.href}><NavItem {...n} className="hover:text-[hsl(193_100%_60%)] transition-colors" /></li>)}
            <li><Link href="/contact" className="hover:text-[hsl(193_100%_60%)] transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-[hsl(193_100%_60%)]">Contact Rex</p>
          <ul className="mt-4 space-y-3">
            <li><a href={CONTACT.tel} className="inline-flex items-center gap-2 hover:text-[hsl(193_100%_60%)]" data-testid="link-footer-phone"><Phone className="h-4 w-4" />{CONTACT.phone}</a></li>
            <li><a href={CONTACT.mailto} className="inline-flex items-center gap-2 hover:text-[hsl(193_100%_60%)] break-all" data-testid="link-footer-email"><Mail className="h-4 w-4" />{CONTACT.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-6 flex flex-col sm:flex-row justify-between gap-2 text-sm text-[hsl(40_20%_65%)]">
          <span>&copy; {new Date().getFullYear()} Get Client Access</span>
          <a href="#main" className="inline-flex items-center gap-1 hover:text-white">Back to top <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" /></a>
        </div>
      </div>
    </footer>
  );
}
