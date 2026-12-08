'use client';

import {useLocale} from 'next-intl';
import type {PlaceMeta} from '@/content/places';
import AdaptiveMapCanvas from './AdaptiveMapCanvas';

type MiniLocationMapProps = {
	place: PlaceMeta;
	name: string;
	settlement: string;
};

export default function MiniLocationMap({place, name, settlement}: MiniLocationMapProps) {
	const locale = useLocale();

	return (
		<div
			style={{
				position: 'relative',
				isolation: 'isolate',
				zIndex: 0,
				overflow: 'hidden',
				border: '1px solid rgba(17, 25, 22, 0.22)',
			}}
		>
			<AdaptiveMapCanvas
				items={[{place, name, settlement, orderNumber: 1}]}
				selectedSlug={place.slug}
				initialZoom={13}
				minHeight={280}
				scrollWheelZoom={false}
				locale={locale}
			/>
		</div>
	);
}
