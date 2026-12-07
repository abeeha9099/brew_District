# Brew District: Homepage Concept

An independent website proposal for **Brew District**, a specialty coffee bar at Mall of Gujranwala, Pakistan.
It is not an official website and is not affiliated with the café.

## Run it

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

Built with React + Vite, Tailwind CSS v4, Framer Motion and Lucide React. Fonts are self hosted: Anton (display caps), Oswald (condensed), Space Mono (body and prices) and Manrope (navigation and buttons).

## Design

The layout follows the supplied reference image section by section: a cream hero with a full width headline and a product cut out running off the bottom edge, a dark product band with four cards, a split section with a looping slider of menu categories (arrows, swipe, slow autoplay with a pause button, each card opens the full menu at its category), a dark marquee, a second split with large vertical words, a beige community section with a dark carousel card, and a centred form style Visit section with the map. The reference's red accent is replaced by the brand's darker caramel.

Product cut outs spring up out of their beige wells as each card scrolls into view, and tall glasses rise past the top edge (presets in `src/components/ui/motion.js`). With reduced motion on, they only fade in and the slider does not autoplay.

House style: no hyphens or dashes in any visible text (titles, meta tags and alt text included).

## Where the content comes from

All business facts live in `src/data/` and come from the research report in the parent folder
(`../brew-district-research-report.md`). Nothing is invented.

| Content | Source | Status |
|---|---|---|
| Address (D Block, 1st Floor, Mall of Gujranwala, Main G.T. Road) | Punjab Dept. of Tourist Services register | Verified |
| Hours 8 AM to 1 AM | Brew District's Instagram bio | Verified; days not stated |
| Menu: 58 items and prices | Brew District's Snabb listing (Dec 2026) | Listed; café hasn't confirmed recently |
| Taglines, Coffee & Chess event, breakfast deal | Brew District's Instagram posts | Verified |
| Logo | Brew District's Snabb listing | Café's own asset |
| Phone number | Not found anywhere | Left out; a Foodpanda link fills its spot |

## Before this goes live, the café needs to supply

1. **Phone or WhatsApp number.** Set `phone` in `src/data/business.js` and it appears automatically.
2. **Confirmed in-store prices.** Foodpanda lists the same items 25% higher than Snabb. Update `src/data/menu.js`.
3. **Real photography** of the café, drinks and desserts. Every photo on the page is a free Pexels stock image (the footer says so). The product images (`cut-*.webp`) are transparent cut outs; the café's own versions should be shot on a plain light background so they can be cut out the same way. Replace the files in `public/images/` (WebP, several widths) and update `src/data/images.js`.
4. **Hours by day**, if they vary.
5. **Logo as a vector file.** Only a 180 × 180 px version was available.

Search indexing is switched off (`noindex` in `index.html`) because this is a concept. Remove it at launch.

## Structure

```
src/
  data/         business facts, full menu, image library (single source of truth)
  hooks/        live open/closed status, scroll state, accessible dialogs
  components/   page sections in page order (Navbar, Hero, SignatureMenu, Story, Marquee, MatchaFeature,
                Experience, VisitUs, Footer) plus FullMenuDialog
  components/ui shared pieces (buttons, photos and cut outs, wordmark, line art, placeholders)
```

## Photo credits

Stock photography from [Pexels](https://www.pexels.com/license/) (free to use). Each photo page is listed in `src/data/images.js`.
