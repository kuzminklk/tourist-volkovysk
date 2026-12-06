import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

export default function NotFoundPage() {
	const t = useTranslations('notFound');

	return (
		<section className="section">
			<div className="container" style={{maxWidth: '620px'}}>
				<p className="eyebrow">{t('eyebrow')}</p>
				<h1
					className="display-title"
					style={{fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginTop: '0.65rem'}}
				>
					{t('title')}
				</h1>
				<p style={{marginTop: '0.85rem', color: 'var(--ink-muted)'}}>{t('body')}</p>
				<div
					style={{marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem'}}
				>
					<Link href="/" className="btn btn-primary">
						{t('backHome')}
					</Link>
					<Link href="/map" className="btn btn-secondary">
						{t('openMap')} →
					</Link>
				</div>
			</div>
		</section>
	);
}
