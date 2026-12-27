import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction, Floating, PageIntro, QuoteButton } from "@/components/ui";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products we source",
  description: "Source AI and GPU infrastructure, enterprise servers, memory, storage, networking, components and consumer electronics through one independent U.S. distributor.",
  alternates: { canonical: "/products" },
};

export default function Products() {
  return (
    <>
      <PageIntro title="Tell us the part. We’ll find the stock.">
        <p>Browse by category, or skip straight to a quote if you already have a list. Products shown are examples of what we source, not live inventory.</p>
        <QuoteButton />
      </PageIntro>
      <ul className="wrap space-y-20 lg:space-y-8">
        {categories.map((c, i) => (
          <li key={c.slug} className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
            <div className={i % 2 ? "lg:order-2" : ""}><Floating src={c.image} alt={c.imageAlt} tone={i} sizes="(min-width: 1024px) 38rem, 92vw" /></div>
            <div>
              <h2 className="h2 !text-[clamp(1.9rem,3.2vw,2.9rem)] text-ox"><Link href={`/products/${c.slug}`} className="hover:text-ember">{c.name}</Link></h2>
              <p className="lead mt-4">{c.line}</p>
              <p className="mt-4 text-muted">{c.examples.flatMap((e) => e.items).slice(0, 6).join(", ")}</p>
              <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href={`/products/${c.slug}`} className="btn btn-soft">Explore {c.short}</Link>
                <Link href={`/request-a-quote?product=${encodeURIComponent(c.name)}`} className="tlink">Request Pricing</Link>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <section aria-labelledby="examples" className="wrap mt-24">
        <h2 id="examples" className="h2 text-ox">Product pages</h2>
        <ul className="mt-8 grid gap-x-10 border-t border-line sm:grid-cols-2">
          {products.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/products/${p.slug}`} className="block py-5 hover:text-ember">
                <span className="block text-xl font-semibold tracking-tight">{p.name}</span>
                <span className="text-muted">{p.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CallToAction title="Not sure of the exact part?" text="Describe the job. We will suggest a configuration and confirm it with you before quoting." second={{ href: "/contact", label: "Talk to us" }} />
    </>
  );
}
