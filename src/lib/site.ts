/** Site-wide language-independent constants. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const site = {
	name: 'Tourist Volkovysk',
	url:
		process.env.NEXT_PUBLIC_SITE_URL ??
		(vercelHost ? `https://${vercelHost}` : 'https://tourist-volkovysk.vercel.app'),
	coordinates: {lat: 53.1561, lon: 24.4514, label: 'Volkovysk'},
	digitalBelarus: 'https://digital-belarus.vercel.app/',
	personalAbout: 'https://kuzminklk.vercel.app/about',
	github: 'https://github.com/kuzminklk/tourist-volkovysk',
	tic: {
		instagramHandle: '@visit_volkovysk',
		instagramUrl: 'https://www.instagram.com/visit_volkovysk/',
		websiteUrl: 'http://volk-travel.by/',
		vkUrl: 'https://vk.com/club212596049',
		phoneDisplay: '+375 (1512) 3-19-15',
		phoneHref: 'tel:+375151231915',
		email: 'volkovyskvisit@uovrik.by',
		coordinates: {lat: 53.1608, lng: 24.4521},
	},
	foundingYear: 1005,
} as const;

export const mainNav = [
	{key: 'map', href: '/map'},
	{key: 'places', href: '/places'},
	{key: 'routes', href: '/routes'},
	{key: 'about', href: '/about'},
] as const;
