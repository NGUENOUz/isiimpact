"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, BookOpen, Clock } from "lucide-react";
import { type Ebook } from "@/app/lib/ebooks";
import { ComingSoonModal } from "./ComingSoonModal";

export function ProductCard({ ebook }: { ebook: Ebook }) {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const detailUrl = `/shop/${ebook.slug}`;
  const isAvailable = ebook.available;
  const isDark = ebook.theme === "dark";
  const bg = isDark
    ? "linear-gradient(160deg, #111827 0%, #1f2937 100%)"
    : "linear-gradient(160deg, #E30613 0%, #9b0410 100%)";

  const cardClassName =
    "group relative flex flex-col justify-between rounded-2xl overflow-hidden p-0 text-left shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer aspect-[3/4]";

  const content = (
    <>
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-28 h-28 rounded-bl-full opacity-10 bg-white pointer-events-none" />
      <div className="absolute -bottom-6 -left-6 w-36 h-36 rounded-full opacity-5 bg-white pointer-events-none" />

      {/* Top: Author tag + badge */}
      <div className="relative z-10 px-5 pt-5 space-y-2">
        <p
          className="text-[10px] font-bold uppercase tracking-widest"
          style={{ color: isDark ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.65)" }}
        >
          {ebook.author}
        </p>
        {isAvailable && ebook.badge && (
          <span
            className="inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full"
            style={{
              background: isDark ? "#E30613" : "rgba(255,255,255,0.2)",
              color: "#fff",
            }}
          >
            {ebook.badge}
          </span>
        )}
        {!isAvailable && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-gray-900">
            <Clock className="w-3 h-3" />
            Bientôt disponible
          </span>
        )}
      </div>

      {/* Bottom: Title, meta, price + CTA */}
      <div className="relative z-10 px-5 pb-5 mt-auto space-y-1">
        <h2 className="text-2xl font-black leading-tight text-white">
          {ebook.title}
        </h2>
        <p
          className="text-sm font-medium"
          style={{ color: isDark ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.8)" }}
        >
          {ebook.subtitle}
        </p>

        {/* Meta info */}
        <div className="flex items-center gap-3 pt-1">
          <div className="flex items-center gap-1 text-white/50 text-[10px]">
            <FileText className="w-3 h-3" />
            <span>{ebook.pages} pages</span>
          </div>
          <div className="flex items-center gap-1 text-white/50 text-[10px]">
            <BookOpen className="w-3 h-3" />
            <span>{ebook.category}</span>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-10 h-0.5 my-3 rounded"
          style={{ backgroundColor: isDark ? "#E30613" : "rgba(255,255,255,0.4)" }}
        />

        {/* Price + CTA button */}
        <div className="flex items-center justify-between">
          {isAvailable ? (
            <div>
              <span
                className="text-xl font-black"
                style={{ color: isDark ? "#E30613" : "#fff" }}
              >
                {ebook.price} €
              </span>
              <span
                className="ml-2 text-[11px]"
                style={{ color: isDark ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.6)" }}
              >
                ({ebook.priceHTG.toLocaleString()} HTG)
              </span>
            </div>
          ) : (
            <span className="text-sm font-bold text-white/85">
              Tarif à venir
            </span>
          )}

          <div
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
            style={{ background: isDark ? "#E30613" : "rgba(255,255,255,0.25)" }}
          >
            {isAvailable ? (
              <ArrowRight className="w-4 h-4 text-white" />
            ) : (
              <Clock className="w-4 h-4 text-white" />
            )}
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {isAvailable ? (
        <Link
          href={detailUrl}
          className={cardClassName}
          style={{ background: bg }}
        >
          {content}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => setShowComingSoon(true)}
          className={`${cardClassName} w-full text-left`}
          style={{ background: bg }}
          aria-label={`${ebook.title} — bientôt disponible`}
        >
          {content}
        </button>
      )}

      <ComingSoonModal
        open={showComingSoon}
        onClose={() => setShowComingSoon(false)}
        title={`${ebook.title} – ${ebook.subtitle}`}
      />
    </>
  );
}
