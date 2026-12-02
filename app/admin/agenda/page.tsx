"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, ToggleLeft, ToggleRight, Loader2, Clock } from "lucide-react";

const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const SESSION_TYPES = ["Coaching individuel", "Formation en groupe", "Consultation stratégique", "Séance découverte"];

interface Slot {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  session_type: string;
  is_active: boolean;
}

export default function AgendaPage() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    day_of_week: 0,
    start_time: "09:00",
    end_time: "12:00",
    duration_minutes: 45,
    session_type: "Coaching individuel",
  });

  const loadSlots = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/slots");
      const data = await res.json();
      setSlots(data.slots || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { loadSlots(); }, []);

  const handleAdd = async () => {
    setSaving(true);
    try {
      await fetch("/api/admin/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setShowForm(false);
      await loadSlots();
    } catch {
      alert("Erreur lors de l'ajout du créneau.");
    }
    setSaving(false);
  };

  const handleToggle = async (slot: Slot) => {
    await fetch("/api/admin/slots", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: slot.id, is_active: !slot.is_active }),
    });
    await loadSlots();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer ce créneau ?")) return;
    await fetch("/api/admin/slots", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await loadSlots();
  };

  const slotsByDay = DAYS.map((day, i) =>
    slots.filter((s) => s.day_of_week === i)
  );

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Mes disponibilités</h1>
          <p className="text-sm text-gray-500 mt-1">
            Toutes les heures sont en <strong>heure de Rome (CET/CEST)</strong>
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-4 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Ajouter une plage
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-gray-900">Nouvelle plage horaire</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Jour</label>
              <select
                value={form.day_of_week}
                onChange={(e) => setForm({ ...form, day_of_week: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#E30613]"
              >
                {DAYS.map((day, i) => (
                  <option key={i} value={i}>{day}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Type de séance</label>
              <select
                value={form.session_type}
                onChange={(e) => setForm({ ...form, session_type: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#E30613]"
              >
                {SESSION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Heure de début (Rome)</label>
              <input
                type="time"
                value={form.start_time}
                onChange={(e) => setForm({ ...form, start_time: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#E30613]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Heure de fin (Rome)</label>
              <input
                type="time"
                value={form.end_time}
                onChange={(e) => setForm({ ...form, end_time: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#E30613]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Durée par séance (min)</label>
              <select
                value={form.duration_minutes}
                onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#E30613]"
              >
                <option value={30}>30 min</option>
                <option value={45}>45 min</option>
                <option value={60}>60 min</option>
                <option value={90}>90 min</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleAdd}
              disabled={saving}
              className="flex items-center gap-2 bg-[#E30613] text-white px-5 py-2.5 rounded-xl font-bold text-sm disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Enregistrer
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 rounded-xl font-bold text-sm border border-gray-200 text-gray-600 hover:bg-gray-50"
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* Slots by day */}
      {loading ? (
        <div className="flex items-center gap-2 text-gray-400 py-8">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Chargement...</span>
        </div>
      ) : (
        <div className="space-y-4">
          {DAYS.map((day, i) => (
            <div key={day} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="px-5 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <span className="font-bold text-sm text-gray-900">{day}</span>
                <span className="text-xs text-gray-400">{slotsByDay[i].length} plage(s)</span>
              </div>

              {slotsByDay[i].length === 0 ? (
                <div className="px-5 py-4 text-xs text-gray-400 italic">Pas de plage configurée</div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {slotsByDay[i].map((slot) => (
                    <div key={slot.id} className="px-5 py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                        <div>
                          <p className={`text-sm font-bold ${slot.is_active ? "text-gray-900" : "text-gray-400 line-through"}`}>
                            {slot.start_time} – {slot.end_time}
                          </p>
                          <p className="text-[10px] text-gray-400">{slot.session_type} · {slot.duration_minutes} min/séance</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleToggle(slot)}
                          className={`transition-colors ${slot.is_active ? "text-[#E30613]" : "text-gray-300"}`}
                          title={slot.is_active ? "Désactiver" : "Activer"}
                        >
                          {slot.is_active ? <ToggleRight className="w-6 h-6" /> : <ToggleLeft className="w-6 h-6" />}
                        </button>
                        <button
                          onClick={() => handleDelete(slot.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
