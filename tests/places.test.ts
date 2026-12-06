import {describe, expect, it} from 'vitest';
import {
	filterPlaces,
	getNearbyPlaces,
	getPlaceBySlug,
	haversineKm,
	PLACE_CATEGORIES,
	PLACES,
} from '@/content/places';
import {getRouteById, ROUTES} from '@/content/routes';

describe('PLACES domain integrity', () => {
	it('contains 12 unique places inside the Volkovysk district bounding box', () => {
		expect(PLACES).toHaveLength(12);
		const slugs = new Set(PLACES.map((p) => p.slug));
		expect(slugs.size).toBe(PLACES.length);

		for (const place of PLACES) {
			expect(PLACE_CATEGORIES).toContain(place.category);
			expect(place.lat).toBeGreaterThan(52.8);
			expect(place.lat).toBeLessThan(53.5);
			expect(place.lng).toBeGreaterThan(24.1);
			expect(place.lng).toBeLessThan(24.8);
			expect(place.distanceKm).toBeGreaterThanOrEqual(0);
		}
	});

	it('resolves places by slug and returns undefined for unknown slugs', () => {
		expect(getPlaceBySlug('swedish-hill')?.category).toBe('archaeology');
		expect(getPlaceBySlug('unknown-place')).toBeUndefined();
	});

	it('computes nearby places sorted by ascending distance excluding self', () => {
		const target = getPlaceBySlug('swedish-hill');
		expect(target).toBeDefined();
		if (!target) return;

		const nearby = getNearbyPlaces(target, 3);
		expect(nearby).toHaveLength(3);
		expect(nearby.every((item) => item.place.slug !== target.slug)).toBe(true);
		expect(nearby[0].distanceKm).toBeLessThanOrEqual(nearby[1].distanceKm);
		expect(nearby[1].distanceKm).toBeLessThanOrEqual(nearby[2].distanceKm);
	});

	it('calculates haversine distance near zero for identical coordinates', () => {
		expect(haversineKm(53.1561, 24.4514, 53.1561, 24.4514)).toBe(0);
	});

	it('filters places by category and search text', () => {
		const sacredOnly = filterPlaces(PLACES, 'sacred', '', (p) => p.slug);
		expect(sacredOnly.length).toBeGreaterThanOrEqual(4);
		expect(sacredOnly.every((p) => p.category === 'sacred')).toBe(true);

		const byQuery = filterPlaces(PLACES, 'all', 'kraski', (p) => p.slug);
		expect(byQuery.map((p) => p.slug)).toEqual(['kraski-manor']);
	});
});

describe('ROUTES domain integrity', () => {
	it('references only valid existing places in every route stop', () => {
		expect(ROUTES).toHaveLength(3);
		for (const route of ROUTES) {
			expect(route.stops.length).toBeGreaterThanOrEqual(3);
			for (const stop of route.stops) {
				expect(getPlaceBySlug(stop)).toBeDefined();
			}
		}
	});

	it('resolves routes by id', () => {
		expect(getRouteById('grand-region-loop')?.stops).toHaveLength(7);
		expect(getRouteById('missing')).toBeUndefined();
	});
});
