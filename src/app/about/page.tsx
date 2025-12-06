import type { Metadata } from 'next'

import About from '../components/About'
import Consultation from '../components/Consultation'
import Contacts from '../components/Contacts'
import Diploms from '../components/Diploms'
import Feedback from '../components/Feedback'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Privilege from '../components/Privilege'

import { seoData } from '../utils/seoData'

export const metadata: Metadata = {
	title: seoData.about.title,
	description: seoData.about.description,
	keywords: seoData.about.keywords,
	openGraph: {
		title: seoData.about.og_title,
		description: seoData.about.og_description,
	},
}

export default async function AboutPage() {
	return (
		<div>
			<Header
				title='Опытный юрист для надежной защиты Ваших прав и интересов'
				backgroundImage='/hero.webp'
			/>
			<About />
			<Privilege />
			<Feedback />
			<Diploms />
			<Consultation />
			<Contacts />
			<Footer />
		</div>
	)
}
