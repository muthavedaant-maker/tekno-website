import type { Brand } from "@/data/brands";
import { asset } from "@/lib/site";

/** Optical sizing: wide wordmarks sit shorter than compact symbols. */
const heightFor = (ratio: number) => Math.round(Math.min(54, Math.max(26, 74 / Math.sqrt(ratio + 0.4))));

export function BrandLogo({ brand, scale = 1 }: { brand: Brand; scale?: number }) {
  if (!brand.ratio) return <span className="logo-img text-[1.7rem] font-extrabold tracking-tight text-ink">{brand.name}</span>;
  const h = heightFor(brand.ratio) * scale;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG, nothing to optimise */}
      <img src={asset(`/brands/${brand.slug}.svg`)} alt="" width={Math.round(h * brand.ratio)} height={Math.round(h)} loading="lazy" className="logo-img max-w-none" style={{ height: h, width: h * brand.ratio }} />
      {brand.symbol && <span className="logo-img max-w-40 text-[1.3rem] leading-tight font-bold tracking-tight text-ink">{brand.name}</span>}
    </>
  );
}
