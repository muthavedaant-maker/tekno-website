import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { CallToAction, PageIntro } from "@/components/ui";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";

export const metadata: Metadata = { title: "Brands we source", description: "Browse the manufacturers Tekno sources, from NVIDIA, Supermicro and Dell to Cisco, Samsung and GoPro, with product families for each.", alternates: { canonical: "/brands" } };

export default function Brands() {
  return (
    <>
      <PageIntro title="Brands we source"><p>Pick a manufacturer to see its product families, or ask for one that is not listed. Tekno is independent, so we can compare across all of them.</p></PageIntro>
      <div className="wrap space-y-20 [&_.logo-img]:!opacity-100 [&_.logo-img]:!filter-none">
        {categories.map((c) => (
          <section key={c.slug} aria-labelledby={`b-${c.slug}`}>
            <h2 id={`b-${c.slug}`} className="text-[1.75rem] text-ox">{c.name}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-3 lg:grid-cols-4">
              {brands.filter((b) => b.categories[0] === c.slug).map((b) => (
                <li key={b.slug}><Link href={`/brands/${b.slug}`} aria-label={b.name} className="flex h-28 items-center gap-3"><BrandLogo brand={b} /></Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CallToAction title="Looking for another brand?" text="If a business uses it, we can ask about it. Send the part number and quantity." label="Request a Quote" />
    </>
  );
}
