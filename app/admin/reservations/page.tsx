"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, Clock, Loader2, Users } from "lucide-react";

interface Booking {
  id: string;
  visitor_name: string;
  visitor_email: string;
  visitor_phone: string | null;
  visitor_timezone: string;
  session_type: string;
  booking_date: string;
  start_time_rome: string;
  message: string | null;
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending:   { label: "En attente",  color: "bg-orange-100 text-orange-700" },
  confirmed: { label: "Confirmé",    color: "bg-green-100 text-green-700" },
  cancelled: { label: "Annulé",      color: "bg-gray-100 text-gray-500" },
};

export default function ReservationsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "cancelled">("all");

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/bookings");
    const data = await res.json();
    setBookings(data.bookings || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await load();
  };

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Réservations</h1>
        <p className="text-sm text-gray-500 mt-1">
          {bookings.filter((b) => b.status === "pending").length} en attente de confirmation.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "pending", "confirmed", "cancelled"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              filter === f
                ? "bg-gray-900 text-white border-gray-900"
                : "border-gray-200 text-gray-600 hover:border-gray-400"
            }`}
          >
            {f === "all" ? "Toutes" : STATUS_LABELS[f].label}
            {f !== "all" && (
              <span className="ml-1.5 bg-white/20 text-xs px-1.5 py-0.5 rounded-full">
                {bookings.filter((b) => b.status === f).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-gray-400 py-8">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Chargement des réservations...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
          <Users className="w-10 h-10 text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500">Aucune réservation trouvée.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((booking) => {
            const status = STATUS_LABELS[booking.status];
            return (
              <div key={booking.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-black text-gray-900">{booking.visitor_name}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${status.color}`}>
                        {status.label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{booking.visitor_email}</p>
                    {booking.visitor_phone && (
                      <p className="text-xs text-gray-500">{booking.visitor_phone}</p>
                    )}
                    <div className="flex items-center gap-3 pt-1 flex-wrap">
                      <span className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                        <Clock className="w-3 h-3 text-[#E30613]" />
                        {booking.booking_date} à {booking.start_time_rome} (Rome)
                      </span>
                      <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                        {booking.session_type}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        🌍 {booking.visitor_timezone}
                      </span>
                    </div>
                    {booking.message && (
                      <p className="text-xs text-gray-600 bg-gray-50 rounded-lg p-3 mt-2 max-w-md">
                        {booking.message}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {booking.status !== "confirmed" && (
                      <button
                        onClick={() => updateStatus(booking.id, "confirmed")}
                        className="flex items-center gap-1.5 bg-green-100 hover:bg-green-200 text-green-700 font-bold text-xs px-3 py-2 rounded-lg transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmer
                      </button>
                    )}
                    {booking.status !== "cancelled" && (
                      <button
                        onClick={() => updateStatus(booking.id, "cancelled")}
                        className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs px-3 py-2 rounded-lg transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Annuler
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
