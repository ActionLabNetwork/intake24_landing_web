import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tbcGuard from './integrations/tbc-guard.mjs';

const fontFiles = '@fontsource-variable/public-sans/files/public-sans';

export default defineConfig({
	site: 'https://intake24.app',
	// Every route is written as <route>/index.html. CloudFront needs a viewer-request
	// function that maps /about to /about/index.html (see README).
	build: { format: 'directory' },
	trailingSlash: 'ignore',
	integrations: [
		sitemap({ filter: (page) => !page.endsWith('/404/') }),
		tbcGuard(),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Public Sans',
			cssVariable: '--font-sans',
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{
						src: [`${fontFiles}-latin-wght-normal.woff2`],
						weight: '100 900',
						style: 'normal',
						display: 'swap',
						unicodeRange: ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD'],
					},
					{
						src: [`${fontFiles}-latin-ext-wght-normal.woff2`],
						weight: '100 900',
						style: 'normal',
						display: 'swap',
						unicodeRange: ['U+0100-02BA', 'U+02BD-02C5', 'U+02C7-02CC', 'U+02CE-02D7', 'U+02DD-02FF', 'U+1E00-1E9F', 'U+2020', 'U+20A0-20AB', 'U+20AD-20C0', 'U+2113', 'U+A720-A7FF'],
					},
					{
						src: [`${fontFiles}-latin-wght-italic.woff2`],
						weight: '100 900',
						style: 'italic',
						display: 'swap',
						unicodeRange: ['U+0000-00FF', 'U+2000-206F'],
					},
				],
			},
		},
	],
});
