import FormConsultation from './FormConsultation'

import styles from '../styles/Consultation.module.scss'

export default function Consultation() {
	return (
		<div className={styles.consultation}>
			<div className={styles.container}>
				<h2 className={styles.title}>
					ПОЛУЧИТЕ <span style={{ color: '#ffcb00' }}>КОНСУЛЬТАЦИЮ</span>
				</h2>
				<h3 className={styles.subtitle}>
					Оценим задачи, предложим решение и стоимость
				</h3>
				<FormConsultation />
				<p className={styles.text}>
					Нажимая кнопку «Отправить заявку», вы автоматически соглашаетесь
					на&nbsp;
					<a href='/policy' style={{ color: '#ffcb00', fontWeight: '300' }}>
						обработку личных данных
					</a>
				</p>
			</div>
		</div>
	)
}
