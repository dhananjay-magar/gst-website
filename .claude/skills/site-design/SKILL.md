---
name: site-design
description: Visual style of the CA Dhananjay Magar website. Use before adding or changing any section, component, colour, font, spacing, photo or animation on this site.
---

# Site design

## The idea

The page looks like a government file on a desk: green note sheet, white notice, red file tape, blue pen marks. Around it, soft drifting gradients and a circular mouse pointer make it feel current. The owner asked for this (December 2026): "nice colours" and gradients, but not loud ones. The interactive notice in the hero is still the showpiece.

## Colours (tokens in `src/styles/global.css`)

| Token | Meaning | Use |
| --- | --- | --- |
| `sheet` | Note-sheet green | Secondary text on dark backgrounds |
| `mint`, `sky`, `marigold` | Gradient colours | Backgrounds only, never text; `marigold` is also the pointer on dark areas |
| `paper` | White | Sheets of paper, plain sections |
| `ink`, `ink-soft` | Text | Headings and body; `ink` is also the contact background |
| `rule` | Thin lines | Dividers |
| `pen` | Blue pen | Buttons, links, handwritten notes, ticks |
| `tape` | Red file tape | Only the tape, time limits and form errors |

Default Tailwind colours are switched off on purpose. Do not add new ones. If red appears somewhere that is not a time limit, an error or the tape, change it.

## Gradients (`src/styles/effects.css`)

- `aurora`: slow drifting colour behind a whole section. Variants `aurora-soft`, `aurora-warm`, `aurora-dark`.
- `wash-cool`, `wash-warm`, `wash-deep`: still gradients for panels.
- Put a plain white section between aurora sections so the colour has room.
- Text is always `ink` on light gradients and white or `sheet` on dark ones. No gradient-filled text.

## Type

- One family, Anek Latin (Indian type foundry; has a matching Devanagari if Marathi or Hindi is added). Its width axis makes the hierarchy: `display` is narrow and heavy, body is normal width.
- Headings: `display` plus `text-[clamp(2.6rem,6vw,4.5rem)]`. Nothing on the page is larger than the hero heading.
- Body 18px, lead text `text-xl`, small text never below `text-base`.
- Kalam (`font-hand`) is only for the pen note on the notice.
- Sentence case everywhere.

## Layout

- Sections: `section-y` outside, `wrap` inside. Left aligned, usually two unequal columns.
- Separate items with `border-rule` lines. No grids of identical icon cards.
- Corners are `rounded-paper` (3px). `shadow-paper` only on things that are sheets of paper.
- Backgrounds run: aurora, white, aurora-soft, white, aurora-warm, white, aurora-dark. Keep neighbours different.
- No small label above headings. Numbers only for real sequences.

## Buttons and fields

`btn btn-pen` for the main action, `btn btn-line` for the second one, `field` for inputs. Labels say what happens: "Send your notice details".

## Motion

- The pen circle and note, when a form number is picked.
- Drifting `aurora` backgrounds.
- Mouse effects in `src/components/Pointer.astro`: circular pointer, a light that follows it in `data-glow` sections, and the notice tilting inside `data-tilt`.
- Mark dark areas `data-dark`, and light panels inside them `data-light`, so the pointer changes colour.
- Text fields keep the normal typing cursor. Touch screens get no pointer effects.
- No scroll effects. Respect `prefers-reduced-motion`.

## Photos

- `portrait`: 4:5, at least 1000px wide, plain background, passport style (ICAI allows this).
- `office`: 2:1, at least 1800px wide.

To replace one, put the file in `src/assets/photos/`, change its import in `src/components/About.astro`, and delete the old `.svg`. Astro resizes and compresses it. Never use a stock photo of a person as if it were the owner.

## Before finishing

Look at it at 375px and 1440px. Check no sideways scrolling, visible keyboard focus, and readable contrast.
