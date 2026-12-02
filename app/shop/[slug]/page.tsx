import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import Newsletter from "@/app/components/home/Newsletter";
import { ebooks, getEbookBySlug, buildWhatsAppUrl } from "@/app/lib/ebooks";
import { ProductCard } from "@/app/components/shop/ProductCard";
import { NotifyMeButton } from "@/app/components/shop/NotifyMeButton";
import {
  ArrowLeft,
  ExternalLink,
  BookOpen,
  FileText,
  Globe,
  Calendar,
  User,
  CheckCircle2,
  ShieldCheck,
  Zap,
  HelpCircle,
  Clock,
} from "lucide-react";

interface EbookDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: EbookDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const ebook = getEbookBySlug(slug);
  if (!ebook) {
    return { title: "E-book non trouvé – ISI Impact" };
  }
  return {
    title: `${ebook.title} – E-book par ${ebook.author} | ISI Impact`,
    description: ebook.description,
  };
}

export default async function EbookDetailPage({ params }: EbookDetailPageProps) {
  const { slug } = await params;
  const ebook = getEbookBySlug(slug);

  if (!ebook) {
    notFound();
  }

  const isDark = ebook.theme === "dark";
  const coverBg = isDark
    ? "linear-gradient(145deg, #111827 0%, #1f2937 100%)"
    : "linear-gradient(145deg, #E30613 0%, #9b0410 100%)";

  const otherEbooks = ebooks.filter((e) => e.id !== ebook.id);

  return (
    <>
      <Header />
      <main className="bg-gray-50/50 min-h-screen py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-8">
            <Link href="/" className="hover:text-[#E30613] transition-colors">
              Accueil
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-[#E30613] transition-colors">
              Boutique
            </Link>
            <span>/</span>
            <span className="text-[#E30613] font-bold truncate max-w-xs sm:max-w-md">
              {ebook.title}
            </span>
          </nav>

          {/* Back button */}
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-[#E30613] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à la boutique
          </Link>

          {!ebook.available && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900">
              <Clock className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold">Bientôt disponible</p>
                <p className="text-xs mt-0.5 leading-relaxed">
                  Cet e-book n&apos;est pas encore disponible à la vente. Il sera
                  bientôt en ligne.
                </p>
              </div>
            </div>
          )}

          {/* Main Product Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* LEFT COLUMN: Large Book Cover & Meta Box */}
            <div className="lg:col-span-5 space-y-6">
              {/* CSS Designed Book Cover */}
              <div
                className="relative w-full rounded-2xl overflow-hidden shadow-2xl p-8 flex flex-col justify-between"
                style={{ background: coverBg, aspectRatio: "3/4" }}
              >
                {/* Decorative blob */}
                <div
                  className="absolute rounded-full"
                  style={{
                    width: 200,
                    height: 200,
                    top: -50,
                    right: -50,
                    background: isDark ? "#E30613" : "rgba(255,255,255,0.2)",
                    opacity: 0.2,
                  }}
                />

                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-widest mb-6"
                    style={{
                      color: isDark ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.7)",
                    }}
                  >
                    {ebook.author}
                  </p>
                  {ebook.available ? (
                    ebook.badge && (
                      <span
                        className="inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded mb-4"
                        style={{
                          background: isDark ? "#E30613" : "rgba(255,255,255,0.25)",
                          color: "#fff",
                        }}
                      >
                        {ebook.badge}
                      </span>
                    )
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest px-3 py-1 rounded mb-4 bg-amber-400 text-gray-900">
                      <Clock className="w-3.5 h-3.5" />
                      Bientôt disponible
                    </span>
                  )}
                </div>

                <div>
                  <h1 className="text-3xl sm:text-4xl font-black leading-tight text-white mb-2">
                    {ebook.title}
                  </h1>
                  <p
                    className="text-lg font-medium mb-6"
                    style={{
                      color: isDark ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.85)",
                    }}
                  >
                    {ebook.subtitle}
                  </p>
                  <div
                    className="h-1 w-12 mb-4 rounded-full"
                    style={{
                      background: isDark ? "#E30613" : "rgba(255,255,255,0.5)",
                    }}
                  />
                  <div className="flex items-center gap-4 text-white/70 text-xs">
                    <div className="flex items-center gap-1.5">
                      <FileText className="w-4 h-4" />
                      <span>{ebook.pages} pages</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      <span>{ebook.category}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Book Metadata Box */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4 text-xs text-gray-600">
                <h3 className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-3">
                  Informations sur l&apos;e-book
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#E30613] shrink-0" />
                    <div>
                      <p className="text-gray-400">Auteur</p>
                      <p className="font-bold text-gray-800">{ebook.author}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#E30613] shrink-0" />
                    <div>
                      <p className="text-gray-400">Format</p>
                      <p className="font-bold text-gray-800">PDF numérique</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#E30613] shrink-0" />
                    <div>
                      <p className="text-gray-400">Langue</p>
                      <p className="font-bold text-gray-800">{ebook.language}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#E30613] shrink-0" />
                    <div>
                      <p className="text-gray-400">Édition</p>
                      <p className="font-bold text-gray-800">{ebook.publicationDate}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Title, Pricing & BOTH CTAs */}
            <div className="lg:col-span-7 space-y-8">
              {/* Heading */}
              <div>
                <span className="inline-block bg-red-50 text-[#E30613] text-xs font-bold px-3 py-1 rounded-full mb-3 border border-red-100">
                  {ebook.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
                  {ebook.title}
                </h1>
                <p className="text-lg font-semibold text-[#E30613] mt-1">
                  {ebook.subtitle}
                </p>
              </div>

              {/* Price Box & Dual CTAs Section */}
              {ebook.available ? (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-lg space-y-6">
                {/* Pricing display */}
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-gray-100">
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                      Prix de téléchargement
                    </p>
                    <div className="flex items-baseline gap-3 mt-1">
                      <span className="text-4xl font-black text-gray-900">
                        {ebook.price} €
                      </span>
                      <span className="text-base font-bold text-gray-500">
                        / {ebook.priceHTG.toLocaleString()} HTG
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
                      <Zap className="w-3.5 h-3.5" /> Accès immédiat après achat
                    </span>
                  </div>
                </div>

                {/* DUAL CTA BUTTONS */}
                <div className="space-y-4">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Choisissez votre mode de paiement :
                  </p>

                  {/* CTA 1: Payer maintenant par carte (Chariow) */}
                  <div className="space-y-1.5">
                    <a
                      href={ebook.chariowLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-bold text-base bg-[#E30613] hover:bg-[#c0040f] text-white shadow-lg hover:shadow-red-200 transition-all text-center"
                    >
                      <ExternalLink className="w-5 h-5 shrink-0" />
                      Payer maintenant par carte bancaire ({ebook.price} €)
                    </a>
                    <p className="text-[11px] text-gray-400 text-center">
                      Paiement sécurisé en ligne via <strong>Chariow</strong> (Carte bancaire / Visa / MasterCard).
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-gray-200" />
                    <span className="flex-shrink mx-4 text-xs font-bold text-gray-400">OU</span>
                    <div className="flex-grow border-t border-gray-200" />
                  </div>

                  {/* CTA 2: WhatsApp (Recommandé pour Haïti) */}
                  <div className="bg-green-50/70 border border-green-200 rounded-2xl p-4 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      <div>
                        <p className="text-xs font-bold text-green-900">
                          Passer la commande sur WhatsApp ({ebook.priceHTG.toLocaleString()} HTG)
                        </p>
                        <p className="text-[11px] text-green-700 mt-0.5">
                          💡 <strong>Préférable pour les personnes se trouvant en Haïti</strong> (Paiement par MonCash, Unitransfer ou transfert local).
                        </p>
                      </div>
                    </div>

                    <a
                      href={buildWhatsAppUrl(ebook)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-sm bg-[#25d366] hover:bg-[#20bd5a] text-white shadow-md transition-all text-center"
                    >
                      Commander directement sur WhatsApp
                    </a>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-100 text-center text-[11px] text-gray-500 font-medium">
                  <div className="flex flex-col items-center gap-1">
                    <Zap className="w-4 h-4 text-[#E30613]" />
                    <span>Réception instantanée</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#E30613]" />
                    <span>Format PDF lisible partout</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <HelpCircle className="w-4 h-4 text-[#E30613]" />
                    <span>Assistance client 7j/7</span>
                  </div>
                </div>
              </div>
              ) : (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-lg text-center space-y-5">
                  <div className="w-16 h-16 mx-auto rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Clock className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-gray-900">
                      Bientôt disponible
                    </h2>
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed max-w-md mx-auto">
                      Cet e-book est en cours de finalisation. Il ne sera pas
                      encore possible de le commander aujourd&apos;hui.
                      Inscrivez-vous à la newsletter pour être informé(e) de sa
                      sortie.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <NotifyMeButton className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#E30613] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#c0040f]" />
                    <Link
                      href="/shop"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      Retour à la boutique
                    </Link>
                  </div>
                </div>
              )}

              {/* Full Description Paragraphs */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-4">
                <h3 className="text-xl font-black text-gray-900 border-b border-gray-100 pb-3">
                  Présentation du livre
                </h3>
                {ebook.fullDescription.map((paragraph, index) => (
                  <p key={index} className="text-gray-600 text-sm leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Table of Contents & Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Chapters */}
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
                  <h4 className="font-bold text-gray-900 text-base flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#E30613]" />
                    Au sommaire
                  </h4>
                  <ul className="space-y-2.5 text-xs text-gray-700 font-medium">
                    {ebook.chapters.map((chap, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E30613] mt-1.5 shrink-0" />
                        <span>{chap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Features / Benefits */}
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
                  <h4 className="font-bold text-gray-900 text-base flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#E30613]" />
                    {ebook.available
                      ? "Ce que vous allez recevoir"
                      : "Ce que contiendra l'e-book"}
                  </h4>
                  <ul className="space-y-2.5 text-xs text-gray-700 font-medium">
                    {ebook.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Section: Related Ebooks */}
          <div className="mt-20 border-t border-gray-200 pt-16">
            <h3 className="text-2xl font-black text-gray-900 mb-8">
              Autres e-books susceptibles de <span className="text-[#E30613]">vous intéresser</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherEbooks.slice(0, 3).map((item) => (
                <ProductCard key={item.id} ebook={item} />
              ))}
            </div>
          </div>

        </div>
      </main>
      <Newsletter />
      <Footer />
    </>
  );
}
