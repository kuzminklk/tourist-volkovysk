import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {mainNav, site} from '@/lib/site';
import {WolfCompassMark} from '@/components/brand/WolfCompassMark';
import styles from './Footer.module.css';

export default function Footer() {
	const t = useTranslations('footer');
	const tNav = useTranslations('nav');

	return (
		<footer className={styles.footer}>
			<div className="container">
				<div className={styles.grid}>
					<div>
						<div className={styles.brandRow}>
							<WolfCompassMark className={styles.brandMark} />
							<span className={styles.brandName}>{tNav('brand')}</span>
						</div>
						<p className={styles.description}>{t('description')}</p>
						<p className={styles.coords}>{t('coordsLabel')}</p>
					</div>

					<div>
						<h2 className={styles.colTitle}>{t('navHeading')}</h2>
						<ul className={styles.list}>
							{mainNav.map((item) => (
								<li key={item.key}>
									<Link href={item.href} className={styles.link}>
										{tNav(item.key)}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h2 className={styles.colTitle}>{t('ticHeading')}</h2>
						<ul className={styles.list}>
							<li>{t('ticName')}</li>
							<li>{t('ticAddress')}</li>
							<li>{t('ticHours')}</li>
							<li>
								<a href={site.tic.phoneHref} className={styles.link}>
									{site.tic.phoneDisplay}
								</a>{' '}
								·{' '}
								<a href={`mailto:${site.tic.email}`} className={styles.link}>
									{site.tic.email}
								</a>
							</li>
							<li>
								<a
									href={site.tic.instagramUrl}
									target="_blank"
									rel="noopener noreferrer"
									className={styles.link}
								>
									{t('ticInstagram')}
								</a>{' '}
								·{' '}
								<a
									href={site.tic.websiteUrl}
									target="_blank"
									rel="noopener noreferrer"
									className={styles.link}
								>
									{t('ticPortal')}
								</a>
							</li>
						</ul>
					</div>
				</div>

				<p className={styles.creditBar}>
					<span>
						{t('creditPrefix')}{' '}
						<a
							href={site.digitalBelarus}
							target="_blank"
							rel="noopener noreferrer"
							className={styles.creditLink}
						>
							{t('creditBrand')}
						</a>
					</span>
					<span className={styles.creditSep} aria-hidden="true">
						·
					</span>
					<a
						href={site.personalAbout}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.creditLink}
					>
						{t('creditAuthor')}
					</a>
					<span className={styles.creditSep} aria-hidden="true">
						·
					</span>
					<a
						href={site.github}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.creditLink}
					>
						{t('creditSource')}
					</a>
				</p>
			</div>
		</footer>
	);
}
