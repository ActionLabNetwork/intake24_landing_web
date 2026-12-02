# Product

<!-- impeccable:product-schema 1 -->

Inferred from the dispatch brief, the repository and the coordinator's answers on 2026-12-02. Items marked "assumption" are not confirmed by the product owner.

## Platform

web

## Users

Researchers (nutrition epidemiologists, dietitians, PhD and grant-funded PIs), survey agencies and government bodies choosing a dietary recall tool for a study or a national survey. They compare validation evidence, operational fit (region, language, data location, support, cost) and effort to set up. Participants who complete recalls are a secondary audience of the product, not of this site.

## Product Purpose

Intake24 is an open-source, self-completed online 24-hour dietary recall based on the multiple-pass method. Participants record yesterday's food and drink on a phone, tablet or computer; portion sizes come from validated food photographs; entries are coded to national food composition tables automatically, so nutrient data are available as soon as a recall is submitted. The marketing site succeeds when a research buyer starts a study conversation with the team.

## Positioning

Developed with Food Standards Scotland at Newcastle University and now maintained by Monash, Cambridge and Newcastle Universities. Selected for the UK National Diet and Nutrition Survey and deployed by the Australian Bureau of Statistics and FSANZ for the 2023 National Nutrition and Physical Activity Survey. Validated against doubly labelled water (Foster et al. 2019). Portion photographs designed with perception psychologists on a log scale, 7 images per series.

Assumption: intake24.app is the global site run from Monash, with a regions section routing to AU, UK and other instances. Partner credit stays as the live footer has it (Monash, Cambridge, Newcastle); no new organisation bylines.

## Operating Context

Buyers read the site at a desk while preparing a grant, an ethics application or a procurement shortlist; they forward links to colleagues and expect to cite sources. The demo (apac.intake24.app) shows the participant recall. Setup support is by email (support@intake24.com). A Confluence localisation toolkit and how-to guides exist.

## Capabilities and Constraints

Multiple-pass recall with meal placeholders and separate drink prompts; food search with synonyms; portion photos, standard portions, household measures, weight entry; associated-food prompts and quality checks; custom questions; optional dietary feedback; CSV output with energy, macro and micronutrients, food groups; full UI translation including right-to-left; local food databases; Apache 2.0 code.

Undecided or unsourced: access and cost model, list of instances and data locations, counts of studies, countries, recalls and publications, accessibility conformance of the survey app.

## Brand Commitments

Name "Intake24". Orange brand colour #EE672D. Wordmark in `public/logo-primary.svg`. Redrawn product screens in `src/assets/step-*.png`.

## Evidence on Hand

See `design-review/content-inventory.md`. Quotable now with a source note: SUS 83/100; completion time cut from 22 to 13 minutes during development; Scottish Health Survey field test n=230 (88% easy and enjoyable, 71% accurate, 87% not too long); portion estimates within 7% of weighed diaries (n=313, figure to reconcile); 18 listed publications. UK-only figures (2800+ foods, 2500+ portion images) must be labelled UK. Nothing else may be invented: counts of studies, countries, recalls and costs are placeholders.

## Product Principles

1. Evidence before adjectives: every claim sits next to its number and citation.
2. Show the recall itself, not illustrations of people eating.
3. Answer the operational questions (region, data, cost, support) as plainly as the scientific ones.
4. Open source is a fact to state with its licence, not a slogan.

## Accessibility & Inclusion

Site text must meet WCAG 2.2 AA; the current brand orange on white (3.18:1) fails for body-size text and needs a darker text shade.
