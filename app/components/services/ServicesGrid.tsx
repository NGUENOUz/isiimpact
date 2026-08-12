import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    num: "01",
    icon: (
      <svg className="w-10 h-10 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Coaching individuel",
    desc: "Un accompagnement confidentiel et sur mesure pour surmonter le doute, débloquer la prise de décision et libérer votre potentiel.",
    href: "/rendez-vous",
  },
  {
    num: "02",
    icon: (
      <svg className="w-10 h-10 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Formation en groupe",
    desc: "Des sessions pratiques pour développer des procédures claires, renforcer le travail d'équipe et booster les compétences.",
    href: "/formations",
  },
  {
    num: "03",
    icon: (
      <svg className="w-10 h-10 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-2.17 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: "Leadership & Management",
    desc: "Développer une posture de leader inspirant, capable de fixer le cap et de motiver les équipes vers des objectifs ambitieux.",
    href: "/rendez-vous",
  },
  {
    num: "04",
    icon: (
      <svg className="w-10 h-10 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    title: "Développement personnel",
    desc: "Vaincre la peur, éliminer les croyances limitantes et installer le bon mindset pour concrétiser vos projets et vos rêves.",
    href: "/rendez-vous",
  },
  {
    num: "05",
    icon: (
      <svg className="w-10 h-10 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
    title: "Conseil en procédures & structuration",
    desc: "Mettre en place des mécanismes organisationnels clairs pour fluidifier les opérations et sécuriser les décisions.",
    href: "/rendez-vous",
  },
  {
    num: "06",
    icon: (
      <svg className="w-10 h-10 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Vente d'E-books & Ressources",
    desc: "Des guides pratiques téléchargeables pour vous former en toute autonomie et développer votre état d'esprit.",
    href: "/shop",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services-grid" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#E30613] text-sm font-bold uppercase tracking-widest mb-3">Notre accompagnement</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            Des formules adaptées à <span className="text-[#E30613]">vos besoins réels</span>
          </h2>
          <div className="w-12 h-1 bg-[#E30613] mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.num} className="group bg-gray-50/60 rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-red-100 transition-all duration-300 flex flex-col gap-4">
              <div>{s.icon}</div>
              <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest">{s.num}</p>
              <h3 className="text-xl font-black text-gray-900 leading-snug">{s.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed flex-1">{s.desc}</p>
              <Link
                href={s.href}
                className="inline-flex items-center gap-1.5 text-[#E30613] text-xs font-bold hover:gap-2.5 transition-all pt-2"
              >
                En savoir plus <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
