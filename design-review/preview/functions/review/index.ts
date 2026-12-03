import { PAGES, QUESTIONS, VERSIONS, esc, forbidden, plain, reviewerOf, type Env, type Row, type Version } from '../_lib/review';

/** GET /review: the review form, filled in with the signed-in reviewer's earlier answers. */
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
	const reviewer = reviewerOf(request);
	if (!reviewer) return forbidden();
	const { results } = await env.DB.prepare('SELECT * FROM responses WHERE reviewer = ?').bind(reviewer).all<Row>();
	const mine = new Map(results.map((r) => [`${r.kind}:${r.item}`, r]));
	const saved = new URL(request.url).searchParams.has('saved');
	return new Response(page(reviewer, mine, saved), {
		headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
	});
};

/**
 * POST /review: saves every box on the form for the signed-in reviewer. A box left with text
 * is saved or updated; a box emptied removes that reviewer's earlier answer.
 */
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
	const reviewer = reviewerOf(request);
	if (!reviewer) return forbidden();
	if (request.headers.get('Origin') !== new URL(request.url).origin)
		return new Response('Form posted from another site.', { status: 403 });

	const form = await request.formData();
	const text = (name: string) => String(form.get(name) ?? '').trim().slice(0, 20_000);
	const upsert = env.DB.prepare(
		`INSERT INTO responses (reviewer, kind, item, version, body) VALUES (?1, ?2, ?3, ?4, ?5)
		 ON CONFLICT (reviewer, kind, item) DO UPDATE SET version = ?4, body = ?5,
		 updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
		 WHERE body IS NOT ?5 OR version IS NOT ?4`,
	);
	const remove = env.DB.prepare('DELETE FROM responses WHERE reviewer = ?1 AND kind = ?2 AND item = ?3');

	const statements = [
		...QUESTIONS.map((q) => {
			const body = text(`q:${q.id}`);
			return body ? upsert.bind(reviewer, 'question', q.id, null, body) : remove.bind(reviewer, 'question', q.id);
		}),
		...PAGES.map((p) => {
			const body = text(`p:${p.path}`);
			const v = text(`v:${p.path}`);
			const version: Version = v === 'A' || v === 'B' ? v : 'both';
			return body ? upsert.bind(reviewer, 'page', p.path, version, body) : remove.bind(reviewer, 'page', p.path);
		}),
	];
	await env.DB.batch(statements);
	return Response.redirect(new URL('/review?saved', request.url).toString(), 303);
};

function page(reviewer: string, mine: Map<string, Row>, saved: boolean): string {
	const where = (id: string) =>
		(Object.keys(VERSIONS) as (keyof typeof VERSIONS)[])
			.map((k) => `<a href="${VERSIONS[k].origin}/for-researchers#confirm-${id}">${VERSIONS[k].name}</a>`)
			.join(' · ');

	const questions = QUESTIONS.map((q) => {
		const earlier = mine.get(`question:${q.id}`);
		return `
<section class="item" id="q-${q.id}" aria-labelledby="q-${q.id}-h">
  <h3 id="q-${q.id}-h">${esc(q.title)}</h3>
  <p class="meta"><span class="tag">${q.label === 'Verified' ? 'Verified fact' : 'Suggested wording'}</span> Open question ${q.question} · On the page: ${where(q.id)}</p>
  <blockquote>${esc(plain(q.answer))}</blockquote>
  <p><strong>To decide:</strong> ${esc(q.decide)}</p>
  <label for="q:${q.id}">Your answer</label>
  <textarea id="q:${q.id}" name="q:${q.id}" rows="4">${esc(earlier?.body ?? '')}</textarea>
  ${earlier ? `<p class="when">Last saved ${esc(earlier.updated_at.replace('T', ' ').replace('Z', ' UTC'))}</p>` : ''}
</section>`;
	}).join('');

	const pages = PAGES.map((p) => {
		const earlier = mine.get(`page:${p.path}`);
		const v = earlier?.version ?? 'both';
		const radio = (value: Version, label: string) =>
			`<label class="inline"><input type="radio" name="v:${p.path}" value="${value}"${v === value ? ' checked' : ''}> ${label}</label>`;
		return `
<section class="item" id="page-${esc(p.path === '/' ? 'home' : p.path.slice(1).replace(/\//g, '-'))}">
  <h3>${esc(p.title)}</h3>
  <p class="meta">Open in <a href="${VERSIONS.A.origin}${p.path}">Version A</a> · <a href="${VERSIONS.B.origin}${p.path}">Version B</a></p>
  <fieldset>
    <legend>Which version is this about?</legend>
    ${radio('A', 'Version A')} ${radio('B', 'Version B')} ${radio('both', 'Both')}
  </fieldset>
  <label for="p:${esc(p.path)}">Your feedback on this page</label>
  <textarea id="p:${esc(p.path)}" name="p:${esc(p.path)}" rows="4">${esc(earlier?.body ?? '')}</textarea>
  ${earlier ? `<p class="when">Last saved ${esc(earlier.updated_at.replace('T', ' ').replace('Z', ' UTC'))}</p>` : ''}
</section>`;
	}).join('');

	return `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Review the Intake24 redesign: open questions and feedback</title>
<link rel="stylesheet" href="/review.css">
</head>
<body>
<p class="back"><a href="/">Back to the two versions</a></p>
<h1>Review the Intake24 redesign</h1>
<p>You are signed in as <strong>${esc(reviewer)}</strong>. Only you can see and change your answers here; the Action Lab team reads them all together.</p>
${saved ? '<p class="saved" role="status">Your answers are saved. You can come back and change them at any time.</p>' : ''}
<form method="post" action="/review">
<h2 id="questions">Answers that need leadership to confirm</h2>
<p>Each item below is marked "Leadership to confirm" on the For researchers page of both versions. The quoted text is the current recommended answer. Say whether it can stand, or what it should say instead.</p>
${questions}
<h2 id="pages">Feedback on each page</h2>
<p>Anything about a page's design or content. Choose the version your comment is about.</p>
${pages}
<div class="actions"><button type="submit">Save my answers</button></div>
</form>
<p class="note">Leaving a box empty and saving removes your earlier answer in that box.</p>
</body>
</html>`;
}
