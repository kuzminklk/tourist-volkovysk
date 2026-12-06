import type {MetadataRoute} from 'next';
import {locales} from '@/i18n/routing';
import {PLACE_SLUGS} from '@/content/places';
import {absoluteUrl, languageAlternates} from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
	const staticPaths = ['', '/map', '/places', '/routes', '/about'];
	const placePaths = PLACE_SLUGS.map((slug) => `/places/${slug}`);
	const allPaths = [...staticPaths, ...placePaths];

	return allPaths.flatMap((path) =>
		locales.map((locale) => ({
			url: absoluteUrl(locale, path),
			lastModified: new Date('2026-12-06'),
			changeFrequency: path === '' ? ('weekly' as const) : ('monthly' as const),
			priority: path === '' ? 1 : path === '/map' ? 0.9 : 0.8,
			alternates: {
				languages: languageAlternates(path),
			},
		})),
	);
}
