"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, CalendarX, Users, ArrowRight } from "lucide-react";

export default function AdminPage() {
  const [stats, setStats] = useState({ pending: 0, confirmed: 0, slots: 0 });

  useEffect(() => {
    async function loadStats() {
      try {
        const [bookingsRes, slotsRes] = await Promise.all([
          fetch("/api/bookings"),
          fetch("/api/admin/slots"),
        ]);
        const bookingsData = await bookingsRes.json();
        const slotsData = await slotsRes.json();

        const bookings = bookingsData.bookings || [];
        setStats({
          pending: bookings.filter((b: any) => b.status === "pending").length,
          confirmed: bookings.filter((b: any) => b.status === "confirmed").length,
          slots: (slotsData.slots || []).filter((s: any) => s.is_active).length,
        });
      } catch {}
    }
    loadStats();
  }, []);

  const cards = [
    {
      title: "Réservations en attente",
      value: stats.pending,
      icon: Users,
      color: "bg-orange-50 text-orange-600",
      href: "/admin/reservations",
    },
    {
      title: "Réservations confirmées",
      value: stats.confirmed,
      icon: Users,
      color: "bg-green-50 text-green-600",
      href: "/admin/reservations",
    },
    {
      title: "Créneaux actifs",
      value: stats.slots,
      icon: Calendar,
      color: "bg-blue-50 text-blue-600",
      href: "/admin/agenda",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Tableau de bord</h1>
        <p className="text-sm text-gray-500 mt-1">Bienvenue, Jean Noël. Voici un aperçu de votre agenda.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
              <card.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-gray-900">{card.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{card.title}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/admin/agenda"
          className="bg-gray-900 text-white rounded-2xl p-6 flex items-center justify-between hover:bg-black transition-all"
        >
          <div>
            <Calendar className="w-6 h-6 mb-2 text-[#E30613]" />
            <h3 className="font-bold text-base">Gérer mes disponibilités</h3>
            <p className="text-xs text-gray-400 mt-1">Définir vos créneaux hebdomadaires (heure de Rome)</p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-500" />
        </Link>
        <Link
          href="/admin/blocked"
          className="bg-white border border-gray-100 rounded-2xl p-6 flex items-center justify-between hover:shadow-md transition-all"
        >
          <div>
            <CalendarX className="w-6 h-6 mb-2 text-[#E30613]" />
            <h3 className="font-bold text-gray-900 text-base">Bloquer des dates</h3>
            <p className="text-xs text-gray-400 mt-1">Vacances, jours fériés, indisponibilités</p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400" />
        </Link>
      </div>
    </div>
  );
}
