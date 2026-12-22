/**
 * Every personal detail on the website lives here. Change it once, it changes everywhere.
 *
 * Leave a value as "" until you have the real one. The page then shows a clear
 * "to be added" note, and the site stays hidden from Google until all are filled.
 * Run `npm run ready` to see what is still missing.
 *
 * This repository is PUBLIC. Only put details here that you want on the website.
 */
export const site = {
  name: "CA Dhananjay Magar",
  role: "Chartered Accountant",

  /** ICAI membership number, exactly as in ICAI records. */
  membershipNo: "",

  /** Shown on the page, e.g. "+91 98765 43210". */
  phone: "+91 94043 72481",
  /** Digits only, with country code, e.g. "919876543210". */
  whatsapp: "919404372481",
  /** The address shown publicly on the page. */
  email: "cadhananjaymagar@gmail.com",

  /** One entry per line of the address. */
  address: [] as string[],
  /** Google Maps share link for the office. Optional. */
  mapUrl: "",
  /** e.g. "Monday to Saturday, 10 am to 6 pm". */
  hours: "",

  /** Final address of the site, e.g. "https://example.in". No trailing slash. */
  url: "",

  /**
   * Web3Forms access key: decides which inbox receives the enquiries.
   * It is designed to be visible in the browser, so it may be committed.
   */
  formKey: "",

  /** Shown in the footer. Update whenever the content changes. */
  lastUpdated: "22 December 2026",
};

/** Details that must be real before the site goes public. */
export const missingDetails = (
  [
    ["membershipNo", site.membershipNo],
    ["phone", site.phone],
    ["whatsapp", site.whatsapp],
    ["email", site.email],
    ["address", site.address.length],
    ["hours", site.hours],
    ["url", site.url],
    ["formKey", site.formKey],
  ] as const
)
  .filter(([, value]) => !value)
  .map(([key]) => key);

export const isReady = missingDetails.length === 0;

/** WhatsApp chat link with a message already typed in. "" until a number is set. */
export function whatsappLink(message: string): string {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : "";
}

export const defaultWhatsappMessage = "Hello, I have a question about a GST matter.";
