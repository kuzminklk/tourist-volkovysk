'use client';

import {useEffect, useRef} from 'react';
import {
	CHALK_PINE_MAP_STYLES,
	getGoogleMapsApiKey,
	loadGoogleMapsApi,
	onGoogleMapsAuthFailure,
} from '@/lib/googleMaps';
import {MAP_CATEGORY_COLORS, type MapCanvasProps} from './types';

function createPinDataUri(color: string, active: boolean, label: string): string {
	const size = active ? 40 : 30;
	const r = size / 2 - 2.5;
	const strokeWidth = active ? 2.5 : 1.75;
	const fontSize = active ? 13 : 11;
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="${color}" stroke="#F5F1E9" stroke-width="${strokeWidth}"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="${fontSize}" font-weight="700">${label}</text></svg>`;
	return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function escapeHtml(text: string): string {
	return text
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

export default function GoogleMapCanvas({
	items,
	selectedSlug,
	onSelect,
	routePath,
	scrollWheelZoom = false,
	initialZoom = 11,
	minHeight = 460,
	fitOnRouteChange = null,
	locale = 'en',
	onAuthFailure,
}: MapCanvasProps) {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const mapRef = useRef<google.maps.Map | null>(null);
	const googleRef = useRef<typeof google | null>(null);
	const markersRef = useRef<google.maps.Marker[]>([]);
	const polylineRef = useRef<google.maps.Polyline | null>(null);
	const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
	const onSelectRef = useRef(onSelect);
	const onAuthFailureRef = useRef(onAuthFailure);
	const prevRouteRef = useRef<string | null>(fitOnRouteChange);

	useEffect(() => {
		onSelectRef.current = onSelect;
	}, [onSelect]);

	useEffect(() => {
		onAuthFailureRef.current = onAuthFailure;
	}, [onAuthFailure]);

	useEffect(() => {
		const apiKey = getGoogleMapsApiKey();
		const container = containerRef.current;
		if (!apiKey || !container) {
			onAuthFailureRef.current?.();
			return;
		}

		let cancelled = false;
		const unsubscribeAuth = onGoogleMapsAuthFailure(() => {
			if (!cancelled) onAuthFailureRef.current?.();
		});

		loadGoogleMapsApi(apiKey, locale)
			.then((googleApi) => {
				if (cancelled || !containerRef.current) return;
				googleRef.current = googleApi;

				const initialCenter =
					items.length === 1
						? {lat: items[0].place.lat, lng: items[0].place.lng}
						: {lat: 53.165, lng: 24.46};

				const map = new googleApi.maps.Map(containerRef.current, {
					center: initialCenter,
					zoom: initialZoom,
					styles: CHALK_PINE_MAP_STYLES,
					mapTypeControl: false,
					streetViewControl: false,
					fullscreenControl: true,
					gestureHandling: scrollWheelZoom ? 'greedy' : 'cooperative',
					backgroundColor: '#ECE6DA',
				});

				mapRef.current = map;
				infoWindowRef.current = new googleApi.maps.InfoWindow();
				renderOverlays(googleApi, map);
			})
			.catch(() => {
				if (!cancelled) onAuthFailureRef.current?.();
			});

		return () => {
			cancelled = true;
			unsubscribeAuth();
			markersRef.current.forEach((m) => m.setMap(null));
			markersRef.current = [];
			if (polylineRef.current) {
				polylineRef.current.setMap(null);
				polylineRef.current = null;
			}
			infoWindowRef.current?.close();
			infoWindowRef.current = null;
			mapRef.current = null;
		};
		// Initialize Google Maps once per mount.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	function renderOverlays(googleApi: typeof google, map: google.maps.Map) {
		markersRef.current.forEach((m) => m.setMap(null));
		markersRef.current = [];

		if (polylineRef.current) {
			polylineRef.current.setMap(null);
			polylineRef.current = null;
		}

		if (routePath && routePath.length >= 2) {
			polylineRef.current = new googleApi.maps.Polyline({
				path: routePath.map(([lat, lng]) => ({lat, lng})),
				geodesic: true,
				strokeColor: '#155E63',
				strokeOpacity: 0.9,
				strokeWeight: 3,
				map,
			});
		}

		items.forEach((item, index) => {
			const active = item.place.slug === selectedSlug;
			const label = String(item.orderNumber ?? index + 1);
			const color = MAP_CATEGORY_COLORS[item.place.category];
			const size = active ? 40 : 30;

			const marker = new googleApi.maps.Marker({
				position: {lat: item.place.lat, lng: item.place.lng},
				map,
				title: item.name,
				zIndex: active ? 400 : 10 + index,
				icon: {
					url: createPinDataUri(color, active, label),
					scaledSize: new googleApi.maps.Size(size, size),
					anchor: new googleApi.maps.Point(size / 2, size / 2),
				},
			});

			marker.addListener('click', () => {
				onSelectRef.current?.(item.place.slug);
				if (infoWindowRef.current) {
					infoWindowRef.current.setContent(
						`<div style="font-family:system-ui,sans-serif;padding:2px 4px;color:#111916"><strong style="display:block;font-size:13px">${escapeHtml(item.name)}</strong><span style="font-size:11px;color:#525E58">${escapeHtml(item.settlement)}</span></div>`,
					);
					infoWindowRef.current.open({map, anchor: marker});
				}
			});

			markersRef.current.push(marker);
		});
	}

	useEffect(() => {
		const googleApi = googleRef.current;
		const map = mapRef.current;
		if (!googleApi || !map) return;
		renderOverlays(googleApi, map);
		// Re-render markers and polyline when items, selection, or route changes.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [items, selectedSlug, routePath]);

	useEffect(() => {
		const googleApi = googleRef.current;
		const map = mapRef.current;
		if (!googleApi || !map) return;

		if (fitOnRouteChange !== prevRouteRef.current) {
			prevRouteRef.current = fitOnRouteChange;
			if (routePath && routePath.length >= 2) {
				const bounds = new googleApi.maps.LatLngBounds();
				routePath.forEach(([lat, lng]) => bounds.extend({lat, lng}));
				map.fitBounds(bounds, 44);
				return;
			}
			if (items.length > 1) {
				const bounds = new googleApi.maps.LatLngBounds();
				items.forEach((it) => bounds.extend({lat: it.place.lat, lng: it.place.lng}));
				map.fitBounds(bounds, 38);
				return;
			}
		}

		const target = items.find((item) => item.place.slug === selectedSlug);
		if (target && items.length > 1) {
			map.panTo({lat: target.place.lat, lng: target.place.lng});
		}
	}, [selectedSlug, fitOnRouteChange, items, routePath]);

	return (
		<div
			ref={containerRef}
			style={{
				width: '100%',
				height: '100%',
				minHeight: `${minHeight}px`,
				backgroundColor: '#ECE6DA',
			}}
		/>
	);
}
