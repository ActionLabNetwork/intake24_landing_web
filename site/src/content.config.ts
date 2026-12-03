import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Text fields marked "rich" accept two inline tokens, rendered by <Rich>:
 *   {{cite:<id>}}  superscript reference to a `publications` or `literature` entry
 *   {{tbc:<text>}} dashed TBC placeholder; blocks a production build
 */

const link = z.enum(['ok', 'broken', 'none']);

/**
 * Published research on Intake24, listed on the Publications page: papers about the tool (`about`),
 * studies that used it (`used`) and precursor work (`formative`).
 */
const tags = z.array(z.string()).default([]);
const publications = defineCollection({
	loader: file('src/content/publications.yaml'),
	schema: z.object({
		group: z.enum(['about', 'used', 'formative']),
		authors: z.string(),
		title: z.string(),
		details: z.string(),
		year: z.number().int(),
		url: z.url().optional(),
		doi: z.string().optional(),
		/** What was read: full text, abstract only, title only and so on. */
		text_read: z.string().optional(),
		topics: tags,
		research_areas: tags,
		population_groups: tags,
		countries: tags,
		design_type: z.string().optional(),
		/** `broken`: the published link returned 404 when checked; shown as TBC. */
		link: link.default('ok'),
	}),
});

/** What the published evidence does not show, shown next to the results on Science behind. */
const limitations = defineCollection({
	loader: file('src/content/limitations.yaml'),
	schema: z.object({
		label: z.string(),
		text: z.string(), // rich
		order: z.number(),
	}),
});

/** Other literature cited on the Science behind page. */
const literature = defineCollection({
	loader: file('src/content/literature.yaml'),
	schema: z.object({
		authors: z.string(),
		title: z.string(),
		details: z.string(),
		year: z.number().int(),
		/** Text the original site appended to this reference that belongs elsewhere. */
		note: z.string().optional(),
	}),
});

/** Project chronology from the About page. */
const timeline = defineCollection({
	loader: file('src/content/timeline.yaml'),
	schema: z.object({
		year: z.number().int(),
		title: z.string(),
		body: z.string(), // rich
		partners: z.string(),
		/** Sources that disagree with this entry; rendered as a TBC box. */
		conflicts: z.array(z.object({ value: z.string(), where: z.string() })).optional(),
	}),
});

const team = defineCollection({
	loader: file('src/content/team.yaml'),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			role: z.string(),
			group: z.enum(['newcastle', 'monash', 'cambridge', 'original']),
			team: z.enum(['technical', 'nutrition']),
			portrait: image().optional(),
			url: z.url().optional(),
			/** `broken`: profile link returned 404; `wrong`: link points at someone else's profile. */
			link: z.enum(['ok', 'broken', 'wrong', 'none']).default('ok'),
			order: z.number(),
		}),
});

const instances = defineCollection({
	loader: file('src/content/instances.yaml'),
	schema: z.object({
		region: z.string(),
		host: z.string().optional(),
		url: z.url().optional(),
		operator: z.string(), // rich
		dataLocation: z.string(), // rich
		/** [longitude, latitude] where the usage map labels this instance: the region it serves, not where its data are stored. */
		mapAnchor: z.tuple([z.number(), z.number()]).optional(),
		/** Side of the anchor the label sits on, to keep it off the coloured countries. */
		mapSide: z.enum(['left', 'right', 'above', 'below']).default('above'),
		order: z.number(),
	}),
});

/** Localised food databases; `countries` (ISO 3166-1 numeric codes) colour the usage map. */
const databases = defineCollection({
	loader: file('src/content/databases.yaml'),
	schema: z.object({
		name: z.string(),
		status: z.enum(['localised', 'in-development']),
		countries: z.array(z.string().regex(/^\d{3}$/)).min(1),
		order: z.number(),
	}),
});

/** Surveys and studies that have used Intake24: Table 1 on About; `highlight` rows also on Home. */
const studies = defineCollection({
	loader: file('src/content/studies.yaml'),
	schema: z.object({
		year: z.string(),
		name: z.string(),
		country: z.string(),
		partners: z.string(),
		/** Unconfirmed detail, shown as a TBC placeholder after the partners. */
		tbc: z.string().optional(),
		highlight: z.boolean().default(false),
		order: z.number(),
	}),
});

/**
 * Claims a buyer would quote. `sourced` needs at least one {{cite:}} in the statement;
 * `tbc` and `conflict` render with dashed placeholders and block a production build.
 */
const evidence = defineCollection({
	loader: file('src/content/evidence.yaml'),
	schema: z
		.object({
			label: z.string(),
			statement: z.string(), // rich
			source_status: z.enum(['sourced', 'tbc', 'conflict']),
			conflicts: z.array(z.object({ value: z.string(), where: z.string() })).optional(),
			/** Other published figures for the same measure; `where` is rich. */
			other_values: z.array(z.object({ value: z.string(), where: z.string() })).optional(),
			/** The sentences each figure rests on, copied from the source; `location`: abstract, full text, report. */
			quotes: z.array(z.object({ cite: z.string(), location: z.string(), quote: z.string() })).default([]),
			/** The build-notes gap this claim closes, and who should confirm it before use. */
			closes: z.string().optional(),
			confirm: z.string().optional(),
			home: z.boolean().default(false),
			order: z.number(),
		})
		.refine((e) => e.source_status !== 'sourced' || /\{\{cite:/.test(e.statement), {
			message: 'A sourced claim needs a {{cite:...}} token',
		})
		.refine((e) => e.source_status !== 'conflict' || (e.conflicts?.length ?? 0) > 1, {
			message: 'A conflict needs at least two conflicting values',
		}),
});

/** Step-by-step how-to guides for researchers. */
const guides = defineCollection({
	loader: glob({ pattern: '*.md', base: 'src/content/guides' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		order: z.number(),
	}),
});

/**
 * Answers on the For researchers page that came out of the researcher-response open questions.
 * `leadership-to-confirm` renders as a labelled margin note and, like TBC, blocks a production build.
 */
const researcherQuestions = defineCollection({
	loader: file('src/content/researcher-questions.yaml'),
	schema: z.object({
		/** Question number in docs/researcher-response/open-questions.md (intake24 repo). */
		question: z.number().int(),
		title: z.string(),
		label: z.enum(['Verified', 'Suggested']),
		status: z.enum(['leadership-to-confirm', 'accepted']),
		answer: z.string(), // rich
		/** What reviewers are asked to settle. */
		decide: z.string(),
		order: z.number(),
	}),
});

const researcherBlock = z.union([
	z.object({ p: z.string() }).strict(), // rich
	z.object({ list: z.array(z.string()).min(1), ordered: z.boolean().default(false) }).strict(),
	z.object({ table: z.object({ head: z.array(z.string()), rows: z.array(z.array(z.string())) }) }).strict(),
	/** Id of a `researcherQuestions` entry whose answer text goes here. */
	z.object({ answer: z.string() }).strict(),
]);

/** Sections of the For researchers page: security, governance, onboarding, costs and agreements. */
const researchers = defineCollection({
	loader: file('src/content/researchers.yaml'),
	schema: z.object({
		title: z.string(),
		order: z.number(),
		blocks: z.array(researcherBlock).min(1),
	}),
});

export const collections = {
	publications,
	literature,
	limitations,
	timeline,
	team,
	instances,
	databases,
	studies,
	evidence,
	guides,
	researcherQuestions,
	researchers,
};
