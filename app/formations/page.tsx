import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FormationsHero from "../components/formations/FormationsHero";
import FormationsCatalogue from "../components/formations/FormationsCatalogue";
import FormationsDomaines from "../components/formations/FormationsDomaines";
import FormationsApproche from "../components/formations/FormationsApproche";
import FormationsSurMesure from "../components/formations/FormationsSurMesure";
import FormationsStats from "../components/formations/FormationsStats";
import HelpBanner from "../components/HelpBanner";
import Newsletter from "../components/home/Newsletter";

export const metadata: Metadata = {
  title: "Formations Professionnelles & Certifiantes – ISI Impact",
  description:
    "Découvrez nos programmes de formation en leadership, stratégie, transformation digitale, management et finance. Formations sur mesure pour entreprises et professionnels.",
};

export default function FormationsPage() {
  return (
    <>
      <Header />
      <main>
        <FormationsHero />
        <FormationsCatalogue />
       
        <FormationsApproche />
        <FormationsSurMesure />
        <FormationsStats />
        <HelpBanner />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
