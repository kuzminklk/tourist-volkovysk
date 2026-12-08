import type {PlaceSlug} from './places';

export type RouteId = 'volkovysk-walk' | 'nature-valleys' | 'sacred-ring' | 'grand-region-loop';

export type RouteMeta = {
	id: RouteId;
	distanceKm: number;
	stops: readonly PlaceSlug[];
	accent: 'chalk' | 'nature' | 'brick' | 'deep';
};

export const ROUTES: readonly RouteMeta[] = [
	{
		id: 'volkovysk-walk',
		distanceKm: 6,
		stops: ['swedish-hill', 'bagration-museum', 'st-nicholas-church', 'st-wenceslaus-church'],
		accent: 'chalk',
	},
	{
		id: 'nature-valleys',
		distanceKm: 82,
		stops: ['zamkavy-les', 'krasnoselsky-quarries', 'ros-river-valley', 'zelvyanka-valley'],
		accent: 'nature',
	},
	{
		id: 'sacred-ring',
		distanceKm: 108,
		stops: [
			'st-wenceslaus-church',
			'hniezna-church',
			'shylavichy-church',
			'mscibava-hillfort',
			'repla-church',
			'volpa-church',
		],
		accent: 'brick',
	},
	{
		id: 'grand-region-loop',
		distanceKm: 128,
		stops: [
			'swedish-hill',
			'krasnoselsky-flint-mines',
			'krasnoselsky-quarries',
			'ros-estate',
			'izabelin-church',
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
