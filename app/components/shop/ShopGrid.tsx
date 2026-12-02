"use client";

import { useState } from "react";
import { ebooks } from "@/app/lib/ebooks";
import { ProductCard } from "./ProductCard";
import { Clock, Search } from "lucide-react";

export default function ShopGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["Tous", "Leadership", "Stratégie", "Innovation", "Digital"];

  const filteredEbooks = ebooks.filter((ebook) => {
    const matchesCategory =
      selectedCategory === "Tous" || ebook.category === selectedCategory;
    const matchesSearch =
      ebook.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ebook.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ebook.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-10 bg-gray-50/50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Simple Section Header */}
        <div className="mb-8">
          <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-1">
            Boutique &amp; E-books
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900">
            Nos e-books &amp; <span className="text-[#E30613]">ressources exclusives</span>
          </h1>
          <div className="w-12 h-1 bg-[#E30613] mt-3" />
        </div>

        {/* Coming soon notice */}
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900">
          <Clock className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold">Ressources bientôt disponibles</p>
            <p className="text-xs mt-0.5 leading-relaxed">
              Nos e-books sont en cours de finalisation. Ils ne sont pas encore
              disponibles à la vente, mais ils arrivent très bientôt.
            </p>
          </div>
        </div>

        {/* Top Controls: Filter Tabs & Search (Sticky Effect) */}
        <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-md mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all">
          {/* Categories Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedCategory === cat
                    ? "bg-[#E30613] text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher un e-book..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#E30613] transition-colors"
            />
          </div>
        </div>

        {/* Ebooks Grid */}
        {filteredEbooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredEbooks.map((ebook) => (
              <ProductCard key={ebook.id} ebook={ebook} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <p className="text-gray-500 text-sm">
              Aucun e-book ne correspond à votre recherche &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("Tous");
                setSearchQuery("");
              }}
              className="mt-4 text-[#E30613] font-bold text-xs hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
