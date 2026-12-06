// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import starlightSidebarTopics from 'starlight-sidebar-topics';

export default defineConfig({
	site: 'https://sysdesign.vontrix.dev',
	integrations: [
		react(),
		starlight({
			title: 'sysdesign',
			description: 'System design for interviews. HLD and LLD, explained simply, with interactive and 3D visuals.',
			logo: { src: './src/assets/logo.svg', replacesTitle: false },
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Arnav717/sysdesign' }],
			customCss: [
				'@fontsource-variable/inter',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/theme.css',
			],
			components: {
				ThemeProvider: './src/components/overrides/ThemeProvider.astro',
				ThemeSelect: './src/components/overrides/Empty.astro',
				PageTitle: './src/components/overrides/PageTitle.astro',
			},
			expressiveCode: {
				themes: ['github-dark-default'],
				styleOverrides: {
					borderRadius: '8px',
					borderColor: 'var(--sd-line)',
					codeFontFamily: "'JetBrains Mono Variable', ui-monospace, monospace",
					codeFontSize: '0.85rem',
					frames: { shadowColor: 'transparent' },
				},
			},
			lastUpdated: false,
			pagination: true,
			plugins: [
				starlightSidebarTopics(
					[
						{
							label: 'Start here',
							link: '/start/introduction/',
							icon: 'open-book',
							items: [{ label: 'Start here', items: [{ autogenerate: { directory: 'start' } }] }],
						},
						{
							label: 'High-Level Design',
							link: '/hld/',
							icon: 'puzzle',
							items: [
								{ label: 'Overview', link: '/hld/' },
								{ label: 'Foundations', items: [{ autogenerate: { directory: 'hld/foundations' } }] },
								{ label: 'Building blocks', items: [{ autogenerate: { directory: 'hld/building-blocks' } }] },
							],
						},
						{
							label: 'Low-Level Design',
							link: '/lld/',
							icon: 'seti:java',
							items: [
								{ label: 'Overview', link: '/lld/' },
								{ label: 'Foundations', items: [{ autogenerate: { directory: 'lld/foundations' } }] },
							],
						},
					],
					{ exclude: ['/'] },
				),
			],
		}),
	],
});
