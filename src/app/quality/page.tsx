import type { Metadata } from "next";
import Image from "next/image";
import { CallToAction, PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Quality assurance", description: "How Tekno Sales Corp confirms condition, part numbers and warranty before hardware ships.", alternates: { canonical: "/quality" } };

const checks = [
  ["Before we quote", "We confirm the manufacturer part number, condition and warranty scope with the supplier. If something is uncertain, the quote says so."],
  ["Before it ships", "Orders are checked against the approved quote: part number, quantity, condition and packaging. Serial numbers can be recorded on request."],
  ["When it arrives", "Tell us promptly if anything does not match the quote. Keep the packaging and photograph the issue so we can act on it with the supplier."],
];
const conditions = [
  ["Factory sealed", "Unopened manufacturer packaging."],
  ["New open box", "Unused, with packaging opened for inspection or configuration."],
  ["Used", "Previously installed and working, with normal signs of use."],
  ["Refurbished", "Previously used, then tested and restored. Your quote names who did the work."],
];

export default function Quality() {
  return (
    <>
      <PageIntro title="What you approve is what should arrive"><p>Independent sourcing only works when condition and part numbers are clear from the start. This is how we keep them clear.</p></PageIntro>
      <div className="wrap"><Image src="/img/quality.webp" alt="Illustration of rows of enterprise drives laid out for inspection" width={1600} height={1100} preload sizes="(min-width: 1312px) 76rem, 92vw" className="sweep-r aspect-[2/1] w-full object-cover max-sm:aspect-[4/3]" /></div>
      <section className="wrap mt-20 grid gap-12 md:grid-cols-3">{checks.map(([t, d]) => <div key={t}><h2 className="h3 text-ox">{t}</h2><p className="mt-3 text-muted">{d}</p></div>)}</section>
      <section className="wrap mt-24 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <h2 className="h2 text-ox">What the condition terms mean</h2>
        <dl className="border-t border-line">{conditions.map(([t, d]) => <div key={t} className="grid gap-x-8 border-b border-line py-5 sm:grid-cols-[1fr_2fr]"><dt className="text-lg font-semibold">{t}</dt><dd className="text-muted">{d}</dd></div>)}</dl>
      </section>
      <CallToAction title="Need a specific test or document?" text="Add it to your request. We will confirm what the supplier can provide before you commit." second={{ href: "/returns", label: "Warranty and returns" }} />
    </>
  );
}
