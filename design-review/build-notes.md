# Build notes for the direction A static site

The owner chose direction A (statistical release). This build turns it into a full static site in `site/`, next to the untouched Vue app in the repository root. It was built on 2026-12-02 on branch `chrimyn234/design-review-intake24-marketing` and has not been pushed or deployed. The live site is unchanged.

## What the build covers

- Astro 7, static output, one self-hosted typeface (Public Sans), SVG logo, WebP images with width and height set.
- All 12 Vue routes at their existing URLs, plus a real 404 page that returns status 404: `/`, `/about`, `/about/behind-intake`, `/science-behind`, `/science-behind/publications`, `/features`, `/resources`, `/contact-us`, `/emailing-research`, `/how-to-guides/downloading-data`, `/how-to-guides/missing-foods`, `/how-to-guides/pivot-table-summaries`.
- Typed content collections: `evidence` (each claim with its citation and `source_status`), `publications`, `literature`, `timeline`, `team`, `instances`, `guides`.
- Per-page title, description, canonical URL and Open Graph tags (`public/og.png`), `sitemap-index.xml`, `robots.txt`.
- No JavaScript except about 0.5 KB of inline script for the mobile menu. Without JavaScript the menu shows as an open list.
- Publishing gate: `pnpm build` fails and deletes `dist/` while any TBC placeholder remains. `pnpm build:draft` builds with placeholders, a draft notice and `noindex`. Both write `site/tbc-report.txt`. See `site/README.md`.

## Critique defects fixed

| Defect from `critique.md` | What the build does |
|---|---|
| Survey logo strip renders at 0 × 0 | Replaced by a text list of the seven organisations, with a TBC for permission to name them |
| Links that return 404 | Kept as plain text with a TBC note naming the dead URL: sample CSV and XLSX output, the 2016 field-test report, five team profile links, the intake24.com survey addresses in the email templates. No replacement targets were invented |
| Conflicting figures | Every conflict sits in a dashed TBC box listing each value and where it appears: completion time, portion-photo validation (n=313/7% against n=300/5%), the 2004 pilot (22 foods, 4 to 11 against 20 foods, 4 to 16), the field test (About figures against Rowland et al. 2018), South Asia and country status |
| Keyboard navigation | Real `nav > ul > a` links, a `button` with `aria-expanded` for the menu, Escape closes it and returns focus, skip link to `main`, 3 px focus ring. Checked: Tab reaches every header link in order on desktop |
| Region banner covering the H1 | Removed. The header carries "Instances: Asia-Pacific, UK and others", which links to the instances list on Home (also on Contact) |
| Blank page and HTTP 200 for unknown URLs | `404.html` with navigation; the preview server returns 404 for unknown paths |
| No metadata, no crawlable content | Every page is full HTML with its own title, description and Open Graph tags |
| Orange text failing contrast | Orange is a fill only; text and links use `#A93C0C` |
| Heading order | One H1 per page and sequential levels; Lighthouse accessibility 100 on every page tested |
| Fixed-width images causing sideways scroll | No horizontal overflow on any page at 1365 or 390 px |
| "Post-partnum", "All Rights Reserved" beside Apache 2.0 | Typo fixed; footer states the code licence and marks the site-content copyright as TBC |
| "AI-powered personalised recommendations" | Now describes the method: a recommender system based on pairwise association rules, cited to Osadchiy et al. 2019 |
| "WCAG 2.0 compliant (AA level)" | Removed as a claim and shown as TBC until the survey app has an audit |
| ABS video presented as "What is Intake24?" | Linked by its real title, "NPAS Food Diary Tutorial", credited to the ABS. No embed, so no YouTube requests on load |

## Scores from Lighthouse 13.6 (Chrome, local preview of the final draft build)

| Page | Mobile perf / a11y / best practice | Desktop perf / a11y / best practice | Mobile LCP |
|---|---|---|---|
| Home | 100 / 100 / 100 | 100 / 100 / 100 | 1.1 s |
| About | 100 / 100 / 100 | 100 / 100 / 100 | 0.8 s |
| The people behind Intake24 | 100 / 100 / 100 | 100 / 100 / 100 | 0.8 s |
| Science behind | 100 / 100 / 100 | 100 / 100 / 100 | 0.9 s |
| Publications | 100 / 100 / 100 | 100 / 100 / 100 | 0.8 s |
| Features | 100 / 100 / 100 | 100 / 100 / 100 | 0.8 s |
| Contact | 100 / 100 / 100 | 100 / 100 / 100 | 0.8 s |
| Pivot table guide (12 screenshots) | 99 / 100 / 100 | 100 / 100 / 100 | 2.2 s |

SEO scores 66 to 69 on the draft build because draft pages carry `noindex` on purpose; that is the only failing SEO audit. With the `noindex` tag stripped, Home, Science behind and Contact score 100 for SEO. Cumulative layout shift is 0.025 or lower on every page tested (highest on mobile Home, from the font swap).

Other checks run on the final build: `astro check` (0 errors, 0 warnings), Impeccable's detector on the source (no findings) and on the rendered pages at both widths (no findings at 390 px; at 1365 px the only findings are lines of 85 to 95 characters, mostly in the 13 px reference lists), production build refusal (fails and deletes `dist/`), keyboard and mobile-menu checks in Chrome, and a no-JavaScript check of the menu.

## Screenshots

`design-review/build-screenshots/<page>-{desktop,mobile}-{fold,full}.png` for all 12 routes and the 404 page. Desktop is 1365 × 900 at 1x. Mobile is 390 × 844 with touch emulation: fold captures at 2x, full-page captures at 1x (Chrome cannot capture a 2x image taller than 16,384 px). Page names: `home`, `about`, `about-behind-intake`, `science-behind`, `science-behind-publications`, `features`, `resources`, `contact-us`, `emailing-research`, `how-to-guides-downloading-data`, `how-to-guides-missing-foods`, `how-to-guides-pivot-table-summaries`, `404`. All are of the draft build, so dashed TBC boxes are visible.

## Facts still marked TBC

`site/tbc-report.txt` is the full list by page, regenerated on every build. Grouped:

- Access and support: access and cost model (free, cost-recovery or self-hosted), what "free of charge where feasible" means, cost compared with interviewer-led recall, typical lead time from first email to first recall, usual reply time, a named contact.
- Instances: operator of apac.intake24.app, data location for every instance, the list of other instances or the self-hosting route.
- Evidence: an ABS or FSANZ citation for the 2023 survey, the doubly labelled water result in one line, counts of studies, countries and recalls, whether the 18-item publication list is complete.
- Conflicting figures: completion time, portion-photo validation, the 2004 pilot, the field-test figures and year, the country list and status.
- Participant feedback charts: which study and year, the number of respondents for "I enjoyed using Intake24", and the split between agree and strongly agree on that chart.
- Science behind page: two reference numbers that look swapped, and a second work (Arab et al. 2011) appended to the Jackson et al. reference.
- Permissions: naming ABS, FSANZ, FSA, OHID and the other organisations; one cited study per research topic.
- Malaysia: whether the relative validation has started or finished.
- Policies: privacy policy, terms of use, an accessibility statement for the survey app, and the copyright holder and licence for the site's own text and images.
- Features: working sample output files, and which Creative Commons licence covers which data.
- Email templates: the survey address format on current instances, and which site to send participants to.
- Team: five profile links that returned 404 when checked on 2026-12-02 (Joshua Seguin's is a Google Scholar link, which may block automated checks, so check it by hand), Dr Emma Foster's original-team link pointing at Dr Dan Jackson's page, and a portrait for Jamie Sun.

Links that answered 403 (Wiley, ScienceDirect, ResearchGate) or timed out (two cambridge.org abstracts) look like bot blocking, not dead pages, so they stay as working links and are not marked TBC. They were not confirmed by hand.

## What was not carried over

- Illustrations: the hero, "Why use" rows, About, Science, Contact and closing-card art, and the six feature illustrations. Direction A uses product screens and portion photographs instead.
- The OSI and "UU-EDI" marks on Features. The OSI mark has its own usage rules, and nobody could say what UU-EDI is.
- The flags image (replaced by Table 2, food databases by country) and the testimonial chart images (rebuilt as an HTML chart with the same numbers).
- The YouTube embed (replaced by a link, see above).
- The 63 px section icons on Science behind, which were decorative.
- Dead code: the axios contact form handler, the four lorem ipsum "Card Title" resources, the banner store.

## Content changed while carrying it over

- Wording was tightened throughout for plain English, and an avoid-ai-writing pass was run on all new copy. Figures, names and claims are unchanged unless listed here.
- Citations the Vue site did not have were added only after checking the source: the 2020 pilot report (79.1% of those who consented completed one or more recalls, the timeline's "almost 80%"), Bradley et al. 2016 abstract (n=180; energy under-estimated by 1%, all nutrients except NMES within 4%), Simpson et al. 2017 full text (SUS 83/100, 22 to 13 minutes), the SCRAN24 abstract (Foster et al. 2014) and Foster et al. 2008 abstract (n=201, ages 4 to 16). The Bradley figures replaced the portal-copy TBC on Home and Science behind. The Foster 2008 figures were added to the 2004 pilot conflict box rather than used to settle it, because the abstract does not give the number of foods.
- Science behind had three separately numbered reference lists, with numbering that did not always match the text. They are now one list numbered in order of citation; the two mismatched notes are carried over as they were and flagged.
- The "Dealing with missing foods" guide on the Vue site repeated the filtering steps in its third section and never showed its "copy missing foods to a separate sheet" steps. The build puts those steps under "Adding food codes and portion sizes" and the VLOOKUP steps under "Using VLookup". Please check the order with the guide's author.
- "Tracy McCaffery" is spelled "McCaffrey", as on her Monash profile.
- The Foster et al. 2019 author list is given in full, as on the Science page; the Publications page had cut it short.
- Rowland et al. 2018 (Nutrients 10(11):1690) was read to check the field-test figures. It reports figures close to, but not the same as, both the About timeline and the testimonial charts, so these are shown as conflicts rather than corrected.

## Tech note corrections applied

`tech-note.md` now says intake24.app is served from S3 behind CloudFront (`server: AmazonS3`, `via: ... CloudFront`), so deployment is a static upload to that bucket plus a CloudFront Function for directory URLs and a 404 error response; `site/README.md` has the function and upload commands. The `apps/portal` section now treats retirement as our own decision, because our monorepo has permanently branched from Cambridge's and never pulls from upstream.

## Running it

Astro 7 needs Node 22.23.4 or later; the default Node on this machine (22.18) is too old, so the build was run with Node 24.5 (`site/.nvmrc`). From `site/`: `pnpm install`, then `pnpm dev`, `pnpm build:draft` or `pnpm build`.
