import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import UnoCSS from 'unocss/astro';

export default defineConfig({
	base: '/portfolio-astro',
	devToolbar: {
		enabled: false,
	},
	fonts: [
		{
			cssVariable: '--font-montserrat',
			display: 'swap',
			name: 'Montserrat',
			provider: fontProviders.google(),
			styles: ['normal'],
			weights: [400, 500, 600, 700, 800],
		},
	],
	integrations: [
		UnoCSS(),
		sitemap({
			changefreq: 'yearly',
			lastmod: new Date(),
			priority: 1,
		}),
	],
	markdown: {
		syntaxHighlight: 'prism',
	},
	security: {
		csp: {
			algorithm: 'SHA-512',
			directives: ["default-src 'self'"],
			scriptDirective: {
				resources: ["'self'"],
				strictDynamic: false,
			},
			styleDirective: {
				hashes: ['sha256-Yr0h/iwIuglsEgZPNO9J3lgYRyLvgYPx9+n6yRedyqs='],
				resources: ["'self'", "'unsafe-hashes'"],
			},
		},
	},
	site: 'https://johannsis.github.io/portfolio-astro',
});
