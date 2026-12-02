Method: dual-agent (A: CritiqueA_DesignReview · B: CritiqueB_Detector)

# Intake24 marketing site design critique (intake24.app)

Target: https://intake24.app/ and its source at origin/main `e7ff75c` (Vue 3 + Vuetify SPA). Pages: Home, About, Science behind, Features, Resources, Contact. Mode: Persuade. Audience: researchers, survey agencies and government bodies choosing a dietary recall tool. Checked in headless Chromium at 1365 × 900 and 390 × 844 on 2026-12-02.

Assessment A (design review) and Assessment B (detector and measurements) ran as separate sub-agents and did not see each other's output. Their raw screenshots are in `design-review/critique-shots/`.

## Open assumptions the owner has not decided

The coordinator confirmed these as working defaults on 2026-12-02. None is an owner decision yet.

1. intake24.app is the global Intake24 site run from Monash, with a regions section that routes to the Asia-Pacific, UK and other instances. It is not the front door for the Australian instance only.
2. Partner credit stays as the live footer has it (Monash, Cambridge, Newcastle). No new organisation bylines.
3. The buyer's primary action is a study conversation with the team; the participant demo is secondary.
4. Facts already on the live site or in the monorepo portal can be quoted with a source note. The 2,800+ foods and 2,500+ portion images figures describe the UK database and must be labelled as UK figures. Everything else unsourced is a marked placeholder.

## Design health score (Nielsen heuristics)

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 2 | Active nav item is orange text only (3.18:1). Blank white page until JS loads. The impact logo strip fails silently at 0 × 0 px. "Try a Demo" and the mobile drawer's "Contact Us" open new tabs with no cue |
| 2 | Match with the real world | 3 | Researcher vocabulary is right (multiple-pass recall, portion images, composition tables). "Built with brains", "AI-powered personalised recommendations" and "the region of this intake24 instance" are not |
| 3 | User control and freedom | 2 | Any unknown URL returns HTTP 200 and a blank page with no header or way back. Footer links vanish below 960 px, so Publications and the Localisation Toolkit are unreachable from the mobile menu |
| 4 | Consistency and standards | 2 | Heading levels are arbitrary on every page. Three button styles. Link colours switch between brand orange, `#0088EA` and browser default `#0000EE` |
| 5 | Error prevention | 3 | Few inputs to get wrong. 12 px of horizontal scroll on five of six desktop pages (up to 55 px on mobile Contact) |
| 6 | Recognition rather than recall | 3 | Short labelled nav. Hamburger is an unlabelled `<figure>`. Science footnote digits sit glued to words with the reference list far below |
| 7 | Flexibility and efficiency | n/a | Persuade surface; no expert accelerators expected |
| 8 | Aesthetic and minimalist design | 2 | A 400 px empty gap where the logos should be, repeated spacer rows, and a 1,256 px "How it works" for five one-line steps |
| 9 | Error recovery | 0 | The only error state, an unknown route, shows nothing at all |
| 10 | Help and documentation | n/a | Resources is a researcher help hub, outside the Persuade scope |
| **Total** | | **17/32** | **Acceptable (53%)**. n/a: 7, 10 |

## Design specificity verdict: category-interchangeable

**Design review.** Remove the logo and the orange and this is a stock SaaS landing page: centred H1, a flat illustration of a woman at a laptop with floating food, alternating text-and-illustration rows, orange pill buttons, a testimonial carousel and an orange CTA card. Another product could swap in its copy and ship it. The hero line "Easy way to measure what people eat" is a claim any diet app could make. The Contact page reuses the Home hero art.

What Intake24 owns and the page hides: two national surveys chose it (UK NDNS, Australian NNPAS 2023), it was tested against doubly labelled water, its portion photographs were built with perception psychologists on a log scale, and it scored 83/100 on the System Usability Scale. None of this is a visual element. The five redrawn survey screens are the only product-specific images, and they are shown at 450 px wide with unreadable 6 to 8 px interface text.

**Deterministic scan.** `impeccable detect --json src` found 0 issues across 50 `.vue` files. That result is an artefact: the static scan cannot see Vuetify's runtime theme colour or rendered wrapping, so "clean" means "not detectable from source". The in-page detector found what the source scan missed (below).

**In-page detector.** Loading `detect.js` by script URL failed on every page, so it was injected inline and ran inside the live pages. It reported 21 findings on Home at 1365, 22 on About, 27 on Science, 14 on Features, 16 on Resources, 10 on Contact and 12 on Home at 390. Low contrast dominates (88 of 122), then line length over 90 to 109 characters on Science and Features lists, skipped heading levels on Resources and Features, tight leading on the About accordion headings, and single-word last lines. The detector and the design review agree on contrast, headings and line length. Its straggler hits are cosmetic, and some low-contrast hits on 18.7 px bold buttons pass the 3:1 large-text bar, so those are false positives. The overlay ran in a throwaway headless browser, so no user-visible overlay exists.

## Overall impression

A friendly, consistent academic product page that says "free university tool" when the buyer needs "procurement-grade survey instrument". The evidence a survey agency decides on is either missing, buried in 2,371 words of Science prose, trapped inside images, or broken. The largest opportunity is to put the national-survey and validation evidence in the first screen and give the buyer a path: which instance, what it costs, how a study starts.

## What the site does well

1. One accent colour and one type family in use (Rubik 700 headings, `#EE672D`) give the site a consistent, warm voice across pages.
2. The research content exists and is specific. Science behind names its methods and numbers (think-aloud, eye tracking, SUS 83/100, n=200 children, within 7%), and the About timeline (2004 to 2022) is a strong provenance asset with real partners and countries.
3. Navigation is short: five labels plus Contact, with an active state, 48 px tall targets on desktop and a clean mobile drawer.

## Priority issues

### [P0] The proof does not render or is buried where buyers will not find it

- **Why it matters:** a procurement lead decides on named national surveys and numbers. On Home the survey-logo image under "Intake24's impact" renders at 0 × 0 px at both widths (`Impact.vue:12`), so the line "...to government national surveys:" sits above an empty 400 px gap (`critique-shots/home-desktop-impact.png`). The UK NDNS and Australian NNPAS appear only inside the About timeline accordion. The only participant-survey numbers (N=812, 80% agree) are pixels inside testimonial PNGs. Home says "comparable accuracy" with no figure. The video introduced as "What is Intake24?" is the ABS "NPAS Food Diary Tutorial", not an Intake24 overview.
- **Fix:** lead with the national surveys and three or four cited results as live text in the first screen (see mockup A). Replace the logo PNG with individual, permissioned logos at fixed sizes. Turn the testimonial charts into HTML with the study named. Replace or relabel the video.
- **Suggested command:** /impeccable layout, then /impeccable clarify

### [P0] There is no buyer path: instance, cost, data location, how to start

- **Why it matters:** the first questions from a survey agency are cost, hosting, data residency, food database coverage and lead time. The site offers "free of charge where feasible" and "low-cost", a banner naming an "instance" without explaining it, a bare `mailto:` on Contact, and a demo that always opens the Asia-Pacific participant survey. There is no privacy policy, terms or accessibility statement anywhere.
- **Fix:** add a "Run a study" section and page: the steps from first email to data, an instances table (region, operator, URL, data location, food databases), the access model, and what support includes (mockups A and C). Make "Plan a study" the primary action and keep the demo secondary. Add privacy, terms and an accessibility statement.
- **Suggested command:** /impeccable shape, then /impeccable onboard

### [P1] The region banner hides the first line of the H1 on phones

- **Why it matters:** at 390 × 844 the banner wraps to two lines inside a fixed 64 px bar (y 64 to 128) and covers 28 px of the H1 (y 100 to 196), which is the whole first line "Easy way to". A phone visitor's first read is "measure what people eat" (`critique-shots/home-mobile-banner-overlap-h1.png`). There is no overlap at 1365.
- **Fix:** remove the banner and put the instance in the header as a link to the instances list. If a banner stays, put it in document flow and give the close button an accessible name. Also remove `console.log('close banner')` and fix the `en_AU` versus `en-AU` key mismatch (`CountryBanner.vue:21, 33, 38`).
- **Suggested command:** /impeccable adapt

### [P1] Accessibility defects contradict the "WCAG 2.0 compliant (AA level)" claim

- **Why it matters:** government buyers check this claim, and the site that makes it fails AA. Brand orange text and white on orange are 3.18:1 (`#EE672D` on white), 2.99:1 on the `#F8F8F8` sections. On desktop, About, Science behind, Features and Resources are skipped by Tab (Vuetify list items, arrow keys only). The hamburger is a non-focusable `<figure>`. Focus is a 12% grey overlay. Science has no H1, About has three, Resources makes every card title an H1. Generic alt text ("Hero image", "Feature image", "Intake24's Impact Logo" on illustrations), and three images with no alt. WCAG 2.0 is two versions out of date, and no audit is linked.
- **Fix:** use `#A93C0C` (6.3:1) for orange text and dark text on orange fills; real `<nav><ul><a>` links; a `<button>` with `aria-expanded` for the menu; a 2 to 3 px focus ring; one H1 per page with sequential levels; descriptive alt text. Drop the WCAG line until the survey app has an audit, then state version (2.2), scope, date and auditor.
- **Suggested command:** /impeccable audit, then /impeccable harden

### [P2] Narrow measure, very tall low-density sections and stock illustrations

- **Why it matters:** Home body copy is capped at 330 px at every width and the hero subhead is 156 px wide at 390 (about 22 characters a line). "How it works" is 1,256 px tall at 1365 and 929 px at 390 for five sentences. Science behind is 10,545 px with no contents list; Features is 8,281 px. Home grows by about 1,040 px as images load because images have no set aspect ratio. Flat illustrations of people at desks carry most sections and say nothing about the product.
- **Fix:** set text measure in `ch` (60 to 70), show the recall as one strip of five real screens (mockup C), give every image width and height, add in-page contents to Science and Features, and replace illustrations with product screens and the real portion photographs.
- **Suggested command:** /impeccable layout, then /impeccable typeset

## Persona red flags

**Jordan, first-time visitor**
- Cannot tell what "the region of this intake24 instance is Australia" means, and on a phone the banner hides the start of the H1.
- The hero subhead "open-source self-completed computerised dietary recall system based on the multiple-pass 24-hour recall" is a definition with no plain-language gloss.
- "Try a Demo" opens a different host in a new tab with no warning (`Hero.vue:34`).
- Footnote digits on Science read as typos ("food intake2").
- An unknown URL shows a blank white page.

**Riley, stress tester**
- `/anything`, `/robots.txt` and `/sitemap.xml` all return the same 725-byte HTML shell with HTTP 200.
- The GitHub card on Resources clips its "View" link by 12 px.
- "Learn more" and "Contact Us" are pills wrapping a smaller link: clicking the pill's padding does nothing (anchors are 90 × 17 and 146 × 19 inside 36 px buttons).
- Both sample-output downloads on Features (`intake24.org/assets/output-samples/intake24_output_demo.csv` and `.xlsx`) return 404, and so does the 2014 comparison report on Publications.
- Four lorem ipsum "Card Title" entries sit unrendered in `Resources.vue`.

**Casey, mobile visitor**
- H1 first line hidden at load.
- Targets under 44 px: hamburger 30 × 37, carousel dots 20 × 10 and 12 × 12, "Try a Demo" 122 × 36, and 24 text links on Resources about 19 px tall.
- No footer navigation below 960 px.
- Contact scrolls sideways by 55 px because its illustration is fixed at 500 px.

**Research buyer (project persona: nutrition epidemiologist or survey-agency procurement lead who has used ASA24, myfood24 or interviewer-led recall)**
- No access or cost model, no instance list, no data location, no privacy or data-processing terms for an ethics application.
- National surveys and validation figures are not on Home; the logos do not render.
- Countries: Home lists ten places with three "in development", the flag image shows seven, About says South Asia was adapted in 2019, and the banner's locale map adds France, Germany and the US.
- Completion time appears as 15 to 20 minutes (Home, Features) and 13 minutes (Science); portion validation as n=313 and within 7% (Science) and n=300 and within 5% (About).
- "AI-powered personalised recommendations" describes a 2019 association-rule recommender; this reader will check.
- Link previews and search results show only "Intake24": no description, no Open Graph tags.
- Typo "Post-partnum" in a list aimed at clinical researchers.

## Known issues from the brief, confirmed or refuted

| Issue | Verdict | Evidence |
|---|---|---|
| Region banner overlaps and hides the hero H1 on mobile | Confirmed on mobile; no overlap on desktop | 390: banner y 64 to 128, H1 y 100 to 196, 28 px covered (the first line). 1365: banner ends 128, H1 starts 144. `CountryBanner.vue:2` (`v-app-bar app`) |
| Generic template layout with stock illustrations | Confirmed | Alternating rows in `Features.vue` and `HowItWorks.vue`; hero art reused on Contact; flat people-at-desk art on About and Science. That the art is from a stock set is an inference from its style |
| Validation and national-survey evidence buried in plain text, no numbers | Confirmed | Numbers only on Science and in the About timeline accordion; Home logo strip renders 0 × 0; N=812 and 80% exist only inside a PNG |
| No "how to run a study, regions, cost" path | Confirmed | No pricing, hosting, privacy, ethics or timeline content on any page; Contact is a `mailto:` |
| Narrow text columns | Confirmed on Home, refuted on Science | Home body `inline-size: 330px`; hero subhead 156 px at 390. Science column 740 px at 20 px, about 60 to 74 characters, which reads well |
| Very tall "How it works" | Confirmed | 1,256 px at 1365, 929 px at 390, five steps of 4 to 20 words |
| Typo "Post-partnum" | Confirmed | `TopicsAndPopulations.vue:23`. Also "11-24 years olds" and "Adaption" on About |
| "WCAG 2.0" claim | Confirmed as outdated and unsupported | `Features.vue:82`. The marketing site itself fails AA contrast and keyboard checks. The survey app was not audited in this review |
| SPA content invisible without JS | Confirmed | `curl` on any route returns a 725-byte shell: `<title>Intake24</title>`, empty `<div id="app">`, no description, no `og:*`, no canonical. Title stays "Intake24" on every route after JS runs |
| Vuetify weight | Confirmed for parse cost, moderate on the wire | Home: 31 requests, JS 102 KB and CSS 166 KB encoded, but CSS decodes to 2.0 MB because about 210 KB of Vuetify styles repeat in each of 11 chunks (likely from `styles.configFile` in `vite.config.ts`). `vite-plugin-vue-devtools` is in the production plugin list |
| Two font families | Confirmed in code, one used | `index.html` loads Rubik; `plugins/webfontloader.ts` loads the webfontloader script and a Roboto 100 to 900 stylesheet from Google on every page. Every element computes to Rubik, so Roboto adds requests and nothing visible. `roboto-fontface` and `@mdi/font` are unused dependencies |
| 2001 px logo PNG | Confirmed | `src/assets/logo.png` 2001 × 473 shown at 200 × 40 with `loading="lazy"` above the fold; `logo-white.png` the same size at 150 × 35. `public/logo-primary.svg` already exists |

## Page-by-page notes at desktop and mobile widths

| Page | Desktop 1365 | Mobile 390 |
|---|---|---|
| Home | 6,943 to 7,983 px tall (layout shift as images load). CTA band "Interested in using Intake24?" arrives before any proof. Empty logo gap. Blurred inactive testimonial slides | H1 first line hidden. 14 px subhead in a 156 px column. "How it works" 929 px. No footer links |
| About | H2 "About" above two H1s, plus a third H1 "Get in touch". Timeline zig-zags left and right, so reading order jumps. 12 px horizontal overflow | Timeline becomes a left rail and reads well. 12 px overflow |
| Science behind | No H1 or H2, six H3s. 2,371 words, 10,545 px, no contents. Orange H3 on `#F8F8F8` at 2.99:1. SUS 83/100 and within 7% sit mid-page | 11,855 px of paragraphs. 24 px overflow |
| Features | H1 then nine H3s. Good buyer content (open source, localisation, right-to-left) placed last. Sample-output buttons wrap to 82 px tall and both links 404 | 8,764 px, centred 40 to 45 character lines |
| Resources | Eleven H1s. GitHub card clips its link. About 16 toolkit links with emoji bullets. Link blue `#0088EA` at 3.68:1 | 5,458 px. 24 small text-link targets |
| Contact | One email link in browser-default blue beside the reused hero illustration. No form, response time or prompts for what to include | Page scrolls sideways by 55 px |

Screenshots: `critique-shots/<page>-{desktop,mobile}-{fold,fullpage}.png` for every page (pages: `home`, `about`, `science-behind`, `features`, `resources`, `contact-us`); `critique-shots/<page>-{desktop,mobile}-overlay.png` from the in-page detector run (pages named `home`, `about`, `science`, `features`, `resources`, `contact`); and targeted evidence: `home-mobile-banner-overlap-h1.png`, `home-banner-390-viewport.png`, `home-desktop-impact.png`, `home-desktop-testimonials.png`, `home-desktop-focus-state.png`, `about-desktop-focus-science-behind.png`, `resources-desktop-cards-clipped-view.png`, `science-behind-desktop-wall-of-text.png`, `404-desktop-blank-main.png`.

## Minor observations

- The banner close control is a literal "x" with no accessible name.
- Hero H1 line breaks are hard-coded with `<br />`.
- `Default.vue` sets `row-gap: 10em`; section padding is set per section, so vertical rhythm is uneven.
- The testimonial carousel hides its scrollbar and relies on 12 px dots.
- "Testimonial" slide 2 swaps the colours for "agree" and "strongly agree" relative to its legend.
- `index.html` places the Rubik `<link>` after `</body>`.
- The footer says "All Rights Reserved" beside an Apache 2.0 open-source message.
- `ContactUsForm.vue` still holds the old axios form handler.

## Questions to consider

- If a survey agency read only the first 600 px of Home, which three cited facts would convince them? Today none of them is there.
- What would the hero look like with a real portion photograph and a real export row in place of the laptop illustration? (Mockup B.)
- Does "Try a Demo" serve a participant or a buyer? What would "Plan a study" ask in its first step?
- Should the region banner become an instance chooser that also sets the demo link, food database and contact address?
- Could Science behind be a results table with the method behind each row, instead of one 2,371-word column?

## Questions for the team (choose one option each)

These replace the interactive close of the critique; this run had no direct line to the owner.

1. Which gap should be fixed first?
   - (a) Evidence on Home: national surveys and cited results in the first screen, logos that render.
   - (b) Buyer path: instances, access model, "Run a study" page, privacy and terms.
   - (c) Accessibility and the WCAG claim.
2. Which direction should the redesign take? (See `mockups/README.md`.)
   - (a) A, statistical release: evidence-first, closest to how agencies publish.
   - (b) B, food atlas plate: product-first, shows the portion photographs.
   - (c) C, study plan: process-first, answers "what would my study involve".
3. Scope for the next step?
   - (a) Fix the P0 and P1 issues in the current Vuetify site only.
   - (b) Rebuild as a static site (see `tech-note.md`) and fix everything there.
   - (c) Content first: answer the TBC list in `content-inventory.md`, then decide.

## Recommended order of work

1. `/impeccable clarify`: settle the facts in `content-inventory.md` (instances, access model, reconciled figures, partner permissions).
2. `/impeccable shape`: the "Run a study" page and the instances table.
3. `/impeccable layout`: rebuild Home around the chosen mockup direction, evidence in the first screen.
4. `/impeccable audit` then `/impeccable harden`: contrast tokens, keyboard nav, headings, alt text, 404 page, metadata.
5. `/impeccable adapt`: mobile header without the banner, 44 px targets, no horizontal overflow.
6. `/impeccable polish`.
