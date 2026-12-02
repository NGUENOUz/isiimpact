"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Assarou Diallo",
    role: "Directeur Associé, Orange Afrique",
    avatar: "A",
    rating: 5,
    text: "ISI Impact a transformé notre vision stratégique et nous a aidés à bâtir une équipe de direction plus solide et alignée.",
  },
  {
    id: 2,
    name: "Kofi Ativor",
    role: "PDG des Cotonnière, Banq d'Afrique",
    avatar: "K",
    rating: 5,
    text: "Une expertise exceptionnelle et un accompagnement personnalisé qui a eu un réel impact sur nos performances.",
  },
  {
    id: 3,
    name: "Mariem Baw",
    role: "Entrepreneuse, Sénégal",
    avatar: "M",
    rating: 5,
    text: "Les formations d'ISI Impact sont pratiques, inspirantes et directement applicables sur le terrain.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((p) => (p === 0 ? testimonials.length - 1 : p - 1));
  const next = () => setActive((p) => (p === testimonials.length - 1 ? 0 : p + 1));

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
            Ils parlent <span className="text-[#E30613]">de nous</span>
          </h2>
          <div className="mt-4 mx-auto w-14 h-1 bg-[#E30613] rounded-full" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {testimonials.map(({ id, name, role, avatar, rating, text }, i) => (
            <div
              key={id}
              onClick={() => setActive(i)}
              className={`rounded-2xl p-7 border cursor-pointer transition-all duration-300 ${
                active === i
                  ? "border-[#E30613] shadow-lg bg-red-50/30"
                  : "border-gray-100 shadow-sm bg-white hover:shadow-md"
              }`}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: rating }).map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-[#E30613] text-[#E30613]" />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">"{text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E30613] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{name}</p>
                  <p className="text-[11px] text-gray-500">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full border border-gray-200 hover:border-[#E30613] hover:text-[#E30613] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                active === i ? "bg-[#E30613] w-6" : "bg-gray-300"
              }`}
            />
          ))}
          <button
            onClick={next}
            className="w-9 h-9 rounded-full border border-gray-200 hover:border-[#E30613] hover:text-[#E30613] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
