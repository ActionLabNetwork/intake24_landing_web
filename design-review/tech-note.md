# Tech path for the Intake24 marketing site

Recommendation: rebuild intake24.app as a static, prerendered Astro site and stop deploying the monorepo `apps/portal` once its legal pages have a new home. Restyling the current Vuetify app would leave its three structural problems in place.

## Where the current site stands

- Vue 3 single-page app with Vuetify 3, 12 routes, 7 commits between March and November 2024. Served as static files from an S3 bucket behind CloudFront (response headers: `server: AmazonS3`, `via: ... (CloudFront)`).
- Every route, including `/robots.txt`, `/sitemap.xml` and unknown URLs, returns the same 725-byte HTML shell with HTTP 200. Search engines without JS, link previews in email and Slack, and reference managers see only the title "Intake24". There is no meta description, no Open Graph data and no real 404.
- Home makes 31 requests. Encoded transfer is modest (JS 102 KB, CSS 166 KB), but the CSS decodes to about 2 MB because Vuetify's styles repeat in each of 11 route chunks. `vite-plugin-vue-devtools` is in the production plugin list.
- Dead weight in `package.json`: `webfontloader` loads a Roboto stylesheet nothing uses; `roboto-fontface`, `@mdi/font`, `@vuelidate/validators` and `core-js` are not imported; `axios` and `@kyvg/vue3-notification` only serve the removed contact form; Pinia holds one banner flag.
- The content is almost entirely static text, citations and images. The only interactive pieces are the mobile menu, the About timeline accordion and the testimonial carousel.

## Option 1: restyle the Vuetify app

What it fixes: the visual layer, contrast tokens, heading order, and the copy, all within the current stack.

What it leaves:
- Crawlers and link previews still see an empty shell unless a prerender step is added on top (for example `vite-ssg`), which then has to work around Vuetify's client-only parts such as `useDisplay`.
- The new designs are custom layouts (tables, figures, a chart, a photo switcher). Vuetify's grid, list and button components would mostly be overridden, so the app would carry the framework's weight while fighting its defaults. Its list-based nav is also the source of the keyboard defect where four nav items are skipped by Tab.
- Status codes stay wrong: the distribution's SPA fallback returns 200 for every path.

Effort: lower at the start, but each future page repeats the override work.

## Option 2: rebuild as a static Astro site (recommended)

- Output is plain HTML per route with zero JavaScript by default. Search engines, link previews and screen readers get the full content. Real 404 page, per-page title, description and Open Graph tags, and a generated sitemap.
- Content moves into typed collections: publications, timeline entries, team, instances, and an evidence list where each claim carries its citation and a `source_status` field. Draft builds can show unsourced facts in the dashed "TBC" style used in the mockups, and the production build can refuse to publish a claim without a source. This turns `content-inventory.md` into the build's checklist.
- Interactive parts become small islands. Astro renders Vue components, so the team can keep writing the menu or the food switcher in Vue without shipping Vuetify.
- One self-hosted font family (or one display plus one text face from the chosen direction), SVG logo, images with explicit sizes through `astro:assets`.
- Deploys as a static upload to the same S3 bucket. Two CloudFront changes replace the SPA fallback: a viewer-request function that maps `/about` and `/about/` to `/about/index.html`, and a custom error response that serves `/404.html` with status 404. `site/README.md` has the details.
- Effort: the site has 12 routes and under 10,000 words of copy, most of it already structured in Vue arrays that map directly to collections. A first full release is a few weeks of one developer [INFERENCE: estimate, not measured], mostly content work that the redesign needs anyway.

A Vue-native alternative is Nuxt with static generation. It fits a team that wants to stay in Vue for everything, at the cost of a heavier runtime for what is a document site. Astro is the better match for content that changes a few times a year.

## The monorepo `apps/portal`

What it is: an Express server rendering Nunjucks pages (`index`, `features`, `validation`, `output`, `localisation`, `open-source`, `publications`, `recall`, `feedback`, `contacts`) plus per-organisation `privacy` and `terms` for `mrc-epid` and `newcastle`, with its own sitemap. Its page templates have not changed since August 2024, though its build tooling is still maintained (recent tsdown bundling, Vitest and `.env` loading commits), so it remains part of the monorepo build. The case for retiring it rests on what it serves, not on neglect. The engineering handbook (`docs/handbook/pages/eng-architecture.md`) calls it a "respondent self-registration portal", which does not match the code.

Why we should retire it:
- It is a second marketing site with older figures (for example the UK-only "over 2800 foods" stated as if global) and a different look, so it competes with intake24.app and intake24.org for the same searches.
- The Action Lab SST infrastructure (`sst.config.ts`, `infra/`) does not reference it; only the older Ansible roles (`deployment/ansible/app-portal.yml`) deploy it.
- Cambridge runs its own server-rendered site at intake24.org, and the survey app's footer links (`VITE_LEGAL_PRIVACY`, `VITE_LEGAL_TERMS`, `VITE_LEGAL_HOME`) are configured per instance, with the template pointing at intake24.org.

Our Intake24 monorepo has permanently branched from Cambridge's and never pulls from upstream, so removing `apps/portal` is our decision alone. Whatever Cambridge does with its own copy does not affect ours.

Before retiring it:
1. Check each live instance's `VITE_LEGAL_*` values. Any instance whose privacy or terms link points at a portal-hosted page needs that page moved first, either to the new intake24.app site or to the operator's own site.
2. Move the portal's unique facts (2,800+ UK foods, 2,500+ portion images, the n=180 comparison numbers) into the new site's evidence collection with sources.
3. Delete `apps/portal` and its Ansible role (`deployment/ansible/app-portal.yml`) from our monorepo, remove it from the workspace build, and correct the handbook entry.

## Decisions the team needs to make

- Who owns intake24.app content after launch, and how often the evidence list is reviewed.
- Whether intake24.app and intake24.org stay two sites with clear roles (global overview and Asia-Pacific instance; Cambridge and UK instance) or merge.
- Hosting: keep the current S3 bucket and CloudFront distribution (a static upload plus the two CloudFront changes above), or move the build next to the other Action Lab sites.
