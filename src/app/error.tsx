"use client";

import { buttonStyle, PageIntro } from "@/components/ui";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <>
      <PageIntro title="This page didn’t load"><p role="alert">Something went wrong on our side. Try again in a moment.</p></PageIntro>
      <div className="page-width pb-20"><button type="button" className={buttonStyle()} onClick={retry}>Try again</button></div>
    </>
  );
}
