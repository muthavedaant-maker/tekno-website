import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallToAction, PageIntro, QuoteButton } from "@/components/ui";
import { getIndustry, industries } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getIndustry((await params).slug);
  return d ? { title: `Hardware sourcing for ${d.name.toLowerCase()}`, description: d.need, alternates: { canonical: `/industries/${d.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const d = getIndustry((await params).slug);
  if (!d) notFound();
  return (
    <>
      <PageIntro title={d.name} image={d.image} alt={d.imageAlt} tone={industries.indexOf(d)} crumbs={[{ href: "/industries", label: "Industries" }]}>
        <p>{d.line} {d.need}</p>
        <QuoteButton />
      </PageIntro>
      <section className="wrap mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div className="rounded-[2.5rem] rounded-bl-[8rem] bg-sand p-8 sm:p-12 sm:pb-16 sm:pl-16">
          <h2 className="text-[2rem] text-ox">A typical request</h2>
          <ul className="mt-6 divide-y divide-[#e0cdb9] text-xl font-semibold">{d.example.map((e) => <li key={e} className="py-4">{e}</li>)}</ul>
          <p className="mt-4 text-[0.95rem] text-muted">An example, not a completed sale.</p>
        </div>
        <div className="self-center"><h2 className="h2 !text-[clamp(1.9rem,3.2vw,2.8rem)] text-ox">How we help</h2><p className="lead mt-5">{d.how}</p></div>
      </section>
      <CallToAction title="Send us your version of that list" text="We will confirm specifications, availability, price and estimated lead time." />
    </>
  );
}
