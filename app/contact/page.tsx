import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactForm from "../components/contact/ContactForm";
import HelpBanner from "../components/HelpBanner";
import Newsletter from "../components/home/Newsletter";

export const metadata: Metadata = {
  title: "Contactez-nous – ISI Impact",
  description:
    "Prenez contact avec ISI Impact pour vos besoins en conseil stratégique, formation sur mesure ou coaching exécutif. Basé à Abidjan, Côte d'Ivoire. Réponse sous 24h.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactForm />
        <HelpBanner />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
