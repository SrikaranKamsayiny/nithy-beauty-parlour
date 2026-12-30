import type { Metadata } from "next";
import { ButtonLink, PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageIntro title="We can’t find that page"><p>It may have moved or been removed.</p></PageIntro>
      <div className="page-width pb-20"><ButtonLink href="/services">See our services</ButtonLink></div>
    </>
  );
}
