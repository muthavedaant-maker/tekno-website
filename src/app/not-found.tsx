import Link from "next/link";
import { PageIntro, QuoteButton } from "@/components/ui";

export default function NotFound() {
  return (
    <PageIntro title="We could not find that page">
      <p>It may have moved. If you were looking for a product, send us the model number and we will look for it.</p>
      <div className="flex flex-wrap gap-3"><QuoteButton /><Link href="/products" className="btn btn-soft">Explore Products</Link></div>
    </PageIntro>
  );
}
