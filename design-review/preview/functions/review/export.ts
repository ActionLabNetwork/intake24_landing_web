import { forbidden, plain, reviewerOf, titleOf, QUESTIONS, type Env, type Row } from '../_lib/review';

/**
 * GET /review/export: every reviewer's responses. Markdown by default; `?format=csv` for a
 * spreadsheet. Any user Cloudflare Access lets through can read it.
 */
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
	if (!reviewerOf(request)) return forbidden();
	const { results } = await env.DB.prepare(
		"SELECT * FROM responses ORDER BY kind = 'page', item, reviewer",
	).all<Row>();
	const stamp = new Date().toISOString().slice(0, 10);

	if (new URL(request.url).searchParams.get('format') === 'csv') {
		// A leading quote stops a spreadsheet reading a cell as a formula.
		const cell = (v: string | null) => {
			const s = v ?? '';
			return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
		};
		const head = ['kind', 'item', 'title', 'version', 'reviewer', 'response', 'created_at', 'updated_at'];
		const lines = results.map((r) =>
			[r.kind, r.item, titleOf(r), r.version, r.reviewer, r.body, r.created_at, r.updated_at].map(cell).join(','),
		);
		return new Response([head.join(','), ...lines].join('\r\n') + '\r\n', {
			headers: {
				'content-type': 'text/csv; charset=utf-8',
				'content-disposition': `attachment; filename="intake24-redesign-review-${stamp}.csv"`,
				'cache-control': 'no-store',
			},
		});
	}

	const quote = (s: string) => s.split(/\r?\n/).map((l) => `> ${l}`).join('\n');
	const out = [`# Intake24 redesign review: responses at ${stamp}`, '', 'CSV: /review/export?format=csv', ''];
	out.push('## Answers that need leadership to confirm', '');
	for (const q of QUESTIONS) {
		out.push(`### ${q.title} (open question ${q.question}, ${q.label})`, '', `Recommended answer: ${plain(q.answer)}`, '');
		const rows = results.filter((r) => r.kind === 'question' && r.item === q.id);
		if (!rows.length) out.push('No responses yet.', '');
		for (const r of rows) out.push(`${r.reviewer}, ${r.updated_at}:`, '', quote(r.body), '');
	}
	out.push('## Feedback on each page', '');
	const pageRows = results.filter((r) => r.kind === 'page');
	if (!pageRows.length) out.push('No responses yet.', '');
	for (const r of pageRows)
		out.push(`### ${titleOf(r)} (${r.item}), ${r.version === 'both' ? 'both versions' : `version ${r.version}`}`, '', `${r.reviewer}, ${r.updated_at}:`, '', quote(r.body), '');

	return new Response(out.join('\n'), {
		headers: { 'content-type': 'text/markdown; charset=utf-8', 'cache-control': 'no-store' },
	});
};
