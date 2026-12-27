"use client";
import Link from "next/link";
import { useRef } from "react";
import type { Product } from "@/data/products";
import { Floating } from "./ui";

export function ProductShelf({ items }: { items: Product[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement;
    el.scrollBy({ left: dir * (card.offsetWidth + 32), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const arrow = "flex size-13 items-center justify-center rounded-full bg-ox/7 text-ox transition-colors hover:bg-ox hover:text-paper";
  return (
    <section aria-labelledby="featured-heading">
      <div className="wrap flex items-end justify-between gap-6">
        <div>
          <h2 id="featured-heading" className="h2 text-ox">Often requested</h2>
          <p className="lead mt-4 max-w-xl">Examples of what buyers ask us to source. Availability is confirmed for every request.</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => move(-1)} aria-label="Previous products" className={arrow}><svg aria-hidden width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 8h-17M8 1.5C7.5 5 5 7.5 1.5 8 5 8.5 7.5 11 8 14.5" /></svg></button>
          <button type="button" onClick={() => move(1)} aria-label="Next products" className={arrow}><svg aria-hidden width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M1.5 8h17M12 1.5c.5 3.5 3 6 6.5 6.5-3.5.5-6 3-6.5 6.5" /></svg></button>
        </div>
      </div>
      <ul ref={ref} className="relative mt-8 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-pl-[max(1.25rem,calc((100vw-82rem)/2+3rem))] px-[max(1.25rem,calc((100vw-82rem)/2+3rem))] pb-6 [scrollbar-width:none]">
        {items.map((p, i) => (
          <li key={p.slug} className="group relative w-[min(78vw,23rem)] shrink-0 snap-start">
            <Floating src={p.image} alt={p.imageAlt} tone={i + 1} sizes="23rem" />
            <h3 className="mt-5 text-[1.45rem] text-ox"><Link href={`/products/${p.slug}`} className="hover:text-ember">{p.name}</Link></h3>
            <p className="mt-2 text-muted">{p.line}</p>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <Link href={`/request-a-quote?product=${encodeURIComponent(p.name)}`} className="tlink">Check Availability<span className="sr-only"> of {p.name}</span></Link>
              <Link href={`/products/${p.slug}`} className="font-semibold text-muted hover:text-ember">Details<span className="sr-only"> of {p.name}</span></Link>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
