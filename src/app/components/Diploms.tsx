import CertificatesSlider from './CertificatesSlider'

import styles from '../styles/Diploms.module.scss'

export default function Diploms() {
	return (
		<div className={styles.diploms}>
			<div className={styles.container}>
				<h2 className={styles.title}>ДИПЛОМЫ И СЕРТИФИКАТЫ</h2>
				<CertificatesSlider
					images={[
						'/certificate1.jpg',
						'/certificate2.webp',
						'/certificate3.webp',
						'/certificate4.webp',
						'/certificate5.webp',
						'/certificate6.webp',
					]}
					altTexts={[
						'Дипломы и сертификаты',
						'Дипломы и сертификаты',
						'Дипломы и сертификаты',
						'Дипломы и сертификаты',
						'Дипломы и сертификаты',
						'Дипломы и сертификаты',
					]}
				/>
			</div>
		</div>
	)
}
