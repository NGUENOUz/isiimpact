"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Calendar, 
  CalendarX, 
  Users, 
  ArrowRight,
  Video,
  Book,
  Download,
  Activity,
  Loader2,
  BarChart2
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch(`/api/admin/stats?t=${Date.now()}`, { cache: "no-store" });
        const data = await res.json();
        if (data.success) {
          setStats(data.stats);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  const statCards = [
    {
      title: "Réservations en attente",
      value: stats?.bookings?.pending || 0,
      icon: Users,
      color: "bg-orange-50 text-orange-600",
      href: "/admin/reservations",
    },
    {
      title: "Réservations confirmées",
      value: stats?.bookings?.confirmed || 0,
      icon: Users,
      color: "bg-green-50 text-green-600",
      href: "/admin/reservations",
    },
    {
      title: "Inscrits Webinaires",
      value: stats?.webinars?.participants || 0,
      icon: Video,
      color: "bg-purple-50 text-purple-600",
      href: "/admin/webinars",
    },
    {
      title: "E-books téléchargés",
      value: stats?.ebooks?.downloads || 0,
      icon: Download,
      color: "bg-blue-50 text-blue-600",
      href: "/admin/ebooks",
    }
  ];

  const chartData = [
    { name: "Webinaires", value: stats?.webinars?.participants || 0, color: "#9333ea" }, // purple-600
    { name: "E-books", value: stats?.ebooks?.downloads || 0, color: "#2563eb" }, // blue-600
    { name: "Consultations", value: (stats?.bookings?.pending || 0) + (stats?.bookings?.confirmed || 0), color: "#ea580c" }, // orange-600
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Activity className="w-6 h-6 text-[#E30613]" />
            Vue d'ensemble
          </h1>
          <p className="text-sm text-gray-500 mt-1">Bienvenue sur votre tableau de bord central.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${card.color}`}>
              <card.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900">{card.value}</p>
              <p className="text-xs font-bold text-gray-500 mt-1">{card.title}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Graphique */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-[#E30613]" />
                Répartition de l'audience
              </h2>
              <p className="text-xs text-gray-500 mt-1">Nombre d'inscrits par catégorie</p>
            </div>
          </div>
          
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <Tooltip 
                  cursor={{ fill: '#f3f4f6' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Highlights */}
        <div className="space-y-4 flex flex-col justify-between">
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Créneaux d'agenda actifs</p>
            <p className="text-xl font-black text-gray-900 mt-1">{stats?.slots?.active || 0} créneaux</p>
          </div>
          <Calendar className="w-8 h-8 text-gray-300" />
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Webinaires (Total / Actif)</p>
            <p className="text-xl font-black text-gray-900 mt-1">{stats?.webinars?.total || 0} <span className="text-gray-400 text-sm font-medium">créés</span> / {stats?.webinars?.active || 0} <span className="text-green-600 text-sm font-medium">actif</span></p>
          </div>
          <Video className="w-8 h-8 text-gray-300" />
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">E-books (Total / Actif)</p>
            <p className="text-xl font-black text-gray-900 mt-1">{stats?.ebooks?.total || 0} <span className="text-gray-400 text-sm font-medium">créés</span> / {stats?.ebooks?.active || 0} <span className="text-green-600 text-sm font-medium">actif</span></p>
          </div>
          <Book className="w-8 h-8 text-gray-300" />
        </div>
        </div>
      </div>

      {/* Quick links */}
      <div>
        <h2 className="text-lg font-black text-gray-900 mb-4">Accès rapides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/admin/agenda"
            className="bg-gray-900 text-white rounded-2xl p-5 flex flex-col justify-between hover:bg-black transition-all group"
          >
            <Calendar className="w-6 h-6 mb-3 text-[#E30613] group-hover:scale-110 transition-transform" />
            <div>
              <h3 className="font-bold text-base">Disponibilités</h3>
              <p className="text-[11px] text-gray-400 mt-1">Gérer vos heures de consultation</p>
            </div>
          </Link>
          
          <Link
            href="/admin/webinars"
            className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col justify-between hover:border-[#E30613] hover:shadow-md transition-all group"
          >
            <Video className="w-6 h-6 mb-3 text-purple-500 group-hover:scale-110 transition-transform" />
            <div>
              <h3 className="font-bold text-gray-900 text-base">Webinaires</h3>
              <p className="text-[11px] text-gray-500 mt-1">Créer et gérer vos sessions live</p>
            </div>
          </Link>

          <Link
            href="/admin/ebooks"
            className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col justify-between hover:border-[#E30613] hover:shadow-md transition-all group"
          >
            <Book className="w-6 h-6 mb-3 text-blue-500 group-hover:scale-110 transition-transform" />
            <div>
              <h3 className="font-bold text-gray-900 text-base">E-books</h3>
              <p className="text-[11px] text-gray-500 mt-1">Uploadez vos guides et PDF</p>
            </div>
          </Link>

          <Link
            href="/admin/blocked"
            className="bg-red-50 border border-red-100 rounded-2xl p-5 flex flex-col justify-between hover:bg-red-100 transition-all group"
          >
            <CalendarX className="w-6 h-6 mb-3 text-red-600 group-hover:scale-110 transition-transform" />
            <div>
              <h3 className="font-bold text-red-900 text-base">Dates bloquées</h3>
              <p className="text-[11px] text-red-700/70 mt-1">Vacances & indisponibilités</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
