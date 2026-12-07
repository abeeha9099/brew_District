# Brew District Homepage: Design Direction

**Status:** Plan only. No code yet.
**Inputs:** [brew-district-research-report.md](brew-district-research-report.md) and the reference image in [reference image/](reference%20image/)
**Rule:** Every fact on the page comes from the research report. Anything unconfirmed gets a placeholder, never an invented value.

---

## 1. What the reference does well

| Area | What the reference does | Sampled values |
|---|---|---|
| **Layout** | Bands that alternate between light and dark: cream hero, dark product grid, light feature split, dark marquee, light testimonial, light form. Content sits in a centred column. | — |
| **Typography** | One huge condensed all-caps headline that fills the width. A condensed mixed-case secondary line. Small typewriter-style (mono) body text. Small uppercase nav and buttons. | Headline ≈ 15% of page width |
| **Colour** | Warm cream, dark chocolate brown and one brand red. The red appears only on the logo, buttons and hero product. | Cream #EBDFC3, light band #F5F5DA, brown #431C12, headline #300B00, red #C22A32 |
| **Hero** | Headline on top. One cut-out product, about 40% of the width, sits in the centre and runs off the bottom edge. Tagline and button on the left. Thumbnails, a rating pill and a short blurb on the right. | Asymmetric 3 columns |
| **Images** | Cut-out products on flat colour. Product cards with near-square images. Feature images in rounded 4:3 cards. A second card cropped by the page edge suggests "more". | Card radius ≈ 12px |
| **Navigation** | Wordmark left, 5 links centre (with dropdowns), one solid button right. Same background as the hero. | — |
| **Spacing** | Generous margins. Each section heading sits on the left with its button on the right, on one line. Cards use even gutters. The light/dark contrast creates the rhythm. | — |
| **Motion** (implied, not visible) | A scrolling word marquee, a testimonial carousel with arrows, thumbnails that likely swap the hero image, hover states. | — |

## 2. What we keep and what we change

| Keep (the principle) | Change (make it Brew District's own) |
|---|---|
| Oversized condensed headline | Use the café's own line: **"WHAT'S YOUR BREW?"** |
| Light and dark bands | Use the café's logo colours: espresso brown and cream |
| One accent colour | **Caramel** instead of red (red is not in Brew District's brand) |
| Mono body text | Keep it. It reads like a printed menu or receipt. |
| Condensed secondary line | Use an **italic editorial serif**. This is where the "premium editorial" feel comes from. |
| Cut-out hero product | A Brew District drink, with a thin line-art layer that echoes the logo |
| Rating pill in the hero | Replace with a **live "Open now · 8 AM – 1 AM" chip**. No verified rating exists, so none is shown. |
| Product grid with "Add to cart" | Menu picks with category, "hot or iced" and price. The café does not sell online. |
| Testimonial carousel | A **community carousel** (the chess night, Instagram, hiring). It switches to real reviews once Google reviews are gathered. |
| "Let's be partners" form | A **"Find us on the first floor"** section with a map and in-mall directions. No verified contact address exists for a form. |
| Word marquee | Real menu items only |
| Vertical words beside an image | Used once, with our own words: "BAKED / IN-HOUSE" |

**Not copied:** the Bistey name, red cup, logo, wording, e-commerce flow, star rating and partner form.

---

## 3. Design tokens

### Colour

| Token | Hex | Use | Where it comes from |
|---|---|---|---|
| Espresso | `#280A08` | Headlines, dark bands, footer | Logo background |
| Roast | `#4C3121` | Secondary dark surfaces, borders on dark | Café cover photo |
| Parchment | `#EFE3CC` | Main light background (hero) | Reference cream, warmed to match the photo |
| Cream | `#FFFFF6` | Cards, text on dark | Logo mark |
| Caramel | `#92573A` | Buttons, links, highlights | Cover-photo caramel, darkened for readable button text (≈ 5.7:1 on cream) |
| Honey | `#CB986F` | Accents and marquee text on dark | Cover photo (≈ 7:1 on espresso) |
| Matcha | `#6E7F3F` | Matcha section only, in large blocks | Suggestion |

The lighter cover-photo caramel `#A66D4A` is only ≈ 4.2:1 on cream. Use it for large text or decoration only.

### Type (Google Fonts, free)

| Role | Font | Desktop size | Style |
|---|---|---|---|
| Hero headline | **Anton** | ~13vw, max 208px | Uppercase, line-height 0.85 |
| Section headings | Anton | 40–72px | Uppercase |
| Editorial accent | **Instrument Serif** *italic* | 32–48px | Sentence case |
| Body | **DM Mono** | 15–16px | Line-height 1.6 |
| Nav, labels, buttons | DM Mono | 12–13px | Uppercase, letter-spacing 0.08em |
| Prices | DM Mono | 16px | Tabular figures |

If mono body text feels too technical when built, switch only the body to a plain sans-serif.

### Shape and spacing

- 8px spacing base. Sections: 112px padding on desktop, 64px on mobile.
- Content width: 1280px max, with 24–48px side margins.
- Cards: 16px radius. Buttons: 6px radius. Status chip: fully rounded.
- Image ratios: hero cut-out free-form; product cards 1:1; matcha cards 3:4; bakery card 4:3.

---

## 4. Homepage, section by section

| # | Section | Background | Content (all from the research) | Reference idea it adapts |
|---|---|---|---|---|
| 0 | **Navigation** (sticky) | Parchment, turns cream on scroll | Logo mark + "BREW DISTRICT" in espresso. Links: Menu, Matcha, Bakery, Visit, Community. Right: "Open now" chip and a "Get directions" button. | Nav bar |
| 1 | **Hero** | Parchment | Headline "WHAT'S YOUR BREW?". **Left:** *"Great coffee isn't an accident. It's a craft."* and a "See the menu" button. **Centre:** drink image running off the bottom edge. **Right:** 4 round thumbnails (Espresso, V60, Matcha, Cinnamon Bun) that swap the image; "Open today · 8 AM – 1 AM" chip; a short blurb: "Specialty coffee, ceremonial-grade matcha and desserts baked in-house. 1st Floor, D-Block, Mall of Gujranwala." | Hero |
| 2 | **Menu marquee** | Espresso | ESPRESSO • V60 • CORTADO • SPANISH LATTE • DIRTY MATCHA • FRAPPES • SPARKLERS • CINNAMON BUNS • BASQUE CHEESECAKE | Marquee (moved up, as a divider) |
| 3 | **Picks from the bar** | Espresso | Heading left, "Full menu »" right. 4 cards: Spanish Latte Rs 876 · V60 Rs 788 · Dirty Matcha Latte Rs 1,068 · Burnt Basque Cheesecake Rs 1,020. Each shows category and "hot or iced" where true. Small note: "Prices from public listings; may differ in store." | Product grid |
| 4 | **Matcha spotlight** | Cream | "CEREMONIAL GRADE. TWELVE WAYS." Flavour chips: Classic, Sweetened, Blueberry, Strawberry, Mango, Dirty. A Latte/Frappe switch changes the prices. Two tall image cards on the right, the second cropped by the edge. | Feature split + cropped card |
| 5 | **Baked in-house** | Parchment | Image card with vertical "BAKED" / "IN-HOUSE" on both sides. Text: cinnamon bun baked fresh in-house, house-made hazelnut spread, house-made sauces. Three desserts with prices. | Feature split with vertical words |
| 6 | **The full menu** | Cream | Tabs: Coffee · Matcha · Frappes · Chocolate · Sparklers · Desserts · Food. All 58 items, set like a printed menu card with dotted lines between name and price. | New: the café has no website, so the menu lives here |
| 7 | **Morning to midnight** | Espresso | A timeline from 8 AM to 1 AM. Breakfast deal card (8–10 AM, sandwich + coffee Rs 2,000). Easypaisa card (up to Rs 3,000 off, conditions listed, ends 31 Dec 2026). Offer cards hide themselves after their end date. | New |
| 8 | **Community** | Parchment, with a dark card | Carousel: Coffee & Chess night (29 Nov 2026, labelled "Past event"), "Host your meet-up", Instagram @brew.district, "We're hiring". | Testimonial carousel |
| 9 | **Find us** | Cream | "FIND US ON THE FIRST FLOOR." Address, hours, short in-mall directions. Buttons: Get directions, Order on Foodpanda, Instagram. Map in a rounded card. | Partner form section |
| 10 | **Footer** | Espresso | Cream logo, "Just your kind of Brew.", links, and the line "Independent concept — not the official Brew District website." | Footer |

---

## 5. Motion and interaction

| Element | Behaviour |
|---|---|
| Hero headline | Letters rise in on load, staggered, about 0.6s in total |
| Hero thumbnails | A click crossfades the drink image |
| Marquee | Slow continuous scroll; pauses on hover |
| Sections | Fade up gently as they scroll into view |
| Cards | Lift slightly and zoom the image on hover |
| Menu tabs | The underline slides to the chosen tab |
| Matcha switch | Prices swap between latte and frappe |
| Open-now chip | Worked out live from 8 AM – 1 AM, Pakistan time |
| Accessibility | All motion turns off for visitors who choose "reduce motion" |

## 6. Screen sizes

- **Desktop (1280px+):** the layout as described above.
- **Tablet:** headline on 2 lines; hero image centred with text below; cards 2 × 2.
- **Mobile:** headline stacked on 3 lines (WHAT'S / YOUR / BREW?); thumbnails and cards scroll sideways; menu behind a button; a bar fixed to the bottom with **Directions** and **Order**, for shoppers already in the mall.

## 7. Photography plan

| Slot | Shot needed | Ratio |
|---|---|---|
| Hero | A Brew District drink, cut out on a clean background | Free-form |
| Thumbnails | Espresso, V60, Matcha, Cinnamon Bun | 1:1, round crop |
| Picks cards | The 4 featured items | 1:1 |
| Matcha | 2 matcha drinks | 3:4 |
| Bakery | Desserts together | 4:3 |
| Find us | Café interior or counter | 16:9 |

No verified café photos are available yet. Until real ones arrive, each slot shows a labelled placeholder (see open decisions).

## 8. Open decisions

1. **Photos:** labelled placeholders, free stock photos as stand-ins, or the café's own photos (with permission)?
2. **Main button:** "Get directions" or "Order on Foodpanda"?
3. **Full menu:** on the homepage (as planned) or on its own page?

**Default build:** one static page in plain HTML, CSS and JavaScript, with no build step.
