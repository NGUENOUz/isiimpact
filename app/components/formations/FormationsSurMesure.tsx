import Link from "next/link";
import { ArrowRight } from "lucide-react";

const profils = [
  {
    icon: (
      <svg className="w-8 h-8 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    label: "Jeunes & Particuliers",
    desc: "Dépasser la peur du lendemain, poser des bases solides et concrétiser vos projets personnels et professionnels.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    label: "Entrepreneurs & Managers",
    desc: "Clarifier votre processus décisionnel, installer des procédures efficaces et développer un leadership impactant.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
    label: "Organisations & Équipes",
    desc: "Formations en groupe sur mesure pour fédérer les collaborateurs et instaurer une culture de la performance.",
  },
];

const etapes = [
  { num: "01", title: "Prise de rendez-vous", desc: "Vous choisissez un créneau horaire gratuit avec notre conseiller." },
  { num: "02", title: "Échange & diagnostic", desc: "Nous identifions vos doutes, vos freins décisionnels et vos objectifs." },
  { num: "03", title: "Programme sur mesure", desc: "Nous définissons le parcours (coaching individuel ou atelier en groupe)." },
  { num: "04", title: "Accompagnement & résultats", desc: "Vous bénéficiez d'un suivi bienveillant jusqu'à la réussite de votre projet." },
];

export default function FormationsSurMesure() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#E30613] text-sm font-bold uppercase tracking-widest mb-3">Accompagnement sur mesure</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            Un parcours adapté à vos défis et à votre réalité
          </h2>
          <div className="w-12 h-1 bg-[#E30613] mx-auto mb-6" />
          <p className="text-gray-500 text-sm leading-relaxed max-w-2xl mx-auto">
            Pas de formules génériques : chaque personne ou groupe bénéficie d'une écoute attentive pour élaborer les étapes exactes qui débloqueront leur potentiel.
          </p>
        </div>

        {/* Profils */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {profils.map((p) => (
            <div key={p.label} className="border border-gray-100 rounded-2xl p-6 hover:border-[#E30613] hover:shadow-md transition-all group">
              <div className="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center mb-4 group-hover:bg-[#E30613]/10 transition-colors">
                {p.icon}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">{p.label}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Processus */}
        <div className="bg-gray-50 rounded-3xl p-8 sm:p-12">
          <p className="text-center text-[#E30613] text-sm font-bold uppercase tracking-widest mb-10">Comment ça marche ?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {etapes.map((e, i) => (
              <div key={e.num} className="relative flex flex-col items-center text-center gap-3">
                {/* Connector */}
                {i < etapes.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-[calc(50%+28px)] right-[-50%] h-px border-t-2 border-dashed border-[#E30613] opacity-30" />
                )}
                <div className="w-12 h-12 rounded-full bg-[#E30613] text-white flex items-center justify-center font-black text-sm shadow-lg shadow-red-100">
                  {e.num}
                </div>
                <h4 className="text-sm font-bold text-gray-900">{e.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/rendez-vous"
              className="inline-flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-8 py-3.5 rounded-lg font-bold text-sm transition-all shadow-lg shadow-red-100"
            >
              Démarrer mon parcours <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
