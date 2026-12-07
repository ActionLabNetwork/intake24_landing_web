/** True in `astro dev` and in `pnpm build:draft`. Draft output shows TBC placeholders and is not indexed. */
export const isDraft = import.meta.env.DEV || process.env.INTAKE24_DRAFT === '1';

/**
 * Review previews only: the title band treatment, from INTAKE24_HERO at build time. Unset keeps the
 * full orange field. `white`: white field, orange top rule and deep-orange primary button. `peach`: pale
 * peach field with deep-orange accents. `edge`: white field with the orange moved to the left margin.
 */
const HERO_VARIANTS = ['white', 'peach', 'edge'] as const;
const hero = process.env.INTAKE24_HERO || undefined;
if (hero && !(HERO_VARIANTS as readonly string[]).includes(hero)) {
	throw new Error(`INTAKE24_HERO must be one of ${HERO_VARIANTS.join(', ')}; got "${hero}"`);
}
export const heroVariant = hero as (typeof HERO_VARIANTS)[number] | undefined;

export const SUPPORT_EMAIL = 'support@intake24.com';
export const PLAN_STUDY_HREF = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Planning a study with Intake24')}`;
/** "Plan a study with the team" leads to the For researchers page, which ends with the email link. */
export const FOR_RESEARCHERS_HREF = '/for-researchers#rs-plan';
/** Participant demo on the Asia-Pacific instance, as linked from the live site. */
export const DEMO_HREF = 'https://apac.intake24.app/survey/demo2/generate-user';
export const GITHUB_HREF = 'https://github.com/intake24';
export const APACHE_LICENCE_HREF = 'https://www.apache.org/licenses/LICENSE-2.0';
export const OGL_HREF = 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/';
export const VIDEO_HREF = 'https://www.youtube.com/watch?v=iEt4MDngSkA';

export const NAV = [
	{ href: '/about', label: 'About' },
	{ href: '/science-behind', label: 'Science behind' },
	{ href: '/features', label: 'Features' },
	{ href: '/science-behind/publications', label: 'Publications' },
	{ href: '/resources', label: 'Resources' },
	{ href: '/contact-us', label: 'Contact' },
] as const;

const TOOLKIT = 'https://actionlabnet.atlassian.net/wiki/spaces/ILT';
export const TOOLKIT_HREF = `${TOOLKIT}/overview?homepageId=1409297`;

/** Localisation toolkit quick links, from the Resources page of the Vue site. */
export const TOOLKIT_SECTIONS: { title: string; href: string; pages: { title: string; href: string }[] }[] = [
	{
		title: 'Translation',
		href: `${TOOLKIT}/pages/1998862/Translation`,
		pages: [
			{ title: 'Translation and localisation', href: `${TOOLKIT}/pages/1376294/Translation+and+Localisation` },
			{ title: 'Additional guidance', href: `${TOOLKIT}/pages/1212676/Additional+Guidance` },
		],
	},
	{
		title: 'Food list',
		href: `${TOOLKIT}/pages/1998948/Food+list`,
		pages: [
			{ title: 'Guidance on creating a food list', href: `${TOOLKIT}/pages/1605967/Food+Lists+-+detailed+guidance` },
			{ title: 'Food lists: quick start guide', href: `${TOOLKIT}/pages/1605903/Food+Lists+-+Quick+start+guide` },
		],
	},
	{
		title: 'Food composition data',
		href: `${TOOLKIT}/pages/1802539/Food+composition+data`,
		pages: [{ title: 'Detailed guidance', href: `${TOOLKIT}/pages/1638475/Food+composition+data+-+detailed+guidance` }],
	},
	{
		title: 'Portion size',
		href: `${TOOLKIT}/pages/1966337/Portion+size`,
		pages: [{ title: 'Portion size guidance', href: `${TOOLKIT}/pages/1573490/Portion+size+guidance` }],
	},
	{ title: 'Dietary feedback', href: `${TOOLKIT}/pages/1933646/Dietary+feedback`, pages: [] },
	{ title: 'Editor tool', href: `${TOOLKIT}/pages/1802573/Editor+tool`, pages: [] },
	{ title: 'Demo video and FAQs', href: `${TOOLKIT}/pages/1966396/Demo+video+and+FAQs`, pages: [] },
	{ title: 'System testing', href: `${TOOLKIT}/pages/1999030/System+testing`, pages: [] },
	{ title: 'Validation', href: `${TOOLKIT}/pages/1802585/Validation`, pages: [] },
	{ title: 'Installation', href: `${TOOLKIT}/pages/1999044/Installation`, pages: [] },
	{ title: 'Useful resources', href: `${TOOLKIT}/pages/2195704/Useful+resources`, pages: [] },
];
