"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/data/categories";
import { industries, solutions } from "@/data/services";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

type Item = { href: string; label: string; line?: string };
type Menu = { id: string; label: string; all?: Item; items: Item[] };

const menus: Menu[] = [
  { id: "products", label: "Products", all: { href: "/products", label: "All products" }, items: categories.map((c) => ({ href: `/products/${c.slug}`, label: c.name, line: c.examples[0].items.slice(0, 3).join(", ") })) },
  { id: "solutions", label: "Solutions", all: { href: "/solutions", label: "All solutions" }, items: solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name, line: s.line })) },
  { id: "industries", label: "Industries", all: { href: "/industries", label: "All industries" }, items: industries.map((s) => ({ href: `/industries/${s.slug}`, label: s.name, line: s.line })) },
];
const company: Menu = {
  id: "company",
  label: "Company",
  items: [
    { href: "/about", label: "About Tekno", line: "Who we are and how we work" },
    { href: "/quality", label: "Quality assurance", line: "Inspection, condition and warranty" },
    { href: "/compliance", label: "Trade compliance", line: "Export checks and documentation" },
    { href: "/contact", label: "Contact", line: site.phone },
  ],
};

export function Header() {
  const pathname = usePathname();
  // Keyed by path, so following a link closes every menu.
  return <HeaderInner key={pathname} pathname={pathname} />;
}

function HeaderInner({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) ref.current?.querySelector<HTMLElement>(`[aria-controls="menu-${open}"]`)?.focus();
      else if (mobile) toggle.current?.focus();
      setOpen(null);
      setMobile(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, mobile]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobile]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkCls = (on: boolean) => `flex min-h-11 items-center gap-1.5 rounded-full px-3.5 font-semibold transition-colors hover:text-ember ${on ? "text-ember" : "text-ink"}`;

  const drop = (m: Menu) => (
    <div key={m.id} className="relative">
      <button type="button" aria-expanded={open === m.id} aria-controls={`menu-${m.id}`} onClick={() => setOpen(open === m.id ? null : m.id)} className={linkCls(open === m.id || (m.all ? active(m.all.href) : m.items.some((i) => active(i.href))))}>
        {m.label}
        <svg aria-hidden width="10" height="7" viewBox="0 0 10 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${open === m.id ? "rotate-180" : ""}`}><path d="m1 1.2 4 4 4-4" /></svg>
      </button>
      {open === m.id && (
        <div id={`menu-${m.id}`} className={`menu-panel absolute top-[calc(100%+0.6rem)] left-0 rounded-[2rem] bg-[#fffdfa] p-3 shadow-[0_40px_80px_-30px_rgb(67_18_18/0.45)] ${m.items.length > 4 ? "grid w-[40rem] grid-cols-2" : "w-[21rem]"}`}>
          {m.items.map((i) => (
            <Link key={i.href} href={i.href} className="block rounded-[1.4rem] px-4 py-3 hover:bg-sand">
              <span className="block font-semibold text-ox">{i.label}</span>
              <span className="block text-[0.92rem] leading-snug text-muted">{i.line}</span>
            </Link>
          ))}
          {m.all && <Link href={m.all.href} className="col-span-full mx-4 my-3 w-fit tlink">{m.all.label}</Link>}
        </div>
      )}
    </div>
  );

  return (
    <header ref={ref} className="sticky top-0 z-50 bg-paper/92 backdrop-blur-md">
      <div className="wrap flex h-[4.75rem] items-center gap-2 nav:h-[5.25rem]">
        <Link href="/" aria-label="Tekno Sales Corp home" className="mr-auto nav:mr-6"><Logo /></Link>
        <nav aria-label="Main" className="mr-auto hidden items-center nav:flex">
          {menus.map(drop)}
          <Link href="/brands" className={linkCls(active("/brands"))}>Brands</Link>
          {drop(company)}
        </nav>
        <Link href="/sell-to-us" className={`mr-2 hidden nav:flex ${linkCls(active("/sell-to-us"))}`}>Sell to Us</Link>
        <Link href="/request-a-quote" className="btn btn-primary !min-h-11 !px-5 !py-2 sm:!px-6">
          <span className="sm:hidden">Quote</span>
          <span className="hidden sm:inline">Request a Quote</span>
        </Link>
        <button ref={toggle} type="button" aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(!mobile)} className="ml-1 flex size-11 items-center justify-center rounded-full text-ox nav:hidden">
          <span className="sr-only">{mobile ? "Close menu" : "Open menu"}</span>
          <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {mobile ? <path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5" /> : <path d="M3.5 8c5-2 9 2 17 0M3.5 16c5-2 9 2 17 0" />}
          </svg>
        </button>
      </div>
      {mobile && (
        <div id="mobile-menu" className="menu-panel absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto bg-paper nav:hidden">
          <nav aria-label="Mobile" className="wrap space-y-1 pt-3 pb-12">
            <Link href="/sell-to-us" className="mb-4 flex items-center justify-between rounded-[1.75rem] bg-blush px-5 py-4 text-ox">
              <span><span className="block text-xl font-bold">Sell to Us</span><span className="text-muted">Submit surplus inventory</span></span>
            </Link>
            {[...menus, company].map((m) => (
              <details key={m.id} name="mobile-nav" className="group border-b border-line">
                <summary className="flex min-h-14 list-none items-center justify-between text-xl font-semibold text-ox [&::-webkit-details-marker]:hidden">
                  {m.label}
                  <svg aria-hidden width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-open:rotate-180"><path d="m2 2 6 6 6-6" /></svg>
                </summary>
                <div className="pb-4">
                  {[...m.items, ...(m.all ? [m.all] : [])].map((i) => (
                    <Link key={i.href} href={i.href} className="flex min-h-11 items-center text-[1.05rem] text-muted">{i.label}</Link>
                  ))}
                </div>
              </details>
            ))}
            <Link href="/brands" className="flex min-h-14 items-center text-xl font-semibold text-ox">Brands</Link>
            <a href={site.phoneHref} className="tlink mt-4 inline-block">Call {site.phone}</a>
          </nav>
        </div>
      )}
    </header>
  );
}
