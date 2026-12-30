"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Target, Users, Sparkles } from "lucide-react";

const HERO_IMAGE =
  "https://res.cloudinary.com/dcsl6xhli/image/upload/v1786495197/ChatGPT_Image_Jul_31__2026__06_37_27_PM-removebg-preview_syhuvk.png";

export default function ServicesHero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative bg-white overflow-hidden py-10 lg:py-16 border-b border-gray-100">
      {/* Background dot pattern */}
      <div
        className="absolute pointer-events-none opacity-20 hidden sm:block"
        style={{
          top: 40,
          right: 40,
          width: 140,
          height: 140,
          backgroundImage: "radial-gradient(circle, #1e293b 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
          zIndex: 1,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center lg:min-h-[500px]">

          {/* Left Column: Text & Offers (7 cols) */}
          <div
            className={`lg:col-span-7 flex flex-col justify-center transition-all duration-700 ease-out z-10 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Breadcrumb */}
            <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-3">
              <Link href="/" className="hover:underline">Accueil</Link>
              {" / "}
              <span>Nos Services &amp; Accompagnement</span>
            </p>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-gray-900 leading-tight tracking-tight mb-4">
              Des accompagnements sur mesure pour <span className="text-[#E30613]">réussir chaque décision</span>.
            </h1>

            <div className="w-12 h-1 bg-[#E30613] mb-5" />

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
              Que vous soyez jeune professionnel, entrepreneur ou manager, nous vous aidons à clarifier vos procédures, surmonter les croyances limitantes et passer à l&apos;action avec assurance.
            </p>

            {/* Quick Benefits Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex items-center gap-2.5">
                <Target className="w-4 h-4 text-[#E30613] shrink-0" />
                <span className="text-xs font-bold text-gray-800">Coaching 1-sur-1</span>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex items-center gap-2.5">
                <Users className="w-4 h-4 text-[#E30613] shrink-0" />
                <span className="text-xs font-bold text-gray-800">Formations en groupe</span>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#E30613] shrink-0" />
                <span className="text-xs font-bold text-gray-800">Développement personnel</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#services-grid"
                className="inline-flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md hover:-translate-y-0.5"
              >
                Explorer les services <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2 border-2 border-gray-200 hover:border-[#E30613] text-gray-700 hover:text-[#E30613] px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all"
              >
                Prendre rendez-vous <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Image & Floating Badge (5 cols) */}
          <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end lg:justify-end gap-4 lg:gap-0">
            <div className="relative flex items-end justify-center lg:justify-end w-full max-w-[420px] lg:max-w-none">
              {/* Red Blob Accent */}
              <div
                className="absolute bottom-0 right-0 pointer-events-none w-[250px] h-[250px] sm:w-[310px] sm:h-[310px] lg:w-[360px] lg:h-[360px]"
                style={{
                  background: "#E30613",
                  borderRadius: "62% 38% 30% 70% / 60% 44% 56% 40%",
                  zIndex: 0,
                }}
              />

              {/* Image */}
              <img
                src={HERO_IMAGE}
                alt="Jean Noël Gehy – ISI Impact Services"
                className={`relative z-10 w-auto max-w-full h-auto max-h-[340px] sm:max-h-[400px] lg:max-h-[480px] lg:h-[460px] object-contain object-bottom transition-all duration-1000 ease-out ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              />
            </div>

            {/* Badge expérience : sous la photo sur mobile, en bas à gauche sur desktop */}
            <div
              className={`z-20 bg-black text-white rounded-2xl p-5 shadow-2xl w-full max-w-[340px] lg:w-[190px] lg:max-w-none lg:absolute lg:bottom-4 lg:left-0 transition-all duration-700 delay-300 ease-out ${
                visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
              }`}
            >
              <span className="text-[#E30613] text-2xl font-black block mb-0.5">12+ Ans</span>
              <p className="text-xs font-bold text-white leading-tight">D&apos;expérience terrain</p>
              <p className="text-[10px] text-gray-400 mt-1 leading-tight">
                En leadership, management &amp; programmes socio-éducatifs.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
