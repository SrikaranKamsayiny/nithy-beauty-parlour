import type { SiteSettings } from "@/lib/api/catalogue";
import { whatsAppUrl } from "@/lib/format";

/** "94771234567" becomes "+94 77 123 4567". Numbers from other countries stay as they are. */
const readable = (number: string) => `+${number.replace(/^(94)(\d{2})(\d{3})(\d{4})$/, "$1 $2 $3 $4")}`;

/** Only what the owner has filled in, in the admin area. */
function details(settings: SiteSettings) {
  const { phone, email, whatsAppNumber, address, instagramUrl, facebookUrl, tikTokUrl } = settings;
  return [
    whatsAppNumber && { label: "WhatsApp", text: readable(whatsAppNumber), href: whatsAppUrl(whatsAppNumber, "Hello, I would like to book an appointment.") },
    phone && { label: "Phone", text: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    email && { label: "Email", text: email, href: `mailto:${email}` },
    address && { label: "Address", text: address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` },
    instagramUrl && { label: "Instagram", text: "See our latest work", href: instagramUrl },
    facebookUrl && { label: "Facebook", text: "Visit our page", href: facebookUrl },
    tikTokUrl && { label: "TikTok", text: "Watch our videos", href: tikTokUrl },
  ].filter((item) => typeof item === "object" && item !== null);
}

export function ContactDetails({ settings, large }: { settings: SiteSettings; large?: boolean }) {
  const items = details(settings);
  if (items.length === 0) return <p>Our contact details will appear here soon.</p>;
  return (
    <dl className={large ? "divide-y divide-line border-y border-line" : "space-y-3"}>
      {items.map(({ label, text, href }) => (
        <div key={label} className={large ? "grid gap-1 py-5 sm:grid-cols-[10rem_1fr]" : ""}>
          <dt className={large ? "text-muted" : "text-sm opacity-85"}>{label}</dt>
          <dd className={large ? "font-serif text-2xl lining-nums" : ""}>
            <a href={href} className="whitespace-pre-line underline underline-offset-4 wrap-anywhere hover:decoration-2">{text}</a>
          </dd>
        </div>
      ))}
    </dl>
  );
}
