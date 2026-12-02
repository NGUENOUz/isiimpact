import Link from "next/link";
import { ArrowRight, GraduationCap, Users, Globe, Star } from "lucide-react";

const stats = [
  {
    icon: <GraduationCap className="w-8 h-8 text-[#E30613]" />,
    value: "12+",
    label: "Ans d'expérience terrain",
  },
  {
    icon: <Users className="w-8 h-8 text-[#E30613]" />,
    value: "100%",
    label: "Accompagnement personnalisé",
  },
  {
    icon: <Globe className="w-8 h-8 text-[#E30613]" />,
    value: "Coaching",
    label: "Individuel & En groupe",
  },
  {
    icon: <Star className="w-8 h-8 text-[#E30613]" />,
    value: "E-books",
    label: "Guides pratiques & Formations",
  },
];

export default function FormationsStats() {
  return (
    <>
      {/* Stats */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[#E30613] text-sm font-bold uppercase tracking-widest mb-10">
            Pourquoi choisir ISI Impact ?
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center">
                  {s.icon}
                </div>
                <p className="text-3xl font-black text-gray-900">{s.value}</p>
                <p className="text-gray-500 text-xs font-semibold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA équipes */}
      <section className="bg-black py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-full bg-[#E30613]/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
            </div>
            <div>
              <h3 className="text-white text-xl font-black mb-1">
                Vous souhaitez former vos équipes ou bénéficier d'un coaching ?
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Discutons de vos besoins et construisons ensemble un programme sur mesure adapté à vos objectifs.
              </p>
            </div>
          </div>
          <Link
            href="/rendez-vous"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-7 py-3.5 rounded-lg font-bold text-sm transition-all"
          >
            Prendre rendez-vous <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
