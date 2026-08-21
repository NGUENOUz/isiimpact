import Link from "next/link";
import { ArrowRight, ShieldCheck, Target, Award } from "lucide-react";

const TEAM_IMAGE_URL =
  "https://res.cloudinary.com/dcsl6xhli/image/upload/v1785866214/651004910_26666268879647656_7629051125981710101_n_ym8y4b.jpg";

export default function AboutHero() {
  return (
    <section className="relative bg-white py-16 lg:py-20 overflow-hidden border-b border-gray-100">
      {/* Dot pattern background */}
      <div
        className="absolute pointer-events-none opacity-15"
        style={{
          top: 40,
          right: 60,
          width: 180,
          height: 180,
          backgroundImage: "radial-gradient(circle, #E30613 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest">
              <Link href="/" className="hover:underline">Accueil</Link>
              {" / "}
              <span>À propos</span>
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight">
              Développer le <span className="text-[#E30613]">leadership</span>, la <span className="text-[#E30613]">stratégie</span> et le potentiel humain.
            </h1>

            <div className="w-14 h-1 bg-[#E30613] rounded-full" />

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              <strong>ISI Impact</strong> est votre partenaire stratégique vers l'excellence. Expert en management, coaching et développement du leadership, nous transformons le potentiel des entrepreneurs, managers et organisations en résultats concrets. Surmontez vos défis, optimisez vos décisions et propulsez votre croissance.
            </p>

            {/* Badges Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E30613] flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Coaching Sur-mesure</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Accompagnement individuel &amp; en groupe.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E30613] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Pratique &amp; Concret</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Plus de 12 ans d'expérience terrain.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E30613] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Confiance &amp; Écoute</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Dépasser la peur &amp; concrétiser ses rêves.</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all shadow-md"
              >
                Découvrir nos services
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2 border-2 border-gray-200 hover:border-[#E30613] text-gray-700 hover:text-[#E30613] px-7 py-3.5 rounded-xl font-bold text-sm transition-all"
              >
                Prendre rendez-vous
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Image Frame (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100">
              <img
                src={TEAM_IMAGE_URL}
                alt="Équipe ISI Impact"
                className="w-full h-auto object-cover max-h-[480px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs font-bold uppercase tracking-widest text-[#E30613] mb-1">
                  ISI Impact
                </p>
                <p className="text-sm font-semibold leading-snug">
                  Un accompagnement dédié au développement du potentiel humain et de la réussite de vos projets.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
