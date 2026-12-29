import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { CallToAction, PageIntro, QuoteButton } from "@/components/ui";
import { brands, getBrand } from "@/data/brands";
import { getCategory } from "@/data/categories";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => brands.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBrand((await params).slug);
  return b ? { title: `${b.name} sourcing and bulk pricing`, description: `Request pricing and availability for ${b.name} products, including ${b.types.slice(0, 3).join(", ").toLowerCase()}, from an independent U.S. distributor.`, alternates: { canonical: `/brands/${b.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const b = getBrand((await params).slug);
  if (!b) notFound();
  const cats = b.categories.map((c) => getCategory(c)!);
  return (
    <>
      <PageIntro title={b.name} image={cats[0].image} alt={cats[0].imageAlt} tone={brands.indexOf(b)} crumbs={[{ href: "/brands", label: "Brands" }]}>
        <p>Send a model number or a full list and we will check pricing, availability and lead time for {b.name} products.</p>
        <QuoteButton brand={b.name} />
      </PageIntro>
      <section className="wrap mt-10 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
        <div>
          <h2 className="h2 !text-[clamp(1.9rem,3.2vw,2.8rem)] text-ox">What we source</h2>
          <ul className="mt-6 border-t border-line">
            {b.types.map((t) => (
              <li key={t} className="border-b border-line py-4 text-xl font-semibold">{t}</li>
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
      <CallToAction title={`Ask us about ${b.name}`} text="Include the model number, quantity and condition so we can answer in one go." href={`/request-a-quote?brand=${encodeURIComponent(b.name)}`} label="Request a Quote" />
    </>
  );
}
