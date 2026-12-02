import Link from "next/link";
import { ArrowRight, Trophy, Users, Compass, GraduationCap } from "lucide-react";

const stats = [
  {
    icon: <Trophy className="w-8 h-8 text-[#E30613]" />,
    value: "12+",
    label: "Ans d'expérience terrain",
    desc: "En direction de programmes socio-éducatifs & leadership.",
  },
  {
    icon: <Users className="w-8 h-8 text-[#E30613]" />,
    value: "100%",
    label: "Confiance & Bienveillance",
    desc: "Accompagnement humain axé sur l'écoute active.",
  },
  {
    icon: <Compass className="w-8 h-8 text-[#E30613]" />,
    value: "Coaching",
    label: "Individuel & En groupe",
    desc: "Pour lever les blocages décisionnels et le doute.",
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-[#E30613]" />,
    value: "Formations",
    label: "E-books & Ateliers pratiques",
    desc: "Pour acquérir des procédures et concrétiser vos projets.",
  },
];

export default function AboutImpact() {
  return (
    <section className="py-20 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-2">
            Notre Impact
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Un accompagnement humain pour <span className="text-[#E30613]">concrétiser vos rêves</span>
          </h2>
          <div className="w-12 h-1 bg-[#E30613] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-white/10 rounded-2xl p-7 flex flex-col items-center text-center gap-3 backdrop-blur-sm hover:border-[#E30613]/50 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 mb-1">
                {s.icon}
              </div>
              <p className="text-4xl font-black text-white">{s.value}</p>
              <p className="text-sm font-bold text-gray-200">{s.label}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Box inside stats */}
        <div className="mt-16 bg-gradient-to-r from-[#E30613] to-[#9b0410] rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <h3 className="text-2xl font-black text-white mb-2">
              Prêt à concrétiser vos projets et surmonter vos blocages ?
            </h3>
            <p className="text-red-100 text-sm max-w-xl">
              Discutons de vos besoins et définissons ensemble le parcours qui vous ressemble.
            </p>
          </div>
          <Link
            href="/rendez-vous"
            className="shrink-0 bg-white hover:bg-gray-100 text-[#E30613] px-7 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg flex items-center gap-2"
          >
            Prendre rendez-vous
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
