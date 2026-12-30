"use server";

import { submitReview } from "@/lib/api/catalogue";

export type ReviewFormState = {
  status: "new" | "sent" | "invalid" | "busy" | "failed";
  errors?: Record<string, string[]>;
  /** What the visitor typed, so nothing is lost when something needs fixing. */
  values?: Record<string, string>;
};

const fields = ["displayName", "email", "rating", "text", "serviceSlug", "agreesToPublication"];

export async function sendReview(_previous: ReviewFormState, form: FormData): Promise<ReviewFormState> {
  // People can't see this field, but automated spam usually fills it in. Pretend it worked.
  if (form.get("website")) return { status: "sent" };

  const values = Object.fromEntries(fields.map((name) => [name, String(form.get(name) ?? "")]));
  try {
    const result = await submitReview({
      displayName: values.displayName,
      email: values.email,
      rating: Number.parseInt(values.rating, 10) || 0,
      text: values.text,
      serviceSlug: values.serviceSlug || null,
      agreesToPublication: values.agreesToPublication === "on",
    });
    return result.status === "sent" ? { status: "sent" } : { ...result, values };
  } catch {
    // Don't log the error with the form contents: they are private.
    console.error("A review could not be sent to the API.");
    return { status: "failed", values };
  }
}
