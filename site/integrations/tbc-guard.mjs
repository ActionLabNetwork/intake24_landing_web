// Publishing gate for unsourced facts.
//
// Every unconfirmed fact on the site is rendered through <Tbc> or <TbcBox>,
// which mark their HTML with `data-tbc`, or is an answer still awaiting
// leadership sign-off, which <ResearcherSections> marks with `data-confirm`.
// After the build, this integration
// lists every marker by page and writes the list to `tbc-report.txt`.
//
// A production build (no INTAKE24_DRAFT=1) that still contains a marker fails
// and deletes its output folder, so there is nothing to upload by mistake.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// <Tbc>, <TbcBox> and the Leadership to confirm note put the item text in the attribute value.
// A marker without a value still counts, so nothing unconfirmed can slip through.
const MARKER = /\bdata-(tbc|confirm)(?:="([^"]*)")?/g;
const PREFIX = { tbc: '', confirm: 'Leadership to confirm: ' };

async function htmlFiles(dir) {
	const out = [];
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
		else if (entry.name.endsWith('.html')) out.push(full);
	}
	return out;
}

const decode = (value) =>
	value
		.replace(/&#39;|&apos;/g, "'")
		.replace(/&quot;/g, '"')
		.replace(/&amp;/g, '&')
		.replace(/\s+/g, ' ')
		.trim();

export function isDraftBuild() {
	return process.env.INTAKE24_DRAFT === '1';
}

export default function tbcGuard() {
	return {
		name: 'intake24-tbc-guard',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const found = [];
				for (const file of await htmlFiles(root)) {
					const html = await readFile(file, 'utf8');
					const route = '/' + path.relative(root, file).replace(/index\.html$/, '').replace(/\.html$/, '');
					for (const m of html.matchAll(MARKER))
						found.push({ route, item: PREFIX[m[1]] + (m[2] ? decode(m[2]) : '(marker with no text)') });
				}

				const byRoute = new Map();
				for (const { route, item } of found) {
					if (!byRoute.has(route)) byRoute.set(route, new Set());
					byRoute.get(route).add(item);
				}
				// Items on every page (the footer) are listed once.
				const sets = [...byRoute.values()];
				const everywhere = new Set(sets.length ? [...sets[0]].filter((i) => sets.every((s) => s.has(i))) : []);
				const section = (title, items) => `${title}\n${[...items].map((i) => `  - ${i}`).join('\n')}`;
				const report = [
					...(everywhere.size ? [section('Every page', everywhere)] : []),
					...[...byRoute]
						.sort(([a], [b]) => a.localeCompare(b))
						.map(([route, items]) => [route, [...items].filter((i) => !everywhere.has(i))])
						.filter(([, items]) => items.length)
						.map(([route, items]) => section(route, items)),
				].join('\n\n');
				const reportPath = path.join(root, '..', 'tbc-report.txt');
				await writeFile(reportPath, report ? report + '\n' : 'No TBC items.\n');

				const unique = new Set(found.map((f) => f.item)).size;
				if (unique === 0) {
					logger.info('No TBC items. This build can be published.');
					return;
				}
				if (isDraftBuild()) {
					logger.warn(`Draft build: ${unique} TBC items across ${byRoute.size} pages. List in tbc-report.txt.`);
					return;
				}
				await rm(root, { recursive: true, force: true });
				throw new Error(
					`Production build refused: ${unique} TBC items across ${byRoute.size} pages still need a source.\n` +
						`The output folder was deleted. See tbc-report.txt, or run \`pnpm build:draft\` for a marked-up preview.`,
				);
			},
		},
	};
}
