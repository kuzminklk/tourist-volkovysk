import type {PlaceSlug} from './places';

export type RouteId = 'volkovysk-walk' | 'sacred-ring' | 'grand-region-loop';

export type RouteMeta = {
	id: RouteId;
	distanceKm: number;
	stops: readonly PlaceSlug[];
	accent: 'chalk' | 'brick' | 'deep';
};

export const ROUTES: readonly RouteMeta[] = [
	{
		id: 'volkovysk-walk',
		distanceKm: 5,
		stops: ['swedish-hill', 'bagration-museum', 'st-wenceslaus-church'],
		accent: 'chalk',
	},
	{
		id: 'sacred-ring',
		distanceKm: 78,
		stops: ['st-wenceslaus-church', 'hniezna-church', 'shylavichy-church', 'volpa-church'],
		accent: 'brick',
	},
	{
		id: 'grand-region-loop',
		distanceKm: 115,
		stops: [
			'swedish-hill',
			'krasnoselsky-flint-mines',
			'krasnoselsky-quarries',
			'ros-estate',
			'padarosk-manor',
			'kraski-manor',
			'shaulichy-memorial',
		],
		accent: 'deep',
	},
] as const;

export function getRouteById(id: string | null | undefined): RouteMeta | undefined {
	if (!id) return undefined;
	return ROUTES.find((route) => route.id === id);
}
