"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Video,
  CheckCircle2,
  Users,
  Sparkles,
  ArrowRight,
  Loader2,
  Lock,
  Radio,
  Timer,
  AlertCircle,
} from "lucide-react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

import { supabase } from "@/app/lib/supabase";

const SPEAKER_IMAGE =
  "https://res.cloudinary.com/dcsl6xhli/image/upload/v1786495197/ChatGPT_Image_Jul_31__2026__06_37_27_PM-removebg-preview_syhuvk.png";


export default function WebinairePage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "Entrepreneur / Indépendant",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Compte à rebours
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [webinar, setWebinar] = useState<any>(null);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    async function loadWebinar() {
      const { data, error } = await supabase
        .from("webinars")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();
      
      if (data) {
        setWebinar(data);
      }
      setPageLoading(false);
    }
    loadWebinar();
  }, []);

  useEffect(() => {
    if (!webinar) return;

    const targetDate = new Date(`${webinar.date}T${webinar.time}`);

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [webinar]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/webinar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          tagId: webinar?.systemeio_tag_id || null,
          webinarId: webinar?.id || null
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
      } else {
        setErrorMsg(data.error || "Une erreur est survenue lors de l'inscription.");
      }
    } catch {
      setErrorMsg("Erreur de connexion. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Top Urgency Banner */}
        <div className="bg-[#E30613] text-white py-2.5 px-4 text-center text-xs sm:text-sm font-bold flex items-center justify-center gap-2">
          <Radio className="w-4 h-4 animate-pulse shrink-0" />
          <span>WEBINAIRE EN DIRECT EXCLUSIF — PLACES LIMITÉES</span>
        </div>

        {/* Hero & Registration Section */}
        <section className="py-12 lg:py-16 bg-gray-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {success ? (
              /* ══ SUCCESS STATE ══ */
              <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-12 text-center shadow-xl border border-gray-100 animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <h1 className="text-3xl font-black text-gray-900 mb-3">
                  Inscription confirmée, {form.firstName} !
                </h1>

                <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto mb-6">
                  Votre place est réservée pour la Masterclass en direct. Le lien d'accès Zoom/Google Meet vous a été envoyé par e-mail.
                </p>

                {/* Event Summary Card */}
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 text-left max-w-md mx-auto mb-8 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <Calendar className="w-4 h-4 text-[#E30613]" />
                    <span>{new Date(webinar?.date).toLocaleDateString("fr-FR", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <Clock className="w-4 h-4 text-[#E30613]" />
                    <span>{webinar?.time} (Heure de Paris / Rome)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Video className="w-4 h-4 text-gray-400" />
                    <span>Visioconférence en direct avec Jean Noël Gehy</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href="https://wa.me/?text=Je%20viens%20de%20m%27inscrire%20au%20webinaire%20ISI%20Impact%20!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-md transition-all w-full sm:w-auto"
                  >
                    Rejoindre le rappel WhatsApp
                  </a>

                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 font-bold text-xs px-6 py-3.5 rounded-xl hover:bg-gray-50 transition-all w-full sm:w-auto"
                  >
                    Retour au site <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              /* ══ REGISTRATION FORM STATE ══ */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left Column: Webinar Info */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Event Meta Badges */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 bg-red-50 text-[#E30613] border border-red-100 text-xs font-bold px-3 py-1 rounded-full">
                      <Radio className="w-3.5 h-3.5" /> Webinaire Live
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5" /> 60 minutes + Q&amp;R
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                      <Sparkles className="w-3.5 h-3.5 text-green-600" /> 100% Gratuit
                    </span>
                  </div>

                  {/* Main Title */}
                  <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black text-gray-900 leading-tight tracking-tight">
                    {webinar ? webinar.title : "Aucun webinaire programmé pour le moment."}
                  </h1>

                  <div className="w-16 h-1 bg-[#E30613] rounded-full" />

                  <p className="text-gray-600 text-base leading-relaxed">
                    {webinar ? webinar.description : "Veuillez revenir plus tard pour de nouveaux événements."}
                  </p>

                  {/* ⏱️ COUNTDOWN TIMER BOX */}
                  <div className="bg-gray-900 text-white rounded-2xl p-5 border border-gray-800 shadow-xl space-y-3">
                    <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                      <div className="flex items-center gap-2">
                        <Timer className="w-4 h-4 text-[#E30613]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                          Temps restant avant la fermeture des inscriptions :
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded">
                        Fermeture Imminente
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-3 text-center pt-1">
                      <div className="bg-gray-800 rounded-xl p-2.5">
                        <span className="text-2xl sm:text-3xl font-black text-white block">
                          {String(timeLeft.days).padStart(2, "0")}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Jours</span>
                      </div>
                      <div className="bg-gray-800 rounded-xl p-2.5">
                        <span className="text-2xl sm:text-3xl font-black text-white block">
                          {String(timeLeft.hours).padStart(2, "0")}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Heures</span>
                      </div>
                      <div className="bg-gray-800 rounded-xl p-2.5">
                        <span className="text-2xl sm:text-3xl font-black text-white block">
                          {String(timeLeft.minutes).padStart(2, "0")}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Minutes</span>
                      </div>
                      <div className="bg-gray-800 rounded-xl p-2.5">
                        <span className="text-2xl sm:text-3xl font-black text-[#E30613] block">
                          {String(timeLeft.seconds).padStart(2, "0")}
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Secondes</span>
                      </div>
                    </div>
                  </div>

                  {/* What you will learn */}
                  {webinar?.benefits && (
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
                      <h3 className="font-black text-gray-900 text-base flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-[#E30613]" />
                        Ce que vous allez découvrir durant cette session :
                      </h3>

                      <div className="space-y-3">
                        {webinar.benefits.split("\n").filter((b: string) => b.trim() !== "").map((item: string, index: number) => (
                          <div key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#E30613] shrink-0 mt-0.5" />
                            <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                              {item}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Speaker Box */}
                  <div className="flex items-center gap-4 bg-gray-900 text-white rounded-2xl p-4 sm:p-5 shadow-lg">
                    <img
                      src={SPEAKER_IMAGE}
                      alt="Jean Noël Gehy"
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#E30613] shrink-0"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#E30613] uppercase tracking-wider">Votre Hôte &amp; Formateur</p>
                      <h4 className="text-base font-black">Jean Noël Gehy</h4>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Fondateur d'ISI Impact · 12+ ans d'expérience en accompagnement socio-éducatif &amp; stratégie.
                      </p>
                    </div>
                  </div>

                </div>

                {/* Right Column: Form Container */}
                <div className="lg:col-span-5">
                  <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-2xl relative">
                    
                    <div className="text-center mb-6">
                      <span className="text-[10px] font-black text-[#E30613] uppercase tracking-widest block mb-1">
                        Réservation Rapide
                      </span>
                      <h2 className="text-2xl font-black text-gray-900">
                        {webinar ? "Réservez votre place" : "Inscriptions fermées"}
                      </h2>
                      <p className="text-xs text-gray-500 mt-1">
                        Accès gratuit sur inscription préalable.
                      </p>
                    </div>

                    {errorMsg && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs text-center font-bold flex items-center justify-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Prénom */}
                      <div>
                        <label className="text-xs font-bold text-gray-700 block mb-1">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.firstName}
                          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                          placeholder="Jean"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#E30613] transition-colors"
                        />
                      </div>

                      {/* Nom */}
                      <div>
                        <label className="text-xs font-bold text-gray-700 block mb-1">
                          Nom *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.lastName}
                          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                          placeholder="Dupont"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#E30613] transition-colors"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="text-xs font-bold text-gray-700 block mb-1">
                          Adresse E-mail *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="jean@exemple.com"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#E30613] transition-colors"
                        />
                      </div>

                      {/* WhatsApp */}
                      <div>
                        <label className="text-xs font-bold text-gray-700 block mb-1">
                          Numéro WhatsApp (avec indicatif) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+509 12 34 56 78 ou +1 234 567 8900"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#E30613] transition-colors"
                        />
                      </div>

                      {/* Role / Profil */}
                      <div>
                        <label className="text-xs font-bold text-gray-700 block mb-1">
                          Votre profil actuel
                        </label>
                        <select
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#E30613] transition-colors bg-white"
                        >
                          <option value="Entrepreneur / Indépendant">Entrepreneur / Indépendant</option>
                          <option value="Manager / Dirigeant">Manager / Dirigeant</option>
                          <option value="Employé / Salarié">Employé / Salarié</option>
                          <option value="Étudiant / Jeune diplômé">Étudiant / Jeune diplômé</option>
                          <option value="En reconversion professionnelle">En reconversion professionnelle</option>
                        </select>
                      </div>

                      {/* Submit CTA */}
                      <button
                        type="submit"
                        disabled={loading || !webinar}
                        className="w-full flex items-center justify-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white py-4 rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-md hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
                      >
                        {loading ? (
                          <><Loader2 className="w-5 h-5 animate-spin" /> Inscription en cours...</>
                        ) : (
                          <><Video className="w-5 h-5" /> S'inscrire Gratuitement</>
                        )}
                      </button>

                      {/* Privacy info */}
                      <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-gray-400">
                        <Lock className="w-3.5 h-3.5 text-gray-400" />
                        <span>Inscription 100% sécurisée &amp; gratuite.</span>
                      </div>
                    </form>

                  </div>
                </div>

              </div>
            )}

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
