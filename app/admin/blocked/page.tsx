"use client";

import { useEffect, useState } from "react";
import { CalendarX, Plus, Trash2, Loader2 } from "lucide-react";

interface BlockedDate {
  id: string;
  blocked_date: string;
  reason: string | null;
}

export default function BlockedDatesPage() {
  const [blocked, setBlocked] = useState<BlockedDate[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ date: "", reason: "" });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/blocked");
    const data = await res.json();
    setBlocked(data.blocked || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!form.date) return;
    setSaving(true);
    await fetch("/api/admin/blocked", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ blocked_date: form.date, reason: form.reason }),
    });
    setForm({ date: "", reason: "" });
    await load();
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Débloquer cette date ?")) return;
    await fetch("/api/admin/blocked", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await load();
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Dates bloquées</h1>
        <p className="text-sm text-gray-500 mt-1">
          Ces dates n'apparaîtront pas comme disponibles sur la page de réservation.
        </p>
      </div>

      {/* Add form */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-3">
        <h3 className="font-bold text-sm text-gray-900">Bloquer une date</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#E30613]"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Raison (optionnel)</label>
            <input
              type="text"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              placeholder="Ex: Vacances, formation..."
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#E30613]"
            />
          </div>
        </div>
        <button
          onClick={handleAdd}
          disabled={!form.date || saving}
          className="flex items-center gap-2 bg-[#E30613] text-white px-4 py-2.5 rounded-xl font-bold text-sm disabled:opacity-50 transition-all"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          Ajouter
        </button>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center gap-2 px-5 py-8 text-gray-400">
            <Loader2 className="w-4 h-4 animate-spin" /> <span className="text-sm">Chargement...</span>
          </div>
        ) : blocked.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <CalendarX className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Aucune date bloquée pour l'instant.</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {blocked.map((b) => (
              <li key={b.id} className="flex items-center justify-between px-5 py-4 gap-4">
                <div>
                  <p className="font-bold text-sm text-gray-900">
                    {new Date(b.blocked_date + "T12:00:00").toLocaleDateString("fr-FR", {
                      weekday: "long", day: "numeric", month: "long", year: "numeric"
                    })}
                  </p>
                  {b.reason && <p className="text-xs text-gray-400 mt-0.5">{b.reason}</p>}
                </div>
                <button
                  onClick={() => handleDelete(b.id)}
                  className="text-gray-300 hover:text-red-500 transition-colors"
                  title="Débloquer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
