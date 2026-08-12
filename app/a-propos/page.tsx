import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AboutHero from "../components/about/AboutHero";
import AboutFounder from "../components/about/AboutFounder";
import AboutValues from "../components/about/AboutValues";
import AboutImpact from "../components/about/AboutImpact";
import HelpBanner from "../components/HelpBanner";
import Newsletter from "../components/home/Newsletter";

export const metadata: Metadata = {
  title: "À Propos – ISI Impact | Cabinet de Conseil, Formation & Leadership",
  description:
    "Découvrez l'histoire, la vision et les engagements d'ISI Impact et de son fondateur Jean Noël Gehy. Accompagnement stratégique, formation certifiante et coaching exécutif en Afrique.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutFounder />
        <AboutValues />
        <AboutImpact />
        <HelpBanner />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
