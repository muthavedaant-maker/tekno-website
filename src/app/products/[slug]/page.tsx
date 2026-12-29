import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { CallToAction, CheckList, PageIntro, QuoteButton } from "@/components/ui";
import { getBrand } from "@/data/brands";
import { getCategory, categories } from "@/data/categories";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).slug);
  return c ? { title: `${c.name} sourcing`, description: `${c.line} Request volume pricing and availability from Tekno Sales Corp.`, alternates: { canonical: `/products/${c.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const tone = categories.indexOf(c);
  return (
    <>
      <PageIntro title={c.name} image={c.image} alt={c.imageAlt} tone={tone} crumbs={[{ href: "/products", label: "Products" }]}>
        <p>{c.intro}</p>
        <QuoteButton />
      </PageIntro>
      <section aria-labelledby="examples" className="wrap mt-10">
        <h2 id="examples" className="h2 text-ox">What buyers ask for</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {c.examples.map((e) => (
            <div key={e.title}>
              <h3 className="h3 text-ox">{e.title}</h3>
              <ul className="mt-4">
                {e.items.map((i) => (
                  <li key={i} className="border-b border-line py-3 text-lg">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap mt-24 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h2 !text-[clamp(1.9rem,3.2vw,2.8rem)] text-ox">What to include in your request</h2>
          <div className="mt-7 text-lg"><CheckList items={c.specify} /></div>
        </div>
        <div>
          <h2 className="h2 !text-[clamp(1.9rem,3.2vw,2.8rem)] text-ox">Brands in this category</h2>
          <ul className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-2">
            {c.brands.map(getBrand).map((b) => b && <li key={b.slug}><Link href={`/brands/${b.slug}`} aria-label={b.name} className="flex h-20 items-center gap-3"><BrandLogo brand={b} /></Link></li>)}
          </ul>
        </div>
      </section>
      <CallToAction title={`Need ${c.short === "AI & GPUs" ? "AI hardware" : c.short.toLowerCase()} for a project?`} text="Send one line or a full list. We will confirm specifications, availability, price and lead time." label="Request a Quote" />
    </>
  );
}
