import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandBanner } from "@/components/BrandBanner";
import { QuickQuote } from "@/components/forms/QuickQuote";
import { ProductShelf } from "@/components/ProductShelf";
import { Arrow, Floating, QuoteButton, Wave } from "@/components/ui";
import { WorldMap } from "@/components/WorldMap";
import { categories } from "@/data/categories";
import { featured } from "@/data/products";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const why = [
  { t: "International suppliers", d: "Reach stock beyond your local distributors.", p: "M24 6c10 0 18 8 18 18s-8 18-18 18S6 34 6 24 14 6 24 6ZM7 20c10 5 24 5 34 0M24 6c-9 11-9 25 0 36 9-11 9-25 0-36" },
  { t: "Volume pricing", d: "We negotiate cost and terms on every bulk order.", p: "M8 36c8 0 9-9 15-11S33 15 40 11M30 10c4 1 7 1 10 1 0 4 0 6 1 9M9 14c4-3 9-3 12 0" },
  { t: "Scarce parts", d: "Representatives often know of units that never appear online.", p: "M21 8c8 0 14 6 14 13s-6 13-14 13S7 28 7 21 13 8 21 8ZM31 31c3 4 6 7 10 9M15 21c0-3 3-6 6-6" },
  { t: "One representative", d: "The same person from first question to delivery.", p: "M24 7c5 0 8 4 8 8s-3 9-8 9-8-5-8-9 3-8 8-8ZM8 41c1-9 8-12 16-12s15 3 16 12" },
  { t: "One unit or thousands", d: "Bring a single system or a complete purchasing list.", p: "M24 6c5 3 11 5 16 7-1 8-1 14 0 21-5 3-11 5-16 8-5-3-11-5-16-8 1-7 1-13 0-21 5-2 11-4 16-7ZM8 13c5 3 11 5 16 7 5-2 11-4 16-7M24 20v22" },
  { t: "Shipping and paperwork", d: "Freight, documents and export checks, coordinated.", p: "M5 12c8-1 15-1 23 0v22M28 19c4 0 7 0 9 1 3 3 5 6 6 9v5h-5M5 12v22h5M20 34h9M15 30c3 0 5 2 5 4s-2 5-5 5-5-2-5-5 2-4 5-4ZM33 30c3 0 5 2 5 4s-2 5-5 5-5-2-5-5 2-4 5-4Z" },
];

const steps = [
  { t: "Submit requirements", d: "Send part numbers, quantities and a destination. A rough list is fine.", y: "lg:mt-24" },
  { t: "We source", d: "We ask supplier representatives directly about cost, stock and lead time.", y: "lg:mt-4" },
  { t: "Review your quote", d: "You see specifications, availability, price and estimated lead time.", y: "lg:mt-20" },
  { t: "Confirm and fulfill", d: "You approve, we complete the checks, then coordinate delivery.", y: "lg:mt-0" },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-clip lg:min-h-[min(58vw,60rem)]">
        <div className="hero-copy wrap relative z-10 pt-10 lg:pt-[clamp(2.5rem,5vw,5.5rem)]">
          <h1 className="h1 text-ox [text-wrap:wrap]">Global Technology <br className="hidden sm:block" />Sourcing. <br className="hidden sm:block" />Simplified.</h1>
          <p className="lead mt-6 max-w-[31rem]">
            Tekno Sales Corp helps businesses worldwide source enterprise hardware, AI infrastructure and consumer electronics through a global supplier network.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <QuoteButton />
            <Link href="/products" className="btn btn-soft">Explore Products</Link>
          </div>
        </div>
        <Image src="/img/hero.webp" alt="Illustration of servers, a graphics card and drives, with a ribbon of orange network cables sweeping across the page" width={2560} height={1463} preload sizes="(min-width: 1024px) 100vw, 170vw" className="hero-pic -z-10 -mt-[13vw] ml-[-62vw] w-[165vw] max-w-none sm:-mt-[30vw] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:ml-0 lg:w-full" />
      </section>

      <section aria-label="Why buyers choose Tekno" className="wrap relative z-10 mt-6 lg:mt-2">
        <ul className="grid gap-x-10 gap-y-3 text-lg font-semibold text-ox sm:grid-cols-3">
          {["U.S.-Based Distribution", "Global Sourcing Network", "Dedicated Account Support"].map((t) => (
            <li key={t} className="flex items-center gap-3 sm:justify-center sm:first:justify-start sm:last:justify-end">
              <svg aria-hidden viewBox="0 0 40 16" className="w-9 shrink-0 text-ember" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M2 11C9 11 11 4 19 4s10 8 19 6" /><path d="M2 14.5c8 0 10-7 17.5-7S29 14 38 13" opacity=".45" /></svg>
              {t}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 lg:mt-20"><BrandBanner /></div>

      <section aria-labelledby="products-heading" className="wrap mt-24 lg:mt-32">
        <div className="max-w-3xl">
          <h2 id="products-heading" className="h2 text-ox">Six categories, one place to ask</h2>
          <p className="lead mt-4">Every order is quoted to your exact specification, by a person.</p>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.slug} className={`group ${i % 3 === 1 ? "lg:mt-14" : ""}`}>
              <Floating src={c.image} alt={c.imageAlt} tone={i} />
              <h3 className="mt-5 text-[1.6rem] text-ox"><Link href={`/products/${c.slug}`} className="hover:text-ember">{c.name}</Link></h3>
              <p className="mt-2 text-muted">{c.line}</p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <Link href={`/products/${c.slug}`} className="tlink">Explore Products<span className="sr-only"> in {c.name}</span></Link>
                <Link href={`/request-a-quote?product=${encodeURIComponent(c.name)}`} className="font-semibold text-muted hover:text-ember">Request Pricing<span className="sr-only"> for {c.name}</span></Link>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="why-heading" className="relative mt-24 overflow-clip lg:mt-28">
        <Image src="/img/ribbon-a.webp" alt="" width={2200} height={931} sizes="(min-width: 1024px) 100vw, 60rem" className="ml-[50%] w-full min-w-[60rem] max-w-none -translate-x-1/2" />
        <div className="wrap relative -mt-[4vw]">
          <h2 id="why-heading" className="h2 max-w-3xl text-ox">Why buyers bring us the hard lists</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {why.map((w) => (
              <li key={w.t} className="flex gap-5">
                <svg aria-hidden viewBox="0 0 48 48" className="size-12 shrink-0 text-ember" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={w.p} /></svg>
                <div>
                  <h3 className="text-[1.3rem] text-ox">{w.t}</h3>
                  <p className="mt-1.5 text-muted">{w.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="relative isolate mt-24 overflow-clip bg-ox-deep text-[#f3dfd0] lg:mt-32">
        <Image src="/img/aisle.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-80" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(42_10_11/0.78),rgb(42_10_11/0.6)_45%,rgb(42_10_11/0.86))]" />
        <Wave flip className="top-[-1px] text-paper" />
        <div className="wrap pt-36 pb-40 lg:pt-52 lg:pb-56">
          <h2 id="how-heading" className="h2 max-w-2xl text-paper">How it works</h2>
          <p className="mt-4 max-w-xl text-xl leading-relaxed">People negotiate and approve every step. Nothing is bought until you confirm the quote.</p>
          <div className="relative mt-14 lg:mt-20">
            <svg aria-hidden viewBox="0 0 1200 160" preserveAspectRatio="none" className="absolute top-0 left-0 hidden h-40 w-full lg:block" fill="none">
              {["#f6e6d3", "#ecb088", "#d2602f"].map((c, i) => <path key={c} d={`M0 ${120 + i * 7}C120 ${124 + i * 7} 190 ${36 + i * 7} 320 ${36 + i * 7}S520 ${104 + i * 7} 640 ${100 + i * 7} 830 ${18 + i * 7} 960 ${18 + i * 7}s170 30 240 20`} stroke={c} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />)}
            </svg>
            <ol className="relative grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.t} className={s.y}>
                  <span className="flex size-14 items-center justify-center rounded-full bg-paper text-2xl font-bold text-ember">{i + 1}</span>
                  <h3 className="mt-5 text-[1.45rem] text-paper">{s.t}</h3>
                  <p className="mt-2 max-w-[17rem]">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
          <QuoteButton label="Start Your RFQ" className="btn-light mt-14 !min-h-15 !px-9 text-lg" />
        </div>
        <Wave variant={1} className="bottom-[-1px] text-paper" />
      </section>

      <section aria-labelledby="markets-heading" className="wrap mt-10 lg:mt-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="markets-heading" className="h2 text-ox">From Florida to your loading dock</h2>
          <p className="lead mt-4">We currently serve buyers in the United States, India, Singapore and Taiwan. Shipping elsewhere? Ask us. Supply depends on applicable export requirements.</p>
        </div>
        <div className="mt-8"><WorldMap /></div>
      </section>

      <div className="mt-24 lg:mt-32"><ProductShelf items={featured} /></div>

      <section aria-labelledby="sell-heading" className="wrap mt-24 grid items-center gap-10 lg:mt-32 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Image src="/img/warehouse.webp" alt="Illustration of palletized cartons between warehouse racks" width={1600} height={1000} sizes="(min-width: 1024px) 48rem, 92vw" className="sweep-l aspect-[4/3] w-full object-cover" />
        <div>
          <h2 id="sell-heading" className="h2 text-ox">Have Excess Technology Inventory?</h2>
          <p className="lead mt-5">Surplus stock, sealed electronics, open-box units and decommissioned servers all find buyers. Send a list and photos, and we will come back to you.</p>
          <Link href="/sell-to-us" className="btn btn-primary mt-8">Submit Your Inventory <Arrow /></Link>
        </div>
      </section>

      <section aria-labelledby="quote-heading" className="relative mt-24 lg:mt-32">
        <Wave className="top-0 text-sand" />
        <div className="absolute inset-x-0 top-[calc(clamp(3rem,8vw,7.5rem)-1px)] -bottom-[clamp(3rem,8vw,7.5rem)] bg-sand" />
        <div className="wrap relative grid gap-12 pt-28 pb-16 lg:grid-cols-[1fr_1.45fr] lg:gap-20 lg:pt-44 lg:pb-24">
          <div>
            <h2 id="quote-heading" className="h2 text-ox">Tell Us What You Need. We’ll Source It.</h2>
            <p className="lead mt-5">One part number is enough to start. A representative will reply about pricing, availability and next steps.</p>
            <p className="mt-8 text-muted">Prefer to talk?</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-ox">
              <a href={site.phoneHref} className="hover:text-ember">{site.phone}</a><br />
              <a href={`mailto:${site.email}`} className="hover:text-ember">{site.email}</a>
            </p>
          </div>
          <div className="relative"><QuickQuote /></div>
        </div>
      </section>
    </>
  );
}
