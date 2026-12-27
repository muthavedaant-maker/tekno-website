import type { MetadataRoute } from "next";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { industries, solutions } from "@/data/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/products", "/solutions", "/industries", "/brands", "/about", "/quality", "/compliance", "/contact", "/request-a-quote", "/sell-to-us", "/privacy", "/terms", "/returns"];
  const from = (base: string, list: { slug: string }[]) => list.map((x) => `${base}/${x.slug}`);
  return [...fixed, ...from("/products", categories), ...from("/products", products), ...from("/solutions", solutions), ...from("/industries", industries), ...from("/brands", brands)].map((path) => ({ url: site.url + path }));
}
