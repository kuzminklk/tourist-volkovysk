'use client';

import dynamic from 'next/dynamic';
import type {PlaceMeta} from '@/content/places';

const LeafletMapCanvas = dynamic(() => import('./LeafletMapCanvas'), {
	ssr: false,
	loading: () => (
		<div
			style={{
				width: '100%',
				height: '280px',
				backgroundColor: '#ECE6DA',
				borderRadius: '10px',
			}}
		/>
	),
});

type MiniLocationMapProps = {
	place: PlaceMeta;
	name: string;
	settlement: string;
};

export default function MiniLocationMap({place, name, settlement}: MiniLocationMapProps) {
	return (
		<div
			style={{
				position: 'relative',
				isolation: 'isolate',
				zIndex: 0,
				borderRadius: '10px',
				overflow: 'hidden',
				border: '1px solid rgba(24, 31, 28, 0.2)',
			}}
		>
			<LeafletMapCanvas
				items={[{place, name, settlement, orderNumber: 1}]}
				selectedSlug={place.slug}
				initialZoom={13}
				minHeight={280}
				scrollWheelZoom={false}
			/>
		</div>
	);
}
