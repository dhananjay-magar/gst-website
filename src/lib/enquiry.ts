import { site } from "../config/site";

export const topics = ["GST notice", "GST refund", "High GST bill", "Something else"] as const;
export type Topic = (typeof topics)[number];

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  topic: Topic;
  notice: string;
  replyBy: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/* ---- Notice reader -> contact form ---- */

const EVENT = "notice-chosen";

export function chooseNotice(form: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: form }));
}

export function onNoticeChosen(handler: (form: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

/* ---- Checking and sending ---- */

export function validate(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name.trim()) errors.name = "Enter your name.";

  const digits = e.phone.replace(/\D/g, "");
  // 10-digit Indian mobile with optional 0 or 91, or an international number typed with +
  const indian = /^(?:0|91)?[6-9]\d{9}$/.test(digits);
  const international = e.phone.trim().startsWith("+") && !digits.startsWith("91") && digits.length >= 8 && digits.length <= 15;
  if (!indian && !international) errors.phone = "Enter a 10-digit mobile number.";

  if (e.email.trim() && !/^\S+@\S+\.\S+$/.test(e.email.trim())) {
    errors.email = "Check the email address, or leave it empty.";
  }
  return errors;
}

/** The same details, as a readable message for WhatsApp. */
export function asText(e: Enquiry): string {
  return [
    `Hello, this is ${e.name.trim()}.`,
    `About: ${e.topic}`,
    e.topic === "GST notice" && e.notice && `Form number: ${e.notice}`,
    e.topic === "GST notice" && e.replyBy && `Reply due by: ${e.replyBy}`,
    `Phone: ${e.phone.trim()}`,
    e.email.trim() && `Email: ${e.email.trim()}`,
    e.message.trim() && `\n${e.message.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/** Emails the enquiry through Web3Forms. Throws if it was not accepted. */
export async function sendEnquiry(e: Enquiry, botcheck: boolean): Promise<void> {
  if (!site.formKey) throw new Error("Web3Forms key is not set in src/config/site.ts");

  const isNotice = e.topic === "GST notice";
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(20_000),
    body: JSON.stringify({
      access_key: site.formKey,
      subject: `Website enquiry: ${e.topic}${isNotice && e.notice ? ` ${e.notice}` : ""} from ${e.name.trim()}`,
      botcheck,
      Name: e.name.trim(),
      Phone: e.phone.trim(),
      ...(e.email.trim() && { email: e.email.trim() }),
      About: e.topic,
      ...(isNotice && e.notice && { "Form number": e.notice }),
      ...(isNotice && e.replyBy && { "Reply due by": e.replyBy }),
      Message: e.message.trim() || "(none)",
    }),
  });

  const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
  if (!response.ok || !result?.success) throw new Error(`Enquiry not accepted (${response.status})`);
}
