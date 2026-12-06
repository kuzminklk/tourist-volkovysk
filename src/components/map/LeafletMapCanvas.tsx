'use client';

import {useEffect, useRef} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type {PlaceCategory, PlaceMeta} from '@/content/places';

const CATEGORY_COLORS: Record<PlaceCategory, string> = {
	archaeology: '#8A6423',
	sacred: '#9E4731',
	heritage: '#16231F',
	nature: '#1A6B72',
	memory: '#4E5A54',
};

export type MapPinItem = {
	place: PlaceMeta;
	name: string;
	settlement: string;
	orderNumber?: number;
};

type LeafletMapCanvasProps = {
	items: readonly MapPinItem[];
	selectedSlug: string;
	onSelect?: (slug: string) => void;
	routePath?: readonly [number, number][];
	scrollWheelZoom?: boolean;
	initialZoom?: number;
	minHeight?: number;
	fitOnRouteChange?: string | null;
};

function createMarkerIcon(color: string, active: boolean, label: string): L.DivIcon {
	const size = active ? 36 : 28;
	const fontSize = active ? 13 : 11;
	const border = active ? '3px solid #F6F2EA' : '2px solid #F6F2EA';
	const shadow = active
		? '0 8px 20px rgba(22, 35, 31, 0.45)'
		: '0 3px 10px rgba(22, 35, 31, 0.3)';
	const scale = active ? 'transform: scale(1.06);' : '';

	return L.divIcon({
		className: '',
		iconSize: [size, size],
		iconAnchor: [size / 2, size / 2],
		html: `<div style="width:${size}px;height:${size}px;border-radius:999px;background:${color};border:${border};box-shadow:${shadow};color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-family:var(--font-mono),monospace;font-size:${fontSize}px;font-weight:700;line-height:1;${scale}">${label}</div>`,
	});
}

function escapeHtml(text: string): string {
	return text
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

export default function LeafletMapCanvas({
	items,
	selectedSlug,
	onSelect,
	routePath,
	scrollWheelZoom = false,
	initialZoom = 11,
	minHeight = 460,
	fitOnRouteChange = null,
}: LeafletMapCanvasProps) {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const mapRef = useRef<L.Map | null>(null);
	const layerGroupRef = useRef<L.LayerGroup | null>(null);
	const onSelectRef = useRef(onSelect);
	const prevRouteRef = useRef<string | null>(fitOnRouteChange);

	useEffect(() => {
		onSelectRef.current = onSelect;
	}, [onSelect]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const initialCenter: [number, number] =
			items.length === 1 ? [items[0].place.lat, items[0].place.lng] : [53.165, 24.46];

		const map = L.map(container, {
			center: initialCenter,
			zoom: initialZoom,
			scrollWheelZoom,
			zoomControl: true,
		});

		L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
			attribution:
				'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
			maxZoom: 18,
			subdomains: 'abcd',
		}).addTo(map);

		const group = L.layerGroup().addTo(map);
		mapRef.current = map;
		layerGroupRef.current = group;

		return () => {
			map.remove();
			mapRef.current = null;
			layerGroupRef.current = null;
		};
		// Initialize Leaflet map once per mount.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		const map = mapRef.current;
		const group = layerGroupRef.current;
		if (!map || !group) return;

		group.clearLayers();

		if (routePath && routePath.length >= 2) {
			L.polyline([...routePath], {
				color: '#1A6B72',
				weight: 3.5,
				opacity: 0.85,
				dashArray: '8 6',
			}).addTo(group);
		}

		items.forEach((item, index) => {
			const active = item.place.slug === selectedSlug;
			const label = String(item.orderNumber ?? index + 1);
			const color = CATEGORY_COLORS[item.place.category];

			const marker = L.marker([item.place.lat, item.place.lng], {
				icon: createMarkerIcon(color, active, label),
				zIndexOffset: active ? 400 : 0,
				title: item.name,
			});

			marker.bindTooltip(
				`<strong>${escapeHtml(item.name)}</strong><br/><span>${escapeHtml(item.settlement)}</span>`,
				{direction: 'top', offset: [0, -14]},
			);

			marker.on('click', () => {
				onSelectRef.current?.(item.place.slug);
			});

			marker.addTo(group);
		});
	}, [items, selectedSlug, routePath]);

	useEffect(() => {
		const map = mapRef.current;
		if (!map) return;

		if (fitOnRouteChange !== prevRouteRef.current) {
			prevRouteRef.current = fitOnRouteChange;
			if (routePath && routePath.length >= 2) {
				const bounds = L.latLngBounds(routePath.map(([lat, lng]) => L.latLng(lat, lng)));
				map.fitBounds(bounds, {padding: [42, 42], maxZoom: 12});
				return;
			}
			if (items.length > 1) {
				const bounds = L.latLngBounds(
					items.map((it) => L.latLng(it.place.lat, it.place.lng)),
				);
				map.fitBounds(bounds, {padding: [36, 36], maxZoom: 12});
				return;
			}
		}

		const target = items.find((item) => item.place.slug === selectedSlug);
		if (target && items.length > 1) {
			map.panTo([target.place.lat, target.place.lng], {animate: true, duration: 0.45});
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
