# Softspin

A scroll-driven ice cream website built with React, Vite and JavaScript. The brand, products, prices, addresses and contact details are fictional samples.

## Commands

```bash
npm install
npm run dev      # development server
npm run lint
npm run build    # production files in dist/
npm run preview  # serve dist/
npm test         # needs a build first, and Chrome or Edge installed
```

The host must serve `index.html` for unknown paths so that `/contact` and `/stockists` open directly.

## Routes

| Route | Source |
| --- | --- |
| `/` | `src/pages/HomePage.jsx`, sections in `src/components/sections/home/` |
| `/stockists` | `src/pages/StockistsPage.jsx` |
| `/contact` | `src/pages/ContactPage.jsx` |
| anything else | `src/pages/NotFoundPage.jsx` |

Home anchors: `#forecasts`, `#churnhouse`, `#build`, `#collection`.

## Editing

- **Colours:** every colour is a variable at the top of `src/styles/index.css`. Canvas, SVG and three.js effects read the same variables.
- **Text and images:** written directly in the JSX of each section, marked with `data-editable`.
- **Type:** the wording, typefaces, sizes and spacing follow the reference recording, measured at 1280 x 756. Headlines are Bricolage Grotesque at 82% width (the giant background words at 75%), body text is Geist, small labels are Geist Mono. Sizes scale with the window. The shared rules are `.display`, `.kicker` and `.pill-button` in `src/styles/components.css`.
- **Brand name:** kept in step by hand in the header, the mobile menu and the footer (`shared-header-name`, `shared-mobile-menu-name`, `shared-footer-word-start` / `-end`, `shared-footer-legal`), the six hero badges, and the title in `index.html`.
- **Images:** WebP with transparency in `public/images/`; the logo is `logo.svg`. Cones are 501 x 1224, scoops about 440 x 375, ingredients square at 250 to 360. Other ratios are fitted, not stretched. The waffle animation takes its texture from the `waffle-disc.webp` image on the page, so replacing that image replaces the texture.
- **Badge and ticker:** the rotating letters and the repeated ticker groups are decorative copies that follow their one editable source.

## Content coverage

| Area | Editable content |
| --- | --- |
| Shared header, mobile menu, footer | name, logo, links, buttons, newsletter label, error and offline messages, legal line |
| Home: hero | six forecasts: words, copy, tags, facts, badge, cone, ingredients |
| Home: churnhouse | two opening lines and eight steps, including the ones not on screen |
| Home: gallery | title and six panels with tickers |
| Home: mixer | labels, options, mix names, prices, cone parts, empty state |
| Home: lineup | title, six cones and labels, ingredients |
| Stockists, contact, not found | all copy, images, form labels, hints, errors and the offline message |

`alt` and `aria-label` values are plain attributes next to their element.

## Scroll animation

On the home page the scroll position is the playhead: animations advance, stop and reverse with it. `src/lib/scrollSteps.js` does this for the opening slides and the churnhouse. There, `HOLD` is the share of each step that stands still and `SMOOTHING` the seconds the picture takes to catch up. Section heights in `src/styles/home.css` set how much scrolling a step takes. Small ambient loops (bobbing ingredients, badges, tickers, weather) run on their own.

## Validation

Last run on 29 December 2026, Windows 11, Chrome, against the production build. Lint, build and all 31 tests pass.

- `tests/source.test.js`: literal and unique markers, section and page ownership, image files and formats, lazy loading, unused images, colours only in the theme file.
- `tests/browser.test.js`: every route at 390, 768 and 1280 px wide for errors, missing assets, sideways scrolling, unmarked text and repeated markers; replacement of text and images while mounted and on a fresh load, including navigation and return; palette swap; reduced motion; home animations standing still without scrolling and looking the same on the way back; mobile menu and focus by keyboard; form validation; mixer; anchors.
- Checked by eye in screenshots: 390 x 844, 844 x 390, 820 x 1180, 1280 x 756 and 1920 x 1080. The home sections were also compared side by side with frames of the reference recording at 1280 x 756.

Not verified: Safari, Firefox, physical phones, screen readers.

## Before going live

- Newsletter and contact forms validate but are not connected. They say so, and send nothing.
- The copy and layout come from the reference recording. Make sure you have the right to use them.
- Some pictures do not show the flavour named beside them, such as raspberries next to "Black Cherry Ripple". Replace the pictures or the wording.
- Replace the sample contact details, addresses, opening hours, prices and social links.
