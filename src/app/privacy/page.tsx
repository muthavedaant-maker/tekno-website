import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { site, staticSite } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", description: "What Tekno Sales Corp collects through its website forms, why, and how to ask for changes.", alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <>
      <PageIntro title="Privacy"><p>What we collect when you contact us, and what we do with it.</p></PageIntro>
      <div className="wrap"><div className="prose-t max-w-3xl [&_h2]:text-ox [&>h2:first-child]:mt-0">
        <h2>What we collect</h2>
        <p>{staticSite ? "The forms on this site prepare an email for you to send, so nothing reaches us until you send it. We then keep your message and any files you attach." : "When you send a form we keep what you type, the files you attach and the time you sent it."} Our hosting provider also processes technical details such as your IP address to deliver the site and block abuse.</p>
        <h2>How we use it</h2>
        <ul><li>To answer your request, source products and prepare quotes</li><li>To review inventory you offer us</li><li>To complete export, payment and shipping checks for an order</li><li>To keep the business records the law requires</li></ul>
        <h2>Who sees it</h2>
        <p>Our team, and the service providers that run our website, database and email. When we source for you, suppliers and carriers receive only what they need for the order. We do not sell your information.</p>
        <h2>Your files</h2>
        <p>{staticSite ? "Files you email us stay in our mailbox and are not published on the website." : "Attachments are stored privately and are not reachable from the public website."} Please leave out information we do not need, such as identity numbers or bank details.</p>
        <h2>On this device</h2>
        <p>The quote form keeps your unfinished entries in your browser until you {staticSite ? "" : "send them or "}close the tab. We do not use advertising cookies.</p>
        <h2>Your choices</h2>
        <p>You can ask to see, correct or delete the information we hold about you. We may need to keep some records for legal or accounting reasons.</p>
        <h2>Questions</h2>
        <p>Email <a className="tlink" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}. Last updated December 27, 2026.</p>
      </div></div>
    </>
  );
}
