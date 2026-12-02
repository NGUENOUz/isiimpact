"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";

const HERO_IMAGE_URL =
  "https://res.cloudinary.com/dcsl6xhli/image/upload/v1786495197/ChatGPT_Image_Jul_31__2026__06_37_27_PM-removebg-preview_syhuvk.png";

export default function HomeHero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* ── HERO : Hauteur ajustée sur desktop (calc 100vh - 80px), auto fluide sur mobile ── */}
      <section
        className="relative bg-white overflow-hidden py-8 lg:py-0 lg:h-[calc(100vh-80px)] min-h-[520px]"
      >
        {/* Pattern de points */}
        <div
          className="absolute pointer-events-none opacity-20 hidden sm:block"
          style={{
            top: 40,
            right: 40,
            width: 120,
            height: 120,
            backgroundImage:
              "radial-gradient(circle, #1e293b 1.5px, transparent 1.5px)",
            backgroundSize: "18px 18px",
            zIndex: 1,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 h-full items-center gap-8 lg:gap-0">

            {/* ══ Colonne gauche – Texte ══ */}
            <div
              className={`flex flex-col justify-center transition-all duration-700 ease-out z-10 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {/* Titre principal */}
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-gray-900 leading-tight tracking-tight">
                Deviens la{" "}
                <span className="text-[#E30613]">meilleure version</span>{" "}
                de toi-même.
              </h1>

              <div className="w-12 h-1 bg-[#E30613] mt-4 lg:mt-5 mb-4" />

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg mb-6">
                Libérez votre potentiel décisionnel, surmontez le mindset limiteur et concrétisez vos projets grâce à un accompagnement humain et structuré.
              </p>

              {/* CTA */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-6 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5"
                >
                  Découvrir nos services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/formations"
                  className="inline-flex items-center gap-2 border-2 border-gray-200 hover:border-[#E30613] text-gray-700 hover:text-[#E30613] px-6 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all duration-200"
                >
                  Voir nos formations
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Social proof / Key highlight */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {["A", "K", "M", "J"].map((letter, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-red-400 to-red-700 flex items-center justify-center text-white text-xs font-bold shadow"
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500">
                  <span className="font-bold text-gray-900">12+ ans d'expérience</span>{" "}
                  en leadership &amp;{" "}
                  <span className="font-bold text-gray-900">développement personnel</span>
                </p>
              </div>
            </div>

            {/* ══ Colonne droite – Image + Blob ══ */}
            <div className="relative h-full flex items-end justify-center lg:justify-end min-h-[380px] lg:min-h-[500px]">

              {/* Blob rouge – ancré bas-droite */}
              <div
                className="absolute bottom-0 right-0 pointer-events-none"
                style={{
                  width: "min(380px, 75vw)",
                  height: "min(380px, 75vw)",
                  background: "#E30613",
                  borderRadius: "62% 38% 30% 70% / 60% 44% 56% 40%",
                  zIndex: 0,
                }}
              />

              {/* Bouton Notre mission – au-dessus de l'oreille gauche */}
              <div
                className={`absolute z-20 flex items-center gap-3 bg-white/95 backdrop-blur-sm rounded-full px-3.5 py-2 shadow-xl border border-gray-100 transition-all duration-700 delay-500 ease-out ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ top: "12%", left: "4%" }}
              >
                <div className="w-7 h-7 bg-[#E30613] rounded-full flex items-center justify-center shadow-md shrink-0">
                  <Play className="w-3 h-3 text-white fill-white" />
                </div>
                <div className="pr-2">
                  <p className="text-xs font-bold text-gray-900 leading-tight">Notre mission</p>
                  <p className="text-[10px] text-gray-400">Voir la vidéo</p>
                </div>
              </div>

              {/* Carte Jean Noël Gehy – flotte SUR l'image, bas-gauche */}
              <div
                className={`absolute z-20 bg-black text-white rounded-xl px-4 py-3 w-40 sm:w-44 shadow-2xl transition-all duration-700 delay-300 ease-out ${
                  visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
                }`}
                style={{ bottom: "16%", left: "2%" }}
              >
                <p
                  className="text-[#E30613] text-base sm:text-lg font-black italic mb-0.5"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Jean-Noël Géhy
                </p>
                <p className="text-[11px] font-bold text-white mt-1">Fondateur Isiimpact</p>
                <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">
                  Expert en Leadership &amp; Management
                </p>
              </div>

              {/* Image personne – s'adapte sur mobile et desktop */}
              <img
                src={HERO_IMAGE_URL}
                alt="Jean Noël Gehy – Fondateur ISI Impact"
                className={`relative z-10 w-auto object-contain object-bottom transition-all duration-1000 ease-out ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  height: "min(90%, calc(100vh - 160px))",
                  maxHeight: 560,
                  marginRight: "-10px",
                }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* ── Stats Bar rouge – responsive ── */}
      <div className="bg-[#E30613] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center text-white">
            {[
              { value: "12+", label: "Ans d'expérience en leadership" },
              { value: "100%", label: "Accompagnement personnalisé" },
              { value: "Coaching", label: "Individuel & En groupe" },
              { value: "E-books", label: "Formations & Ressources" },
            ].map(({ value, label }) => (
              <div key={label} className="space-y-0.5">
                <p className="text-2xl sm:text-3xl font-black">{value}</p>
                <p className="text-[11px] sm:text-xs text-red-100">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
