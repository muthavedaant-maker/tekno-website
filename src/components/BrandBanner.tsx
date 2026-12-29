import Link from "next/link";
import { brands, type Brand } from "@/data/brands";
import { BrandLogo } from "./BrandLogo";

const rowOne = brands.filter((_, i) => i < 15);
const rowTwo = brands.filter((_, i) => i >= 15);

function Row({ items, reverse }: { items: Brand[]; reverse?: boolean }) {
  const set = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} inert={copy} className={`flex items-center ${copy ? "marquee-copy" : "flex-nowrap motion-reduce:flex-wrap motion-reduce:justify-center"}`}>
      {items.map((b) => (
        <li key={b.slug} className="relative flex h-24 items-center px-7 sm:px-10">
          <span className="sr-only">{b.name}</span>
          <span aria-hidden className="flex items-center gap-3.5"><BrandLogo brand={b} /></span>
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
  return (
    <section aria-labelledby="brands-heading">
      <div className="wrap mb-3 flex items-center justify-between gap-4">
        <h2 id="brands-heading" className="text-xl font-semibold tracking-tight text-ox">Brands We Source</h2>
        <Link href="/brands" className="tlink">All brands</Link>
      </div>
      <Row items={rowOne} />
      <Row items={rowTwo} reverse />
    </section>
  );
}
