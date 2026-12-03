import { getCollection, type CollectionEntry } from 'astro:content';

/** Review page on the private preview; each Leadership to confirm note links to its question there. */
export const REVIEW_URL = 'https://intake24-redesign-preview.pages.dev/review';

export type Question = CollectionEntry<'researcherQuestions'>;
type Block = CollectionEntry<'researchers'>['data']['blocks'][number];
export type ResolvedBlock = Exclude<Block, { answer: string }> | { answer: Question };

export interface ResearcherSection {
	id: string;
	title: string;
	blocks: ResolvedBlock[];
}

/**
 * The For researchers page with each `answer` block resolved to its question.
 * Fails the build if a block names an unknown question, a question is placed twice
 * (its note id would repeat), or a question to confirm is missing from the page.
 */
export async function researcherPage(): Promise<ResearcherSection[]> {
	const questions = new Map((await getCollection('researcherQuestions')).map((q) => [q.id, q]));
	const placed = new Set<string>();
	const sections = (await getCollection('researchers'))
		.sort((a, b) => a.data.order - b.data.order)
		.map((s) => ({
			id: s.id,
			title: s.data.title,
			blocks: s.data.blocks.map((b): ResolvedBlock => {
				if (!('answer' in b)) return b;
				const q = questions.get(b.answer);
				if (!q) throw new Error(`researchers.yaml: unknown question "${b.answer}" in section ${s.id}`);
				if (placed.has(q.id)) throw new Error(`researchers.yaml: question "${q.id}" is placed twice`);
				placed.add(q.id);
				return { answer: q };
			}),
		}));
	for (const q of questions.values()) {
		if (q.data.status === 'leadership-to-confirm' && !placed.has(q.id))
			throw new Error(`researcher-questions.yaml: "${q.id}" needs confirming but is not on the page`);
	}
	return sections;
}
