import { Target, Eye, Award, Users, Lightbulb, TrendingUp } from "lucide-react";

const values = [
  {
    icon: <Award className="w-6 h-6 text-[#E30613]" />,
    title: "Bienveillance & Intégrité",
    desc: "Nous offrons un cadre d'écoute confidentiel et respectueux, guidé par une éthique rigoureuse et sans aucun jugement.",
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-[#E30613]" />,
    title: "Méthodes Adaptées",
    desc: "Nous concevons des programmes flexibles et accessibles, pensés pour les réalités locales et la diaspora.",
  },
  {
    icon: <Users className="w-6 h-6 text-[#E30613]" />,
    title: "Centré sur l'Humain",
    desc: "Pour nous, chaque personne a un potentiel unique qui ne demande qu'à être libéré de ses croyances limitantes.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#E30613]" />,
    title: "Résultats Concrets",
    desc: "Chaque séance vise une avancée réelle dans la prise de décision, la création de procédures et la concrétisation de vos rêves.",
  },
];

export default function AboutValues() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-red-50 to-white rounded-3xl p-8 sm:p-10 border border-red-100 shadow-sm relative overflow-hidden">
            <div className="w-14 h-14 rounded-2xl bg-[#E30613] text-white flex items-center justify-center mb-6 shadow-md shadow-red-200">
              <Target className="w-7 h-7" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E30613] mb-2">
              Notre Mission
            </p>
            <h3 className="text-2xl font-black text-gray-900 mb-4">
              Accompagner chaque individu et équipe à dépasser le doute et concrétiser leurs objectifs.
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Permettre aux jeunes, entrepreneurs et dirigeants de se libérer des blocages décisionnels, de poser des procédures claires et de piloter leur avenir avec confiance.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6 backdrop-blur-sm">
              <Eye className="w-7 h-7 text-[#E30613]" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E30613] mb-2">
              Notre Vision
            </p>
            <h3 className="text-2xl font-black text-white mb-4">
              Devenir le partenaire de confiance pour le leadership et l'épanouissement personnel.
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Créer une communauté inspirante où chaque personne accompagnée trouve la confiance, les outils et l'élan nécessaires pour réaliser ses ambitions.
            </p>
          </div>
        </div>

        {/* Values Heading */}
        <div className="text-center mb-14">
          <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-2">
            Ce qui nous anime
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
            Nos <span className="text-[#E30613]">valeurs fondamentales</span>
          </h2>
          <div className="w-12 h-1 bg-[#E30613] mx-auto mt-4" />
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-5 shrink-0">
                {v.icon}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg mb-2">{v.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
