/**
 * Google Maps JavaScript API loader, Chalk & Pine cartographic styling,
 * and deep-link URL builders for single landmarks and multi-stop routes.
 */

export type LatLngPoint = {
	lat: number;
	lng: number;
};

declare global {
	interface Window {
		gm_authFailure?: () => void;
		google?: typeof google;
	}
}

const authFailureListeners = new Set<() => void>();
let loaderPromise: Promise<typeof google> | null = null;
let authFailed = false;

export function getGoogleMapsApiKey(): string {
	return process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() ?? '';
}

export function hasGoogleMapsApiKey(): boolean {
	return getGoogleMapsApiKey().length > 0 && !authFailed;
}

export function onGoogleMapsAuthFailure(listener: () => void): () => void {
	if (authFailed) {
		listener();
		return () => {};
	}
	authFailureListeners.add(listener);
	return () => {
		authFailureListeners.delete(listener);
	};
}

function mapLocaleToGoogleLanguage(locale?: string): string {
	if (locale === 'ru' || locale === 'be' || locale === 'en') {
		return locale;
	}
	return 'en';
}

export function loadGoogleMapsApi(apiKey: string, locale?: string): Promise<typeof google> {
	if (typeof window === 'undefined') {
		return Promise.reject(new Error('Google Maps can only load in the browser'));
	}
	if (authFailed) {
		return Promise.reject(new Error('Google Maps authentication failed'));
	}
	if (window.google?.maps?.Map) {
		return Promise.resolve(window.google);
	}
	if (loaderPromise) {
		return loaderPromise;
	}

	window.gm_authFailure = () => {
		authFailed = true;
		loaderPromise = null;
		authFailureListeners.forEach((cb) => cb());
	};

	loaderPromise = new Promise<typeof google>((resolve, reject) => {
		const existing = document.querySelector<HTMLScriptElement>(
			'script[data-google-maps-sdk="true"]',
		);
		if (existing) {
			existing.addEventListener('load', () => {
				if (window.google?.maps?.Map) {
					resolve(window.google);
				} else {
					loaderPromise = null;
					reject(new Error('Google Maps SDK loaded without google.maps.Map'));
				}
			});
			existing.addEventListener('error', () => {
				loaderPromise = null;
				reject(new Error('Failed to load Google Maps script'));
			});
			return;
		}

		const script = document.createElement('script');
		const params = new URLSearchParams({
			key: apiKey,
			v: 'weekly',
			language: mapLocaleToGoogleLanguage(locale),
			region: 'BY',
		});
		script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
		script.async = true;
		script.defer = true;
		script.dataset.googleMapsSdk = 'true';

		const timeoutId = window.setTimeout(() => {
			loaderPromise = null;
			reject(new Error('Google Maps script timed out'));
		}, 12_000);

		script.onload = () => {
			window.clearTimeout(timeoutId);
			if (window.google?.maps?.Map && !authFailed) {
				resolve(window.google);
			} else {
				loaderPromise = null;
				reject(new Error('Google Maps unavailable after script load'));
			}
		};

		script.onerror = () => {
			window.clearTimeout(timeoutId);
			loaderPromise = null;
			reject(new Error('Failed to load Google Maps script'));
		};

		document.head.appendChild(script);
	});

	return loaderPromise;
}

/** Build a Google Maps pin URL for a single landmark. */
export function googleMapsPlaceUrl(lat: number, lng: number): string {
	return `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(5)},${lng.toFixed(5)}`;
}

/** Build a multi-stop Google Maps Directions URL for a curated route. */
export function googleMapsRouteUrl(
	points: readonly LatLngPoint[],
	travelMode: 'driving' | 'walking' | 'bicycling' = 'driving',
): string {
	if (points.length === 0) {
		return googleMapsPlaceUrl(53.1561, 24.4514);
	}
	if (points.length === 1) {
		return googleMapsPlaceUrl(points[0].lat, points[0].lng);
	}

	const formatPoint = (pt: LatLngPoint) => `${pt.lat.toFixed(5)},${pt.lng.toFixed(5)}`;
	const origin = formatPoint(points[0]);
	const destination = formatPoint(points[points.length - 1]);
	const middle = points.slice(1, -1).map(formatPoint);

	const params = new URLSearchParams({
		api: '1',
		origin,
		destination,
		travelmode: travelMode,
	});
	if (middle.length > 0) {
		params.set('waypoints', middle.join('|'));
	}

	return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/** Editorial Chalk & Pine cartographic styling for Google Maps. */
export const CHALK_PINE_MAP_STYLES: google.maps.MapTypeStyle[] = [
	{
		elementType: 'geometry',
		stylers: [{color: '#f3eee4'}],
	},
	{
		elementType: 'labels.text.fill',
		stylers: [{color: '#2d3a34'}],
	},
	{
		elementType: 'labels.text.stroke',
		stylers: [{color: '#f7f3eb'}, {weight: 2.5}],
	},
	{
		featureType: 'administrative.locality',
		elementType: 'labels.text.fill',
		stylers: [{color: '#111916'}],
	},
	{
		featureType: 'landscape.natural',
		elementType: 'geometry',
		stylers: [{color: '#ebe4d6'}],
	},
	{
		featureType: 'poi.business',
		stylers: [{visibility: 'off'}],
	},
	{
		featureType: 'poi.park',
		elementType: 'geometry',
		stylers: [{color: '#d9e3d4'}],
	},
	{
		featureType: 'poi.park',
		elementType: 'labels.text.fill',
		stylers: [{color: '#3c5448'}],
	},
	{
		featureType: 'road',
		elementType: 'geometry',
		stylers: [{color: '#fbf9f4'}],
	},
	{
		featureType: 'road',
		elementType: 'geometry.stroke',
		stylers: [{color: '#dfd6c5'}],
	},
	{
		featureType: 'road.highway',
		elementType: 'geometry',
		stylers: [{color: '#e5d4b7'}],
	},
	{
		featureType: 'road.highway',
		elementType: 'geometry.stroke',
		stylers: [{color: '#c9b38f'}],
	},
	{
		featureType: 'transit',
		elementType: 'geometry',
		stylers: [{color: '#e3dcd0'}],
	},
	{
		featureType: 'water',
		elementType: 'geometry',
		stylers: [{color: '#b4d6d8'}],
	},
	{
		featureType: 'water',
		elementType: 'labels.text.fill',
		stylers: [{color: '#155e63'}],
	},
];
