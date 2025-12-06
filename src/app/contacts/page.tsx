import type { Metadata } from "next";

import Consultation from "../components/Consultation";
import Contacts from "../components/Contacts";
import Footer from "../components/Footer";
import Header from "../components/Header";

import { seoData } from "../utils/seoData";

export const metadata: Metadata = {
  title: seoData.contacts.title,
  description: seoData.contacts.description,
  keywords: seoData.contacts.keywords,
  openGraph: {
    title: seoData.contacts.og_title,
    description: seoData.contacts.og_description,
  },
};

export default async function ContactsPage() {
  return (
    <div>
      <Header
        title="Свяжитесь с нами для получения профессиональной помощи"
        backgroundImage="/hero.webp"
      />
      <Contacts />
      {/* <Consultation /> */}
      <Footer />
    </div>
  );
}
