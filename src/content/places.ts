export type PlaceCategory = 'archaeology' | 'sacred' | 'heritage' | 'nature' | 'memory';

export const PLACE_CATEGORIES: readonly PlaceCategory[] = [
	'archaeology',
	'sacred',
	'heritage',
	'nature',
	'memory',
] as const;

export type PlaceSlug =
	| 'swedish-hill'
	| 'krasnoselsky-quarries'
	| 'hniezna-church'
	| 'zamkavy-les'
	| 'bagration-museum'
	| 'kraski-manor'
	| 'st-wenceslaus-church'
	| 'zelvyanka-valley'
	| 'st-nicholas-church'
	| 'krasnoselsky-flint-mines'
	| 'ros-river-valley'
	| 'hniezna-manor'
	| 'shylavichy-church'
	| 'mscibava-hillfort'
	| 'izabelin-church'
	| 'repla-church'
	| 'padarosk-manor'
	| 'volpa-church'
	| 'ros-estate'
	| 'shaulichy-memorial';

export type PlaceMeta = {
	slug: PlaceSlug;
	category: PlaceCategory;
	lat: number;
	lng: number;
	year: string;
	distanceKm: number;
	featured: boolean;
	imageBase: string;
	creditAuthor: string;
	creditLicense: string;
	creditUrl: string;
	safetyNote?: boolean;
};

export const PLACES: readonly PlaceMeta[] = [
	{
		slug: 'swedish-hill',
		category: 'archaeology',
		lat: 53.1497,
		lng: 24.4775,
		year: 'X–XIII',
		distanceKm: 2,
		featured: true,
		imageBase: '/images/places/swedish-hill',
		creditAuthor: 'Валацуга',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%92%D0%B0%D1%9E%D0%BA%D0%B0%D0%B2%D1%8B%D1%81%D0%BA._%D0%A8%D0%B2%D0%B5%D0%B4%D1%81%D0%BA%D0%B0%D1%8F_%D0%B3%D0%B0%D1%80%D0%B0_(01).jpg',
	},
	{
		slug: 'krasnoselsky-quarries',
		category: 'nature',
		lat: 53.2683,
		lng: 24.4214,
		year: '1914',
		distanceKm: 13,
		featured: true,
		imageBase: '/images/places/krasnoselsky-quarries',
		creditAuthor: 'Futureal',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%9A%D1%80%D1%8D%D0%B9%D0%B4%D0%B0%D0%B2%D1%8B%D1%8F_%D0%BA%D0%B0%D1%80%27%D0%B5%D1%80%D1%8B_1.jpg',
		safetyNote: true,
	},
	{
		slug: 'hniezna-church',
		category: 'sacred',
		lat: 53.1419,
		lng: 24.3364,
		year: '1524',
		distanceKm: 8,
		featured: true,
		imageBase: '/images/places/hniezna-church',
		creditAuthor: 'Eugene Zelenko',
		creditLicense: 'CC BY-SA 4.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:Belarus-Hniezna-Church_of_Saint_Michael_Archangel-Southern_Side-3.jpg',
	},
	{
		slug: 'zamkavy-les',
		category: 'nature',
		lat: 53.2044,
		lng: 24.4822,
		year: '1998',
		distanceKm: 5,
		featured: true,
		imageBase: '/images/places/zamkavy-les',
		creditAuthor: 'Alex A',
		creditLicense: 'CC BY 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%93%D1%80%D0%B0%D0%B1%D0%BE%D0%B2%D1%8B%D0%B9_%D0%BB%D0%B5%D1%81_-_panoramio.jpg',
	},
	{
		slug: 'bagration-museum',
		category: 'heritage',
		lat: 53.1538,
		lng: 24.4622,
		year: '1812',
		distanceKm: 1,
		featured: true,
		imageBase: '/images/places/bagration-museum',
		creditAuthor: 'В.Васіленка',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%92%D0%B0%D1%9E%D0%BA%D0%B0%D0%B2%D1%8B%D1%81%D0%BA._%D0%94%D0%BE%D0%BC_%D0%91%D0%B0%D0%B3%D1%80%D0%B0%D1%86%D1%96%D1%91%D0%BD%D0%B0_(02).jpg',
	},
	{
		slug: 'kraski-manor',
		category: 'heritage',
		lat: 52.9442,
		lng: 24.6989,
		year: '1905',
		distanceKm: 30,
		featured: true,
		imageBase: '/images/places/kraski-manor',
		creditAuthor: 'sashamaz',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%9A%D1%80%D0%B0%D1%81%D0%BA%D1%96_(%D0%92%D0%B0%D1%9E%D0%BA%D0%B0%D0%B2%D1%8B%D1%81%D0%BA%D1%96_%D1%80%D0%B0%D1%91%D0%BD)._%D0%A1%D1%8F%D0%B4%D0%B7%D1%96%D0%B1%D0%B0_%D0%A1%D0%B5%D0%B3%D0%B5%D0%BD%D1%8F%D1%9E_(02).jpg',
	},
	{
		slug: 'st-wenceslaus-church',
		category: 'sacred',
		lat: 53.1603,
		lng: 24.4481,
		year: '1848',
		distanceKm: 0,
		featured: true,
		imageBase: '/images/places/st-wenceslaus-church',
		creditAuthor: 'Андрэй Дзмітрыеў',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D1%81%D1%86%D1%91%D0%BB_%D0%A1%D0%B2%D1%8F%D1%82%D0%BE%D0%B3%D0%B0_%D0%92%D0%B0%D1%86%D0%BB%D0%B0%D0%B2%D0%B0._%D0%92%D0%B0%D1%9E%D0%BA%D0%B0%D0%B2%D1%8B%D1%81%D0%BA.jpg',
	},
	{
		slug: 'zelvyanka-valley',
		category: 'nature',
		lat: 52.9789,
		lng: 24.6186,
		year: 'XIX c.',
		distanceKm: 23,
		featured: true,
		imageBase: '/images/places/zelvyanka-valley',
		creditAuthor: 'Mike1979 Russia',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:Padarosk_%C4%8Ca%C4%8Dot_Estate_Sazhalka_2023-06-24_5360.jpg',
	},
	{
		slug: 'st-nicholas-church',
		category: 'sacred',
		lat: 53.1578,
		lng: 24.4553,
		year: '1874',
		distanceKm: 0,
		featured: false,
		imageBase: '/images/places/st-nicholas-church',
		creditAuthor: 'Eugene Zelenko',
		creditLicense: 'CC BY-SA 4.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:Belarus-Vawkavysk-Church_of_Saint_Nicholas-3.jpg',
	},
	{
		slug: 'krasnoselsky-flint-mines',
		category: 'archaeology',
		lat: 53.2625,
		lng: 24.4167,
		year: '~2500 BC',
		distanceKm: 13,
		featured: false,
		imageBase: '/images/places/krasnoselsky-flint-mines',
		creditAuthor: 'Alexander Wolczek',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BA%D0%B0%D0%BD%D1%81%D0%B5%D1%80%D0%B2%D0%B0%D0%B2%D0%B0%D0%BD%D0%B0%D1%8F_%D0%BA%D1%80%D1%8D%D0%BC%D0%B5%D0%BD%D0%B5%D0%B7%D0%B4%D0%B0%D0%B1%D1%8B%D1%9E%D0%BD%D0%B0%D1%8F_%D1%88%D0%B0%D1%85%D1%82%D0%B0..jpg',
	},
	{
		slug: 'ros-river-valley',
		category: 'nature',
		lat: 53.2994,
		lng: 24.405,
		year: 'Natural',
		distanceKm: 16,
		featured: false,
		imageBase: '/images/places/ros-river-valley',
		creditAuthor: 'Андрэй Дзмітрыеў',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D1%80%D0%BD%D0%B0%D1%81%D1%82%D0%B0%D0%B5%D0%B2%D1%96%D1%87%D1%8B._%D0%A0%D0%B0%D0%BA%D0%B0.jpg',
	},
	{
		slug: 'hniezna-manor',
		category: 'heritage',
		lat: 53.1394,
		lng: 24.3375,
		year: '1835',
		distanceKm: 8,
		featured: false,
		imageBase: '/images/places/hniezna-manor',
		creditAuthor: 'AleBurd',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%A1%D1%8F%D0%B4%D0%B7%D1%96%D0%B1%D0%BD%D0%B0-%D0%BF%D0%B0%D1%80%D0%BA%D0%B0%D0%B2%D1%8B_%D0%BA%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%D0%A2%D0%B0%D1%80%D0%B0%D1%81%D0%BE%D0%B2%D1%96%D1%87%D0%B0%D1%9E.jpg',
	},
	{
		slug: 'shylavichy-church',
		category: 'sacred',
		lat: 53.0956,
		lng: 24.2875,
		year: '1914',
		distanceKm: 14,
		featured: false,
		imageBase: '/images/places/shylavichy-church',
		creditAuthor: 'Eugene Zelenko',
		creditLicense: 'CC BY-SA 4.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:Belarus-Shylavichy-Church_of_the_Holy_Trinity-Front-3.jpg',
	},
	{
		slug: 'mscibava-hillfort',
		category: 'archaeology',
		lat: 53.1128,
		lng: 24.2286,
		year: 'XIII c.',
		distanceKm: 16,
		featured: false,
		imageBase: '/images/places/mscibava-hillfort',
		creditAuthor: 'В.Васіленка',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%9C%D1%81%D1%86%D1%96%D0%B1%D0%B0%D0%B2%D0%B0._%D0%97%D0%B0%D0%BC%D1%87%D1%8B%D1%88%D1%87%D0%B0.jpg',
	},
	{
		slug: 'izabelin-church',
		category: 'sacred',
		lat: 53.0958,
		lng: 24.5578,
		year: '1778',
		distanceKm: 10,
		featured: false,
		imageBase: '/images/places/izabelin-church',
		creditAuthor: 'Чаховіч Уладзіслаў',
		creditLicense: 'CC BY-SA 4.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%86%D0%B7%D0%B0%D0%B1%D0%B5%D0%BB%D1%96%D0%BD._%D0%9A%D1%80%D0%B0%D1%8F%D0%B2%D1%96%D0%B4%D1%8B_24.jpg',
	},
	{
		slug: 'repla-church',
		category: 'sacred',
		lat: 53.3478,
		lng: 24.1972,
		year: '1909',
		distanceKm: 27,
		featured: false,
		imageBase: '/images/places/repla-church',
		creditAuthor: 'Андрэй Дзмітрыеў',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%A0%D1%8D%D0%BF%D0%BB%D1%8F._%D0%9A%D0%B0%D1%81%D1%86%D1%91%D0%BB.jpg',
	},
	{
		slug: 'padarosk-manor',
		category: 'heritage',
		lat: 52.9806,
		lng: 24.6147,
		year: '1850s',
		distanceKm: 23,
		featured: false,
		imageBase: '/images/places/padarosk-manor',
		creditAuthor: 'Mike1979 Russia',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:Padarosk_%C4%8Ca%C4%8Dot_Estate_2023-06-24_5367.jpg',
	},
	{
		slug: 'volpa-church',
		category: 'sacred',
		lat: 53.3728,
		lng: 24.3536,
		year: '1773',
		distanceKm: 26,
		featured: false,
		imageBase: '/images/places/volpa-church',
		creditAuthor: 'В.Васіленка',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%92%D0%BE%D1%9E%D0%BF%D0%B0._%D0%9A%D0%B0%D1%81%D1%86%D1%91%D0%BB.jpg',
	},
	{
		slug: 'ros-estate',
		category: 'heritage',
		lat: 53.2856,
		lng: 24.4058,
		year: '1807',
		distanceKm: 15,
		featured: false,
		imageBase: '/images/places/ros-estate',
		creditAuthor: 'В.Васіленка',
		creditLicense: 'CC BY-SA 3.0',
		creditUrl:
			'https://commons.wikimedia.org/wiki/File:%D0%A0%D0%BE%D1%81%D1%8C._%D0%9A%D0%B0%D1%81%D1%86%D1%91%D0%BB_(01).jpg',
	},
	{
		slug: 'shaulichy-memorial',
		category: 'memory',
		lat: 53.1903,
		lng: 24.5169,
		year: '1943',
		distanceKm: 6,
		featured: false,
		imageBase: '/images/places/shaulichy-memorial',
		creditAuthor: 'Волковысский РТИЦ (@visit_volkovysk)',
		creditLicense: 'TIC Archive',
		creditUrl: 'https://www.instagram.com/p/DghayRkEeIL/',
	},
] as const;

export const PLACE_SLUGS: readonly PlaceSlug[] = PLACES.map((p) => p.slug);

export function getPlaceBySlug(slug: string): PlaceMeta | undefined {
	return PLACES.find((place) => place.slug === slug);
}

/** Great-circle distance in kilometers between two WGS-84 coordinates. */
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
	const toRad = (deg: number) => (deg * Math.PI) / 180;
	const dLat = toRad(lat2 - lat1);
	const dLng = toRad(lng2 - lng1);
	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
	return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getNearbyPlaces(
	target: PlaceMeta,
	limit = 3,
): Array<{place: PlaceMeta; distanceKm: number}> {
	return PLACES.filter((place) => place.slug !== target.slug)
		.map((place) => ({
			place,
			distanceKm:
				Math.round(haversineKm(target.lat, target.lng, place.lat, place.lng) * 10) / 10,
		}))
		.sort((a, b) => a.distanceKm - b.distanceKm)
		.slice(0, limit);
}

export function filterPlaces(
	places: readonly PlaceMeta[],
	category: PlaceCategory | 'all',
	query: string,
	getSearchableText: (place: PlaceMeta) => string,
): PlaceMeta[] {
	const normalized = query.trim().toLowerCase();
	return places.filter((place) => {
		if (category !== 'all' && place.category !== category) return false;
		if (!normalized) return true;
		return getSearchableText(place).toLowerCase().includes(normalized);
	});
}
