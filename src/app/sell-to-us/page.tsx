import type { Metadata } from "next";
import Image from "next/image";
import { SellForm } from "@/components/forms/SellForm";
import { CheckList, PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Sell surplus IT inventory", description: "Submit surplus stock, sealed electronics, used hardware and decommissioned servers. Tekno reviews your list and contacts you about next steps.", alternates: { canonical: "/sell-to-us" } };

export default function Sell() {
  return (
    <>
      <PageIntro title="Sell us your surplus"><p>Send a list, a few photos and where the stock is. We will review it and contact you about value and next steps.</p></PageIntro>
      <div className="wrap grid gap-14 lg:grid-cols-[1.9fr_1fr] lg:gap-20">
        <SellForm />
        <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
          <Image src="/img/quality.webp" alt="Illustration of enterprise drives laid out in rows" width={800} height={550} sizes="(min-width: 1024px) 26rem, 92vw" className="sweep-l aspect-[4/3] w-full object-cover" />
          <div><h2 className="mb-5 text-2xl text-ox">What we look at</h2><CheckList items={["Surplus and overstock", "Sealed retail electronics", "Open-box and used hardware", "Decommissioned servers", "GPUs, memory, storage and networking"]} /></div>
        </aside>
      </div>
    </>
  );
}
