import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ShopGrid from "../components/shop/ShopGrid";
import Newsletter from "../components/home/Newsletter";

export const metadata: Metadata = {
  title: "Boutique E-books & Ressources – ISI Impact",
  description:
    "Découvrez nos e-books exclusifs sur le leadership, la stratégie, l'innovation et la transformation digitale rédigés par Jean Noël Gehy. Paiement sécurisé par carte via Chariow ou commande directe WhatsApp (recommandé pour Haïti).",
};

export default function ShopPage() {
  return (
    <>
      <Header />
      <main>
        <ShopGrid />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
