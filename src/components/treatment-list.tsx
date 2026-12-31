import Link from "next/link";
import type { Treatment } from "@/lib/api/catalogue";
import { formatAmount, formatDay } from "@/lib/format";

/** Treatments with their prices, like a printed price list. */
export function TreatmentList({ treatments, headingLevel: Heading }: { treatments: Treatment[]; headingLevel: "h2" | "h3" }) {
  if (treatments.length === 0) {
    return <p className="border-y border-line py-6"><Link href="/contact" className="font-semibold underline underline-offset-4 hover:text-rose">Ask for a price</Link></p>;
  }
  return (
    <ul className="divide-y divide-line border-y border-line">
      {treatments.map(({ slug, name, shortDescription, price }) => (
        <li key={slug} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6">
          <div className="max-w-prose flex-1 basis-64">
            <Heading className="text-2xl">{name}</Heading>
            <p className="mt-1 text-muted">{shortDescription}</p>
            {price.offer && (price.offer.endsAtUtc || price.offer.conditions) && (
              <p className="mt-2 text-rose">
                {price.offer.endsAtUtc && `Offer ends on ${formatDay(price.offer.endsAtUtc)}. `}{price.offer.conditions}
              </p>
            )}
          </div>
          <Price price={price} />
        </li>
      ))}
    </ul>
  );
}

function Price({ price }: { price: Treatment["price"] }) {
  if (price.amount === null) return <p className="font-semibold">Ask for a price</p>;
  return (
    <p className="font-semibold tabular-nums">
      {price.mode === "StartingFrom" && <span className="font-normal text-muted">From </span>}
      {formatAmount(price.offer?.amount ?? price.amount, price.currency)}
      {price.offer && (
        <span className="ml-2 font-normal text-muted">
          <span className="sr-only">Regular price </span><s>{formatAmount(price.amount, price.currency)}</s>
        </span>
      )}
    </p>
  );
}
