"use client";

import { useState } from "react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isWeekend, isBefore, startOfToday } from "date-fns";
import { fr } from "date-fns/locale";
import { Check, ChevronLeft, ChevronRight, Video, AlertCircle, Calendar, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";

// Mock Services
const SERVICES = [
  {
    id: "consultation-strategique",
    title: "Consultation stratégique",
    duration: "45 minutes",
    format: "En ligne",
    description: "Échange personnalisé pour analyser vos enjeux et définir des pistes d'actions concrètes.",
  },
  {
    id: "coaching-executif",
    title: "Coaching exécutif",
    duration: "60 minutes",
    format: "En ligne",
    description: "Séance de coaching pour développer votre leadership et relever vos défis professionnels.",
  },
  {
    id: "diagnostic-organisationnel",
    title: "Diagnostic organisationnel",
    duration: "60 minutes",
    format: "En ligne",
    description: "Analyse approfondie de votre organisation et recommandations stratégiques.",
  },
  {
    id: "discussion-partenariat",
    title: "Discussion de partenariat",
    duration: "30 minutes",
    format: "En ligne",
    description: "Explorons ensemble des opportunités de collaboration.",
  },
];

// Available Time Slots
const TIME_SLOTS = [
  "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"
];

export default function BookingWizard() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("14:00");

  // Form Fields
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [emailConfirmation, setEmailConfirmation] = useState(false);

  const today = startOfToday();

  // Calendar Days Computation
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const handleNextStep = () => {
    if (step === 1 && selectedService) setStep(2);
    else if (step === 2 && selectedDate && selectedTime) setStep(3);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Rome";
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitorName: `${formData.firstName} ${formData.lastName}`.trim(),
          visitorEmail: formData.email,
          visitorPhone: formData.phone,
          visitorTimezone: tz,
          sessionType: selectedService.title,
          bookingDate: selectedDate ? format(selectedDate, "yyyy-MM-dd") : "",
          startTimeRome: selectedTime,
          message: formData.notes,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Une erreur est survenue lors de la réservation.");
      }

      setEmailConfirmation(Boolean(data.emailConfirmation));
      setStep(4); // Confirmation step
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Erreur de connexion."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wizard Step Progress Bar */}
        <div className="mb-12">
          <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-900 mb-8">
            Réservez votre créneau en <span className="text-[#E30613]">3 étapes simples</span>
          </h2>

          <div className="flex items-center justify-between max-w-4xl mx-auto relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
            
            {[
              { num: 1, title: "Choisissez le service" },
              { num: 2, title: "Sélectionnez la date & l'heure" },
              { num: 3, title: "Vos informations" },
              { num: 4, title: "Confirmation" },
            ].map((s) => (
              <div key={s.num} className="relative z-10 flex items-center gap-3 bg-gray-50 px-3 py-1 rounded-full">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    step >= s.num
                      ? "bg-black text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {s.num}
                </div>
                <span
                  className={`hidden md:inline text-xs font-semibold ${
                    step >= s.num ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Wizard Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Interactive Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Step 1: Select Service */}
            {step === 1 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  1. Choisissez le service qui correspond à votre besoin
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Durée et format selon le service sélectionné.
                </p>

                <div className="space-y-4">
                  {SERVICES.map((srv) => {
                    const isSelected = selectedService.id === srv.id;
                    return (
                      <div
                        key={srv.id}
                        onClick={() => setSelectedService(srv)}
                        className={`p-5 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-4 ${
                          isSelected
                            ? "border-[#E30613] bg-red-50/20 shadow-sm"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <h4 className="font-bold text-gray-900 text-base">
                              {srv.title}
                            </h4>
                          </div>
                          <p className="text-xs text-gray-500 font-medium">
                            {srv.duration} • {srv.format}
                          </p>
                          <p className="text-xs text-gray-600 pt-1 leading-relaxed">
                            {srv.description}
                          </p>
                        </div>

                        <div className="pt-1">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected
                                ? "border-[#E30613] bg-[#E30613]"
                                : "border-gray-300"
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 text-white" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500">
                  <AlertCircle className="w-4 h-4 text-[#E30613]" />
                  <span>Vous ne savez pas quel service choisir ? Contactez-nous, nous vous guidons.</span>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time Picker */}
            {step === 2 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  2. Sélectionnez la date et l&apos;heure
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Heure locale : Abidjan (GMT+0)
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Calendar */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-sm text-gray-900 capitalize">
                        {format(currentMonth, "MMMM yyyy", { locale: fr })}
                      </h4>
                      <div className="flex gap-1">
                        <button
                          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                          className="p-1 rounded-md hover:bg-gray-100 text-gray-600"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                          className="p-1 rounded-md hover:bg-gray-100 text-gray-600"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-gray-500 mb-2">
                      <span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center">
                      {daysInMonth.map((day, idx) => {
                        const isPast = isBefore(day, today);
                        const disabled = isPast || isWeekend(day);
                        const isSelected = selectedDate && isSameDay(day, selectedDate);

                        return (
                          <button
                            key={idx}
                            disabled={disabled}
                            onClick={() => setSelectedDate(day)}
                            className={`py-2 text-xs rounded-lg font-medium transition-all ${
                              isSelected
                                ? "bg-[#E30613] text-white font-bold"
                                : disabled
                                ? "text-gray-300 cursor-not-allowed"
                                : "hover:bg-gray-100 text-gray-800"
                            }`}
                          >
                            {format(day, "d")}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 mb-4 capitalize">
                      {selectedDate
                        ? format(selectedDate, "EEEE d MMMM yyyy", { locale: fr })
                        : "Sélectionnez une date"}
                    </h4>

                    <div className="grid grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((t) => {
                        const isSelected = selectedTime === t;
                        return (
                          <button
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            className={`py-2.5 px-3 text-xs rounded-lg font-semibold border transition-all ${
                              isSelected
                                ? "bg-black text-white border-black"
                                : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>

                    <p className="text-[11px] text-gray-400 mt-6">
                      * Tous les créneaux sont affichés dans votre fuseau horaire.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Contact Form */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  3. Vos informations personnelles
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Veuillez renseigner vos coordonnées pour valider la réservation.
                </p>

                {submitError && (
                  <div className="mb-6 p-4 rounded-xl bg-red-50 text-[#E30613] text-xs font-semibold">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Prénom *</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="Ex: Jean"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-[#E30613]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Nom *</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Ex: Dupont"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-[#E30613]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Adresse Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Ex: jean.dupont@email.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-[#E30613]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Numéro de téléphone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Ex: +225 07 00 00 00 00"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-[#E30613]"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-bold text-gray-700 mb-1">Objectif de l&apos;échange / Notes</label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Décrivez brièvement le sujet que vous souhaitez aborder..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-[#E30613]"
                  />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-black"
                  >
                    Retour
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#E30613] hover:bg-[#c0040f] text-white px-6 py-2.5 rounded-lg font-bold text-xs shadow-md transition-all flex items-center gap-2"
                  >
                    {isSubmitting ? "Validation..." : "Confirmer la réservation"}
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Success Confirmation */}
            {step === 4 && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <h3 className="text-2xl font-black text-gray-900">
                  Rendez-vous confirmé !
                </h3>

                <p className="text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
                  Merci <span className="font-bold">{formData.firstName}</span>,
                  votre réservation pour la session{" "}
                  <span className="font-bold">{selectedService.title}</span> a
                  bien été enregistrée.
                  {emailConfirmation
                    ? " Un e-mail de confirmation vous a été envoyé."
                    : " Vous recevrez prochainement les informations de connexion par e-mail."}
                </p>

                <div className="bg-gray-50 p-4 rounded-xl max-w-sm mx-auto text-left text-xs space-y-2 text-gray-700">
                  <p><strong>Date :</strong> {selectedDate ? format(selectedDate, "EEEE d MMMM yyyy", { locale: fr }) : ""}</p>
                  <p><strong>Heure :</strong> {selectedTime} (GMT+0)</p>
                  <p><strong>Format :</strong> En ligne (Google Meet)</p>
                </div>

                <button
                  onClick={() => setStep(1)}
                  className="bg-black text-white px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-gray-800 transition-all inline-block mt-4"
                >
                  Réserver un autre créneau
                </button>
              </div>
            )}
          </div>

          {/* Right Panel: Sticky Appointment Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-28 space-y-6">
              <h4 className="font-bold text-base text-gray-900 border-b border-gray-100 pb-3">
                Récapitulatif de votre rendez-vous
              </h4>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-400 font-medium">Service</p>
                    <p className="font-bold text-gray-900">{selectedService.title}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-400 font-medium">Durée</p>
                    <p className="font-bold text-gray-900">{selectedService.duration}</p>
                  </div>
                </div>

                {selectedDate && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-400 font-medium">Date</p>
                      <p className="font-bold text-gray-900 capitalize">
                        {format(selectedDate, "EEEE d MMMM yyyy", { locale: fr })}
                      </p>
                    </div>
                  </div>
                )}

                {selectedTime && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-400 font-medium">Heure</p>
                      <p className="font-bold text-gray-900">{selectedTime} (GMT+0)</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Video className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-gray-400 font-medium">Format</p>
                    <p className="font-bold text-gray-900">En ligne (Google Meet)</p>
                  </div>
                </div>
              </div>

              {step < 3 && (
                <button
                  onClick={handleNextStep}
                  className="w-full bg-black hover:bg-gray-800 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  Continuer →
                </button>
              )}

              <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-[11px] text-gray-400">
                <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                <span>Vos informations sont sécurisées et ne seront jamais partagées.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
