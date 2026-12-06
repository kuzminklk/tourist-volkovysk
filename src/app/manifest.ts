import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'Tourist Volkovysk',
		short_name: 'Volkovysk',
		description:
			'Interactive historical map and trilingual guide to Volkovysk and the Volkovysk District, Belarus.',
		start_url: '/ru',
		display: 'standalone',
		background_color: '#F6F2EA',
		theme_color: '#16231F',
		icons: [
			{src: '/icon.png', sizes: '512x512', type: 'image/png'},
			{src: '/apple-icon.png', sizes: '180x180', type: 'image/png'},
			{src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml'},
		],
	};
}
