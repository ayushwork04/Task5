# Sparkcraft

A scroll-driven craft soda website built with React, Vite and JavaScript. The brand, products, prices, addresses and contact details are fictional samples.

## Commands

```bash
npm install
npm run dev      # development server
npm run lint
npm run build    # production files in dist/
npm run preview  # serve dist/
npm test         # needs a build first, and Chrome or Edge installed
```

The host must serve `index.html` for unknown paths so that `/stockists` opens directly.

## Routes

| Route | Source |
| --- | --- |
| `/` | `src/pages/HomePage.jsx`, sections in `src/components/sections/home/` |
| `/stockists` | `src/pages/StockistsPage.jsx` |
| anything else | `src/pages/NotFoundPage.jsx` |

Home anchors: `#forecasts`, `#churnhouse`, `#build`, `#collection`.

## Editing

- **Colours:** every colour is a variable at the top of `src/styles/index.css`. Canvas, SVG and three.js effects read the same variables.
- **Text and images:** written directly in the JSX of each section, marked with `data-editable`.
- **Type:** the typefaces, sizes and spacing follow the reference recording, measured at 1280 x 756. Headlines are Bricolage Grotesque at 82% width (the giant background words at 75%), body text is Geist, small labels are Geist Mono. Sizes scale with the window. The shared rules are `.display`, `.kicker` and `.pill-button` in `src/styles/index.css`.
- **Brand name:** kept in step by hand in the header, the mobile menu and the footer (`shared-header-name`, `shared-mobile-menu-name`, `shared-footer-word-start` / `-end`, `shared-footer-legal`), the six hero badges, and the title in `index.html`.
- **Images:** WebP with transparency in `public/images/`; the logo is `logo.svg`. Bottles are 501 x 1224, soda glasses and bottle caps 480 x 420, ingredients square at up to 360, scene backdrops (`bg-*.webp`) 1600 x 1000. Other ratios are fitted, not stretched. The label-wrapping animation uses the middle third of the `label-sheet.webp` image on the page, so replacing that image replaces the label.
- **Backdrops:** each scene has its own picture, the element marked `…-backdrop`. The gradient behind it comes from the theme file and shows until the picture has loaded.
- **Names in the code:** some ids and class names (`cone`, `scoop`, `mix-waffle`, `churnhouse`) are older than the soda theme. The animations depend on them, so they were kept.
- **Badge and ticker:** the rotating letters and the repeated ticker groups are decorative copies that follow their one editable source.

## Content coverage

| Area | Editable content |
| --- | --- |
| Shared header, mobile menu, footer | name, logo, links, buttons, newsletter label, error and offline messages, legal line |
| Home: hero | six forecasts: words, copy, tags, facts, badge, bottle, backdrop, ingredients |
| Home: churnhouse | two opening lines and eight steps, including the ones not on screen |
| Home: gallery | title and six panels with tickers and backdrops |
| Home: mixer | labels, options, mix names, prices, glass layers, empty state |
| Home: lineup | title, six bottles and labels, ingredients |
| Stockists, not found | all copy and images |

`alt` and `aria-label` values are plain attributes next to their element.

## Scroll animation

On the home page the scroll position is the playhead: animations advance, stop and reverse with it. `src/lib/scrollSteps.js` does this for the opening slides and the churnhouse. There, `HOLD` is the share of each step that stands still and `SMOOTHING` the seconds the picture takes to catch up. Section heights in `src/styles/index.css` set how much scrolling a step takes. Small ambient loops (bobbing ingredients, badges, tickers, weather) run on their own.

## Validation

Last run on 31 December 2026, Windows 11, Chrome, against the production build. Lint and build pass, and 29 of 35 tests (five of those timed out in the full run on a busy computer and passed when run alone). The other six expect the removed contact page or earlier wording.

- `tests/source.test.js`: literal and unique markers, section and page ownership, image files and formats, lazy loading, unused images, colours only in the theme file.
- `tests/browser.test.js`: every route at 390, 768 and 1280 px wide for errors, missing assets, sideways scrolling, unmarked text and repeated markers; replacement of text and images while mounted and on a fresh load, including navigation and return; palette swap; reduced motion; home animations standing still without scrolling and looking the same on the way back; mobile menu and focus by keyboard; form validation; mixer; anchors.
- Checked by eye in screenshots: 390 x 844, 844 x 390, 820 x 1180, 1280 x 756 and 1920 x 1080. The home sections were also compared side by side with frames of the reference recording at 1280 x 756.

Not verified: Safari, Firefox, physical phones, screen readers.

## Before going live

- The newsletter form validates but is not connected. It says so, and sends nothing.
- There is no contact page yet. The "Contact" link, the order button in the soda builder and "Stock Sparkcraft" lead to the "not found" page.
- The copy and layout come from the reference recording. Make sure you have the right to use them.
- Replace the sample contact details, addresses, opening hours, prices and social links.
