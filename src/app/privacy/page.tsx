import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy notice", robots: { index: false } };

export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy notice" />
      <div className="page-width space-y-5 pb-20 text-lg [&_p]:max-w-prose">
        <p className="bg-blush p-6"><strong>Draft for review.</strong> The owner must complete and check this notice before launch.</p>
        <p>This website has no customer accounts, advertising or analytics cookies. Our hosting providers may process technical data, such as your IP address, to deliver the website and keep it secure.</p>
        <p>If you send a review, we store your name, email address, rating, review and the time you agreed to publication. If we approve it, your name, rating, review and its date appear here. Your email address stays private.</p>
        <p>If you write to us on WhatsApp, WhatsApp processes your message under its own terms.</p>
        <p>We show photos of customers only with their permission. To have a photo or review removed, contact us.</p>
        <p>The owner still needs to add the legal name and address, the hosting providers, and how long data is kept.</p>
      </div>
    </>
  );
}
