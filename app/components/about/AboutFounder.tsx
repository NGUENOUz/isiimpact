import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

const FOUNDER_IMAGE_URL =
  "https://res.cloudinary.com/dcsl6xhli/image/upload/v1785863411/ChatGPT_Image_Jul_31_2026_06_37_27_PM_avkfqa.png";

export default function AboutFounder() {
  return (
    <section className="py-20 bg-gray-50/70 border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Founder Photo & Badge (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Blob Background */}
            <div
              className="absolute pointer-events-none"
              style={{
                width: 380,
                height: 380,
                bottom: -20,
                left: "5%",
                background: "#E30613",
                borderRadius: "62% 38% 30% 70% / 60% 44% 56% 40%",
                opacity: 0.15,
                zIndex: 0,
              }}
            />

            {/* Photo frame */}
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white max-w-md">
              <img
                src={FOUNDER_IMAGE_URL}
                alt="Jean Noël Gehy - Fondateur ISI Impact"
                className="w-full h-auto object-cover max-h-[500px]"
              />
              <div className="p-6 bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white">
                <p
                  className="text-[#E30613] text-2xl font-black italic mb-1"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Jean Gehy
                </p>
                <h3 className="text-lg font-black text-white">
                  Jean Noël Gehy
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Fondateur &amp; Expert en Leadership, Management &amp; Développement Personnel
                </p>
              </div>
            </div>

            {/* Experience Floating Badge */}
          
          </div>

          {/* Right Column: Narrative & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest">
              Mot du Fondateur
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
              "Chacun possède le potentiel de{" "}
              <span className="text-[#E30613]">décider, agir</span> et{" "}
              <span className="text-[#E30613]">concrétiser ses rêves</span>."
            </h2>

            <div className="w-12 h-1 bg-[#E30613] rounded-full" />

            <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
              <p>
                Ayant œuvré pendant <strong>12 ans comme Directeur d'un programme socio-éducatif en Haïti</strong>, j'ai accompagné quotidiennement des jeunes, des employés et des entrepreneurs confrontés à la peur de l'échec, au doute et au manque de procédures décisionnelles claires.
              </p>
              <p>
                C'est de ce vécu qu'est né <strong>ISI Impact</strong> : une plateforme humaine et engagée qui offre un accompagnement personnalisé en coaching individuel, en formation de groupe et des ressources pratiques (e-books) pour transformer les hésitations en réussites concrètes.
              </p>
            </div>

            {/* Key Pillars Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "12 ans d'expertise socio-éducative terrain",
                "Coaching individuel & déblocage décisionnel",
                "Formations en groupe pratiques & structurées",
                "E-books & guides d'auto-formation",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 text-xs font-bold text-gray-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E30613] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-xl font-bold text-xs transition-all shadow-md"
              >
                <BookOpen className="w-4 h-4" />
                Découvrir nos e-books
              </Link>
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-6 py-3 rounded-xl font-bold text-xs transition-all shadow-md"
              >
                Prendre rendez-vous avec Jean Noël Gehy
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
