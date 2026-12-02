/**
 * Catalogue des e-books ISI Impact
 * ─────────────────────────────────
 * chariowLink  : lien de paiement Chariow (Paiement en ligne par carte)
 * priceHTG     : prix en Gourdes Haïtiennes (Commande WhatsApp recommandée pour Haïti)
 */

export interface Ebook {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string[];
  chapters: string[];
  features: string[];
  author: string;
  pages: number;
  category: string;
  language: string;
  format: string;
  publicationDate: string;
  /** Prix en EUR */
  price: number;
  /** Prix en Gourdes Haïtiennes */
  priceHTG: number;
  /** Lien paiement Chariow */
  chariowLink: string;
  /** Indique si l'e-book est disponible à la vente */
  available: boolean;
  /** Thème visuel de la carte */
  theme: "dark" | "red";
  /** Couleur d'accentuation */
  accent: string;
  badge?: string;
}

export const WHATSAPP_NUMBER = "+22507000000000"; // ← À mettre à jour avec le vrai numéro

export const ebooks: Ebook[] = [
  {
    id: 1,
    slug: "leadership-impactant",
    title: "Leadership Impactant",
    subtitle: "Pour un futur durable",
    description:
      "Découvrez les clés du leadership transformationnel pour guider vos équipes avec vision, intégrité et impact durable.",
    fullDescription: [
      "Le monde moderne et les mutations économiques rapides exigent une nouvelle posture de leadership. 'Leadership Impactant' est conçu comme une boussole stratégique et humaine pour les dirigeants, managers et entrepreneurs qui souhaitent inspirer et fédérer durablement.",
      "Dans cet e-book, Jean Noël Gehy partage des principes éprouvés sur le terrain pour passer d'un management de gestion à un leadership de vision et d'action. Vous y découvrirez comment développer votre intelligence relationnelle, instaurer une culture d'excellence et prendre des décisions à fort impact."
    ],
    chapters: [
      "Chapitre 1 : Les 5 piliers du leader d'impact",
      "Chapitre 2 : Développer sa vision et inspirer son écosystème",
      "Chapitre 3 : Management stratégique et gestion du changement",
      "Chapitre 4 : Communication d'influence et intelligence émotionnelle",
      "Chapitre 5 : Bâtir une culture d'entreprise résiliente"
    ],
    features: [
      "Outils d'auto-évaluation du leadership inclus",
      "Fiches d'action synthétiques à appliquer immédiatement",
      "Études de cas réels et retours d'expérience"
    ],
    author: "Jean Noël Gehy",
    pages: 120,
    category: "Leadership",
    language: "Français",
    format: "PDF (Téléchargement immédiat)",
    publicationDate: "2026",
    price: 18,
    priceHTG: 2500,
    chariowLink: "https://chariow.com/isiimpact/leadership-impactant",
    available: false,
    theme: "dark",
    accent: "#E30613",
    badge: "Bestseller",
  },
  {
    id: 2,
    slug: "strategie-gagnante",
    title: "Stratégie Gagnante",
    subtitle: "Bâtir une stratégie qui dure",
    description:
      "Un guide pratique pour concevoir et exécuter une stratégie d'entreprise robuste, alignée sur vos ambitions et les réalités du marché.",
    fullDescription: [
      "Construire une stratégie claire est le prérequis indispensable à toute réussite entrepreneuriale ou organisationnelle. 'Stratégie Gagnante' vous donne la méthodologie pas à pas pour structurer votre plan de croissance.",
      "Cet ouvrage aborde l'analyse concurrentielle, le positionnement de valeur, l'alignement opérationnel et le pilotage des indicateurs clés de performance."
    ],
    chapters: [
      "Chapitre 1 : Diagnostiquer les opportunités de marché",
      "Chapitre 2 : Formuler une proposition de valeur imbattable",
      "Chapitre 3 : Structurer l'exécution stratégique",
      "Chapitre 4 : Alignement des équipes et tableaux de bord KPI",
      "Chapitre 5 : Ajuster et pivoter face aux imprévus"
    ],
    features: [
      "Matrice de diagnostic stratégique offerte",
      "Modèles de roadmap d'exécution",
      "Plan d'action sur 90 jours"
    ],
    author: "Jean Noël Gehy",
    pages: 95,
    category: "Stratégie",
    language: "Français",
    format: "PDF (Téléchargement immédiat)",
    publicationDate: "2026",
    price: 18,
    priceHTG: 2500,
    chariowLink: "https://chariow.com/isiimpact/strategie-gagnante",
    available: false,
    theme: "red",
    accent: "#ffffff",
  },
  {
    id: 3,
    slug: "innovation-croissance",
    title: "L'Innovation au Service",
    subtitle: "de la Croissance",
    description:
      "Comment intégrer l'innovation systématiquement dans votre organisation pour stimuler la croissance et créer un avantage concurrentiel.",
    fullDescription: [
      "L'innovation n'est pas un luxe, c'est une exigence de survie et de croissance. Cet ouvrage vous dévoile les mécanismes pour faire de l'innovation un processus régulier et rentable.",
      "Apprenez à stimuler la créativité interne, tester rapidement de nouvelles idées et déployer des solutions novatrices qui séduisent vos clients."
    ],
    chapters: [
      "Chapitre 1 : Le mindset d'innovation organisationnelle",
      "Chapitre 2 : Méthodologies agiles et Design Thinking",
      "Chapitre 3 : Du prototype au marché : accélérer les cycles",
      "Chapitre 4 : Financer et rentabiliser l'innovation",
      "Chapitre 5 : Ancrer la culture d'innovation au quotidien"
    ],
    features: [
      "Grille d'évaluation du potentiel d'innovation",
      "Checklists d'expérimentation rapide",
      "Exemples concrets de déploiements réussis"
    ],
    author: "Jean Noël Gehy",
    pages: 110,
    category: "Innovation",
    language: "Français",
    format: "PDF (Téléchargement immédiat)",
    publicationDate: "2026",
    price: 18,
    priceHTG: 2500,
    chariowLink: "https://chariow.com/isiimpact/innovation-croissance",
    available: false,
    theme: "dark",
    accent: "#E30613",
  },
  {
    id: 4,
    slug: "transformation-digitale",
    title: "Réussir sa Transformation",
    subtitle: "Digitale",
    description:
      "Le guide complet pour piloter votre transformation digitale : outils, méthodes et bonnes pratiques pour les dirigeants d'aujourd'hui.",
    fullDescription: [
      "La transformation digitale ne se résume pas à acheter de nouveaux logiciels : elle touche à la culture, aux processus et aux modèles d'affaires.",
      "Ce livre vous accompagne pour digitaliser vos opérations en douceur, former vos collaborateurs et tirer profit des technologies émergentes (Intelligence Artificielle, automation, cloud)."
    ],
    chapters: [
      "Chapitre 1 : Cartographier sa maturité digitale",
      "Chapitre 2 : Numérisation des processus et efficacité opérationnelle",
      "Chapitre 3 : L'IA et l'automation au service du business",
      "Chapitre 4 : Accompagner la conduite du changement digital",
      "Chapitre 5 : Sécurité, données et pérennité digitale"
    ],
    features: [
      "Grille de maturité numérique gratuite",
      "Sélection des meilleurs outils d'automatisation",
      "Guide de sensibilisation à la cybersécurité"
    ],
    author: "Jean Noël Gehy",
    pages: 130,
    category: "Digital",
    language: "Français",
    format: "PDF (Téléchargement immédiat)",
    publicationDate: "2026",
    price: 18,
    priceHTG: 2500,
    chariowLink: "https://chariow.com/isiimpact/transformation-digitale",
    available: false,
    theme: "red",
    accent: "#ffffff",
    badge: "Nouveau",
  },
];

/**
 * Retrouve un ebook par son slug ou id
 */
export function getEbookBySlug(slug: string): Ebook | undefined {
  return ebooks.find((e) => e.slug === slug || String(e.id) === slug);
}

/**
 * Génère le message WhatsApp pré-rempli pour commander un ebook (Haïti / paiement local)
 */
export function buildWhatsAppUrl(ebook: Ebook): string {
  const message = encodeURIComponent(
    `Bonjour ISI Impact, je souhaite commander l'e-book "${ebook.title} – ${ebook.subtitle}" au prix de ${ebook.priceHTG.toLocaleString()} HTG.\n\nPouvez-vous me transmettre les détails pour effectuer mon paiement (MonCash / Unitransfer) ? Merci !`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
