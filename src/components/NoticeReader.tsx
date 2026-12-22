import { useState } from "react";
import { notices } from "../content/notices";
import { chooseNotice } from "../lib/enquiry";

export default function NoticeReader() {
  const [form, setForm] = useState("DRC-01B");
  const n = notices.find((x) => x.form === form) ?? notices[0]!;

  return (
    <div>
      <fieldset>
        <legend className="mb-3 font-semibold">Which form number is on your notice?</legend>
        <div className="flex flex-wrap gap-2">
          {notices.map((x) => (
            <label
              key={x.form}
              className="cursor-pointer rounded-paper border-[1.5px] border-ink/50 bg-white/45 px-3 py-2 leading-tight font-semibold tabular-nums transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-pen"
            >
              <input
                type="radio"
                name="notice-form"
                value={x.form}
                checked={x.form === form}
                onChange={() => setForm(x.form)}
                className="sr-only"
              />
              {x.form}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="notice-tilt relative mt-6">
        {/* Red file tape, tied over the sheet */}
        <div aria-hidden="true" className="absolute -inset-y-3 left-4 z-10 w-2.5 bg-tape sm:left-8 sm:w-3.5" />

        <article
          aria-live="polite"
          className="relative rounded-paper bg-paper py-6 pr-5 pl-11 shadow-paper sm:py-9 sm:pr-9 sm:pl-20"
        >
          <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b-2 border-ink pb-4">
            <h2 className="display text-[clamp(2.75rem,7vw,4.5rem)]">{n.form}</h2>
            <p className="text-ink-soft">{n.law}</p>
          </header>

          <p className="mt-5 text-2xl leading-tight font-semibold">{n.title}</p>
          <p className="mt-2 max-w-[56ch] text-ink-soft md:min-h-[5.25rem]">{n.meaning}</p>

          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-[1.25fr_1fr]">
            <div>
              <dt className="text-base text-ink-soft">Time you have</dt>
              <dd>
                <span className="relative inline-block py-2">
                  <span className="display text-[2.1rem] text-tape">{n.time}</span>
                  <svg
                    key={n.form}
                    aria-hidden="true"
                    viewBox="0 0 200 60"
                    preserveAspectRatio="none"
                    className="pen-ring pointer-events-none absolute -inset-x-4 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+2rem)] overflow-visible"
                  >
                    <path
                      d="M28 12C70 1 150 0 182 16c24 14 8 34-42 39C92 60 22 58 7 38-4 20 40 5 112 6"
                      fill="none"
                      stroke="var(--color-pen)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </span>
                <span className="mt-1 block text-base leading-snug text-ink-soft">{n.timeNote}</span>
                <span
                  key={n.form}
                  className="pen-note mt-3 block -rotate-2 font-hand text-xl leading-tight text-pen"
                >
                  {n.note}
                </span>
              </dd>
            </div>
            <div className="space-y-4">
              <div>
                <dt className="text-base text-ink-soft">You respond in</dt>
                <dd className="font-semibold">{n.replyIn}</dd>
              </div>
              <div>
                <dt className="text-base text-ink-soft">If nothing is done</dt>
                <dd className="leading-snug">{n.ifIgnored}</dd>
              </div>
            </div>
          </dl>

          <a href="#contact" onClick={() => chooseNotice(n.form)} className="btn btn-pen mt-7 w-full sm:w-auto">
            Ask about this {n.form}
          </a>
        </article>
      </div>

      <p className="mt-5 max-w-[62ch] text-base leading-snug text-ink-soft">
        General information. The date printed on your own notice is the one that counts.
      </p>
    </div>
  );
}
