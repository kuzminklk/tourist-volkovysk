import {describe, expect, it} from 'vitest';
import {absoluteUrl, languageAlternates, pageMetadata} from '@/lib/seo';

describe('SEO helpers', () => {
	it('builds localized canonical URLs and hreflang alternates', () => {
		expect(absoluteUrl('ru', '/map')).toMatch(/\/ru\/map$/);
		const alternates = languageAlternates('/places/swedish-hill');
		expect(Object.keys(alternates)).toEqual(['ru', 'be', 'en']);
		expect(alternates.be).toMatch(/\/be\/places\/swedish-hill$/);
		expect(alternates.en).toMatch(/\/en\/places\/swedish-hill$/);
	});

	it('populates OpenGraph and Twitter cards for a locale page', () => {
		const meta = pageMetadata({
			locale: 'en',
			path: '/routes',
			title: 'Routes',
			description: 'Curated routes',
			imageAlt: 'Tourist Volkovysk',
		});
		expect(meta.alternates?.canonical).toMatch(/\/en\/routes$/);
		expect(meta.openGraph?.locale).toBe('en');
		expect(meta.openGraph?.images).toBeDefined();
	});
});
