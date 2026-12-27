import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { CallToAction, Floating, PageIntro, QuoteButton } from "@/components/ui";
import { brands, getBrand } from "@/data/brands";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => brands.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBrand((await params).slug);
  return b ? { title: `${b.name} sourcing and bulk pricing`, description: `Request pricing and availability for ${b.name} products, including ${b.families.slice(0, 3).join(", ")}, from an independent U.S. distributor.`, alternates: { canonical: `/brands/${b.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const b = getBrand((await params).slug);
  if (!b) notFound();
  const cats = b.categories.map((c) => getCategory(c)!);
  const own = products.filter((p) => p.brand === b.slug);
  return (
    <>
      <PageIntro title={b.name} image={cats[0].image} alt={cats[0].imageAlt} tone={brands.indexOf(b)} crumbs={[{ href: "/brands", label: "Brands" }]}>
        <p>Send a part number or a full list and we will check pricing, availability and lead time for {b.name} products.</p>
        <QuoteButton product={b.name} />
      </PageIntro>
      <section className="wrap mt-10 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
        <div>
          <h2 className="h2 !text-[clamp(1.9rem,3.2vw,2.8rem)] text-ox">Product families</h2>
          <ul className="mt-6 border-t border-line">
            {b.families.map((f) => (
              <li key={f} className="border-b border-line"><Link href={`/request-a-quote?product=${encodeURIComponent(`${b.name} ${f}`)}`} className="flex min-h-16 items-center justify-between gap-4 py-3 text-xl font-semibold hover:text-ember">{f}<span className="text-base text-ember">Quote<span className="sr-only"> {f}</span></span></Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div aria-hidden className="flex h-32 items-center gap-4 [&_.logo-img]:!opacity-100 [&_.logo-img]:!filter-none"><BrandLogo brand={b} scale={1.35} /></div>
          <h2 className="h3 mt-6 text-ox">Found in</h2>
          <ul className="mt-3 space-y-2">{cats.map((c) => <li key={c.slug}><Link href={`/products/${c.slug}`} className="tlink">{c.name}</Link></li>)}</ul>
          <p className="mt-8 text-[0.95rem] text-muted">Tekno is an independent distributor. {b.name} is a trademark of its owner, shown to identify the products.</p>
        </div>
      </section>
      {own.length > 0 && (
        <section className="wrap mt-24">
          <h2 className="h2 text-ox">Often requested</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {own.map((p, i) => <li key={p.slug} className="group"><Floating src={p.image} alt={p.imageAlt} tone={i} /><h3 className="mt-4 text-[1.45rem] text-ox"><Link href={`/products/${p.slug}`} className="hover:text-ember">{p.name}</Link></h3><p className="mt-2 text-muted">{p.line}</p></li>)}
          </ul>
        </section>
      )}
      <CallToAction title={`Ask us about ${b.name}`} text="Include quantity, condition and destination so we can answer in one go." href={`/request-a-quote?product=${encodeURIComponent(b.name)}`} label="Request a Quote" />
    </>
  );
}
