import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms", description: "Terms for using the Tekno Sales Corp website and how quotes and orders are agreed.", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <>
      <PageIntro title="Terms"><p>How this website, our quotes and your orders fit together.</p></PageIntro>
      <div className="wrap"><div className="prose-t max-w-3xl [&_h2]:text-ox [&>h2:first-child]:mt-0">
        <h2>Using this website</h2>
        <p>The information here is general. The categories and brands shown describe what we source. They are not offers for sale, and they do not mean an item is in stock.</p>
        <h2>Quotes</h2>
        <p>A quote is valid for the period written on it. Prices and availability can change until we confirm your order in writing.</p>
        <h2>Orders</h2>
        <p>An order is agreed when Tekno confirms it in writing. Payment, delivery, warranty and return terms are those in the quote and order confirmation. If those documents differ from this page, the documents apply.</p>
        <h2>Export conditions</h2>
        <p>Orders are subject to applicable export, import and sanctions rules. We may ask for end-use information and may cancel an order that cannot lawfully be supplied.</p>
        <h2>Trademarks</h2>
        <p>Tekno is an independent distributor. Manufacturer names and logos belong to their owners and are used to identify products. They do not imply sponsorship, affiliation or authorization.</p>
        <h2>Product information</h2>
        <p>Specifications come from manufacturers and may change. Pictures are illustrations. Your quote states the exact item being supplied.</p>
        <h2>Questions</h2>
        <p>Email <a className="tlink" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}. Last updated December 28, 2026.</p>
      </div></div>
    </>
  );
}
