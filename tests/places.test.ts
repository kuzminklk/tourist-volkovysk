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
import {googleMapsPlaceUrl, googleMapsRouteUrl} from '@/lib/googleMaps';

describe('PLACES domain integrity', () => {
	it('contains 20 unique places inside the Volkovysk district bounding box', () => {
		expect(PLACES).toHaveLength(20);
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
		expect(getPlaceBySlug('zamkavy-les')?.category).toBe('nature');
		expect(getPlaceBySlug('repla-church')?.category).toBe('sacred');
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
		const natureOnly = filterPlaces(PLACES, 'nature', '', (p) => p.slug);
		expect(natureOnly).toHaveLength(4);
		expect(natureOnly.every((p) => p.category === 'nature')).toBe(true);

		const sacredOnly = filterPlaces(PLACES, 'sacred', '', (p) => p.slug);
		expect(sacredOnly.length).toBeGreaterThanOrEqual(6);
		expect(sacredOnly.every((p) => p.category === 'sacred')).toBe(true);

		const byQuery = filterPlaces(PLACES, 'all', 'kraski', (p) => p.slug);
		expect(byQuery.map((p) => p.slug)).toEqual(['kraski-manor']);
	});
});

describe('ROUTES domain integrity', () => {
	it('references only valid existing places in every route stop', () => {
		expect(ROUTES).toHaveLength(4);
		for (const route of ROUTES) {
			expect(route.stops.length).toBeGreaterThanOrEqual(4);
			for (const stop of route.stops) {
				expect(getPlaceBySlug(stop)).toBeDefined();
			}
		}
	});

	it('resolves routes by id including nature-valleys and grand-region-loop', () => {
		expect(getRouteById('volkovysk-walk')?.stops).toHaveLength(4);
		expect(getRouteById('nature-valleys')?.stops).toHaveLength(4);
		expect(getRouteById('sacred-ring')?.stops).toHaveLength(6);
		expect(getRouteById('grand-region-loop')?.stops).toHaveLength(8);
		expect(getRouteById('missing')).toBeUndefined();
	});
});

describe('Google Maps URL builders', () => {
	it('builds a valid single-place Google Maps search link', () => {
		const url = googleMapsPlaceUrl(53.1497, 24.4775);
		expect(url).toBe('https://www.google.com/maps/search/?api=1&query=53.14970,24.47750');
	});

	it('builds a multi-stop Google Maps directions URL with origin, destination, and waypoints', () => {
		const url = googleMapsRouteUrl(
			[
				{lat: 53.1497, lng: 24.4775},
				{lat: 53.1538, lng: 24.4622},
				{lat: 53.1603, lng: 24.4481},
			],
			'walking',
		);
		const parsed = new URL(url);
		expect(parsed.origin + parsed.pathname).toBe('https://www.google.com/maps/dir/');
		expect(parsed.searchParams.get('api')).toBe('1');
		expect(parsed.searchParams.get('origin')).toBe('53.14970,24.47750');
		expect(parsed.searchParams.get('destination')).toBe('53.16030,24.44810');
		expect(parsed.searchParams.get('waypoints')).toBe('53.15380,24.46220');
		expect(parsed.searchParams.get('travelmode')).toBe('walking');
	});
});
