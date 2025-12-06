import type { Metadata } from "next";
import { seoData } from "../utils/seoData";

import Consultation from "../components/Consultation";
import Contacts from "../components/Contacts";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Services from "../components/service/Services";

export const metadata: Metadata = {
  title: seoData.services.default.title,
  description: seoData.services.default.description,
  keywords: seoData.services.default.keywords,
  openGraph: {
    title: seoData.services.default.og_title,
    description: seoData.services.default.og_description,
  },
};

export default function ServicesPage() {
  return (
    <div>
      <Header
        title="Услуги для физических и юридических лиц"
        backgroundImage="/hero.webp"
      />
      <Services />
      {/* <Consultation /> */}
      <Contacts />
      <Footer />
    </div>
  );
}
