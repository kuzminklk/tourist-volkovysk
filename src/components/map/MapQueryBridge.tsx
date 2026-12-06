'use client';

import {useSearchParams} from 'next/navigation';
import {PLACE_CATEGORIES, type PlaceCategory} from '@/content/places';
import {getRouteById, type RouteId} from '@/content/routes';
import MapExplorer from './MapExplorer';

export default function MapQueryBridge() {
	const searchParams = useSearchParams();
	const rawPlace = searchParams.get('place');
	const rawCategory = searchParams.get('category');
	const rawRoute = searchParams.get('route');

	const initialCategory: PlaceCategory | 'all' = PLACE_CATEGORIES.includes(
		rawCategory as PlaceCategory,
	)
		? (rawCategory as PlaceCategory)
		: 'all';

	const validRoute = getRouteById(rawRoute);
	const initialRouteId: RouteId | null = validRoute ? validRoute.id : null;

	return (
		<MapExplorer
			initialPlaceSlug={rawPlace}
			initialCategory={initialCategory}
			initialRouteId={initialRouteId}
			mode="full"
		/>
	);
}
