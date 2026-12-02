import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ServicesHero from "../components/services/ServicesHero";
import ServicesGrid from "../components/services/ServicesGrid";
import ServicesApproach from "../components/services/ServicesApproach";
import ServicesCTA from "../components/services/ServicesCTA";

export const metadata: Metadata = {
  title: "Nos Services – ISI Impact",
  description:
    "Conseil stratégique, transformation des organisations, leadership & coaching, formation professionnelle et plus. ISI Impact accompagne votre croissance.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <ServicesGrid />
        <ServicesApproach />
        <ServicesCTA />
      </main>
      <Footer />
    </>
  );
}
