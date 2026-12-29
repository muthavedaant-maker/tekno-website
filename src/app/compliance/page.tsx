import type { Metadata } from "next";
import { CallToAction, CheckList, PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Trade compliance", description: "How Tekno Sales Corp handles export requirements, end-use information and shipping documents for technology orders.", alternates: { canonical: "/compliance" } };

export default function Compliance() {
  return (
    <>
      <PageIntro title="Export checks come before shipping, not after"><p>Some technology, especially advanced GPUs and the servers that contain them, is subject to U.S. export controls. Whether we can supply an order depends on the product, the destination, the end user and the end use.</p></PageIntro>
      <section className="wrap mt-4 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2.5rem] rounded-br-[7rem] bg-sand p-8 sm:p-12"><h2 className="text-[2rem] text-ox">What we may ask you</h2><div className="mt-6 text-lg"><CheckList items={["Who will use the equipment", "What it will be used for", "Where it will be installed", "Company registration details", "Whether it will be resold or exported again"]} /></div></div>
        <div className="rounded-[2.5rem] rounded-tl-[7rem] bg-ox p-8 text-[#f3dfd0] sm:p-12 lg:pl-20"><h2 className="text-[2rem] text-paper">What we do with it</h2><div className="mt-6 text-lg"><CheckList light items={["Review the export classification of each item", "Screen the parties to the order", "Identify whether a license is needed", "Prepare commercial shipping documents", "Decline orders we cannot lawfully supply"]} /></div></div>
      </section>
      <section className="wrap mt-20"><div className="prose-t max-w-3xl text-lg"><h2 className="!mt-0 text-ox">Good to know</h2><p>Sharing end-use details early is the quickest way to avoid delay. A quote is not a promise that an export will be approved, and rules can change between quote and shipment. We will tell you as soon as we see a problem.</p><p>Importers are usually responsible for local duties, taxes and product approvals. This page is general information, not legal advice.</p></div></section>
      <CallToAction title="Shipping across a border?" text="Tell your representative the destination and end use, and we will check the requirements first." />
    </>
  );
}
