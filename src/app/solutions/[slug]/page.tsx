import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallToAction, CheckList, PageIntro } from "@/components/ui";
import { getSolution, solutions } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => solutions.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? { title: s.name, description: `${s.line} ${s.intro}`.slice(0, 158), alternates: { canonical: `/solutions/${s.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const cut = s.image.includes("cat-");
  return (
    <>
      <PageIntro title={s.name} image={cut ? s.image : undefined} alt={s.imageAlt} crumbs={[{ href: "/solutions", label: "Solutions" }]}>
        <p>{s.intro}</p>
        <Link href={s.cta.href} className="btn btn-primary">{s.cta.label}</Link>
      </PageIntro>
      {!cut && <div className="wrap"><Image src={s.image} alt={s.imageAlt} width={1600} height={1000} preload sizes="(min-width: 1312px) 76rem, 92vw" className="sweep-l aspect-[2/1] w-full object-cover max-sm:aspect-[4/3]" /></div>}
      <section className="wrap mt-20 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2.5rem] rounded-br-[7rem] bg-sand p-8 sm:p-12"><h2 className="text-[2rem] text-ox">What you send</h2><div className="mt-6 text-lg"><CheckList items={s.you} /></div></div>
        <div className="rounded-[2.5rem] rounded-tl-[7rem] bg-ox p-8 text-[#f3dfd0] sm:p-12 lg:pl-20"><h2 className="text-[2rem] text-paper">What Tekno handles</h2><div className="mt-6 text-lg"><CheckList light items={s.we} /></div></div>
      </section>
      <CallToAction title={s.line} text="A representative will review your details and reply with next steps." href={s.cta.href} label={s.cta.label} />
    </>
  );
}
