const FORMATION_IMAGE_URL =
  "https://res.cloudinary.com/dcsl6xhli/image/upload/v1785866214/736931714_28015559558051908_5554497744745682626_n_rgvuxs.jpg";

const piliers = [
  {
    icon: (
      <svg className="w-7 h-7 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "Pédagogie active",
    desc: "Apprentissage pratique, ateliers vivants & participatifs",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Formateurs experts",
    desc: "Professionnels expérimentés avec 12+ ans de pratique terrain",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    title: "Supports & Outils clairs",
    desc: "Des fiches et procédures opérationnelles applicables immédiatement",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#E30613]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: "Suivi & bienveillance",
    desc: "Un accompagnement humain pour ancrer la confiance et débloquer les doutes",
  },
];

export default function FormationsApproche() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100 aspect-[4/3]">
            <img
              src={FORMATION_IMAGE_URL}
              alt="Atelier et formation ISI Impact"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="inline-block bg-[#E30613] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                Ateliers Pratiques
              </span>
              <p className="text-sm font-bold leading-snug">
                Des sessions en groupe interactives pour concrétiser vos projets et renforcer votre confiance.
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-2">
              Notre approche pédagogique
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Apprendre autrement, agir avec confiance
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              Nos formations sont vivantes, humaines et orientées résultats. Elles combinent écoute active, ateliers pratiques, fiches de procédures et accompagnement pour surmonter le doute et atteindre vos objectifs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {piliers.map((p) => (
                <div key={p.title} className="flex flex-col gap-2 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                  {p.icon}
                  <p className="text-sm font-bold text-gray-900">{p.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
