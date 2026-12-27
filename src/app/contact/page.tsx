import type { Metadata } from "next";
import { CallToAction, PageIntro } from "@/components/ui";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Call ${site.phone} or email ${site.email} to reach Tekno Sales Corp in Parkland, Florida.`, alternates: { canonical: "/contact" } };

const big = "block w-fit text-[clamp(1.6rem,3.6vw,2.8rem)] leading-tight font-bold tracking-tight text-ox hover:text-ember break-all";

export default function Contact() {
  return (
    <>
      <PageIntro title="Speak with a representative"><p>Have a part number, quantity and destination handy if you can. If not, call anyway.</p></PageIntro>
      <section className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h2 className="text-lg text-muted">Sales</h2>
          <a href={site.phoneHref} className={`${big} mt-2`}>{site.phone}</a>
          <a href={`mailto:${site.email}`} className={`${big} mt-1`}>{site.email}</a>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2">
            {site.people.map((p) => (
              <li key={p.name}>
                <h3 className="text-xl text-ox">{p.name}</h3>
                <a href={telHref(p.phone)} className="mt-1 flex min-h-8 items-center hover:text-ember">{p.phone}</a>
                <a href={`mailto:${p.email}`} className="flex min-h-8 items-center hover:text-ember">{p.email}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-10 rounded-[2.5rem] rounded-tr-[8rem] bg-sand p-8 sm:grid-cols-2 sm:p-12 lg:grid-cols-1">
          {([["Office", site.office], ["Warehouse", site.warehouse]] as const).map(([t, a]) => (
            <div key={t}><h2 className="h3 text-ox">{t}</h2><address className="mt-2 text-lg not-italic">{a[0]}<br />{a[1]}</address><a className="tlink mt-2 inline-block" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.join(", "))}`} rel="noopener">Open in Maps</a></div>
          ))}
        </div>
      </section>
      <CallToAction title="Already know what you need?" text="Send the list and we will reply with pricing, availability and next steps." second={{ href: "/sell-to-us", label: "Sell to Us" }} />
    </>
  );
}
