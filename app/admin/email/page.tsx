"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, XCircle, Loader2, Mail, Book, Video, BookOpen } from "lucide-react";

type StatValue = number | string | null;

type EmailStats = {
  newsletterSubscribers: StatValue;
  bookingsConfirmed: StatValue;
  webinarParticipants: StatValue;
  leadMagnetDownloads: StatValue;
  contactFormSubmissions: StatValue;
  recentContacts: { email: string; tags: string[]; registeredAt: string }[];
};

export default function AdminEmailPage() {
  const [stats, setStats] = useState<EmailStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("/api/admin/email", { cache: "no-store" });
        const data = await res.json();
        
        if (data.configured === false) {
          setConfigured(false);
          setError("Cl\\e API Systeme.io non configur\\ée. Veuillez la d\\finir dans les variables d'environnement Vercel.");
        } else {
          setConfigured(true);
          setStats(data.stats as EmailStats);
        }
      } catch (err) {
        console.error("Erreur chargement stats email:", err);
        setError("Impossible de charger les statistiques");
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (!configured && error) {
    return (
      <div className="p-8 bg-red-50 border-l-4 border-red-500 rounded-xl max-w-2xl mx-auto">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-red-500 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h2 className="text-xl font-black text-red-700">Configuration Systeme.io manquante</h2>
            <p className="text-gray-600 mt-1">{error}</p>
            <p className="text-sm text-gray-500 mt-2">
              Ajoutez la variable SYSTEMEIO_API_KEY dans les param\\tres Vercel (onglet "Environment Variables") pour activer le suivi des e-mails.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Status bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Mail className="w-6 h-6 text-[#E30613]" />
            Gestion des E-mails
          </h1>
          <p className="text-sm text-gray-500">
            Suivi des inscriptions et des automations Systeme.io
          </p>
        </div>
        <div className="flex items-center gap-2">
          {configured ? (
            <span className="px-2 py-1 text-xs font-bold bg-green-100 text-green-800 rounded">
              ✅ Configuré
            </span>
          ) : (
            <span className="px-2 py-1 text-xs font-bold bg-red-100 text-red-800 rounded">
              ⚠️ Non configur\\é
            </span>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats && (
          <div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:bg-gray-50 transition-colors flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E30613] to-[#9b0410] flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#E30613] uppercase tracking-wider">Newsletter</p>
                <p className="text-3xl font-black text-gray-900">
                  {String(stats?.newsletterSubscribers || 0)} abonn\\s
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:bg-gray-50 transition-colors flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#10B981] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-green-600 uppercase tracking-wider">Rendez\\-vous</p>
                <p className="text-3xl font-black text-gray-900">
                  {String(stats?.bookingsConfirmed || 0)} confirm\\s
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:bg-gray-50 transition-colors flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#8B5CF6] flex items-center justify-center">
                <Video className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-purple-600 uppercase tracking-wider">Webinaires</p>
                <p className="text-3xl font-black text-gray-900">
                  {String(stats?.webinarParticipants || 0)} participants
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:bg-gray-50 transition-colors flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#3B82F6] flex items-center justify-center">
                <Book className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Lead Magnet</p>
                <p className="text-3xl font-black text-gray-900">
                  {String(stats?.leadMagnetDownloads || 0)} t\\l\\chargements
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Detailed stats */}
      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Newsletter detail */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#E30613]" /> Newsletter
            </h2>
            <p className="text-sm text-gray-500 mb-2">
              Abonn\\s Systeme.io avec le tag <code>Newsletter ISI Impact</code>
            </p>
            <p className="text-3xl font-black text-gray-900">{String(stats?.newsletterSubscribers || 0)}</p>
            <p className="text-xs text-gray-500 mt-2">
              Les nouveaux abonn\\s reçoivent automatiquement un e\\-mail de bienvenue via l'automatisation Systeme.io.
            </p>
          </div>

          {/* Bookings detail */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#E30613]" /> Rendez\\-vous
            </h2>
            <p className="text-sm text-gray-500 mb-2">
              Rendez\\-vous confirm\\s avec envoi d\\'e\\-mail de confirmation
            </p>
            <p className="text-3xl font-black text-gray-900">{String(stats?.bookingsConfirmed || 0)}</p>
            <p className="text-xs text-gray-500 mt-2">
              Les e\\-mails sont envoy\\s par l'automatisation "Rendez\\-vous - R\\serv\\s".
            </p>
          </div>

          {/* Webinars & Lead Magnet */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                <Video className="w-5 h-5 text-purple-600" /> Webinaires
              </h2>
              <p className="text-sm text-gray-500 mb-2">
                Participants enregistr\\s Systeme.io (tag <code>Webinaire - Inscription</code>)
              </p>
              <p className="text-3xl font-black text-gray-900">{String(stats?.webinarParticipants || 0)}</p>
              <p className="text-xs text-gray-500 mt-2">
                Inscription + stockage dans Supabase + e\\-mail automatique.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-600" /> Lead Magnet
              </h2>
              <p className="text-sm text-gray-500 mb-2">
                T\\l\\chargements du guide gratuit (tag <code>Lead Magnet - T\\l\\chargement</code>)
              </p>
              <p className="text-3xl font-black text-gray-900">{String(stats?.leadMagnetDownloads || 0)}</p>
              <p className="text-xs text-gray-500 mt-2">
                T\\l\\chargement + stockage Supabase + e\\-mail automatique.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recent activity */}
      {configured && stats && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
            <Loader2 className="w-5 h-5 text-gray-400 animate-spin" /> Activité récente
          </h2>
          <p className="text-sm text-gray-500">
            Derniers contacts Systeme.io (10 derniers)
          </p>
          <div className="space-y-3 max-h-40 overflow-y-auto">
            {stats.recentContacts.map((c, i) => {
              return (
                <div key={i} className="flex items-center gap-3 px-3 py-2 rounded bg-gray-50 text-xs">
                  <span className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 font-medium">
                    {c.email?.charAt(0) || "?"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {c.email || "Anonyme"}
                    </p>
                    <p className="text-gray-400">
                      {c.registeredAt ? new Date(c.registeredAt).toLocaleDateString("fr-FR") : "—"}
                    </p>
                  </div>
                  <div className="text-right">
                    {c.tags?.length > 0 && (
                      <span className="text-xxs font-bold rounded px-1.5 py-0.5">
                        {c.tags[0] || "—"}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}