import faqData from "@/app/data/FAQ.json"; // Импортируем данные FAQ
import services from "@/app/data/services.json";
import type { Metadata } from "next";
import { seoData } from "../../utils/seoData";

import Consultation from "../../components/Consultation";
import Contacts from "../../components/Contacts";
import FAQ from "../../components/FAQ/FAQ"; // Импортируем компонент FAQ
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Privilege from "../../components/Privilege";
import ServiceContent from "./components/ServiceContent/ServiceContent";

type Props = {
  slug: string;
};

type Props1 = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props1): Promise<Metadata> {
  const { slug } = await params;

  const serviceMeta = seoData.services[slug] || seoData.services.default;

  return {
    title: serviceMeta.title,
    description: serviceMeta.description,
    keywords: serviceMeta.keywords,
    openGraph: {
      title: serviceMeta.og_title,
      description: serviceMeta.og_description,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Props>;
}) {
  const { slug } = await params;

  const service = services.find((s) => s.slug === slug);
  const faq = faqData.find((f) => f.slug === slug); // Находим FAQ для текущей услуги

  if (!service) return <h1>Услуга не найдена</h1>;

  const contentBlocks = Object.keys(service)
    .filter((key) => key.startsWith("content"))
    .map((key) => String(service[key as keyof typeof service]));

  return (
    <div>
      <Header title={service.heroTitle} backgroundImage="/hero.webp" />
      <ServiceContent contentBlocks={contentBlocks} />
      <Privilege />
      {/* <Consultation /> */}
      {faq && <FAQ questions={faq.questions} />}
      <Contacts />
      <Footer />
    </div>
  );
}
