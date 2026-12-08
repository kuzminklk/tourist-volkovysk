import type {PlaceCategory, PlaceMeta} from '@/content/places';

export type MapPinItem = {
	place: PlaceMeta;
	name: string;
	settlement: string;
	orderNumber?: number;
};

export type MapEngine = 'google' | 'osm';

export type MapCanvasProps = {
	items: readonly MapPinItem[];
	selectedSlug: string;
	onSelect?: (slug: string) => void;
	routePath?: readonly [number, number][];
	scrollWheelZoom?: boolean;
	initialZoom?: number;
	minHeight?: number;
	fitOnRouteChange?: string | null;
	locale?: string;
	onAuthFailure?: () => void;
};

export const MAP_CATEGORY_COLORS: Record<PlaceCategory, string> = {
	archaeology: '#8C6625',
	sacred: '#8E3D2A',
	heritage: '#111916',
	nature: '#155E63',
	memory: '#525E58',
};
