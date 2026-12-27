import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Warranty and returns", description: "How warranty scope and returns work for hardware sourced by Tekno Sales Corp.", alternates: { canonical: "/returns" } };

export default function Page() {
  return (
    <>
      <PageIntro title="Warranty and returns"><p>Terms differ by product and condition, so they are written into every quote before you approve it.</p></PageIntro>
      <div className="wrap"><div className="prose-t max-w-3xl [&_h2]:text-ox [&>h2:first-child]:mt-0">
        <h2>Warranty scope</h2>
        <p>Your quote states whether an item carries a manufacturer warranty, a supplier warranty or no warranty, and how long it lasts. Manufacturer coverage can depend on region and on where the product was first sold.</p>
        <h2>If something is wrong</h2>
        <ul><li>Contact us promptly with the order number and serial numbers</li><li>Send photos of the item, label and packaging</li><li>Keep the original packaging until we agree the next step</li></ul>
        <h2>Returns</h2>
        <p>Please get written approval before sending anything back. Return periods and any restocking charge are stated in your quote. Items ordered to a custom configuration may not be returnable.</p>
        <h2>Damage in transit</h2>
        <p>Note visible damage with the carrier at delivery and tell us right away, because carriers set short deadlines for claims.</p>
        <h2>Questions</h2>
        <p>Email <a className="tlink" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}. Last updated December 27, 2026.</p>
      </div></div>
    </>
  );
}
