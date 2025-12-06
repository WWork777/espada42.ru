import type { Metadata } from "next";

import Consultation from "../components/Consultation";
import Contacts from "../components/Contacts";
import Feedback from "../components/Feedback";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Privilege from "../components/Privilege";

import { seoData } from "../utils/seoData";

export const metadata: Metadata = {
  title: seoData.feedback.title,
  description: seoData.feedback.description,
  keywords: seoData.feedback.keywords,
  openGraph: {
    title: seoData.feedback.og_title,
    description: seoData.feedback.og_description,
  },
};

export default async function FeedbackPage() {
  return (
    <div>
      <Header
        title=" Благодарности и отзывы клиентов о качестве наших услуг"
        backgroundImage="/hero.webp"
      />
      <Privilege />
      <Feedback />
      {/* <Consultation /> */}
      <Contacts />
      <Footer />
    </div>
  );
}
