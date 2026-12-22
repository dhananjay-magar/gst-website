# CA Dhananjay Magar: website

One-page site for a chartered accountant in India who handles GST notices, GST refunds and reviews of high GST bills. Its one job: a worried business owner understands their notice and sends their details.

The owner is a CA, not a developer. Explain choices in plain words, and do technical steps for them where possible.

## Stack

Astro (static) + React islands + Tailwind CSS v4, hosted as static files on Cloudflare Workers (free plan). The form posts from the browser to Web3Forms, which emails the enquiry. No server, no database, nothing paid.

| Where | What |
| --- | --- |
| `src/config/site.ts` | All personal details: name, phone, address, form key |
| `src/content/notices.ts` | Facts shown in the notice reader |
| `src/content/page.ts` | All other page copy |
| `src/components/` | One file per page section, in the order used by `src/pages/index.astro` |
| `src/lib/enquiry.ts` | Form checking, email sending, WhatsApp text |
| `src/styles/global.css` | Design tokens and shared utilities |
| `src/assets/photos/` | `portrait` and `office` pictures |

React only where something is interactive (`NoticeReader`, `ContactForm`). Everything else is `.astro`.

## Commands

- `npm run dev`: preview at http://localhost:4321
- `npm run check` and `npm run build`: both must pass before work is called done
- `npm run ready`: lists placeholders still to be filled
- `npm run deploy`: refuses to publish while details are missing

If `node` or `git` is not found, the shell has an old PATH; reload it from the machine and user environment variables.

## Skills to load

- Any visual change or new section: `site-design`
- Any wording, GST fact or claim: `site-copy` (holds the ICAI rules, which are binding on the owner)
- Publishing, form or Cloudflare setup: `site-publish`

## Always

- Never invent facts about the owner: no made-up numbers, years, clients, reviews or addresses. Leave `""` in `site.ts`; the page shows "To be added".
- The GitHub repository is public. No client data, passwords or private keys. The Web3Forms key is the one exception; it is public by design.
- Add no paid service without asking.
- Check changes at 375px and 1440px wide before finishing.

## After every change (owner's standing rules)

1. Once `npm run check` and `npm run build` pass, commit and push to `main` on GitHub without asking.
2. Then ask the owner whether to deploy. Never deploy without a yes for that change.
