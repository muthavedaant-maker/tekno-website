import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CallToAction, PageIntro } from "@/components/ui";
import { solutions } from "@/data/services";

export const metadata: Metadata = { title: "Sourcing, procurement and asset recovery", description: "Global sourcing, bulk procurement, IT asset recovery and international fulfillment, handled by one representative.", alternates: { canonical: "/solutions" } };

export default function Solutions() {
  return (
    <>
      <PageIntro title="You bring the requirement. We handle the rest."><p>Four ways businesses use Tekno, from a single scarce part to a pallet leaving the country.</p></PageIntro>
      <ul className="wrap grid gap-x-12 gap-y-16 md:grid-cols-2">
        {solutions.map((s, i) => (
          <li key={s.slug} className={`group ${i % 2 ? "md:mt-20" : ""}`}>
            <Link href={`/solutions/${s.slug}`} className="block">
              <span className={`block overflow-hidden bg-blush ${i % 2 ? "sweep-r" : "sweep-l"}`}><Image src={s.image} alt={s.imageAlt} width={1200} height={900} sizes="(min-width: 768px) 38rem, 92vw" className={`aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-[1.03] ${s.image.includes("cat-") ? "object-contain p-[7%]" : "object-cover"}`} /></span>
              <h2 className="mt-6 text-[2rem] text-ox group-hover:text-ember">{s.name}</h2>
              <p className="lead mt-2">{s.line}</p>
            </Link>
          </li>
        ))}
      </ul>
      <CallToAction title="Not sure which one fits?" text="Tell us what you are trying to do. We will point you the right way." href="/contact" label="Talk to us" second={{ href: "/request-a-quote", label: "Request a Quote" }} />
    </>
  );
}
