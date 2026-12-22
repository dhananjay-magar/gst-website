---
name: site-publish
description: How the CA Dhananjay Magar website goes live on Cloudflare and how its contact form reaches the owner. Use for publishing, deploying, Cloudflare, custom domain, contact form, Web3Forms or WhatsApp setup.
---

# Publishing

## Before every publish

1. `npm run check`, `npm run build`, `npm run ready`. The first two must pass.
2. While `ready` lists missing details, the page carries `noindex`, so a test version stays out of Google.
3. Push to GitHub after every change (standing permission). Then ask whether to deploy, and wait for a yes.

## Deploying

`npx wrangler login` once (the owner signs in), then `npm run deploy` from this computer.

Do not connect the GitHub repository to Cloudflare's automatic builds. Every push would then go live by itself, and the owner wants to be asked first. If they later prefer automatic publishing, the settings are: project name `dhananjay-magar`, build command `npm run build`, deploy command `npx wrangler deploy`.

## Commits

The repository is public, and so is the email address inside each commit. Use the owner's GitHub no-reply address (GitHub, Settings, Emails), not their personal one.

## Contact form

- Browser to Web3Forms to the owner's inbox. The free plan is reported as 250 enquiries a month, and works only from the browser, not a server.
- Key: the owner enters their email at web3forms.com and receives an access key. It goes in `formKey` in `src/config/site.ts`. It is public by design.
- After setting it, the owner sends one real enquiry from the live site and confirms it arrived. Check spam too.
- If sending fails, the visitor keeps what they typed and is offered WhatsApp with the same details filled in.
- WhatsApp uses free `wa.me` links; the visitor presses send. Automatic WhatsApp messages need a paid API, so do not add one without asking.

## Custom domain

Add it in Cloudflare under the project's Domains settings, then set `url` in `site.ts`. A domain costs money; ask first. Keep it close to the owner's name (ICAI 3.3.20).
