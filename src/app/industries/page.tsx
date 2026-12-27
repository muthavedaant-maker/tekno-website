import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction, Floating, PageIntro } from "@/components/ui";
import { industries } from "@/data/services";

export const metadata: Metadata = { title: "Industries we supply", description: "Technology sourcing for data centers, system integrators, resellers, retailers and enterprises, with a typical requirement for each.", alternates: { canonical: "/industries" } };

export default function Industries() {
  return (
    <>
      <PageIntro title="Buyers with a list and a deadline"><p>Every team asks for something different. Here is what a typical request looks like from each.</p></PageIntro>
      <ul className="wrap space-y-20 lg:space-y-10">
        {industries.map((d, i) => (
          <li key={d.slug} className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
            <div className={i % 2 ? "lg:order-2" : ""}><Floating src={d.image} alt={d.imageAlt} tone={i} sizes="(min-width: 1024px) 38rem, 92vw" /></div>
            <div>
              <h2 className="h2 !text-[clamp(1.9rem,3.2vw,2.9rem)] text-ox"><Link href={`/industries/${d.slug}`} className="hover:text-ember">{d.name}</Link></h2>
              <p className="lead mt-4">{d.need}</p>
              <p className="mt-5"><span className="font-semibold">Typical request:</span> <span className="text-muted">{d.example.join(", ")}</span></p>
              <Link href={`/industries/${d.slug}`} className="btn btn-soft mt-6">See {d.name.toLowerCase()}</Link>
            </div>
          </li>
        ))}
      </ul>
      <CallToAction title="Have a list ready?" text="Paste it, upload it or type it. We will take it from there." />
    </>
  );
}
