import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

/** Curved edge between two colour fields. Place inside a relative section. */
export function Wave({ className = "", flip = false, variant = 0 }: { className?: string; flip?: boolean; variant?: 0 | 1 }) {
  const d = variant
    ? "M0 74C210 8 420 4 700 52s520 62 740-22v92H0Z"
    : "M0 40c260 74 470 70 760 22S1240-14 1440 34v88H0Z";
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none absolute left-0 block h-[clamp(3rem,8vw,7.5rem)] w-full ${flip ? "rotate-180" : ""} ${className}`}>
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1.5 6h15M11.5 1.5C12 4 14 5.7 16.5 6 14 6.3 12 8 11.5 10.5" />
    </svg>
  );
}

export function QuoteButton({ product, label = "Request a Quote", className = "btn-primary" }: { product?: string; label?: string; className?: string }) {
  return (
    <Link href={product ? `/request-a-quote?product=${encodeURIComponent(product)}` : "/request-a-quote"} className={`btn ${className}`}>
      {label}
    </Link>
  );
}

export function Floating({ src, alt, tone = 0, sizes = "(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 90vw", priority = false }: { src: string; alt: string; tone?: number; sizes?: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[4/3]">
      <div className={`blob blob-${tone % 3}`} />
      <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="object-contain transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]" />
    </div>
  );
}

export function PageIntro({ title, children, image, alt = "", tone = 0, crumbs }: { title: string; children: ReactNode; image?: string; alt?: string; tone?: number; crumbs?: { href: string; label: string }[] }) {
  return (
    <header className="relative overflow-clip">
      <div className={`wrap grid items-center gap-10 pt-10 pb-14 lg:pt-14 lg:pb-20 ${image ? "lg:grid-cols-[1.05fr_1fr]" : ""}`}>
        <div className="max-w-2xl">
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-x-2 text-[0.95rem] text-muted">
              {crumbs.map((c) => (
                <span key={c.href} className="flex gap-2">
                  <Link href={c.href} className="hover:text-ember hover:underline underline-offset-4">{c.label}</Link>
                  <span aria-hidden>/</span>
                </span>
              ))}
            </nav>
          )}
          <h1 className="h1 !text-[clamp(2.5rem,5vw,4.6rem)] text-ox">{title}</h1>
          <div className="lead mt-6 space-y-7">{children}</div>
        </div>
        {image && (
          <div className="group">
            <Floating src={image} alt={alt} tone={tone} priority sizes="(min-width: 1024px) 38rem, 92vw" />
          </div>
        )}
      </div>
    </header>
  );
}

export function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-3.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3.5">
          <svg aria-hidden viewBox="0 0 24 24" className={`mt-0.5 size-6 shrink-0 ${light ? "text-peach" : "text-ember"}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 13c2 .8 3.7 2.6 4.7 4.8C11.2 12 14.6 7.8 19.5 5.5" />
          </svg>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Closing call to action used on inner pages */
export function CallToAction({ title, text, href = "/request-a-quote", label = "Start Your RFQ", second }: { title: string; text: string; href?: string; label?: string; second?: { href: string; label: string } }) {
  return (
    <section className="relative mt-16 overflow-clip lg:mt-24">
      <div className="wrap relative z-10 pb-6 text-center">
        <h2 className="h2 mx-auto max-w-3xl text-ox">{title}</h2>
        <p className="lead mx-auto mt-5 max-w-xl">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={href} className="btn btn-primary">{label}</Link>
          {second && <Link href={second.href} className="btn btn-soft">{second.label}</Link>}
        </div>
      </div>
      <Image src="/img/ribbon-b.webp" alt="" width={2000} height={800} sizes="100vw" className="-mb-[6vw] mt-[-2vw] w-full min-w-[56rem] max-w-none" />
    </section>
  );
}
