"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Download,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Loader2,
  Lock,
  BookOpen,
  FileText,
} from "lucide-react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

import { supabase } from "@/app/lib/supabase";

const LOGO_URL =
  "https://res.cloudinary.com/dcsl6xhli/image/upload/v1785512523/isislogo_xuaj2i.png";

export default function LeadMagnetPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    situation: "",
  });
  const [leadMagnet, setLeadMagnet] = useState<any>(null);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    async function loadLeadMagnet() {
      const { data, error } = await supabase
        .from("lead_magnets")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();
      
      if (data) {
        setLeadMagnet(data);
      }
      setPageLoading(false);
    }
    loadLeadMagnet();
  }, []);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          tagId: leadMagnet?.systemeio_tag_id || null,
          leadMagnetId: leadMagnet?.id || null
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
      } else {
        setErrorMsg(data.error || "Une erreur est survenue. Veuillez réessayer.");
      }
    } catch {
      setErrorMsg("Erreur de connexion. Veuillez vérifier votre réseau.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
      {/* Minimal Header */}
      <header className="w-full bg-slate-950 border-b border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="inline-block bg-white p-2 rounded-xl">
            <img src={LOGO_URL} alt="ISI Impact" className="h-8 w-auto" />
          </Link>

          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E30613] bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Guide Offert Gratuitement
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {success ? (
            /* ══ SUCCESS STATE ══ */
            <div className="max-w-2xl mx-auto bg-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center shadow-2xl animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
                Félicitations {form.firstName} ! 🎉
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-8">
                Votre guide offert est prêt ! Vous pouvez le télécharger immédiatement en cliquant sur le bouton ci-dessous. Une copie vous a également été envoyée par e-mail et sur WhatsApp.
              </p>

              {/* Download CTA */}
              <a
                href={leadMagnet?.file_url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-[#E30613] hover:bg-[#c0040f] text-white font-black text-base px-8 py-4 rounded-xl shadow-xl transition-all hover:scale-105"
              >
                <Download className="w-5 h-5" />
                Télécharger le Guide Gratuit (PDF)
              </a>

              <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                <p>Besoin d'un accompagnement personnalisé ?</p>
                <Link
                  href="/rendez-vous"
                  className="text-[#E30613] hover:underline font-bold flex items-center gap-1"
                >
                  Réserver une séance découverte <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            /* ══ LANDING FORM STATE ══ */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Presentation & Value */}
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-block bg-red-600/20 text-[#E30613] border border-red-500/30 text-xs font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                  ⚡ Guide Pratique Incontournable
                </span>

                <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black text-white leading-tight">
                  {leadMagnet ? leadMagnet.title : "Aucun e-book disponible"}
                </h1>

                <div className="w-16 h-1 bg-[#E30613] rounded-full" />

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {leadMagnet ? leadMagnet.description : "Veuillez revenir plus tard pour de nouvelles ressources."}
                </p>

                {/* Key takeaways list */}
                {leadMagnet?.benefits && (
                  <div className="space-y-3.5 pt-2">
                    {leadMagnet.benefits.split("\n").filter((b: string) => b.trim() !== "").map((text: string, i: number) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-red-500/10 text-[#E30613] flex items-center justify-center shrink-0 mt-0.5 border border-red-500/20">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 font-medium leading-normal">
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Mockup Preview Badge */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4">
                  <div className="w-12 h-16 bg-gradient-to-br from-red-600 to-red-900 rounded-lg flex flex-col justify-center items-center text-center p-1.5 text-white shrink-0 shadow-md">
                    <FileText className="w-5 h-5 mb-1 opacity-80" />
                    <span className="text-[8px] font-black uppercase">PDF</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Format PDF – Téléchargement Immédiat</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Accès 100% gratuit et instantané</p>
                  </div>
                </div>
              </div>

              {/* Right Column: High-Converting Form */}
              <div className="lg:col-span-6">
                <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                  {/* Decorative Glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#E30613]/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="text-center mb-6">
                    <h2 className="text-xl sm:text-2xl font-black text-white">
                      {leadMagnet ? "Recevez votre guide offert" : "Indisponible"}
                    </h2>
                    <p className="text-slate-400 text-xs mt-1">
                      Remplissez ce court formulaire pour recevoir l'accès immédiat.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs text-center">
                      {errorMsg}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Prénom */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-1.5">
                        Votre Prénom *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        placeholder="Ex: Jean"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E30613] transition-colors"
                      />
                    </div>

                    {/* Nom */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-1.5">
                        Votre Nom *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        placeholder="Ex: Gehy"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E30613] transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-1.5">
                        Adresse E-mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jean@exemple.com"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E30613] transition-colors"
                      />
                    </div>

                    {/* Numéro WhatsApp */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-1.5">
                        Numéro WhatsApp (avec indicatif pays) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+509 12 34 56 78 ou +1 234 567 8900"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E30613] transition-colors"
                      />
                    </div>

                    {/* Situation actuelle */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 block mb-1.5">
                        Situation actuelle *
                      </label>
                      <select
                        required
                        value={form.situation}
                        onChange={(e) => setForm({ ...form, situation: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E30613] transition-colors appearance-none"
                      >
                        <option value="" disabled>Sélectionnez votre situation</option>
                        <option value="Étudiant">Étudiant</option>
                        <option value="Salarié">Salarié</option>
                        <option value="Employeur">Employeur</option>
                        <option value="Autre">Autre</option>
                      </select>
                    </div>

                    {/* Submit CTA Button */}
                    <button
                      type="submit"
                      disabled={loading || !leadMagnet}
                      className="w-full flex items-center justify-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white py-4 rounded-xl font-black text-sm uppercase tracking-wide transition-all shadow-lg hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
                    >
                      {loading ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Préparation de votre guide...</>
                      ) : (
                        <><Download className="w-5 h-5" /> Obtenir Mon Guide Gratuit</>
                      )}
                    </button>

                    {/* Micro-copy Privacy */}
                    <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-slate-400">
                      <Lock className="w-3.5 h-3.5 text-slate-500" />
                      <span>Vos données sont 100% confidentielles. Aucun spam.</span>
                    </div>
                  </form>
                </div>
              </div>

            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
