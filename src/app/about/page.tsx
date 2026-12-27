import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CallToAction, PageIntro } from "@/components/ui";
import { industries } from "@/data/services";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: "Tekno Sales Corp is a U.S.-based independent technology distributor in Florida, sourcing enterprise hardware, AI infrastructure and consumer electronics.", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <PageIntro title="An independent distributor that picks up the phone">
        <p>Tekno Sales Corp is a U.S.-based independent technology distributor. We help businesses source enterprise hardware, AI infrastructure, computer components and consumer electronics.</p>
      </PageIntro>
      <div className="wrap"><Image src="/img/warehouse.webp" alt="Illustration of palletized cartons between warehouse racks" width={1600} height={1000} preload sizes="(min-width: 1312px) 76rem, 92vw" className="sweep-l aspect-[2/1] w-full object-cover max-sm:aspect-[4/3]" /></div>
      <section className="wrap mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <h2 className="h2 text-ox">A single hard-to-find part, or the whole purchasing list</h2>
        <div className="lead space-y-5">
          <p>Our team works directly with suppliers to confirm specifications, negotiate pricing and coordinate delivery. Customers can bring us a single hard-to-find component or a complete purchasing list for an international order.</p>
          <p>Our mission is simple: make it easier for a business to get the right hardware, at a fair price, from someone who answers.</p>
        </div>
      </section>
      <section className="wrap mt-24">
        <h2 className="h2 text-ox">How we source</h2>
        <ol className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {[
            ["We ask people, not listings", "Supplier representatives often know about stock and discounts that never appear online. We contact them directly."],
            ["We check before we quote", "Specifications, condition, warranty and lead time are confirmed first, then written into your quote."],
            ["We stay on the order", "The representative who took your request follows it through procurement, freight and delivery."],
          ].map(([t, d]) => <li key={t}><h3 className="h3 text-ox">{t}</h3><p className="mt-3 text-muted">{d}</p></li>)}
        </ol>
      </section>
      <section className="wrap mt-24 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h3 text-ox">Who we work with</h2>
          <ul className="mt-4 border-t border-line">{industries.map((d) => <li key={d.slug} className="border-b border-line"><Link href={`/industries/${d.slug}`} className="block py-4 hover:text-ember"><span className="block text-xl font-semibold">{d.name}</span><span className="text-muted">{d.line}</span></Link></li>)}</ul>
        </div>
        <div>
          <h2 className="h3 text-ox">Where we work</h2>
          <p className="mt-4 text-lg">Our office is in {site.office[1].split(",")[0]}, Florida, with a warehouse in Orlando. We currently serve the United States, India, Singapore and Taiwan.</p>
          <h2 className="h3 mt-10 text-ox">How we keep it right</h2>
          <p className="mt-4 text-lg">Read about our <Link href="/quality" className="tlink">quality procedures</Link> and <Link href="/compliance" className="tlink">trade compliance</Link>.</p>
        </div>
      </section>
      <CallToAction title="Talk to a person" text={`Call ${site.phone} or send your list. Either way, a representative replies.`} second={{ href: "/contact", label: "Contact us" }} />
    </>
  );
}
