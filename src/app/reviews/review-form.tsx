"use client";

import { StarIcon } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useActionState, useEffect, useRef } from "react";
import { buttonStyle } from "@/components/ui";
import { type ReviewFormState, sendReview } from "./actions";

const inputStyle = "input";

const problems: Partial<Record<ReviewFormState["status"], string>> = {
  invalid: "Please check the parts marked below.",
  busy: "We are receiving a lot of reviews right now. Please try again in 10 minutes.",
  failed: "Your review could not be sent. Please try again in a moment.",
};

export function ReviewForm({ services }: { services: { slug: string; name: string }[] }) {
  const [state, action, isSending] = useActionState(sendReview, { status: "new" });
  const message = useRef<HTMLDivElement>(null);
  const problem = problems[state.status];

  useEffect(() => {
    if (state.status !== "new") message.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={message} tabIndex={-1} className="bg-blush p-6 outline-none">
        <h3 className="text-3xl">Thank you for your review</h3>
        <p className="mt-2">We read every review before it appears here, so you won’t see it straight away.</p>
      </div>
    );
  }

  const field = (name: string) => {
    const error = state.errors?.[name]?.[0];
    return {
      error,
      control: {
        id: `review-${name}`,
        name,
        defaultValue: state.values?.[name],
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `review-${name}-error` : undefined,
      },
    };
  };
  const name = field("displayName");
  const email = field("email");
  const text = field("text");
  const service = field("serviceSlug");
  const rating = field("rating");
  const consent = field("agreesToPublication");

  return (
    <form
      // Start again from the returned values after each attempt.
      key={JSON.stringify(state.values)}
      action={action}
      noValidate
      className="space-y-6"
    >
      {problem && (
        <div ref={message} tabIndex={-1} role="alert" className="border-2 border-rose p-4 outline-none">
          {problem}
        </div>
      )}

      <fieldset aria-describedby={rating.error && "review-rating-error"}>
        <legend className="font-semibold">Your rating</legend>
        {/* Listed from 5 to 1 and shown reversed, so choosing a star also fills the ones before it. */}
        <div className="mt-1 flex w-fit flex-row-reverse">
          {[5, 4, 3, 2, 1].map((star) => (
            <label
              key={star}
              className="peer cursor-pointer p-1.5 text-transparent peer-hover:text-gold peer-has-checked:text-gold hover:text-gold has-checked:text-gold has-focus-visible:outline-3 has-focus-visible:outline-rose"
            >
              <input
                type="radio"
                name="rating"
                value={star}
                defaultChecked={state.values?.rating === String(star)}
                className="sr-only"
              />
              <StarIcon aria-hidden className="size-9 fill-current stroke-gold transition-colors" />
              <span className="sr-only">{star === 1 ? "1 star" : `${star} stars`}</span>
            </label>
          ))}
        </div>
        <FieldError name="rating" error={rating.error} />
      </fieldset>

      <Field label="Your review" name="text" error={text.error}>
        <textarea {...text.control} required rows={5} maxLength={2000} className={inputStyle} />
      </Field>

      <Field label="Which service did you have? (optional)" name="serviceSlug" error={service.error}>
        <select {...service.control} className={inputStyle}>
          <option value="">Choose a service</option>
          {services.map(({ slug, name: serviceName }) => (
            <option key={slug} value={slug}>{serviceName}</option>
          ))}
        </select>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" hint="Shown with your review" name="displayName" error={name.error}>
          <input {...name.control} required maxLength={80} autoComplete="name" className={inputStyle} />
        </Field>
        <Field label="Email" hint="Private, never shown" name="email" error={email.error}>
          <input {...email.control} type="email" required maxLength={254} autoComplete="email" className={inputStyle} />
        </Field>
      </div>

      <div aria-hidden className="absolute -left-[999rem]">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer gap-3">
          <input
            type="checkbox"
            name="agreesToPublication"
            required
            defaultChecked={state.values?.agreesToPublication === "on"}
            aria-invalid={consent.control["aria-invalid"]}
            aria-describedby={consent.control["aria-describedby"]}
            className="mt-0.5 size-6 shrink-0 accent-ink"
          />
          <span>I agree that my name, rating and review may be published on this website.</span>
        </label>
        <FieldError name="agreesToPublication" error={consent.error} />
        <p className="mt-3 text-sm text-muted">
          See our <Link href="/privacy" className="underline underline-offset-4">privacy notice</Link>, or{" "}
          <Link href="/contact" className="underline underline-offset-4">contact us</Link> to have a review removed.
        </p>
      </div>

      <button type="submit" disabled={isSending} className={buttonStyle()}>
        {isSending ? "Sending…" : "Send review"}
      </button>
    </form>
  );
}

type FieldProps = { label: string; hint?: string; name: string; error?: string; children: ReactNode };

function Field({ label, hint, name, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={`review-${name}`} className="mb-2 block font-semibold">
        {label}
        {hint && <span className="block text-sm font-normal text-muted">{hint}</span>}
      </label>
      {children}
      <FieldError name={name} error={error} />
    </div>
  );
}

function FieldError({ name, error }: { name: string; error?: string }) {
  if (!error) return null;
  return <p id={`review-${name}-error`} className="mt-2 font-medium text-rose">{error}</p>;
}
