export function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency,
    currencyDisplay: "code",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

const day = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Asia/Colombo" });
const month = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "Asia/Colombo" });

/** In Sri Lanka time, wherever the server or visitor is. */
export const formatDay = (utc: string) => day.format(new Date(utc));
export const formatMonth = (utc: string) => month.format(new Date(utc));

/** Opens a WhatsApp chat. The visitor can edit the message before sending it. */
export const whatsAppUrl = (number: string, message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
