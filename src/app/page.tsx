import type { Metadata } from "next";

// import About from './components/About'
import Header from "./components/Header";
import Services from "./components/service/Services";
// import Services from "./components/Services";
import Consultation from "./components/Consultation";
import Contacts from "./components/Contacts";
// import Diploms from './components/Diploms'
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";
import Privilege from "./components/Privilege";

import { seoData } from "./utils/seoData";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: seoData.home.title,
  description: seoData.home.description,
  keywords: seoData.home.keywords,
  openGraph: {
    title: seoData.home.og_title,
    description: seoData.home.og_description,
  },
};

export default function Home() {
  return (
    <div className={styles.page}>
      <Header title="Эспада - Частное Охранное Предприятие в Кемерово" />
      <Services limit={3} />
      <Privilege />
      {/* <About /> */}
      <Feedback />
      {/* <Diploms /> */}
      {/* <Consultation /> */}
      <Contacts />
      <Footer />
    </div>
  );
}
