# intake24.app static site

Astro rebuild of the Intake24 marketing site in direction A from the design review ("statistical release", `../design-review/mockups/a-release.html`). It covers the 12 routes of the Vue app in the repository root, plus a real 404 page. The Vue app is untouched so the two can be compared.

Pages ship as plain HTML with no JavaScript, apart from about 0.5 KB of inline script for the mobile menu. Without JavaScript the menu stays open as a list.

## Requirements

- Node.js 22.23.4 or later (Astro 7). `.nvmrc` pins Node 24.
- pnpm

```sh
cd site
pnpm install
```

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Local server at http://localhost:4321 with TBC placeholders shown |
| `pnpm build:draft` | Builds `dist/` with TBC placeholders, a draft notice at the top of every page and `noindex` on every page. Use it for previews and reviews |
| `pnpm build` | Production build. Fails if any TBC placeholder is left (see below) |
| `pnpm preview` | Serves `dist/` locally |
| `pnpm check` | Type-checks the Astro files and content schemas |

## Draft and production builds

Facts the team has not confirmed are rendered through `<Tbc>` or `<TbcBox>` (dashed boxes). Both mark their HTML with a `data-tbc` attribute. After every build, `integrations/tbc-guard.mjs` lists each marker by page in `tbc-report.txt`:

- With `INTAKE24_DRAFT=1` (`pnpm build:draft`), the build succeeds and the report is the to-do list.
- Without it (`pnpm build`), a build that still contains a marker fails and deletes `dist/`, so nothing unconfirmed can be uploaded by mistake.

To clear an item, fix the content where it lives (usually a YAML file in `src/content/`, otherwise the page in `src/pages/`) and rebuild. The production build passes once the report says `No TBC items.`

## Where the content lives

Typed content collections are defined in `src/content.config.ts`:

| Collection | File | Used on |
|---|---|---|
| `evidence` | `src/content/evidence.yaml` | Key findings on Home, Summary of results on Science behind. Each claim has a `source_status` of `sourced`, `tbc` or `conflict`; a `sourced` claim must cite something, a `conflict` must list at least two values |
| `publications` | `src/content/publications.yaml` | Publications page and citations. `link: broken` marks a link that returned 404 |
| `literature` | `src/content/literature.yaml` | Other works cited on Science behind |
| `timeline` | `src/content/timeline.yaml` | Chronology on About |
| `team` | `src/content/team.yaml` | The people behind Intake24 |
| `instances` | `src/content/instances.yaml` | Instances list on Home and Contact; `mapAnchor` and `mapSide` place each instance's label on the usage map |
| `databases` | `src/content/databases.yaml` | Localised food databases: the summary on Home, Table 2 on About, and the colours of the usage map (`countries` are ISO 3166-1 numeric codes) |
| `studies` | `src/content/studies.yaml` | Table 1 on About; rows with `highlight: true` also appear on Home |
| `guides` | `src/content/guides/*.md` | The three how-to guides |

Text fields marked "rich" in the schema take two inline tokens: `{{cite:<id>}}` adds a numbered reference that links to the page's reference list, and `{{tbc:<text>}}` adds a TBC placeholder. An unknown citation id fails the build.

Site-wide links (demo, support email, toolkit pages) are in `src/lib/site.ts`.

## Design system

- One typeface, Public Sans (variable, self-hosted through Astro's font API from `@fontsource-variable/public-sans`), with tabular figures.
- Brand orange `#EE672D` is a fill only, with dark text on it. Orange text and links use `#A93C0C` (6.3:1 on white).
- Tokens are at the top of `src/styles/global.css`. Shared pieces: `PageBand` (orange title block), `.ruled` lists, numbered figures and tables, `References`.
- Images go through `astro:assets` and are written as WebP with width and height set. The one exception is the looping recall clip, `public/media/recall-portion.webp` (an animated WebP made from demo-survey screenshots with `img2webp`), which `Phone` serves through `<picture>` only when the visitor has not asked for reduced motion.
- The usage map (`UsageMap`, `src/lib/world-map.ts`) is projected at build time from Natural Earth 1:110m data (`world-atlas`, public domain) with `d3-geo` and `topojson-client`. These are dev dependencies; the page gets a static SVG and no script.

### Title band variants for review

The title band (`PageBand`) has three alternative treatments, chosen at build time with `INTAKE24_HERO`, for the owner to compare with the orange field. Unset, the band stays orange. Any other value fails the build.

| `INTAKE24_HERO` | Field | Orange is used for | Primary button |
|---|---|---|---|
| `white` | White | A 6px top rule | Deep orange `#BD430F`, white text (5.3:1) |
| `peach` | `#FDEDE6`, 12% brand orange | Deep-orange rule over the metadata | Ink, white text |
| `edge` | White | The left margin beside the band; a 16px top strip below 1100px | Ink, white text |

```sh
INTAKE24_HERO=peach pnpm build:draft
```

The comparison is in `../design-review/hero-variants/`. Once one is chosen, make it the default in `src/styles/global.css` and remove the switch from `src/lib/site.ts` and `src/layouts/Base.astro`.

## Deploying to intake24.app

intake24.app is served from an S3 bucket behind CloudFront. Deploying is a static upload of `dist/` to that bucket, plus two one-off changes to the distribution, which today maps every path to `index.html` with status 200:

1. Remove the SPA error mapping and add a custom error response for 403 and 404 that serves `/404.html` with response code 404.
2. Add a viewer-request CloudFront Function so directory-style URLs reach their `index.html`:

```js
function handler(event) {
	var request = event.request;
	var uri = request.uri;
	if (uri.endsWith('/')) request.uri = uri + 'index.html';
	else if (!uri.includes('.')) request.uri = uri + '/index.html';
	return request;
}
```

Upload with long-lived caching for hashed assets and short caching for HTML, for example:

```sh
aws s3 sync dist/_astro s3://<bucket>/_astro --cache-control "public,max-age=31536000,immutable"
aws s3 sync dist s3://<bucket> --exclude "_astro/*" --cache-control "public,max-age=300" --delete
aws cloudfront create-invalidation --distribution-id <id> --paths "/*"
```

Do not deploy a draft build to the live site. Draft pages carry `noindex`, but they also show unconfirmed facts.
