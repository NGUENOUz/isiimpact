"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import {
  Globe,
  Calendar,
  Clock,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ChevronLeft,
  ChevronRight,
  User,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";

// ─── Fuseaux horaires de référence ───
const TIMEZONES = [
  { id: "Europe/Rome", label: "🇮🇹 Rome (IT)", offset: "CET/CEST" },
  { id: "America/New_York", label: "🇺🇸 New York (US)", offset: "EST/EDT" },
  { id: "America/Port-au-Prince", label: "🇭🇹 Port-au-Prince (HT)", offset: "EST" },
  { id: "Africa/Dakar", label: "🇸🇳 Dakar (SN)", offset: "GMT" },
  { id: "Africa/Abidjan", label: "🇨🇮 Abidjan (CI)", offset: "GMT" },
  { id: "Africa/Kinshasa", label: "🇨🇩 Kinshasa (CD)", offset: "WAT" },
  { id: "Africa/Lagos", label: "🇳🇬 Lagos (NG)", offset: "WAT" },
  { id: "Africa/Nairobi", label: "🇰🇪 Nairobi (KE)", offset: "EAT" },
  { id: "Africa/Casablanca", label: "🇲🇦 Casablanca (MA)", offset: "WET" },
  { id: "Europe/Paris", label: "🇫🇷 Paris (FR)", offset: "CET/CEST" },
];

const DAYS_FR = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const MONTHS_FR = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

// ─── Conversion d'une heure Rome vers un autre fuseau ───
function convertRomeToTimezone(date: string, romeTime: string, targetTz: string): string {
  try {
    const romeDate = new Date(`${date}T${romeTime}:00`);
    return new Intl.DateTimeFormat("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: targetTz,
    }).format(romeDate);
  } catch {
    return romeTime;
  }
}

// ─── Détection du fuseau du visiteur ───
function detectUserTimezone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return TIMEZONES.find((t) => t.id === tz)?.id || "Europe/Rome";
  } catch {
    return "Europe/Rome";
  }
}

interface Slot {
  time: string;
  sessionType: string;
  slotId: string;
}

export default function RendezVousPage() {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [timezone, setTimezone] = useState("Europe/Rome");
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1=date, 2=créneau, 3=formulaire
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Auto-detect timezone on mount
  useEffect(() => {
    setTimezone(detectUserTimezone());
  }, []);

  // Charger les créneaux quand une date est sélectionnée
  const loadSlots = useCallback(async (date: string) => {
    setLoadingSlots(true);
    setSlots([]);
    setSelectedSlot(null);
    try {
      const res = await fetch(`/api/availability?date=${date}`);
      const data = await res.json();
      setSlots(data.slots || []);
    } catch {
      setSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  const handleSelectDate = (dateStr: string) => {
    setSelectedDate(dateStr);
    setStep(1);
    loadSlots(dateStr);
  };

  const handleSelectSlot = (slot: Slot) => {
    setSelectedSlot(slot);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitorName: form.name,
          visitorEmail: form.email,
          visitorPhone: form.phone,
          visitorTimezone: timezone,
          sessionType: selectedSlot.sessionType,
          bookingDate: selectedDate,
          startTimeRome: selectedSlot.time,
          message: form.message,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setStep(3);
      } else {
        alert(data.error || "Une erreur est survenue.");
      }
    } catch {
      alert("Erreur de connexion. Réessayez.");
    } finally {
      setSubmitting(false);
    }
  };

  // ─── Génération du calendrier ───
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const offset = firstDay === 0 ? 6 : firstDay - 1;

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
    else setCalMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
    else setCalMonth(m => m + 1);
  };

  const todayStr = today.toISOString().split("T")[0];

  const tzLabel = TIMEZONES.find((t) => t.id === timezone)?.label || timezone;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white border-b border-gray-100 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[#E30613] text-xs font-bold uppercase tracking-widest mb-2">
              <a href="/" className="hover:underline">Accueil</a> / Prendre rendez-vous
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-3">
              Réservez votre <span className="text-[#E30613]">séance</span>
            </h1>
            <div className="w-12 h-1 bg-[#E30613] mb-4" />
            <p className="text-gray-600 text-sm max-w-lg">
              Choisissez un créneau disponible. Toutes les heures sont affichées dans votre fuseau horaire local.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Success state */}
            {success ? (
              <div className="max-w-lg mx-auto text-center py-16">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-3">Rendez-vous confirmé !</h2>
                <p className="text-gray-600 text-sm mb-2">
                  Votre demande pour le <strong>{selectedDate}</strong> à{" "}
                  <strong>{convertRomeToTimezone(selectedDate!, selectedSlot!.time, timezone)}</strong> ({tzLabel}) a bien été enregistrée.
                </p>
                <p className="text-gray-500 text-xs mb-8">
                  Jean Noël Gehy vous contactera sous 24h pour confirmer le rendez-vous.
                </p>
                <a
                  href="/"
                  className="inline-flex items-center gap-2 bg-[#E30613] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#c0040f] transition-all"
                >
                  Retour à l'accueil <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left: Calendar + Slots */}
                <div className="lg:col-span-7 space-y-6">

                  {/* Timezone Selector */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <Globe className="w-4 h-4 text-[#E30613]" />
                      <span className="text-sm font-bold text-gray-900">Votre fuseau horaire</span>
                    </div>
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-[#E30613] transition-colors"
                    >
                      {TIMEZONES.map((tz) => (
                        <option key={tz.id} value={tz.id}>
                          {tz.label} ({tz.offset})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Calendar */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <Calendar className="w-4 h-4 text-[#E30613]" />
                      <span className="text-sm font-bold text-gray-900">Choisissez une date</span>
                    </div>

                    {/* Month nav */}
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={prevMonth}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4 text-gray-600" />
                      </button>
                      <span className="font-bold text-gray-900">
                        {MONTHS_FR[calMonth]} {calYear}
                      </span>
                      <button
                        onClick={nextMonth}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <ChevronRight className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>

                    {/* Day headers */}
                    <div className="grid grid-cols-7 mb-2">
                      {DAYS_FR.map((d) => (
                        <div key={d} className="text-center text-[10px] font-bold text-gray-400 uppercase py-1">
                          {d}
                        </div>
                      ))}
                    </div>

                    {/* Days */}
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: offset }).map((_, i) => (
                        <div key={`empty-${i}`} />
                      ))}
                      {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                        const isToday = dateStr === todayStr;
                        const isPast = dateStr < todayStr;
                        const isSelected = dateStr === selectedDate;
                        const isSunday = new Date(dateStr).getDay() === 0;

                        return (
                          <button
                            key={day}
                            disabled={isPast || isSunday}
                            onClick={() => handleSelectDate(dateStr)}
                            className={`
                              aspect-square flex items-center justify-center text-sm rounded-xl font-medium transition-all
                              ${isPast || isSunday ? "text-gray-300 cursor-not-allowed" : "hover:bg-red-50 hover:text-[#E30613] cursor-pointer"}
                              ${isSelected ? "bg-[#E30613] text-white hover:bg-[#E30613] hover:text-white font-bold shadow-md" : ""}
                              ${isToday && !isSelected ? "ring-2 ring-[#E30613] text-[#E30613] font-bold" : ""}
                            `}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Slots */}
                  {selectedDate && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                      <div className="flex items-center gap-2 mb-4">
                        <Clock className="w-4 h-4 text-[#E30613]" />
                        <span className="text-sm font-bold text-gray-900">
                          Créneaux disponibles — {tzLabel}
                        </span>
                      </div>

                      {loadingSlots ? (
                        <div className="flex items-center justify-center py-8 text-gray-400">
                          <Loader2 className="w-5 h-5 animate-spin mr-2" />
                          <span className="text-sm">Chargement des créneaux...</span>
                        </div>
                      ) : slots.length === 0 ? (
                        <div className="text-center py-8">
                          <p className="text-sm text-gray-500">Aucun créneau disponible ce jour.</p>
                          <p className="text-xs text-gray-400 mt-1">Essayez une autre date.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {slots.map((slot) => {
                            const localTime = convertRomeToTimezone(selectedDate, slot.time, timezone);
                            const isSelected = selectedSlot?.time === slot.time;
                            return (
                              <button
                                key={slot.time}
                                onClick={() => handleSelectSlot(slot)}
                                className={`
                                  p-3 rounded-xl border-2 text-center transition-all
                                  ${isSelected
                                    ? "border-[#E30613] bg-red-50 text-[#E30613]"
                                    : "border-gray-200 hover:border-[#E30613] hover:bg-red-50 text-gray-700"
                                  }
                                `}
                              >
                                <p className="font-black text-base">{localTime}</p>
                                <p className="text-[10px] text-gray-400 mt-0.5">{slot.sessionType}</p>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Right: Booking Form */}
                <div className="lg:col-span-5">
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">

                    {!selectedSlot ? (
                      <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Calendar className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-base font-bold text-gray-900 mb-2">Choisissez un créneau</h3>
                        <p className="text-xs text-gray-500">
                          Sélectionnez une date dans le calendrier, puis un créneau disponible.
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Summary */}
                        <div className="bg-gray-50 rounded-xl p-4 mb-5">
                          <p className="text-[10px] font-bold text-[#E30613] uppercase tracking-wider mb-2">Récapitulatif</p>
                          <div className="flex items-center gap-2 text-sm text-gray-800 font-bold mb-1">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span>{selectedDate}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-800 font-bold mb-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span>
                              {convertRomeToTimezone(selectedDate!, selectedSlot.time, timezone)}{" "}
                              <span className="text-gray-400 font-normal text-xs">({tzLabel})</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="w-4 h-4 text-[#E30613]" />
                            <span>{selectedSlot.sessionType}</span>
                          </div>
                          <p className="text-[10px] text-gray-400 mt-2">
                            Heure Rome : {selectedSlot.time}
                          </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div>
                            <label className="text-xs font-bold text-gray-700 block mb-1">
                              <User className="w-3 h-3 inline mr-1" />
                              Nom complet *
                            </label>
                            <input
                              type="text"
                              required
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              placeholder="Jean Dupont"
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#E30613] transition-colors"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-gray-700 block mb-1">
                              <Mail className="w-3 h-3 inline mr-1" />
                              Email *
                            </label>
                            <input
                              type="email"
                              required
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              placeholder="jean@exemple.com"
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#E30613] transition-colors"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-gray-700 block mb-1">
                              <Phone className="w-3 h-3 inline mr-1" />
                              Téléphone / WhatsApp
                            </label>
                            <input
                              type="tel"
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              placeholder="+1 234 567 8900"
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#E30613] transition-colors"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-gray-700 block mb-1">
                              <MessageSquare className="w-3 h-3 inline mr-1" />
                              Objectif de la séance
                            </label>
                            <textarea
                              rows={3}
                              value={form.message}
                              onChange={(e) => setForm({ ...form, message: e.target.value })}
                              placeholder="Décrivez brièvement ce que vous souhaitez aborder..."
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#E30613] transition-colors resize-none"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={submitting}
                            className="w-full flex items-center justify-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-md disabled:opacity-60"
                          >
                            {submitting ? (
                              <><Loader2 className="w-4 h-4 animate-spin" /> Envoi en cours...</>
                            ) : (
                              <><CheckCircle2 className="w-4 h-4" /> Confirmer le rendez-vous</>
                            )}
                          </button>
                          <p className="text-[10px] text-gray-400 text-center">
                            Jean Noël Gehy vous contactera sous 24h pour confirmer.
                          </p>
                        </form>
                      </>
                    )}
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
