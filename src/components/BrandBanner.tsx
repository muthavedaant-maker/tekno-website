"use client";
import Link from "next/link";
import { useState } from "react";
import { brands, type Brand } from "@/data/brands";
import { BrandLogo } from "./BrandLogo";

const rowOne = brands.filter((_, i) => i < 15);
const rowTwo = brands.filter((_, i) => i >= 15);

function Row({ items, reverse }: { items: Brand[]; reverse?: boolean }) {
  const set = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} inert={copy} className={`flex items-center ${copy ? "marquee-copy" : "flex-nowrap motion-reduce:flex-wrap motion-reduce:justify-center"}`}>
      {items.map((b) => (
        <li key={b.slug}>
          <Link href={`/brands/${b.slug}`} aria-label={b.name} className="flex h-24 items-center gap-3.5 px-7 sm:px-10">
            <BrandLogo brand={b} />
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee ${reverse ? "marquee-rev" : ""}`}>
      <div className="marquee-track relative">
        {set(false)}
        {set(true)}
      </div>
    </div>
  );
}

export function BrandBanner() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="brands-heading" className={paused ? "brands-paused" : ""}>
      <div className="wrap mb-3 flex items-center justify-between gap-4">
        <h2 id="brands-heading" className="text-xl font-semibold tracking-tight text-ox">Brands We Source</h2>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className="marquee-pause flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.95rem] font-semibold text-muted hover:text-ember">
            <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              {paused ? <path d="M3 1.8v8.4L10 6Z" fill="currentColor" /> : <path d="M3 1.8v8.4M9 1.8v8.4" />}
            </svg>
            {paused ? "Play" : "Pause"}
          </button>
          <Link href="/brands" className="tlink hidden sm:inline">All brands</Link>
        </div>
      </div>
      <Row items={rowOne} />
      <Row items={rowTwo} reverse />
    </section>
  );
}
