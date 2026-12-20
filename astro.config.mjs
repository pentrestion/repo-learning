// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	// GitHub Pages project site for pentrestion/repo-learning.
	// For a user/organization site, use site = 'https://pentrestion.github.io' and base = '/'.
	site: 'https://pentrestion.github.io',
	base: '/repo-learning',
	integrations: [
		starlight({
			title: 'Repo School',
			description: 'Friendly, hands-on lessons for learning GitHub repositories.',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/pentrestion/repo-learning' },
			],
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: 'Learn',
					items: [{ autogenerate: { directory: 'guides' } }],
				},
				{
					label: 'Tools',
					items: [{ autogenerate: { directory: 'tools' } }],
				},
			],
		}),
	],
});
