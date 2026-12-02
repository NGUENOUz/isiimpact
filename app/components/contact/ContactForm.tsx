"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Calendar,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const contactDetails = [
  {
    icon: <MapPin className="w-6 h-6 text-[#E30613]" />,
    title: "Notre Siège",
    subtitle: "Milan, Italy",
    detail: "",
  },
  {
    icon: <Phone className="w-6 h-6 text-[#E30613]" />,
    title: "Téléphone & WhatsApp",
    subtitle: "+393755587919",
    detail: "Disponible du lun. au ven.",
  },
  {
    icon: <Mail className="w-6 h-6 text-[#E30613]" />,
    title: "Adresse E-mail",
    subtitle: "gehyisiimapct@gmail.com",
    detail: "Réponse garantie sous 24h",
  },
  {
    icon: <Clock className="w-6 h-6 text-[#E30613]" />,
    title: "Horaires de Bureau",
    subtitle: "Lun – Ven : 08h00 – 18h00",
    detail: "Fermé le week-end & jours fériés",
  },
];

const faqItems = [
  {
    q: "Sous quel délai répondrez-vous à mon message ?",
    a: "Notre équipe s'engage à traiter toutes les demandes sous un délai maximum de 24 heures ouvrées.",
  },
  {
    q: "Comment demander une proposition de formation sur mesure pour mon entreprise ?",
    a: "Vous pouvez nous envoyer un message via le formulaire ci-contre en choisissant l'objet 'Formation sur mesure' ou prendre directement rendez-vous avec un conseiller via notre outil de réservation.",
  },
  {
    q: "Proposez-vous des rendez-vous en distanciel (Visioconférence) ?",
    a: "Oui, la majorité de nos échanges initiaux et séances de coaching exécutif se déroulent en visioconférence (Google Meet / Zoom) ou en présentiel dans nos locaux à Abidjan.",
  },
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "Conseil stratégique",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailConfirmation, setEmailConfirmation] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "Une erreur est survenue. Veuillez réessayer."
        );
      }

      setSubmitted(true);
      setEmailConfirmation(Boolean(data.emailConfirmation));
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Erreur de connexion. Veuillez réessayer."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12 bg-gray-50/50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-2">
            Contactez-nous
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight">
            Échangeons sur <span className="text-[#E30613]">vos projets</span>
          </h1>
          <div className="w-12 h-1 bg-[#E30613] mx-auto mt-4 mb-4" />
          <p className="text-gray-600 text-sm leading-relaxed">
            Une question, un projet de formation ou un besoin en conseil stratégique ?
            Notre équipe est à votre entière disposition.
          </p>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {contactDetails.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">{item.title}</h3>
                <p className="text-sm font-semibold text-[#E30613] mt-0.5">{item.subtitle}</p>
                <p className="text-xs text-gray-500 mt-1">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid: Form + Sidebar (Booking callout & WhatsApp & Map) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Contact Form (8 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-lg">
            <h2 className="text-2xl font-black text-gray-900 mb-2">
              Envoyez-nous un message
            </h2>
            <p className="text-xs text-gray-500 mb-8">
              Remplissez le formulaire ci-dessous et notre équipe vous recontactera sous 24h.
            </p>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
                <div className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Message envoyé avec succès !
                </h3>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Merci <strong>{formData.fullName}</strong>. Nous avons bien reçu
                  votre message concernant &laquo;&nbsp;{formData.subject}
                  &nbsp;&raquo;. Un expert ISI Impact prendra contact avec vous
                  rapidement.
                </p>
                {emailConfirmation && (
                  <p className="text-xs font-medium text-green-700">
                    Un e-mail de confirmation vient de vous être envoyé.
                  </p>
                )}
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setEmailConfirmation(false);
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      subject: "Conseil stratégique",
                      message: "",
                    });
                  }}
                  className="mt-4 inline-flex items-center gap-2 bg-[#E30613] text-white font-bold text-xs px-6 py-3 rounded-xl hover:bg-[#c0040f] transition-all"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">
                      Nom complet <span className="text-[#E30613]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Jean Dupont"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#E30613] transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">
                      Adresse E-mail <span className="text-[#E30613]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jean.dupont@entreprise.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#E30613] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">
                      Téléphone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+225 07 00 00 00 00"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#E30613] transition-colors"
                    />
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700">
                      Objet de votre demande <span className="text-[#E30613]">*</span>
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-gray-900 focus:outline-none focus:border-[#E30613] transition-colors"
                    >
                      <option value="Conseil stratégique">Conseil stratégique &amp; accompagnement</option>
                      <option value="Formation sur mesure">Formation professionnelle &amp; sur-mesure</option>
                      <option value="Coaching exécutif">Coaching exécutif pour dirigeants</option>
                      <option value="Commande E-book & Support">Commande E-book / Question boutique</option>
                      <option value="Partenariat & Presse">Partenariat &amp; Presse</option>
                      <option value="Autre demande">Autre demande</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">
                    Votre message <span className="text-[#E30613]">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Décrivez votre besoin, le contexte de votre organisation et vos objectifs..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#E30613] transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#E30613] hover:bg-[#c0040f] text-white font-bold text-sm py-4 rounded-xl shadow-lg hover:shadow-red-200 transition-all flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    "Envoi en cours..."
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Envoyer le message
                    </>
                  )}
                </button>
                <p className="text-[11px] text-gray-400 text-center">
                  🔒 Vos données personnelles sont strictement confidentielles et ne seront jamais partagées.
                </p>
              </form>
            )}
          </div>

          {/* RIGHT: Sidebar (Direct appointment & WhatsApp & FAQ) (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Direct Booking Callout Card */}
            <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white rounded-3xl p-8 relative overflow-hidden shadow-xl">
              <div
                className="absolute -top-10 -right-10 rounded-full bg-[#E30613] opacity-20 pointer-events-none"
                style={{ width: 200, height: 200 }}
              />

              <span className="inline-block bg-[#E30613] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Prise de rendez-vous directe
              </span>

              <h3 className="text-2xl font-black mb-3 leading-tight">
                Préférez-vous échanger directement avec un expert ?
              </h3>

              <p className="text-gray-300 text-xs leading-relaxed mb-6">
                Réservez directement un créneau horaire dans notre agenda en ligne pour un entretien diagnostic gratuit de 30 minutes.
              </p>

              <Link
                href="/rendez-vous"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-6 py-3.5 rounded-xl font-bold text-xs transition-all shadow-md"
              >
                <Calendar className="w-4 h-4" />
                Prendre rendez-vous en ligne
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Direct WhatsApp Box */}
            <div className="bg-green-50/80 border border-green-200 rounded-3xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-[#25d366] text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                <MessageSquare className="w-6 h-6 fill-current" />
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-gray-900 text-sm">
                  Contact direct par WhatsApp
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Besoin d&apos;une réponse immédiate ? Écrivez-nous directement sur WhatsApp pour échanger rapidement avec un conseiller.
                </p>
                <a
                  href="https://wa.me/393755587919?text=Bonjour%20ISI%20Impact,%20je%20souhaite%20des%20informations."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 hover:text-green-800 hover:underline pt-1"
                >
                  Discuter sur WhatsApp →
                </a>
              </div>
            </div>

            {/* Quick FAQ Accordion */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-black text-gray-900 text-base flex items-center gap-2 border-b border-gray-100 pb-3">
                <HelpCircle className="w-5 h-5 text-[#E30613]" />
                Foire aux questions (FAQ)
              </h3>

              <div className="space-y-3">
                {faqItems.map((item, i) => (
                  <div
                    key={i}
                    className="border border-gray-100 rounded-xl overflow-hidden text-xs"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full p-3.5 text-left font-bold text-gray-900 bg-gray-50/60 hover:bg-gray-100 flex items-center justify-between gap-2 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${
                          openFaq === i ? "rotate-180 text-[#E30613]" : ""
                        }`}
                      />
                    </button>
                    {openFaq === i && (
                      <div className="p-3.5 text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
