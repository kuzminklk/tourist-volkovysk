'use client';

import dynamic from 'next/dynamic';
import {useEffect, useState} from 'react';
import {hasGoogleMapsApiKey} from '@/lib/googleMaps';
import type {MapCanvasProps, MapEngine} from './types';

const LeafletMapCanvas = dynamic(() => import('./LeafletMapCanvas'), {
	ssr: false,
	loading: () => (
		<div
			style={{width: '100%', height: '100%', minHeight: '280px', backgroundColor: '#ECE6DA'}}
		/>
	),
});

const GoogleMapCanvas = dynamic(() => import('./GoogleMapCanvas'), {
	ssr: false,
	loading: () => (
		<div
			style={{width: '100%', height: '100%', minHeight: '280px', backgroundColor: '#ECE6DA'}}
		/>
	),
});

type AdaptiveMapCanvasProps = Omit<MapCanvasProps, 'onAuthFailure'> & {
	onEngineChange?: (engine: MapEngine) => void;
};

/**
 * Renders Google Maps when `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is configured and
 * authorized, falling back transparently to keyless OpenStreetMap (Leaflet)
 * when no API key is present or if Google Maps authentication fails.
 */
export default function AdaptiveMapCanvas({onEngineChange, ...props}: AdaptiveMapCanvasProps) {
	const [fallbackToOsm, setFallbackToOsm] = useState(false);
	const useGoogle = hasGoogleMapsApiKey() && !fallbackToOsm;
	const activeEngine: MapEngine = useGoogle ? 'google' : 'osm';

	useEffect(() => {
		onEngineChange?.(activeEngine);
	}, [activeEngine, onEngineChange]);

	if (useGoogle) {
		return <GoogleMapCanvas {...props} onAuthFailure={() => setFallbackToOsm(true)} />;
	}

	return <LeafletMapCanvas {...props} />;
}
