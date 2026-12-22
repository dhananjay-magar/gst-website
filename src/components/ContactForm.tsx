import { useEffect, useRef, useState, type ReactNode, type SubmitEvent } from "react";
import { notices } from "../content/notices";
import { site, whatsappLink } from "../config/site";
import {
  asText,
  onNoticeChosen,
  sendEnquiry,
  topics,
  validate,
  type Enquiry,
  type EnquiryErrors,
} from "../lib/enquiry";

const empty: Enquiry = {
  name: "",
  phone: "",
  email: "",
  topic: "GST notice",
  notice: "",
  replyBy: "",
  message: "",
};

type Status = "idle" | "sending" | "sent" | "failed";

export default function ContactForm() {
  const [data, setData] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => onNoticeChosen((notice) => setData((d) => ({ ...d, topic: "GST notice", notice }))),
    [],
  );
  useEffect(() => {
    if (status === "sent" || status === "failed") resultRef.current?.focus();
  }, [status]);

  function set<K extends keyof Enquiry>(key: K, value: Enquiry[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const botcheck = new FormData(event.currentTarget).has("botcheck");
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendEnquiry(data, botcheck);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  }

  const chat = whatsappLink(asText(data));

  if (status === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="outline-none">
        <h3 className="display text-4xl">Your details are sent</h3>
        <p className="mt-4 max-w-[46ch]">
          Thank you, {data.name.trim()}. I will contact you on {data.phone.trim()}. Keep the notice and its
          annexures at hand.
        </p>
        {chat && (
          <a className="btn btn-pen mt-6" href={chat} target="_blank" rel="noopener">
            Send a copy on WhatsApp
          </a>
        )}
        <button
          type="button"
          className="mt-6 block cursor-pointer font-semibold text-pen underline underline-offset-4"
          onClick={() => {
            setData(empty);
            setStatus("idle");
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Your name" id="name" error={errors.name}>
        <input
          {...aria("name", errors.name)}
          className="field"
          autoComplete="name"
          value={data.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>
      <Field label="Mobile number" id="phone" error={errors.phone}>
        <input
          {...aria("phone", errors.phone)}
          className="field"
          type="tel"
          autoComplete="tel"
          value={data.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 font-semibold">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <label
              key={t}
              className="cursor-pointer rounded-paper border-[1.5px] border-[#6d8473] px-3.5 py-2.5 leading-tight font-medium hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-pen"
            >
              <input
                type="radio"
                name="topic"
                className="sr-only"
                checked={data.topic === t}
                onChange={() => set("topic", t)}
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      {data.topic === "GST notice" && (
        <>
          <Field label="Form number" id="notice" optional>
            <select
              {...aria("notice")}
              className="field"
              value={data.notice}
              onChange={(e) => set("notice", e.target.value)}
            >
              <option value="">Not sure</option>
              {notices.map((n) => (
                <option key={n.form}>{n.form}</option>
              ))}
              <option>Another form</option>
            </select>
          </Field>
          <Field label="Reply due by" id="replyBy" optional>
            <input
              {...aria("replyBy")}
              className="field"
              type="date"
              value={data.replyBy}
              onChange={(e) => set("replyBy", e.target.value)}
            />
          </Field>
        </>
      )}

      <Field label="Email" id="email" error={errors.email} optional wide>
        <input
          {...aria("email", errors.email)}
          className="field"
          type="email"
          autoComplete="email"
          value={data.email}
          onChange={(e) => set("email", e.target.value)}
        />
      </Field>
      <Field label="What happened?" id="message" optional wide>
        <textarea
          {...aria("message")}
          className="field"
          rows={4}
          value={data.message}
          onChange={(e) => set("message", e.target.value)}
        />
      </Field>

      {/* Hidden trap: only spam bots tick this */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

      {status === "failed" && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="rounded-paper border-2 border-tape p-4 sm:col-span-2"
        >
          <p className="font-semibold">Your details were not sent.</p>
          <p className="mt-1">
            {chat
              ? "Everything you typed is still here. Try again, or send the same details on WhatsApp."
              : "Everything you typed is still here. Check your connection and try again."}
          </p>
          {chat && (
            <a className="btn btn-line mt-3" href={chat} target="_blank" rel="noopener">
              Send on WhatsApp
            </a>
          )}
          {import.meta.env.DEV && !site.formKey && (
            <p className="mt-2 text-base">Developer note: formKey is empty in src/config/site.ts.</p>
          )}
        </div>
      )}

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-pen w-full sm:w-auto" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send my details"}
        </button>
        <p className="mt-3 text-base leading-snug text-ink-soft">
          Used only to reply to you. Please do not share portal passwords or OTPs here.
        </p>
      </div>
    </form>
  );
}

function aria(id: string, error?: string) {
  return {
    id,
    name: id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

function Field(props: {
  label: string;
  id: string;
  error?: string | undefined;
  optional?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={props.wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={props.id} className="mb-1.5 block font-semibold">
        {props.label}
        {props.optional && <span className="font-normal text-ink-soft"> (optional)</span>}
      </label>
      {props.children}
      {props.error && (
        <p id={`${props.id}-error`} className="mt-1.5 text-base font-medium text-tape">
          {props.error}
        </p>
      )}
    </div>
  );
}
