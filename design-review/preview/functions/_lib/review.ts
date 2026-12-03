import questions from './questions.json';

export interface Env {
	DB: D1Database;
}

export interface Question {
	id: string;
	question: number;
	title: string;
	label: 'Verified' | 'Suggested';
	answer: string;
	decide: string;
}

export const QUESTIONS = questions as Question[];

export const VERSIONS = {
	A: { name: 'Version A', origin: 'https://direction-a.intake24-redesign-preview.pages.dev' },
	B: { name: 'Version B', origin: 'https://hallmark.intake24-redesign-preview.pages.dev' },
} as const;

/** Every page of the site, keyed by path; both designs serve the same paths. */
export const PAGES: { path: string; title: string }[] = [
	{ path: '/', title: 'Home' },
	{ path: '/about', title: 'About' },
	{ path: '/about/behind-intake', title: 'Team' },
	{ path: '/science-behind', title: 'Science behind' },
	{ path: '/science-behind/publications', title: 'Publications' },
	{ path: '/features', title: 'Features' },
	{ path: '/for-researchers', title: 'For researchers: security, costs and agreements' },
	{ path: '/resources', title: 'Resources' },
	{ path: '/how-to-guides/downloading-data', title: 'How-to guide: downloading data' },
	{ path: '/how-to-guides/missing-foods', title: 'How-to guide: missing foods' },
	{ path: '/how-to-guides/pivot-table-summaries', title: 'How-to guide: pivot table summaries' },
	{ path: '/emailing-research', title: 'Emailing participants' },
	{ path: '/contact-us', title: 'Contact' },
];

export type Version = 'A' | 'B' | 'both';

export interface Row {
	reviewer: string;
	kind: 'question' | 'page';
	item: string;
	version: Version | null;
	body: string;
	created_at: string;
	updated_at: string;
}

/**
 * The signed-in reviewer, as Cloudflare Access reports it. Access sets this header on every
 * request it lets through; a request without it did not come through Access and gets nothing.
 */
export function reviewerOf(request: Request): string | null {
	return request.headers.get('Cf-Access-Authenticated-User-Email')?.trim().toLowerCase() || null;
}

export const forbidden = () =>
	new Response('Sign in through Cloudflare Access to use the review page.', {
		status: 403,
		headers: { 'content-type': 'text/plain; charset=utf-8' },
	});

export const esc = (s: string) =>
	s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Question text from the site's rich-text format, with {{cite:}} and {{tbc:}} tokens flattened. */
export const plain = (s: string) => s.replace(/\{\{cite:[^}]+\}\}/g, '').replace(/\{\{tbc:([^}]+)\}\}/g, 'TBC: $1');

export const titleOf = (row: Pick<Row, 'kind' | 'item'>) =>
	row.kind === 'question'
		? (QUESTIONS.find((q) => q.id === row.item)?.title ?? row.item)
		: (PAGES.find((p) => p.path === row.item)?.title ?? row.item);
