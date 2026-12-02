# Intake24 home page mockups: three hero and first-scroll directions

Three standalone HTML files, each a home page hero plus the first scroll. Open them directly or serve the folder (`python3 -m http.server` from this directory). They load Google Fonts, so they need a network connection to render as in the screenshots.

| File | Direction | Screenshots |
|---|---|---|
| `a-release.html` | A. Statistical release | `screenshots/a-release-{desktop,mobile}-{fold,full}.png` |
| `b-atlas.html` | B. Food atlas plate | `screenshots/b-atlas-{desktop,mobile}-{fold,full}.png`, `screenshots/b-atlas-desktop-cereal-tab.png` |
| `c-study-plan.html` | C. Study plan chart | `screenshots/c-study-plan-{desktop,mobile}-{fold,full}.png` |

Desktop captures are 1365 × 900 CSS px at 1x. Mobile captures are 390 × 844 CSS px at 2x with touch emulation. "fold" is the first viewport, "full" is the whole page.

## Rules all three follow

- Brand: Intake24 orange `#EE672D` for fills, with dark text on it (5.7:1). Orange text on white uses `#A93C0C` (6.3:1) or `#9A3709`, because the brand orange fails AA for body text (3.18:1). Wordmark from `public/logo-primary.svg`.
- Product images are real: the portion photographs and screens come from the Intake24 documentation in the monorepo (`apps/docs/assets/img/portion-size/`, older v3 survey UI), cropped. The recall steps in C reuse `src/assets/step-1..5.png` from this repo.
- No invented numbers. Every figure is quoted from the current site or the monorepo portal with its citation. Anything the team has not sourced is shown in a dashed box starting "TBC", and a strip at the top of each page says so. The UK food count (2,800+) is labelled as a UK figure.
- Primary action is "Plan a study with the team" (email for now); "Try the participant demo" is secondary and links to the live `apac.intake24.app` demo.
- Regions appear as an instances list (Asia-Pacific, UK, others) instead of the current banner that covers the H1 on phones.
- One heading per level, real `nav`/`button` elements, skip link, visible focus ring, `prefers-reduced-motion` respected.

## How the directions were chosen

Impeccable's direction step lists seven visual systems from the audience's own world, ranks them by how strongly a research buyer would recognise them, and a seeded roll (seed `seed:7e321a42a8116659`) assigns which one to build, so the result does not default to the most obvious choice. The brief asked for two or three directions, so this set builds the assigned one, the top-ranked one, and the second-ranked one.

| Rank | Visual system from the buyer's world | Built |
|---|---|---|
| 1 | Food atlas plates: the printed portion-photo series (Young Person's Food Atlas), one food on a plate, numbered sizes | B |
| 2 | Grant application study plan: the Gantt chart every PI draws for a funder | C |
| 3 | Journal validation paper: Table 1, Bland-Altman figure, numbered references | |
| 4 | Food composition table (McCance and Widdowson): dense nutrient columns | |
| 5 | Interviewer's multiple-pass recall sheet with its five passes | |
| 6 | Nutrition information panel on packaging | |
| 7 | National statistics release (ABS, ONS): title block, key findings, Table 1, footnotes | A (assigned by the roll) |

The roll also dealt six catalogue challengers. Each was weighed against the assigned direction on audience recognition and product clarity:

| Challenger | Verdict | What A took from it |
|---|---|---|
| Du Bois data portraits | Declined: the cream and crimson palette fights the brand, and procurement readers would see it as art | Each chart takes the form its question needs: Figure 1 is a portion ladder on a log axis, not a generic stat tile |
| Teletext magazine | Declined on both axes | Every section has a stable anchor a reader can cite (`#findings`, `#used`, `#run`, `#r1` to `#r7`) |
| Variable font specimen | Declined | One control drives the whole figure (used in B's food tabs) |
| Hand-processed 16 mm film | Declined | Nothing |
| Akari paper lamps | Declined | Nothing |
| Toyism collective plate | Declined | Shared marks, individually credited: partner names stay as the live footer has them |

## Direction contracts

### A. Statistical release (`a-release.html`)

- Thesis: the home page reads like a national statistics release about Intake24, because the buyers are the people who publish those releases. It refuses the illustrated SaaS hero.
- Own world: white page, one institutional colour band in brand orange carrying the title, ink rules, Public Sans with tabular figures, numbered figure and table captions, superscript references that jump to a reference list.
- Story: the visitor learns which national surveys chose Intake24, sees the validation numbers with citations, sees what a participant sees (Figure 1), then finds how to start and which instance their data would sit on.
- First viewport: orange title band with an H1 naming both national surveys, deck, "Plan a study" and "Try the participant demo", and a metadata list (method, maintainers, licence, access). Key findings and Figure 1 start at the bottom of the fold.
- Form: assigned by the roll (rank 7), raised by the Du Bois, teletext and toyism lines above.
- Risk: reads as dry to a participant or a student, and depends on the team filling the TBC boxes; with empty boxes it looks unfinished.

### B. Food atlas plate (`b-atlas.html`)

- Thesis: show the one thing only Intake24 has, the validated portion photographs, at the size a participant sees them. The first screen is the mechanism working.
- Own world: the page ground is the photo studio's lilac-grey sweep sampled from the photographs, so the photo and page read as one surface. Orange is the selection frame and the primary button. Bricolage Grotesque for display, Atkinson Hyperlegible Next for text.
- Story: participants pick the plate that matches; that choice becomes a weight, then a coded CSV row; the evidence and the instance list follow.
- First viewport: H1 left; right, a three-food switcher (chips, breakfast cereal, bananas) over the real survey photo, the gram readout, and the seven-photo series with the chosen photo framed in orange. On phones the plate moves directly under the H1.
- Signature interaction: switching food crossfades the photo and slides the orange frame to the recorded choice.
- Risk: the source photos are small, old-UI captures; production needs the original image files from the portion image collection. It sells the participant experience harder than the operational answers.

### C. Study plan chart (`c-study-plan.html`)

- Thesis: answer the buyer's real question, "what would running my study involve?", in the format they already use to plan one.
- Own world: white page, Gantt grid with set-up, fieldwork and analysis columns, orange bars for the researcher's work, ink bars for work with the Intake24 team, hatched bars for optional localisation, Schibsted Grotesk with Fragment Mono only for durations and phase labels.
- Story: eight rows from first email to download; the chart shows coded data arriving during fieldwork and manual coding shrinking to missing foods only. A dark band then shows the five passes of one recall with real screens, then citable evidence and an instances table (including self-hosting).
- First viewport: H1 "From first email to a coded nutrient dataset", deck and actions on the right, and the chart starting below.
- Signature motion: bars grow left to right once on load, in row order.
- Risk: every duration is TBC today, so the chart's strongest message depends on the team supplying lead times.

## What the team must supply before any of these ships

See `../content-inventory.md` for the full list. The mockups show these as TBC: access and cost model, operator and data location per instance, studies, countries and recalls counts, the doubly labelled water headline result, the reconciled portion-photo figures and completion time, an ABS or FSANZ citation for the 2023 survey, permission to name partner agencies, and a working sample CSV.
