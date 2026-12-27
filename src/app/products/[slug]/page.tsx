import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { CallToAction, CheckList, Floating, PageIntro, QuoteButton } from "@/components/ui";
import { brands, getBrand } from "@/data/brands";
import { getCategory, categories, type Category } from "@/data/categories";
import { getProduct, products, type Product } from "@/data/products";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => [...categories, ...products].map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  const p = getProduct(slug);
  if (c) return { title: `${c.name} sourcing`, description: `${c.line} Request volume pricing and availability from Tekno Sales Corp.`, alternates: { canonical: `/products/${slug}` } };
  if (p) return { title: `${p.name} pricing and availability`, description: `${p.line} Request pricing for ${p.name} from Tekno Sales Corp, an independent U.S. distributor.`, alternates: { canonical: `/products/${slug}` }, openGraph: { images: [p.image] } };
  return {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (category) return <CategoryPage c={category} />;
  const product = getProduct(slug);
  if (product) return <ProductPage p={product} />;
  notFound();
}

function CategoryPage({ c }: { c: Category }) {
  const tone = categories.indexOf(c);
  const inCategory = products.filter((p) => p.category === c.slug);
  return (
    <>
      <PageIntro title={c.name} image={c.image} alt={c.imageAlt} tone={tone} crumbs={[{ href: "/products", label: "Products" }]}>
        <p>{c.intro}</p>
        <QuoteButton product={c.name} />
      </PageIntro>
      <section aria-labelledby="examples" className="wrap mt-10">
        <h2 id="examples" className="h2 text-ox">What buyers ask for</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {c.examples.map((e) => (
            <div key={e.title}>
              <h3 className="h3 text-ox">{e.title}</h3>
              <ul className="mt-4">
                {e.items.map((i) => (
                  <li key={i} className="border-b border-line"><Link href={`/request-a-quote?product=${encodeURIComponent(i)}`} className="group flex min-h-13 items-center justify-between gap-4 py-3 text-lg hover:text-ember">{i}<span className="text-base font-semibold text-ember">Quote<span className="sr-only"> {i}</span></span></Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      {inCategory.length > 0 && (
        <section aria-labelledby="in-category" className="wrap mt-24">
          <h2 id="in-category" className="h2 text-ox">Often requested</h2>
          <ProductGrid items={inCategory} />
        </section>
      )}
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
      <CallToAction title={`Need ${c.short === "AI & GPUs" ? "AI hardware" : c.short.toLowerCase()} for a project?`} text="Send one line or a full spreadsheet. We will confirm specifications, availability, price and lead time." href={`/request-a-quote?product=${encodeURIComponent(c.name)}`} label="Request a Quote" />
    </>
  );
}

function ProductGrid({ items }: { items: Product[] }) {
  return (
    <ul className="mt-8 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <li key={p.slug} className="group">
          <Floating src={p.image} alt={p.imageAlt} tone={i + 1} />
          <h3 className="mt-4 text-[1.45rem] text-ox"><Link href={`/products/${p.slug}`} className="hover:text-ember">{p.name}</Link></h3>
          <p className="mt-2 text-muted">{p.line}</p>
        </li>
      ))}
    </ul>
  );
}

function ProductPage({ p }: { p: Product }) {
  const category = getCategory(p.category)!;
  const brand = brands.find((b) => b.slug === p.brand)!;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Products", "/products"], [category.name, `/products/${category.slug}`], [p.name, `/products/${p.slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
  };
  return (
    <>
      <PageIntro title={p.name} image={p.image} alt={p.imageAlt} tone={products.indexOf(p)} crumbs={[{ href: "/products", label: "Products" }, { href: `/products/${category.slug}`, label: category.short }]}>
        <p>{p.line}</p>
        <dl className="flex flex-wrap gap-x-12 gap-y-4 text-base">
          <div><dt>Manufacturer</dt><dd className="font-semibold text-ink"><Link href={`/brands/${brand.slug}`} className="tlink">{p.brandName}</Link></dd></div>
          <div><dt>Part</dt><dd className="font-semibold text-ink">{p.part}</dd></div>
        </dl>
        <div className="flex flex-wrap gap-3">
          <QuoteButton product={p.name} label="Request Pricing" />
          <a href="#specifications" className="btn btn-soft">Specifications</a>
        </div>
      </PageIntro>
      <section className="wrap mt-6 grid gap-16 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
        <div id="specifications">
          <h2 className="h2 !text-[clamp(1.9rem,3.2vw,2.8rem)] text-ox">Specifications</h2>
          <dl className="mt-6 border-t border-line">
            {p.specs.map(([k, v]) => (
              <div key={k} className="grid gap-x-6 border-b border-line py-4 sm:grid-cols-[2fr_3fr]"><dt className="text-muted">{k}</dt><dd className="text-lg font-semibold">{v}</dd></div>
            ))}
          </dl>
          <p className="mt-4 text-[0.95rem] text-muted">Source: <a href={p.source.url} rel="noopener" className="underline underline-offset-4 hover:text-ember">{p.source.label}</a>. The picture is an illustration. Your quote confirms the exact configuration.</p>
        </div>
        <div className="space-y-12">
          {p.note && <div><h2 className="h3 text-ox">Check that this is the right version</h2><p className="mt-3">{p.note}</p></div>}
          <div><h2 className="h3 text-ox">Where it is used</h2><div className="mt-4"><CheckList items={p.applications} /></div></div>
          <div>
            <h2 className="h3 text-ox">How we source it</h2>
            <p className="mt-3">Availability, condition, warranty and lead time are confirmed with suppliers for each request and written into your quote. Some hardware needs an export check before it can ship.</p>
          </div>
        </div>
      </section>
      <section className="wrap mt-24">
        <h2 className="h2 text-ox">Usually ordered alongside</h2>
        <ProductGrid items={p.related.map((s) => getProduct(s)!)} />
      </section>
      <CallToAction title={`Need ${p.name}?`} text={p.request} href={`/request-a-quote?product=${encodeURIComponent(p.name)}`} label="Request Pricing" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
