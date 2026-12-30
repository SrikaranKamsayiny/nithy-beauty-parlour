import { StarIcon } from "lucide-react";
import type { ReviewList } from "@/lib/api/catalogue";
import { formatMonth } from "@/lib/format";

export function ReviewCards({ reviews }: { reviews: ReviewList["items"] }) {
  return (
    <ul className="grid gap-10 md:grid-cols-3">
      {reviews.map(({ id, displayName, rating, text, serviceName, submittedAtUtc }) => (
        <li key={id} className="border-t border-muted pt-6">
          <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-1 text-gold">
            {[1, 2, 3, 4, 5].map((star) => <StarIcon key={star} aria-hidden className={`size-5 ${star <= rating ? "fill-current" : ""}`} />)}
          </span>
          <p className="mt-4 font-serif text-2xl leading-snug wrap-anywhere whitespace-pre-line italic">{text}</p>
          <p className="mt-4 font-semibold wrap-anywhere">{displayName}</p>
          <p className="text-sm text-muted">{serviceName && `${serviceName}, `}{formatMonth(submittedAtUtc)}</p>
        </li>
      ))}
    </ul>
  );
}
