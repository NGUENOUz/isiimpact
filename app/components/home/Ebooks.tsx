"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, ShoppingBag } from "lucide-react";
import { ComingSoonModal } from "../shop/ComingSoonModal";

const books = [
  {
    id: 1,
    title: "Leadership Impactant",
    subtitle: "pour un futur durable",
    price: "18,00 €",
    color: "from-gray-900 to-gray-800",
    accent: "#E30613",
    tag: "JEAN NOËL GEHY",
  },
  {
    id: 2,
    title: "Stratégie Gagnante",
    subtitle: "Bâtir une stratégie gagnante",
    price: "18,00 €",
    color: "from-[#E30613] to-[#9b0410]",
    accent: "#fff",
    tag: "JEAN NOËL GEHY",
  },
  {
    id: 3,
    title: "L'Innovation au Service",
    subtitle: "de la Croissance",
    price: "18,00 €",
    color: "from-gray-900 to-gray-800",
    accent: "#E30613",
    tag: "JEAN NOËL GEHY",
  },
  {
    id: 4,
    title: "Réussir sa Transformation",
    subtitle: "Digitale",
    price: "18,00 €",
    color: "from-[#E30613] to-[#9b0410]",
    accent: "#fff",
    tag: "JEAN NOËL GEHY",
  },
];

type Book = (typeof books)[number];

export default function Ebooks() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <section className="py-20 bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E30613] mb-3">
              Notre boutique
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Découvrez nos e-books &amp;{" "}
              <br className="hidden sm:block" />
              ressources exclusives
            </h2>
            <p className="text-gray-400 text-sm mt-3 max-w-md">
              Des contenus uniques et inspirants pour vous aider à développer vos compétences et transformer votre impact.
            </p>
          </div>
          <Link
            href="/shop"
            className="shrink-0 inline-flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200"
          >
            <ShoppingBag className="w-4 h-4" />
            Voir la boutique
          </Link>
        </div>

        {/* Books */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {books.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBook(book)}
              aria-label={`${book.title} — bientôt disponible`}
              className={`group relative w-full text-left bg-gradient-to-b ${book.color} rounded-2xl p-6 flex flex-col justify-between aspect-[3/4] overflow-hidden shadow-xl cursor-pointer hover:scale-[1.02] transition-transform duration-300`}
            >
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 bg-white" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full opacity-5 bg-white" />

              {/* Tag + badge */}
              <div className="relative z-10 mb-auto space-y-2">
                <p
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: book.accent === "#fff" ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.5)" }}
                >
                  {book.tag}
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-gray-900">
                  <Clock className="w-3 h-3" />
                  Bientôt disponible
                </span>
              </div>

              {/* Title */}
              <div className="relative z-10 mt-auto space-y-1">
                <h3 className="text-2xl font-black leading-tight text-white">
                  {book.title}
                </h3>
                <p className="text-sm font-medium text-white/70">{book.subtitle}</p>

                {/* Divider */}
                <div className="w-10 h-0.5 my-3" style={{ backgroundColor: book.accent === "#fff" ? "rgba(255,255,255,0.4)" : "#E30613" }} />

                {/* Availability + CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white/85">
                    Tarif à venir
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-white" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ComingSoonModal
        open={selectedBook !== null}
        onClose={() => setSelectedBook(null)}
        title={
          selectedBook
            ? `${selectedBook.title} – ${selectedBook.subtitle}`
            : undefined
        }
      />
    </section>
  );
}
