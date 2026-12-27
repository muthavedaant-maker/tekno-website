import type { Metadata } from "next";
import { RfqForm } from "@/components/forms/RfqForm";
import { CheckList, PageIntro } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Request a quote", description: "Send part numbers, quantities and a destination, or upload your purchasing list. A Tekno representative replies with pricing, availability and lead time.", alternates: { canonical: "/request-a-quote" } };

export default function RequestQuote() {
  return (
    <>
      <PageIntro title="Request a quote"><p>Type it, paste it or upload it. Only a few fields are required, and one part number is enough to start.</p></PageIntro>
      <div className="wrap grid gap-14 lg:grid-cols-[1.9fr_1fr] lg:gap-20">
        <RfqForm />
        <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2.25rem] rounded-br-[6rem] bg-ox p-8 text-[#f3dfd0]">
            <h2 className="text-2xl text-paper">Your quote will include</h2>
            <div className="mt-5"><CheckList light items={["Confirmed specifications", "Condition and warranty", "Price and availability", "Estimated lead time"]} /></div>
          </div>
          <div className="px-2"><h2 className="text-xl text-ox">Rather talk it through?</h2><p className="mt-2 text-lg"><a href={site.phoneHref} className="tlink">{site.phone}</a><br /><a href={`mailto:${site.email}`} className="tlink">{site.email}</a></p></div>
        </aside>
      </div>
    </>
  );
}
