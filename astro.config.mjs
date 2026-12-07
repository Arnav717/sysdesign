// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import { hldSidebar } from './src/data/hld-modules.mjs';

export default defineConfig({
	site: 'https://sysdesign.vontrix.dev',
	// Instant page changes: on hover, the next page is prerendered in the background
	// (Speculation Rules in Chromium; plain prefetch elsewhere).
	prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
	experimental: { clientPrerender: true },
	integrations: [
		react(),
		starlight({
			title: 'sysdesign',
			description: 'System design for interviews. HLD and LLD, explained simply, with interactive and 3D visuals.',
			logo: { src: './src/assets/logo.svg', replacesTitle: false },
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Arnav717/sysdesign' }],
			customCss: [
				'@fontsource-variable/geist',
				'@fontsource-variable/geist-mono',
				'./src/styles/theme.css',
			],
			components: {
				ThemeProvider: './src/components/overrides/ThemeProvider.astro',
				ThemeSelect: './src/components/overrides/Empty.astro',
				PageTitle: './src/components/overrides/PageTitle.astro',
				Header: './src/components/overrides/Header.astro',
				Hero: './src/components/overrides/Hero.astro',
				Pagination: './src/components/overrides/Pagination.astro',
				Head: './src/components/overrides/Head.astro',
				MobileMenuFooter: './src/components/overrides/MobileMenuFooter.astro',
			},
			expressiveCode: {
				themes: ['github-dark-default'],
				styleOverrides: {
					borderRadius: '8px',
					borderColor: 'var(--sd-line)',
					codeFontFamily: "'Geist Mono Variable', ui-monospace, monospace",
					codeFontSize: '0.85rem',
					codeBackground: '#111111',
					frames: {
						shadowColor: 'transparent',
						editorTabBarBackground: '#0a0a0a',
						editorActiveTabBackground: '#111111',
						editorActiveTabIndicatorTopColor: 'transparent',
						editorActiveTabIndicatorBottomColor: '#ededed',
						terminalTitlebarBackground: '#0a0a0a',
						terminalBackground: '#111111',
					},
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
							items: [{ label: 'Start here', items: [{ autogenerate: { directory: 'start' } }] }],
						},
						{
							label: 'High-Level Design',
							link: '/hld/',
							items: [
								{ label: 'Overview', link: '/hld/' },
								...hldSidebar(),
							],
						},
						{
							label: 'Low-Level Design',
							link: '/lld/',
							items: [
								{ label: 'Overview', link: '/lld/' },
								{ label: 'Foundations', items: [{ autogenerate: { directory: 'lld/foundations' } }] },
							],
						},
					],
					{ exclude: ['/', '/playground/'] },
				),
			],
		}),
	],
});
