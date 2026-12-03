// Writes functions/_lib/questions.json from the site's researcher-questions.yaml: the
// Leadership to confirm items the review page lists. Runs before every deploy of the shell.
import { readFile, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';

const source = new URL('../../../site/src/content/researcher-questions.yaml', import.meta.url);
const questions = parse(await readFile(source, 'utf8'))
	.filter((q) => q.status === 'leadership-to-confirm')
	.sort((a, b) => a.order - b.order)
	.map(({ id, question, title, label, answer, decide }) => ({ id, question, title, label, answer, decide }));

await writeFile(new URL('../functions/_lib/questions.json', import.meta.url), JSON.stringify(questions, null, '\t') + '\n');
console.log(`${questions.length} questions to confirm`);
