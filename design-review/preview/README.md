# Redesign preview shell

Cloudflare Pages project `intake24-redesign-preview`, behind Cloudflare Access.

- Branch `main`: this folder. `public/index.html` is the start page; `functions/review/` serves `/review` (reviewers' answers and page feedback) and `/review/export` (all responses, Markdown, or CSV with `?format=csv`).
- Branch `direction-a`: `site/` built with `pnpm build:draft`.
- Branch `hallmark`: `crayfish/design-review/hallmark` built with its `build` script.

Responses live in the D1 database `intake24-redesign-review` (`migrations/`). The reviewer is taken from the `Cf-Access-Authenticated-User-Email` header that Access adds; requests without it get 403.

The questions on `/review` come from `site/src/content/researcher-questions.yaml` (entries with `status: leadership-to-confirm`). `pnpm run deploy` regenerates `functions/_lib/questions.json` and deploys this folder to `main`.

Local run: `pnpm wrangler d1 migrations apply intake24-redesign-review --local`, then `pnpm dev` and send the Access header yourself, for example with `curl -H 'Cf-Access-Authenticated-User-Email: you@example.org' localhost:8788/review`.
