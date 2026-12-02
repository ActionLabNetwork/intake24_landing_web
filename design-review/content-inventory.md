# Intake24 marketing site content inventory

Scope: https://intake24.app/ at origin/main `e7ff75c`, read from source (`src/views`, `src/components`) and checked against the live build. Pages covered: Home, About (plus the "Meet the team" subpage), Science behind (plus Publications), Features, Resources, Contact.

How to read the tables:

- **Source** names where the fact already appears. A fact that only appears in one place, or that disagrees with another page, is marked `SOURCE NEEDED`.
- **For mockups** says whether a redesign can quote the fact as it stands (`ok`), needs the team to confirm it first (`confirm`), or should be dropped or reworded (`fix`).

## Home page (`/`) inventory

Section order on the page: region banner, hero, "What is Intake24?" with video, "Why use Intake24?" (4 alternating rows), "Here's how it works" (5 alternating rows), orange contact band, "Intake24's impact" (logo strip, topics and populations, countries), participant feedback carousel, closing CTA card, footer.

### Claims and numbers on the home page

| Claim as written | Where | Source | For mockups |
|---|---|---|---|
| "The region of this intake24 instance is 🇦🇺 Australia" | `CountryBanner.vue` | Set by `VITE_LOCALE`; locale map also lists US, UK, France, Germany, Malaysia, Indonesia | fix: the banner names an instance but offers no link to the other instances |
| "Easy way to measure what people eat" (H1) | `Hero.vue` | Positioning line, no fact | fix: a generic line; any recall tool could claim it |
| "open-source self-completed computerised dietary recall system based on the multiple-pass 24-hour recall" | `Hero.vue` (as an H2) | Apache 2.0 licence, GitHub | ok |
| "provided for the research community free of charge where feasible" | `VideoShowcase.vue` | No access or pricing model on any page | SOURCE NEEDED: what "where feasible" means (who pays, for what) |
| "As accurate as face-to-face recall" / "comparable accuracy to a traditional face-to-face dietary recall interview" | `Features.vue` row 1 | Science page cites Foster et al. 2019 (doubly labelled water) and the 2016 comparison study; About timeline says n=180, "mean intakes ... very similar" | confirm: state the actual result next to the claim |
| "low-cost alternative" | `Features.vue` row 1 | No cost figure anywhere | SOURCE NEEDED |
| "15-20 minutes to complete with nutrient data available upon submission" | `Features.vue` row 2 | Science page says the final design cut average time "from 22 min to 13 min"; the monorepo portal says "under 20 minutes average" | confirm: three different completion-time figures across the two sites |
| "Accessible on mobile phones, tablets or computer" | `Features.vue` row 2, `VideoShowcase.vue` | Product behaviour | ok |
| "WCAG 2.0 compliant (AA level)" | `Features.vue` row 2 | No audit or statement linked. WCAG 2.0 is two versions old (2.2 is current). The marketing site itself fails AA: primary orange `#EE672D` on white is 3.18:1 | fix: drop until an audit of the survey app backs it; then cite version, date and auditor |
| "validated food and drink photographs" | `Features.vue` row 3 | Science page: feeding study n=200, weighed-diary study n=313 | ok, link to the evidence |
| "custom search algorithms, synonyms and metadata" | `Features.vue` row 4 | Product behaviour | ok |
| "AI-powered personalised recommendations" for foods eaten together | `Features.vue` row 4 | Publications list the method as "Recommender system based on pairwise association rules" (Osadchiy et al. 2019) | fix: "AI-powered" overstates an association-rule recommender for a research audience; describe the method |
| "Automatically codes submitted records to national food composition databases" | `Features.vue` row 4 | Features page: "supports linkage to multiple food composition tables" | ok |
| How it works, steps 1 to 5: meal time, add foods and drinks, portion size, custom questions, review and optional dietary feedback | `HowItWorks.vue` | Product behaviour; images are redrawn product screens (`step-1.png` to `step-5.png`) | ok |
| "Used in a range of studies across different countries from undergraduate studies to government national surveys" | `Impact.vue` | No count of studies or countries | SOURCE NEEDED: number of studies, countries, recalls collected |
| Topics: gestational diabetes, food insecurity, sarcopenia, mindful eating, treatment of type II diabetes, school food standards, weight-loss maintenance | `TopicsAndPopulations.vue` | No study named for any topic | confirm: name one study per topic or cut to the ones that can be cited |
| Populations: children, older adults, "Pregnant and Post-partnum women", athletes, patient groups, general population | `TopicsAndPopulations.vue` | Typo: "Post-partnum" should be "postpartum" | fix typo |
| Localised food databases: UK, New Zealand, Australia, Portugal, Denmark, UAE; Japan, Indonesia, Malaysia and South Asia marked "in development" | `CountriesFoodDatabases.vue` | Disagrees with About: the timeline says South Asia (Sri Lanka, India, Pakistan, Bangladesh) was adapted in 2019 for the South Asia Biobank; Japan is not mentioned on About at all; About's summary paragraph says Malaysia and South Asia are "underway" | SOURCE NEEDED: one current list with status per country |
| Participant feedback: "Scottish Health Survey population (ages 11 to 89 years) ... majority ... found the system user-friendly, enjoyable to use and felt it accurately captured their dietary intake" | `Testimonials.vue` | About timeline gives the numbers: n=230, 88% easy and enjoyable, 71% accurate, 87% not too long | ok, and use the numbers instead of "majority" |
| Testimonial slide 1: "Intake24 was easy to follow and understand", 80% agree or strongly agree, N=812 | `testimonial-1.png` (chart inside an image) | No study named. N=812 matches no other figure on the site | SOURCE NEEDED: which study and year |
| Testimonial slide 2: "I enjoyed using Intake24", 55% agree or strongly agree, no N | `testimonial-2.png` | No study, no N. The bar colours swap "agree" and "strongly agree" relative to the legend and the other two slides | SOURCE NEEDED, and fix the chart |
| Testimonial slide 3: "Intake24 accurately captured my dietary information", 85% agree or strongly agree, N=179 | `testimonial-3.png` | No study named | SOURCE NEEDED |
| "Intake24 is maintained through a collaboration between Monash, Cambridge and Newcastle Universities" | `Footer.vue` | About page | ok |
| "Intake24 Copyright 2026. All Rights Reserved." | `Footer.vue` | Conflicts with the Apache 2.0 open-source message | fix: state the licence and the copyright holder |

### Logos and images on the home page

| Asset | What it shows | Notes |
|---|---|---|
| `logo.png` (header) | Intake24 wordmark | 2001×473 PNG rendered at 200 px wide, `loading="lazy"` above the fold, alt "logo". An SVG already exists at `public/logo-primary.svg` |
| `heading-decorator.svg` | Decorative mark behind the H1 | |
| `hero.png` | Stock-style line illustration: woman at a laptop, floating "Time: 08:00am" and "Breakfast" cards, sushi, pizza, juice | alt "Hero image". Product is implied, not shown |
| YouTube embed `iEt4MDngSkA` | Introduced as the answer to "What is Intake24?" | The video is "NPAS Food Diary Tutorial" from the Australian Bureau of Statistics channel (YouTube oEmbed, checked 2026-12-02). It shows the ABS deployment, not an Intake24 overview. Loads YouTube on page load; no poster, no transcript link |
| `section-1.png` to `section-4.svg` | Illustrations for the four "Why use" rows (clipboard interview vs phone, man on sofa with phone, etc.) | All alt "Feature image" |
| `step-1.png` to `step-5.png` | Redrawn survey screens: meal list with time picker, food search, banana portion choice, "Who you eat with" and supplements, final review | The most product-specific images on the site. All alt "Product image" |
| `intake-impacts-logos.png` | Food Standards Scotland, Food Standards Agency, Australian Bureau of Statistics, Food Standards Australia New Zealand, Office for Health Improvement and Disparities, NoHoW, NYU Abu Dhabi | Renders at 0×0 px on the live site at both widths, so the "Impact" section shows an empty gap under "government national surveys:". One flattened PNG, alt "Intake24's Impact Logo"; the FSANZ mark is near-illegible at this size. Logo use needs each organisation's permission confirmed |
| `flags-image.png` | Row of country flags | One PNG, alt "Flags image"; screen readers get no country names |
| `testimonial-1/2/3.png` | Participant survey charts as raster images (imported by `BaseCarousel.vue`; SVG versions also sit unused in `src/assets`) | Quote text and percentages are baked into the pixels, so screen readers and search engines get only alt "Testimonial slide" |
| `cta-2-image.png` | Illustration in the closing CTA card | alt "CTA Image" |

### Calls to action on the home page

| Label | Target | Notes |
|---|---|---|
| "Try a Demo" (hero) | `VITE_SURVEY`, live value `https://apac.intake24.app/survey/demo2/generate-user`, new tab | Drops the visitor into a participant recall. Nothing says it is the participant view or how long it takes |
| "Learn more" (row 1) | `/science-behind` | A `router-link` nested inside a `v-btn` |
| "Contact Us" (orange band) | `/contact-us` | A `v-btn` nested inside a `router-link` |
| "Try a demo" (closing card) | Same demo link | |
| Header "Contact Us" | `/contact-us` | In the mobile drawer this opens in a new tab (`target="_blank"`) |
| Footer: About, Features, Resources, Contact Us, Localisation Toolkit, Science Behind, Publications | Internal pages and the Confluence toolkit | No privacy policy, terms or accessibility statement link anywhere on the site |

## About page (`/about`) inventory

| Item | Content | Source | For mockups |
|---|---|---|---|
| H1 "Meet the people behind Intake24" | Originally developed for Food Standards Scotland by nutritionists and computer scientists at Newcastle University; now maintained by Cambridge, Monash and Newcastle | Page copy | ok |
| Second H1 "Science behind Intake24" | Repeats the Science page intro, "comparable accuracy ... much less costly to support" | Page copy | fix: duplicate H1 |
| "Origins of Intake24" | Funded by Food Standards Scotland for 11 to 24 year olds; field tested with people aged 11 and over; adapted for New Zealand, Portugal, Denmark, UAE, Australia; Malaysia and South Asia underway | Page copy | confirm against the timeline (see Home countries row) |
| Timeline 2022 | Malaysia and Indonesia: translation into Malay, Mandarin and Tamil; relative validation planned (Monash Malaysia) | Page copy | confirm: is the Malaysian validation done? |
| Timeline 2020 | Selected for the Australian National Nutrition and Physical Activity Survey; ABS and FSANZ deployed it for the 2023 survey, with bulk food-database upload (Monash, ABS, FSANZ) | Page copy | ok. This is the strongest proof on the site and it sits in an accordion on the About page |
| Timeline 2019 | South Asia Biobank: Sri Lanka, India, Pakistan, Bangladesh (Cambridge and local teams) | Page copy | ok |
| Timeline 2018 | Scottish Health Survey pilot: "almost 80%" of those who agreed completed one or more recalls. Selected as the new method for the UK National Diet and Nutrition Survey (NDNS). Adapted for Australia | Page copy | ok, second strongest proof, also buried |
| Timeline 2016 | Denmark and Portugal for the NoHoW study; UAE Healthy Futures study with right-to-left Arabic (Parker Institute, University of Lisbon, NYU Abu Dhabi) | Page copy | ok |
| Timeline 2015 | New Zealand; used interviewer-administered in LiLACS with Māori and non-Māori people aged 80+ (University of Auckland) | Page copy | ok |
| Timeline 2014 | Field test in Scottish Health Survey population, n=230: 88% easy and enjoyable, 71% accurate, 87% not too long | Page copy; the matching report on Publications is dated 2016 | confirm year |
| Timeline 2012 | Four-stage iterative development; compared with interviewer-led recall in 11 to 24 year olds, n=180, energy and macronutrients "very similar" | Page copy; the monorepo portal gives the numbers: energy under-estimated by 1%, macro and micronutrients within 4% except NMES | confirm, then quote the numbers |
| Timeline 2010 | SCRAN24 prototype | Page copy | ok |
| Timeline 2007 | Young Person's Food Atlas tested against weighed diaries, n=300, "within 5%" | Science page says n=313 and "within 7%" for what reads as the same study | SOURCE NEEDED: one figure |
| Timeline 2004 | Portion tool pilot with children 4 to 16, n=200, 20 foods | Science page says 22 foods and ages 4 to 11 | SOURCE NEEDED: one figure |
| "Meet the team" subpage | 28 named people across Newcastle, Monash, Cambridge and the original 2012 to 2018 team, each with a portrait and profile link; every heading on the page is an H1 | Page copy | ok |

## Science behind page (`/science-behind`) and Publications inventory

| Item | Content | For mockups |
|---|---|---|
| Intro | "Studies have shown that automated recall systems are able to collect data of comparable accuracy ... much less costly" | fix: cites other tools' studies in general; lead with Intake24's own results |
| "What is dietary recall?" | Multiple-pass method; USDA national surveys; Holmes recommends four recalls, an Australian study eight | ok |
| Validation reference | Foster et al. 2019, doubly labelled water study and repeated measures, *Journal of Nutritional Science* 8:e29 | ok, but the result is never stated on the page. SOURCE NEEDED: the headline finding in one sentence, approved by the authors |
| Design process | Four cycles of user testing: think aloud, eye tracking, interviews, System Usability Scale | ok |
| Completion time | Average fell "from 22 min to 13 min" across the four stages | confirm against "15-20 minutes" on Home |
| SUS score | "83/100 which is rated as excellent" | ok, quotable |
| Portion images | Developed with perception psychologists; top 100 foods from NDNS; 5th to 95th centile; 7 images per series on a log scale | ok |
| Photo validation | Feeding study, children n=200 aged 4 to 11, 22 foods; then n=313 against 4-day weighed diaries; portion estimates within 7%; energy under-estimated 3%, protein and fat 5%, carbohydrate 2% | ok once the About figures are reconciled |
| Images | `Team@2x.png`, `Frame-849x.png` icons, `sciencebehindimage-*.png` | Several alts read "Intake24's Impact Logo" on images that are not logos; others have empty alt |
| Heading structure | No H1 on the page | fix |
| Publications subpage | 18 entries: 7 journal papers (2016 to 2022), 3 project reports (2014 to 2020), 3 conference abstracts, 5 formative studies. Newest item: 2022 NDNS nutrient databank paper | SOURCE NEEDED: is the list complete? The count is the publication number a buyer would look for, and four years with no new entry reads as a stalled project. Link check on 2026-12-02: the 2014 comparison final report (`intake24.co.uk/assets/papers/INTAKE24_FINAL_REPORT.pdf`) returns 404 |

## Features page (`/features`) inventory

| Item | Content | For mockups |
|---|---|---|
| Multiple pass 24 hr recall | Meal placeholders, separate drinks prompt, quick list then matching | ok |
| Engaging and intuitive | 4 design cycles; suitable for self-completion from age 11; "15-20 minutes"; "high SUS scores" | confirm time |
| Portion size | Photographs designed with perception psychologists; validated; also standard portions, household measures, weight entry | ok |
| Automatically coded | Links to multiple food composition tables; manual coding only for "missing food" reports | ok |
| Automated quality control | Associated-food prompts, missing-drink check, long time gaps, low-energy reports, per-food maximum portion | ok |
| Dietary feedback | Optional; needs year of birth, gender, weight, height; compares against government guidelines | ok |
| Open source and customisable | Apache licence for code; food databases and images under Open Government Licence and Creative Commons; custom logos and questions | ok |
| Localisation and internationalisation | Full UI translation, right-to-left support, layered local food databases, collaborative editing tool, upload API | ok |
| Nutrient output | CSV, one row per food; energy, macronutrients (16 listed), micronutrients (24 listed), food groups, disaggregation variables; links to sample CSV and XLSX on `intake24.org` | fix: both sample links (`intake24.org/assets/output-samples/intake24_output_demo.csv` and `.xlsx`) return 404 as of 2026-12-02. A buyer who wants to see the data format hits a dead end |
| Logos | OSI open source logo; "UU-EDI" mark | confirm what UU-EDI is and whether it is meant to be here |
| Headings | H1 then H3, no H2 | fix |

## Resources page (`/resources`) inventory

| Item | Target | Notes |
|---|---|---|
| Open source note | Apache licence, Open Government Licence, `support@intake24.com` | |
| GitHub repository | `https://github.com/intake24` | |
| Portion Size Image Collection | A Google Drive folder | Hosting a core research asset on a personal-looking Drive link reads as informal. Confirm owner and permanence |
| Emailing participants | `/emailing-research` | |
| Downloading data | `/how-to-guides/downloading-data` | |
| Dealing with missing foods | `/how-to-guides/missing-foods` | |
| VLookup Template | Google Sheets link | |
| Summarising data using pivot tables | `/how-to-guides/pivot-table-summaries` | |
| Localisation Toolkit | 11 Confluence pages (`actionlabnet.atlassian.net`): translation, food list, food composition, portion size, dietary feedback, editor, demo video and FAQs, system testing, validation, installation, useful resources | Emoji fruit used as icons |
| Dead data | Four "Card Title 1 to 4" entries with lorem ipsum in `Resources.vue` | Not rendered today; delete before anyone wires them up |
| Headings | Every card title is an H1 | fix |

## Contact page (`/contact-us`) inventory

| Item | Content | Notes |
|---|---|---|
| H1 "Get in touch" | "If you would like to use Intake24 in your research or are interested in adapting the system for your country please get in touch" | |
| Contact | `mailto:support@intake24.com` | The only contact route. No named person, no expected response time, no list of what to include (study size, country, dates, ethics) |
| Image | `contact-us-image.png`, alt "CTA Image" | |
| Dead code | `ContactUsForm.vue` still carries the old axios form handler | |

## What a research buyer needs that the site does not give

A procurement lead at a survey agency, or a PI writing a grant, arrives with a short list of questions. The site answers the method and validation questions in long prose and leaves the operational ones unanswered.

| Question the buyer brings | Status on the site | Team input needed |
|---|---|---|
| Has it been validated, and against what? | Answered on Science behind, in prose, with no summary | One-paragraph validation summary with the DLW result, the interviewer-led comparison numbers and the portion-photo numbers, each with its citation |
| Which national surveys use it? | NDNS and Australian NNPAS appear only in the About timeline | Confirm wording, years and whether ABS, FSANZ, FSA and OHID approve being named |
| How many studies, countries, recalls and publications? | No counts anywhere | SOURCE NEEDED: studies run, countries with a live food database, recalls collected, peer-reviewed publications (18 listed, last in 2022) |
| Which instance would my study run on, and where is the data stored? | Banner says "Australia"; demo is on `apac.intake24.app`; intake24.org (Cambridge) is a separate site | SOURCE NEEDED: list of instances (region, operator, URL, data location) |
| What does it cost and who supports it? | "Free of charge where feasible" | SOURCE NEEDED: access model (free hosted, cost-recovery, self-host), what support is included, response times |
| How do I set up a study and how long does it take? | Nothing on the site; intake24.org has a "Get started" page | SOURCE NEEDED: steps from first email to first recall, typical lead time, what the researcher must supply |
| Which languages and age groups? | Scattered (Malay, Mandarin, Tamil, Arabic RTL; self-completion from 11) | SOURCE NEEDED: one list of shipped languages per instance |
| Privacy, security, ethics paperwork | No privacy policy, terms, data-processing or security page | SOURCE NEEDED: privacy policy, data-processing terms, hosting and security summary for ethics applications |
| How do I cite it? | Not stated | Preferred citation |
| Can it connect to my recruitment system? | Not stated here; intake24.org describes redirects and a REST API | Confirm what this instance supports |
| Accessibility | "WCAG 2.0 compliant (AA level)" with no evidence | Accessibility statement for the survey app with audit date |

## Contradictions to resolve before any redesign quotes a number

1. Completion time: 15 to 20 minutes (Home, Features), 13 minutes (Science), "under 20 minutes average" (monorepo portal).
2. Portion-photo validation: n=313 and within 7% (Science) against n=300 and within 5% (About 2007).
3. Portion-tool pilot: 22 foods, ages 4 to 11 (Science) against 20 foods, ages 4 to 16 (About 2004).
4. South Asia: "in development" (Home) against adapted in 2019 for the South Asia Biobank (About).
5. Japan appears only on Home. France, Germany and the US appear only in the banner's locale map.
6. Scottish Health Survey field test: 2014 (About timeline) against the 2016 report date (Publications).
7. "All Rights Reserved" footer against the Apache 2.0 open-source message.

## Facts the monorepo portal has that this site lacks

The older `apps/portal` site in the Intake24 monorepo (`resources/views/index.njk`) carries numbers this site never states. They describe the UK database and need checking before reuse:

- "Over 2800 foods" and "More than 2500 portion size images" (UK). SOURCE NEEDED: current counts per locale.
- Comparison with interviewer-led recall, n=180: energy under-estimated by 1% on average; all macro and micronutrients except NMES within 4%.
- "Under 20 minutes average completion time".
