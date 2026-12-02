import { getCollection } from 'astro:content';

export type Segment = { kind: 'text'; value: string } | { kind: 'cite'; id: string } | { kind: 'tbc'; value: string };

const TOKEN = /\{\{(cite|tbc):([^}]+)\}\}/g;

/** Split a rich string into text, citation and TBC segments. */
export function parseRich(input: string): Segment[] {
	const out: Segment[] = [];
	let last = 0;
	for (const m of input.matchAll(TOKEN)) {
		if (m.index > last) {
			let value = input.slice(last, m.index);
			// A reference mark sits flush against the word it supports.
			if (m[1] === 'cite') value = value.trimEnd();
			out.push({ kind: 'text', value });
		}
		out.push(m[1] === 'cite' ? { kind: 'cite', id: m[2].trim() } : { kind: 'tbc', value: m[2].trim() });
		last = m.index + m[0].length;
	}
	if (last < input.length) out.push({ kind: 'text', value: input.slice(last) });
	return out;
}

/** Citation ids in order of first appearance across the given rich strings. */
export function citeOrder(texts: string[]): string[] {
	const ids: string[] = [];
	for (const t of texts) for (const s of parseRich(t)) if (s.kind === 'cite' && !ids.includes(s.id)) ids.push(s.id);
	return ids;
}

export interface Reference {
	id: string;
	authors: string;
	title: string;
	details: string;
	url?: string;
	broken: boolean;
	note?: string;
}

/** Resolve citation ids against both reference collections. Unknown ids fail the build. */
export async function resolveReferences(ids: string[]): Promise<Reference[]> {
	const pubs = await getCollection('publications');
	const lit = await getCollection('literature');
	return ids.map((id) => {
		const p = pubs.find((e) => e.id === id);
		if (p) return { id, ...p.data, broken: p.data.link === 'broken' };
		const l = lit.find((e) => e.id === id);
		if (l) return { id, ...l.data, broken: false };
		throw new Error(`Unknown citation id: ${id}`);
	});
}
