"use client";

import { Zap, Clock, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const gehyImageUrl = "https://res.cloudinary.com/dcsl6xhli/image/upload/v1786506758/isi_prise_rdv-removebg-preview_c0yesz.png";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="bg-white pt-8 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-8">
          <a href="/" className="hover:text-[#E30613] transition-colors">Accueil</a>
          <span>/</span>
          <span className="text-[#E30613] font-semibold">Prendre rendez-vous</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6 pt-4 z-10 relative">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Prenez rendez-vous avec{" "}
              <span className="text-[#E30613]">Jean Noël Gehy</span> ou un expert ISI Impact
            </h1>

            <div className="w-12 h-1 bg-[#E30613] rounded-full" />

            <p className="text-gray-600 text-base leading-relaxed max-w-md">
              Échangez avec nous pour discuter de vos enjeux, obtenir des conseils personnalisés et découvrir comment ISI Impact peut vous accompagner vers des résultats durables.
            </p>

            {/* Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {[
                { icon: <Zap className="w-5 h-5" />, title: "Réponse rapide", desc: "Un expert vous contacte sous 24h." },
                { icon: <Clock className="w-5 h-5" />, title: "Créneaux flexibles", desc: "Choisissez le créneau qui vous convient." },
                { icon: <ShieldCheck className="w-5 h-5" />, title: "Sécurisé & privé", desc: "Vos informations sont 100% confidentielles." },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-[#E30613] flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: full bleed image area */}
          <div className="lg:col-span-7 relative" style={{ minHeight: "520px" }}>

            {/* Red circle — centered behind the person */}
            <div
              className="absolute rounded-full bg-[#E30613] z-0"
              style={{
                width: "420px",
                height: "420px",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -40%)",
              }}
            />

            {/* Person image — no container, no border, full natural size */}
            <img
              src={gehyImageUrl}
              alt="Jean Noël Gehy - ISI Impact"
              className="absolute bottom-0 left-1/2 z-10 h-full w-auto object-contain object-bottom"
              style={{ transform: "translateX(-50%)" }}
            />

            {/* Floating Quote Card */}
            <div
              className={`absolute top-4 right-0 w-56 bg-white p-5 rounded-xl shadow-xl border border-gray-100 z-20 transition-all duration-700 ease-out ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
              }`}
            >
              <span className="text-[#E30613] text-4xl font-black leading-none block mb-1">"</span>
              <p className="text-sm text-gray-800 font-medium leading-relaxed">
                Un échange stratégique peut être le point de départ d'une transformation durable.
              </p>
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-sm text-gray-900 italic" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                  Jean Noël Gehy
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">Fondateur & Expert en Stratégie et Transformation</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
