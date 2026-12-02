"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Link as LinkIcon, CheckCircle2, Loader2, Video, Users } from "lucide-react";

export default function WebinarsAdminPage() {
  const [webinars, setWebinars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  
  // Form state
  const [form, setForm] = useState({
    title: "",
    slug: "",
    description: "",
    date: "",
    time: "",
    benefits: [] as string[],
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newBenefit, setNewBenefit] = useState("");

  const [participantsModalId, setParticipantsModalId] = useState<string | null>(null);
  const [participants, setParticipants] = useState<any[]>([]);
  const [participantsLoading, setParticipantsLoading] = useState(false);

  useEffect(() => {
    fetchWebinars();
  }, []);

  const fetchWebinars = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/webinars?t=${Date.now()}`, { cache: "no-store" });
      const data = await res.json();
      setWebinars(data.webinars || []);
    } catch (err) {
      console.error("Erreur de chargement des webinaires", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    if (!currentStatus) {
      const hasActive = webinars.some((w) => w.is_active);
      if (hasActive) {
        alert("Attention : Un webinaire est déjà actif. Vous devez le désactiver avant de pouvoir activer celui-ci.");
        return;
      }
    }

    try {
      const res = await fetch("/api/admin/webinars", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, is_active: !currentStatus }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        alert("Erreur lors de la modification : " + (errorData.error || "Inconnue"));
        return;
      }
      fetchWebinars();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce webinaire ?")) return;
    try {
      await fetch("/api/admin/webinars", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      fetchWebinars();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      let res;
      if (editingId) {
        res = await fetch("/api/admin/webinars", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, id: editingId, benefits: form.benefits.join("\n") }),
        });
      } else {
        res = await fetch("/api/admin/webinars", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, benefits: form.benefits.join("\n") }),
        });
      }

      if (res.ok) {
        setIsModalOpen(false);
        setEditingId(null);
        setForm({ title: "", slug: "", description: "", date: "", time: "", benefits: [] });
        fetchWebinars();
      } else {
        alert("Erreur lors de l'enregistrement.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const copyLink = (slug: string) => {
    const url = `${window.location.origin}/webinaire`;
    navigator.clipboard.writeText(url);
    alert("Lien copié : " + url);
  };

  const openEditModal = (webinar: any) => {
    setForm({
      title: webinar.title,
      slug: webinar.slug,
      description: webinar.description,
      date: webinar.date,
      time: webinar.time,
      benefits: webinar.benefits ? webinar.benefits.split("\n").filter((b:string) => b.trim() !== "") : [],
    });
    setEditingId(webinar.id);
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setForm({ title: "", slug: "", description: "", date: "", time: "", benefits: [] });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openParticipantsModal = async (id: string) => {
    setParticipantsModalId(id);
    setParticipantsLoading(true);
    try {
      const res = await fetch(`/api/admin/webinars/participants?id=${id}`);
      const data = await res.json();
      setParticipants(data.participants || []);
    } catch (err) {
      console.error(err);
    } finally {
      setParticipantsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Video className="w-6 h-6 text-[#E30613]" />
            Gestion des Webinaires
          </h1>
          <p className="text-sm text-gray-500 mt-1">Créez, activez et gérez vos sessions en direct.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 bg-[#E30613] hover:bg-[#c0040f] text-white px-4 py-2.5 rounded-xl font-bold text-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau Webinaire
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm whitespace-nowrap min-w-max">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600">
              <tr>
                <th className="p-4 font-semibold">Titre</th>
                <th className="p-4 font-semibold">Date & Heure</th>
                <th className="p-4 font-semibold">Statut</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {webinars.map((w) => (
                <tr key={w.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{w.title}</p>
                    <p className="text-xs text-gray-500 truncate max-w-xs">{w.description}</p>
                  </td>
                  <td className="p-4 text-gray-600">
                    {new Date(w.date).toLocaleDateString("fr-FR")} à {w.time}
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleActive(w.id, w.is_active)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-colors ${
                        w.is_active
                          ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                          : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {w.is_active ? "Actif" : "Inactif"}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openParticipantsModal(w.id)}
                        title="Voir les inscrits"
                        className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                      >
                        <Users className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => copyLink(w.slug)}
                        title="Copier le lien public"
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <LinkIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openEditModal(w)}
                        className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(w.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {webinars.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500">
                    Aucun webinaire créé pour le moment.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal d'ajout */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h2 className="font-bold text-gray-900">{editingId ? "Modifier le webinaire" : "Créer un nouveau webinaire"}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Titre du webinaire</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
                    setForm({ ...form, title, slug });
                  }}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"
                  placeholder="Ex: Stratégies de Leadership"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Description / Ce qu'ils vont apprendre</label>
                <textarea
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm h-24"
                  placeholder="Les piliers du leadership, comment déléguer..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Checklist (ce qu'ils vont découvrir)</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newBenefit}
                    onChange={(e) => setNewBenefit(e.target.value)}
                    className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm"
                    placeholder="Ex: Les 3 piliers du management..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (newBenefit.trim()) {
                          setForm({ ...form, benefits: [...form.benefits, newBenefit.trim()] });
                          setNewBenefit("");
                        }
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newBenefit.trim()) {
                        setForm({ ...form, benefits: [...form.benefits, newBenefit.trim()] });
                        setNewBenefit("");
                      }
                    }}
                    className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-800"
                  >
                    Ajouter
                  </button>
                </div>
                {form.benefits.length > 0 && (
                  <ul className="space-y-2 mt-3">
                    {form.benefits.map((b, i) => (
                      <li key={i} className="flex justify-between items-center bg-gray-50 p-2 rounded-lg text-sm border border-gray-100">
                        <span className="text-gray-700 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600" /> {b}
                        </span>
                        <button
                          type="button"
                          onClick={() => setForm({ ...form, benefits: form.benefits.filter((_, index) => index !== i) })}
                          className="text-red-500 hover:text-red-700"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Heure (Paris/Rome)</label>
                  <input
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-[#E30613] text-white hover:bg-[#c0040f] rounded-xl disabled:opacity-50"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingId ? "Enregistrer les modifications" : "Créer et synchroniser (Systeme.io)"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Participants */}
      {participantsModalId && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div>
                <h2 className="font-bold text-gray-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  Liste des inscrits
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Total : {participants.length} personne(s)
                </p>
              </div>
              <button onClick={() => setParticipantsModalId(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              {participantsLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
                </div>
              ) : participants.length === 0 ? (
                <div className="text-center py-12 text-gray-500 text-sm">
                  Aucun inscrit pour le moment.
                </div>
              ) : (
                <div className="space-y-3">
                  {participants.map((p) => (
                    <div key={p.id} className="border border-gray-100 bg-gray-50/30 rounded-xl p-4 flex justify-between items-center">
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{p.first_name} {p.last_name || ""}</p>
                        <p className="text-xs text-gray-500">{p.email} • {p.phone}</p>
                        {p.role && <p className="text-xs text-gray-400 mt-1 italic">{p.role}</p>}
                      </div>
                      <div className="text-xs text-gray-400 whitespace-nowrap">
                        {new Date(p.created_at).toLocaleDateString("fr-FR")}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
