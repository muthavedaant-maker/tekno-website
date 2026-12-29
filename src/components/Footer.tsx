import Link from "next/link";
import { categories } from "@/data/categories";
import { solutions } from "@/data/services";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { Wave } from "./ui";

const groups = [
  { title: "Products", links: categories.map((c) => ({ href: `/products/${c.slug}`, label: c.name })) },
  { title: "Solutions", links: [...solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name })), { href: "/industries", label: "Industries" }, { href: "/brands", label: "Brands" }] },
  { title: "Company", links: [["/about", "About"], ["/quality", "Quality assurance"], ["/compliance", "Trade compliance"], ["/contact", "Contact"]].map(([href, label]) => ({ href, label })) },
  { title: "Policies", links: [["/privacy", "Privacy"], ["/terms", "Terms"], ["/returns", "Warranty and returns"]].map(([href, label]) => ({ href, label })) },
];

export function Footer() {
  return (
    <footer className="relative bg-ox text-[#f3dfd0]">
      <Wave className="bottom-[calc(100%-1px)] text-ox" />
      <div className="wrap pt-10 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_2.4fr]">
          <div>
            <span className="text-paper"><Logo tone="light" /></span>
            <address className="mt-7 space-y-5 not-italic">
              <p>
                <a href={`mailto:${site.email}`} className="block text-lg font-semibold text-paper hover:underline underline-offset-4">{site.email}</a>
                <a href={site.phoneHref} className="block text-lg font-semibold text-paper hover:underline underline-offset-4">{site.phone}</a>
              </p>
              <p>{site.office}</p>
              <p><span className="block font-semibold text-paper">Warehouse</span>{site.warehouse[0]}<br />{site.warehouse[1]}</p>
            </address>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/request-a-quote" className="btn btn-light">Request a Quote</Link>
              <Link href="/sell-to-us" className="btn text-paper ring-2 ring-inset ring-paper/30 hover:ring-paper/70">Sell to Us</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {groups.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <h2 className="text-base font-bold tracking-normal text-paper">{g.title}</h2>
                <ul className="mt-3">
                  {g.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="block py-1.5 hover:text-paper hover:underline underline-offset-4">{l.label}</Link></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 space-y-3 text-[0.92rem] leading-relaxed text-[#d9b9a6]">
          <p className="max-w-4xl">
            Tekno Sales Corp is an independent distributor. Manufacturer names and logos are trademarks of their owners and appear only to identify products. Their use does not imply affiliation or authorization. Pictures are illustrations.
          </p>
          <p>© {new Date().getFullYear()} Tekno Sales Corp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
