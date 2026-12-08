import type {SVGProps} from 'react';

export function WolfCompassMark(props: SVGProps<SVGSVGElement>) {
	return (
		<svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
			<rect width="48" height="48" fill="#111916" />
			<rect
				x="2.5"
				y="2.5"
				width="43"
				height="43"
				stroke="#F5F1E9"
				strokeOpacity="0.26"
				strokeWidth="1"
			/>
			<circle
				cx="24"
				cy="24"
				r="15.5"
				stroke="#3BA3A9"
				strokeWidth="1.2"
				strokeDasharray="2.5 2.5"
			/>
			<path d="M24 5.5L26 10.5H22L24 5.5Z" fill="#3BA3A9" />
			<path
				d="M15.5 32.5L17 20.5L21.2 14.5L22.8 19.3H26.2L27.8 14.5L32 20.5L33.5 32.5L28.2 29.5L24 34.5L19.8 29.5L15.5 32.5Z"
				fill="#F5F1E9"
			/>
			<circle cx="21.4" cy="23.5" r="1.3" fill="#111916" />
			<circle cx="27.4" cy="23.5" r="1.3" fill="#111916" />
			<path d="M23 27.6L24.4 29.4L25.8 27.6H23Z" fill="#3BA3A9" />
		</svg>
	);
}
