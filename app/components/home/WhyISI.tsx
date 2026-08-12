import Link from "next/link";
import { ArrowRight, Target, Users, GraduationCap, Compass } from "lucide-react";

const services = [
  {
    icon: <Target className="w-6 h-6" />,
    title: "Coaching individuel",
    desc: "Un accompagnement personnalisé sur-mesure pour surmonter la peur, dépasser le mindset limiteur et prendre les bonnes décisions.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Formation en groupe",
    desc: "Des ateliers dynamiques pour équipes, jeunes et entrepreneurs afin de structurer les compétences et développer le leadership.",
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Stratégie de Management",
    desc: "Des outils et procédures clairs, nés de 12 ans de gestion de programmes socio-éducatifs, pour optimiser votre organisation.",
  },
  {
    icon: <Compass className="w-6 h-6" />,
    title: "Développement personnel",
    desc: "Gagner en confiance, lever les freins décisionnels et concrétiser vos projets d'avenir et vos rêves.",
  },
];

export default function WhyISI() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-2">
            Notre Valeur Ajoutée
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
            Pourquoi choisir <span className="text-[#E30613]">ISI Impact</span> ?
          </h2>
          <div className="mt-4 mx-auto w-14 h-1 bg-[#E30613] rounded-full" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="group bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300 flex flex-col gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-red-50 text-[#E30613] flex items-center justify-center group-hover:bg-[#E30613] group-hover:text-white transition-colors duration-300 shrink-0">
                {icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
              <Link
                href="/services"
                className="mt-auto flex items-center gap-1.5 text-[#E30613] text-sm font-semibold hover:gap-2.5 transition-all duration-200"
              >
                En savoir plus
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
