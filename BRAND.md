# Buzz Off Pest Prevention · Brand Guide

Source: **Buzz Off / Visual Identity Direction** (October 2026), supplied by the client.
Positioning words from that sheet: **Bright · Human · Premium**.

**Brand name:** Buzz Off Pest Prevention
**Tagline:** Pest Control for the Non-Toxic Era.
**Tone:** Confident, clean, family-focused. Not salesy. Not clinical.

The logo is supplied art. Use it unaltered.

---

## Colors

All tokens live in `src/app/globals.css` under `@theme {}`. Use the token classes
(`bg-brand-green`, `text-brand-deep`, ...) or `var(--color-brand-*)`. Do not invent hex values.

> Bright green leads. Yellow and orange add energy. Deep green gives definition.

| Token | Hex | Pantone | Role |
|---|---|---|---|
| `brand-green` | `#00A63E` | 354 C* | **Lead brand field.** Hero, city marquee, dividers, accents |
| `brand-deep` | `#154734` | 3435 C | **Contrast.** Headings, text and borders on light, content-heavy dark sections, footer |
| `brand-yellow` | `#EFDF00` | 3965 C | **Energy.** Primary CTA pills, highlight text on green, ticker strip |
| `brand-orange` | `#FA4616` | 172 C | **Punch.** Badges ("Most popular"), stars, thin accent bars |
| `brand-cream` | `#EDEADE` | n/a | **Warm neutral.** Page and section background, use over pure white |
| `brand-dark` | `#1C2B1E` | n/a | Body text |

\* 354 C is a proposed match. Confirm against a physical swatch.

Derived shades (hover and tints only): `brand-green-dark` `#008F35`, `brand-deeper` `#0F3224`,
`brand-orange-dark` `#DA3D13`, `brand-light-green` `#E0F6E8`. The `green-*`, `gold-*` (yellow)
and `red-*` (orange) scales map onto the same palette for older components.

### Contrast rules (WCAG)

Bright green is light. White on `brand-green` is only **2.85:1**, so:

1. **Bright green holds big type only.** Headlines, display-size marquee words. No paragraph
   text on solid bright green. Content sections with paragraphs use `brand-deep`.
2. **Text on bright green** is white (display sizes) or `brand-deep` (3.7:1, large text only).
3. **Yellow carries deep green text** (7.7:1). Never white on yellow.
4. **Highlights on deep green are yellow** (7.7:1), not orange (3.0:1).
5. **Orange is not body text.** Badges, stars, bars, short uppercase labels.

| Pair | Ratio |
|---|---|
| White on deep green | 10.6:1 |
| Deep green on yellow | 7.7:1 |
| Deep green on cream | 8.8:1 |
| White on orange | 3.5:1 |
| White on bright green | 2.85:1 |

---

## Typography

| Role | Face | Token | Notes |
|---|---|---|---|
| Display | **Caprasimo** (SIL Open Font License) | `font-display` | Hero headlines, section titles, badges, big brand moments |
| Body / UI | DM Sans | `font-body` | Body copy, service details, navigation, buttons |
| Quotes | Playfair Display Italic | `font-quote` | Testimonials only |

Caprasimo loads through `next/font/google` in `src/app/layout.tsx`. It replaced Donut Shop in Oct 2026:
the sheet named Donut Shop, but the only copy available was personal-use, and the client chose
Caprasimo as the closest licensed match. The Open Font License covers commercial web use.

**Rules from the identity sheet:**

- **Every title is in caps.** Any heading in the display face, section titles, card titles,
  and blog article headings. (Client direction, Oct 2026. The rules first written from the sheet
  had section titles mixed case; the client wants all titles in caps.) One CSS rule in
  `globals.css` applies it; use `.title-caps` for a title that is not a heading element.
- **Body copy, buttons, labels and the hero tagline keep their own case.**
- **Caps run wide.** Long words like NEIGHBORHOOD'S need about 11 font-sizes of width, so title
  sizes have floors measured to fit a 360px phone. Check new titles at 360px before shipping.
- **Never stretch or fake-bold the type.** Caprasimo has one weight. Do not put `font-bold`,
  `font-[900]` or `tracking-*` on `font-display` elements. `globals.css` sets
  `font-synthesis: none` on display text so the browser cannot fake it.
- Center stacked lines and balance widths by eye.
- The support sans is still "to be selected" on the sheet. DM Sans stays until the client picks one.

---

## Components

### Buttons

| Variant | Classes |
|---|---|
| **Primary CTA** (`ButtonGold`, nav "Book Now") | `bg-brand-yellow text-brand-deep border-2 border-brand-deep shadow-pop rounded-full font-bold uppercase`, hover `bg-gold-400` |
| **Outline** (`ButtonOutline`) | `border-2 border-brand-deep text-brand-deep`, hover `bg-brand-deep text-white` |
| **Ghost on dark** | `border border-white/20 bg-white/[0.08] text-white` |

### Pop shadow

Copied from the client's Clicki page (Dec 23, 2026 call): a 2px `brand-deep` outline and a hard shadow
with no blur. **Always left and down**, like the Clicki form, so the whole site has one light source.
His Dec 21 PDF says "right"; the live Clicki form and the call win. Use the tokens, never a
hand-written offset:

| Token | Offset | Use |
|---|---|---|
| `shadow-pop` | -4px 5px | Yellow buttons, service, step, review and subscription cards |
| `shadow-pop-sm` | -2px 3px | Nav "Book Now", eyebrow pills |
| `shadow-pop-lg` | -9px 10px | Featured panels: forms, comparison tables |

Pair with `border-2 border-brand-deep`. Photo cards also need `bg-brand-deep`, or the page shows through the seam. Do not mix with soft, blurred card shadows.

Shared classes in `globals.css`: `btn-pop` (yellow), `btn-pop-white`, `eyebrow-pill` (small labels on green)
and `pop-text` (yellow display type on green).

**Bright green sections** (owners note, Subscriptions, forms, inner page heroes and closing sections; the footer stays deep green): flat `brand-green` field, cream cards,
deep green outline and shadow. `#00A63E` is the client's digital green; `#00B140` was the print match.
White on it is only readable large or bold (19px+), so small copy goes on a cream card.

### Section patterns

| Section | Background |
|---|---|
| Home hero | Video under `HeroOverlay variant="video"`: light `brand-green` multiply wash (30%, client asked to bring it down Oct 13), deepened on the text side |
| Interior page heroes | `PageHero`: photo under a deep to bright green diagonal (`HeroOverlay variant="photo"`) |
| Ticker strip | `brand-yellow`, deep green text, orange dots |
| City marquee | `brand-green`, deep green display type |
| Content sections | `brand-cream` / white |
| Featured plan, CTA band, city heroes, footer | `brand-deep` |

### Heroes

Every photo or video hero uses the shared pieces in `src/components/ui/PageHero.tsx`. Do not hand-roll a hero.

- **Type** (`HERO_TYPE`): page heroes have a yellow tracked-caps eyebrow, a Caprasimo headline in white with highlighted words in `brand-yellow`, and DM Sans body. The home hero headline (`homeTitle`) is sentence case on two lines, white then yellow, with a hard `brand-deep` shadow, like the Clicki page (client direction, Dec 2026, an exception to title caps). The tagline under it is Caprasimo, upright, in white (`tagline`).
- **Headline** (`HeroTitle`): one array entry per line. Lines rise out of a mask on tablet and up. On phones they flow and the browser balances them.
- **Overlay** (`HeroOverlay`): brand green (354 C) is the lead field for heroes, per the sheet. The home video has bright green behind the copy that fades out over the house and truck; photos take a deep to bright green diagonal.
- **Gutter** (`.hero-gutter`): matches the nav, so every headline sits directly under the logo.

---

## Spacing & Shape

- **Border radius, pill:** `rounded-full` (nav, buttons, tags)
- **Border radius, card:** `rounded-2xl` (16px)
- **Section cards:** `.section-card` insets sections as rounded cards on the cream body
- **Content max-width:** `max-w-[1200px] mx-auto px-[clamp(20px,4vw,48px)]`
