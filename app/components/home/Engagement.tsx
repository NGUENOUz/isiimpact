const TEAM_IMAGE_URL =
  "https://res.cloudinary.com/dcsl6xhli/image/upload/v1785866214/653709727_26709545958653281_6599045745333354126_n_zeaqr7.jpg";

const stats = [
  { value: "12+", label: "Ans d'expérience terrain" },
  { value: "100%", label: "Coaching & suivi sur-mesure" },
  { value: "Objectifs", label: "Résultats & projets concrétisés" },
];

export default function Engagement() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Image */}
          <div className="relative">
            <div className="absolute -bottom-4 -left-4 w-full h-full rounded-2xl border-4 border-[#E30613] opacity-20 z-0" />
            <img
              src={TEAM_IMAGE_URL}
              alt="Équipe et formation ISI Impact"
              className="relative z-10 w-full h-auto max-h-[500px] object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute top-6 left-6 z-20 bg-[#E30613] text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest">Notre philosophie</span>
            </div>
          </div>

          {/* Right — Text */}
          <div className="space-y-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E30613]">
              Notre engagement
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
              Placer l&apos;humain et la confiance <br className="hidden sm:block" />
              au cœur de chaque parcours
            </h2>
            <div className="w-12 h-1 bg-[#E30613] rounded-full" />
            <p className="text-gray-600 text-base leading-relaxed">
              Fort de 12 années d&apos;expérience en direction de programmes
              socio-éducatifs, nous croyons qu&apos;un véritable accompagnement
              commence par l&apos;écoute, la confiance et la déconstruction des
              blocages décisionnels. Nous vous aidons à vous affranchir de la peur
              et à structurer vos étapes vers la réussite.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-2xl sm:text-3xl font-black text-[#E30613]">{value}</p>
                  <p className="text-xs text-gray-500 mt-1 leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
