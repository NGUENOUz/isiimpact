"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Users, Award, ArrowRight, CheckCircle2, Calendar } from "lucide-react";

export interface Formation {
  id: string;
  title: string;
  category: string;
  duration: string;
  format: string;
  level: string;
  description: string;
  highlights: string[];
  certified: boolean;
  popular?: boolean;
}

const catalogueFormations: Formation[] = [
  {
    id: "f1",
    title: "Leadership Exécutif & Management Stratégique",
    category: "Leadership",
    duration: "5 jours (30h)",
    format: "Présentiel / Hybride",
    level: "Dirigeants & Managers",
    description:
      "Renforcez votre posture de leader, affinez votre vision stratégique et développez votre capacité à piloter le changement.",
    highlights: ["Études de cas réels", "Coaching individuel inclus", "Attestation certifiante"],
    certified: true,
    popular: true,
  },
  {
    id: "f2",
    title: "Conception & Élaboration d'une Stratégie Gagnante",
    category: "Stratégie",
    duration: "3 jours (18h)",
    format: "Présentiel / En ligne",
    level: "Cadres dirigeants & Entrepreneurs",
    description:
      "Maîtrisez les outils d'analyse stratégique, la cartographie des risques et l'alignement des objectifs organisationnels.",
    highlights: ["Matrice d'analyse ISI", "Roadmap d'exécution sur 90j", "Modèles téléchargeables"],
    certified: true,
  },
  {
    id: "f3",
    title: "Pilotage de la Transformation Digitale & IA",
    category: "Digital",
    duration: "4 jours (24h)",
    format: "Hybride",
    level: "Chefs de projet & DSI",
    description:
      "Comprenez les opportunités de l'IA et des nouvelles technologies pour automatiser et moderniser vos processus d'affaires.",
    highlights: ["Cas d'usage IA pratiques", "Audit de maturité digitale", "Certification de compétences"],
    certified: true,
    popular: true,
  },
  {
    id: "f4",
    title: "Communication d'Influence & Prise de Parole",
    category: "Communication",
    duration: "2 jours (12h)",
    format: "Présentiel (Atelier intensif)",
    level: "Tous professionnels",
    description:
      "Développez votre charisme, captivez votre auditoire et convainquez avec assurance lors des présentations stratégiques.",
    highlights: ["Mises en situation vidéo", "Feedbacks personnalisés", "Techniques d'art oratoire"],
    certified: false,
  },
  {
    id: "f5",
    title: "Gestion Financière pour Décideurs Non-Financiers",
    category: "Finance",
    duration: "3 jours (18h)",
    format: "En ligne / Présentiel",
    level: "Managers & Directeurs fonctionnels",
    description:
      "Décodez les états financiers, maîtrisez le budget et prenez des décisions éclairées pour la rentabilité de votre structure.",
    highlights: ["Analyse de bilans réels", "Tableaux de bord sur Excel/PowerBI", "Exercices appliqués"],
    certified: true,
  },
  {
    id: "f6",
    title: "Gouvernance d'Entreprise & Management des Risques",
    category: "Gouvernance",
    duration: "4 jours (24h)",
    format: "Présentiel",
    level: "Membres de CA & Dirigeants",
    description:
      "Structurez les organes de gouvernance, assurez la conformité et anticipez les risques stratégiques et opérationnels.",
    highlights: ["Standards internationaux", "Guide des meilleures pratiques", "Networking exécutif"],
    certified: true,
  },
];

export default function FormationsCatalogue() {
  const [selectedCat, setSelectedCat] = useState<string>("Tous");

  const categories = ["Tous", "Leadership", "Stratégie", "Digital", "Communication", "Finance", "Gouvernance"];

  const filtered = selectedCat === "Tous"
    ? catalogueFormations
    : catalogueFormations.filter((f) => f.category === selectedCat);

  return (
    <section id="catalogue" className="py-20 bg-gray-50/60 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-2">
            Catalogue complet
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Nos programmes de <span className="text-[#E30613]">formation certifiants</span>
          </h2>
          <div className="w-12 h-1 bg-[#E30613] mx-auto mb-4" />
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            Découvrez nos parcours conçus et animés par des experts chevronnés pour répondre aux exigences réelles du marché.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedCat === cat
                  ? "bg-[#E30613] text-white shadow-md shadow-red-100"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Formations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Badge Popular / Certified */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-red-50 text-[#E30613] px-3 py-1 rounded-full border border-red-100">
                  {item.category}
                </span>
                {item.certified && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-gray-700 bg-gray-100 px-2.5 py-1 rounded-full">
                    <Award className="w-3 h-3 text-[#E30613]" /> Certifiant
                  </span>
                )}
              </div>

              {/* Title & Description */}
              <div className="space-y-3 mb-6">
                <h3 className="text-xl font-black text-gray-900 group-hover:text-[#E30613] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {item.description}
                </p>

                {/* Info badges */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-gray-600 border-t border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#E30613]" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#E30613]" />
                    <span>{item.level}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-1.5 pt-2">
                  {item.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-gray-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4 border-t border-gray-100">
                <Link
                  href="/rendez-vous"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs bg-gray-900 hover:bg-[#E30613] text-white transition-all shadow-sm"
                >
                  S'inscrire / Demander la brochure
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Custom request CTA */}
        <div className="mt-14 bg-gradient-to-r from-gray-900 to-black rounded-3xl p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-black mb-1">
              Vous ne trouvez pas la formation qu'il vous faut ?
            </h4>
            <p className="text-gray-400 text-xs">
              Nous concevons des programmes de formation entièrement sur mesure pour vos équipes.
            </p>
          </div>
          <Link
            href="/rendez-vous"
            className="shrink-0 bg-[#E30613] hover:bg-[#c0040f] text-white px-6 py-3 rounded-xl font-bold text-xs transition-all flex items-center gap-2"
          >
            Demander une formation sur mesure
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
