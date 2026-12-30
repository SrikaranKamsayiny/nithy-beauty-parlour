import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ReviewCards } from "@/components/review-cards";
import { Accent, PageIntro } from "@/components/ui";
import { getReviews, getServices } from "@/lib/api/catalogue";
import { ReviewForm } from "./review-form";

export const metadata: Metadata = { title: "Reviews", description: "What our customers say.", alternates: { canonical: "/reviews" } };

export default async function ReviewsPage({ searchParams }: PageProps<"/reviews">) {
  const services = await getServices();
  return (
    <>
      <PageIntro title={<>Kind <Accent>words</Accent></>}>
        <p>We check each review before it appears, but we never change the words or rating.</p>
      </PageIntro>
      <div className="page-width">
        <Suspense fallback={<p role="status">Loading reviews</p>}><Published searchParams={searchParams} /></Suspense>
      </div>
      <section className="page-width grid gap-8 py-20 md:grid-cols-[2fr_3fr] md:gap-14 md:py-28">
        <div>
          <h2 className="text-5xl">Leave a review</h2>
          <p className="mt-4 text-lg text-muted">Tell others about your visit. You don’t need an account.</p>
        </div>
        <ReviewForm services={services.map(({ slug, name }) => ({ slug, name }))} />
      </section>
    </>
  );
}

async function Published({ searchParams }: Pick<PageProps<"/reviews">, "searchParams">) {
  const { page: requested } = await searchParams;
  const { averageRating, count, page, pageCount, items } = await getReviews(/^\d{1,4}$/.test(String(requested)) ? Number(requested) : 1);
  if (averageRating === null) return <p className="text-lg">No reviews yet. Yours could be the first.</p>;
  return (
    <>
      <p className="mb-10 text-lg">{averageRating.toFixed(1)} out of 5, from {count === 1 ? "1 review" : `${count} reviews`}</p>
      <ReviewCards reviews={items} />
      {pageCount > 1 && (
        <nav aria-label="Review pages" className="mt-10 flex items-center gap-6">
          {page > 1 && <Link className="py-2 underline" href={`/reviews?page=${page - 1}`}>Previous</Link>}
          <span>Page {page} of {pageCount}</span>
          {page < pageCount && <Link className="py-2 underline" href={`/reviews?page=${page + 1}`}>Next</Link>}
        </nav>
      )}
    </>
  );
}
