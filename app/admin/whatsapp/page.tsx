"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Bot,
  ChevronLeft,
  Clock,
  HelpCircle,
  Loader2,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Send,
  User,
  UserPlus,
  Wifi,
  WifiOff,
} from "lucide-react";

type Mode = "AVAILABLE" | "BUSY" | "OFFLINE";

interface Contact {
  id?: string;
  phone_number: string;
  display_name: string | null;
  email: string | null;
}

interface Message {
  id: string;
  direction: "inbound" | "outbound_bot" | "outbound_human";
  content: string;
  delivery_status: string;
  created_at: string;
}

interface Conversation {
  id: string;
  status: string;
  automation_enabled: boolean;
  human_handoff_reason: string | null;
  last_message_at: string | null;
  whatsapp_contacts: Contact;
  whatsapp_messages: Message[];
}

interface LeadContact {
  display_name?: string | null;
  phone_number?: string | null;
  email?: string | null;
}

interface Lead {
  id: string;
  status: string;
  service_interest: string | null;
  notes: string | null;
  created_at: string;
  updated_at?: string;
  whatsapp_contacts?: LeadContact | LeadContact[] | null;
}

interface UnansweredQuestion {
  id: string;
  question: string;
  source: string | null;
  created_at: string;
}

interface Overview {
  settings: {
    mode: Mode;
    auto_reply: boolean;
    updated_at: string | null;
  };
  stats: {
    conversations: number;
    botActive: number;
    humanMode: number;
    leads: number;
    newLeads: number;
    unanswered: number;
  };
  recentLeads: Lead[];
  recentUnanswered: UnansweredQuestion[];
  unansweredTableReady: boolean;
}

const MODE_OPTIONS: {
  value: Mode;
  shortLabel: string;
  label: string;
  description: string;
  icon: typeof Wifi;
  dot: string;
  activeClass: string;
}[] = [
  {
    value: "BUSY",
    shortLabel: "Occupé",
    label: "Occupé — Bot actif",
    description: "L'assistant répond et oriente vers la prise de rendez-vous.",
    icon: Clock,
    dot: "bg-amber-500",
    activeClass: "border-amber-400 bg-amber-50 text-amber-800",
  },
  {
    value: "OFFLINE",
    shortLabel: "Hors ligne",
    label: "Hors ligne — Bot actif",
    description: "L'assistant répond, qualifie le besoin et promet un rappel.",
    icon: WifiOff,
    dot: "bg-gray-500",
    activeClass: "border-gray-700 bg-gray-100 text-gray-900",
  },
  {
    value: "AVAILABLE",
    shortLabel: "Sans bot",
    label: "Sans bot — réponse manuelle",
    description: "Aucune réponse automatique : vous répondez vous-même.",
    icon: Wifi,
    dot: "bg-emerald-500",
    activeClass: "border-[#E30613] bg-red-50 text-[#E30613]",
  },
];

const AVATAR_COLORS = [
  "bg-red-100 text-red-700",
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-violet-100 text-violet-700",
  "bg-cyan-100 text-cyan-700",
];

const LEAD_STATUS_META: Record<string, { label: string; className: string }> = {
  NEW: { label: "Nouveau", className: "bg-red-50 text-[#E30613]" },
  QUALIFIED: { label: "Qualifié", className: "bg-green-50 text-green-700" },
  FOLLOW_UP: { label: "À relancer", className: "bg-amber-50 text-amber-700" },
  CONVERTED: { label: "Converti", className: "bg-emerald-50 text-emerald-700" },
  LOST: { label: "Perdu", className: "bg-gray-100 text-gray-500" },
};

function initialsOf(name?: string | null, fallback?: string | null): string {
  const source = (name || fallback || "?").trim();
  if (!source) return "?";
  if (/^\+?\d[\d\s-]+$/.test(source)) {
    const digits = source.replace(/\D/g, "");
    return digits.slice(-2) || "?";
  }
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return source.slice(0, 2).toUpperCase();
}

function avatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function lastMessageOf(conv: Conversation): Message | null {
  let last: Message | null = null;
  for (const message of conv.whatsapp_messages ?? []) {
    if (!last || new Date(message.created_at).getTime() > new Date(last.created_at).getTime()) {
      last = message;
    }
  }
  return last;
}

function formatRelative(dateStr?: string | null): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const diffMs = Date.now() - date.getTime();
  if (Number.isNaN(diffMs)) return "";
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "à l'instant";
  if (mins < 60) return `il y a ${mins} min`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `il y a ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `il y a ${days} j`;
  return date.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" });
}

function formatDay(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getLeadContact(lead: Lead): LeadContact | null {
  if (Array.isArray(lead.whatsapp_contacts)) return lead.whatsapp_contacts[0] ?? null;
  return lead.whatsapp_contacts ?? null;
}

function latestLeadNote(notes?: string | null): string {
  if (!notes) return "";
  const lines = notes.split("\n").map(line => line.trim()).filter(Boolean);
  if (lines.length === 0) return "";
  return lines[lines.length - 1].replace(/^\[[^\]]+\]\s*/, "");
}

export default function WhatsAppAdminPage() {
  const [mode, setMode] = useState<Mode>("OFFLINE");
  const [autoReply, setAutoReply] = useState(true);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => conversations.find(c => c.id === selectedId) ?? null,
    [conversations, selectedId]
  );

  const sortedMessages = useMemo(() => {
    const messages = selected?.whatsapp_messages ?? [];
    return [...messages].sort(
      (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );
  }, [selected]);

  const messageCount = sortedMessages.length;

  const renderedMessages = useMemo(() => {
    return sortedMessages.map((message, index) => {
      const previous = index > 0 ? sortedMessages[index - 1] : null;
      const showDay =
        !previous ||
        new Date(previous.created_at).toDateString() !== new Date(message.created_at).toDateString();
      return {
        message,
        showDay,
        dayLabel: showDay ? formatDay(message.created_at) : "",
      };
    });
  }, [sortedMessages]);

  const filteredConversations = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return conversations;
    return conversations.filter(conv => {
      const contact = conv.whatsapp_contacts;
      const last = lastMessageOf(conv);
      const haystack = [
        contact?.display_name ?? "",
        contact?.phone_number ?? "",
        contact?.email ?? "",
        last?.content ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [conversations, search]);

  const fetchDashboard = useCallback(async () => {
    const [convRes, overviewRes] = await Promise.all([
      fetch(`/api/admin/whatsapp/conversations?t=${Date.now()}`, { cache: "no-store" }),
      fetch(`/api/admin/whatsapp/overview?t=${Date.now()}`, { cache: "no-store" }),
    ]);

    if (!convRes.ok) throw new Error("Impossible de charger les conversations");
    if (!overviewRes.ok) throw new Error("Impossible de charger le tableau de bord");

    const convData = await convRes.json();
    const overviewData = (await overviewRes.json()) as Overview;
    return {
      conversations: (convData.conversations ?? []) as Conversation[],
      overview: overviewData,
    };
  }, []);

  const applyDashboard = useCallback(
    (data: { conversations: Conversation[]; overview: Overview }) => {
      setConversations(data.conversations);
      setOverview(data.overview);
      setMode(data.overview.settings.mode);
      setAutoReply(data.overview.settings.auto_reply);
      setError(null);
    },
    []
  );

  const refreshAll = useCallback(
    async (silent = false) => {
      if (!silent) setRefreshing(true);
      try {
        const data = await fetchDashboard();
        applyDashboard(data);
      } catch (err) {
        if (!silent) {
          setError(err instanceof Error ? err.message : "Erreur de chargement");
        }
      } finally {
        if (!silent) {
          setRefreshing(false);
          setLoading(false);
        }
      }
    },
    [applyDashboard, fetchDashboard]
  );

  useEffect(() => {
    let active = true;
    fetchDashboard()
      .then(data => {
        if (active) applyDashboard(data);
      })
      .catch(err => {
        if (active) {
          setError(err instanceof Error ? err.message : "Erreur de chargement");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [applyDashboard, fetchDashboard]);

  useEffect(() => {
    const interval = setInterval(() => {
      refreshAll(true);
    }, 20000);
    return () => clearInterval(interval);
  }, [refreshAll]);

  // Scroll uniquement à l'intérieur de la zone de messages (jamais la page).
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
  }, [selectedId, messageCount]);

  function selectConversation(id: string | null) {
    setSelectedId(id);
    setReplyText("");
  }

  async function updateMode(newMode: Mode) {
    const previous = mode;
    setMode(newMode);
    try {
      const res = await fetch("/api/admin/whatsapp/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: newMode }),
      });
      if (!res.ok) throw new Error("Impossible de modifier le mode");
      setOverview(prev =>
        prev ? { ...prev, settings: { ...prev.settings, mode: newMode } } : prev
      );
    } catch (err) {
      setMode(previous);
      setError(err instanceof Error ? err.message : "Erreur lors de la modification du mode");
    }
  }

  async function toggleAutoReply() {
    const next = !autoReply;
    setAutoReply(next);
    try {
      const res = await fetch("/api/admin/whatsapp/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ auto_reply: next }),
      });
      if (!res.ok) throw new Error("Impossible de modifier la réponse automatique");
      setOverview(prev =>
        prev ? { ...prev, settings: { ...prev.settings, auto_reply: next } } : prev
      );
    } catch (err) {
      setAutoReply(!next);
      setError(err instanceof Error ? err.message : "Erreur lors de la modification");
    }
  }

  async function toggleAutomation(conv: Conversation) {
    const next = !conv.automation_enabled;
    setConversations(prev =>
      prev.map(c => (c.id === conv.id ? { ...c, automation_enabled: next } : c))
    );
    try {
      const res = await fetch("/api/admin/whatsapp/conversations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: conv.id, automation_enabled: next }),
      });
      if (!res.ok) throw new Error("Impossible de modifier le mode de cette conversation");
      refreshAll(true);
    } catch (err) {
      setConversations(prev =>
        prev.map(c =>
          c.id === conv.id ? { ...c, automation_enabled: conv.automation_enabled } : c
        )
      );
      setError(err instanceof Error ? err.message : "Erreur lors de la modification");
    }
  }

  async function sendReply() {
    if (!selected || !replyText.trim() || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/admin/whatsapp/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId: selected.id, message: replyText }),
      });
      if (!res.ok) throw new Error("L'envoi du message a échoué");
      const { message: newMsg } = await res.json();
      setConversations(prev =>
        prev.map(c =>
          c.id === selected.id
            ? {
                ...c,
                automation_enabled: false,
                last_message_at: newMsg?.created_at ?? new Date().toISOString(),
                whatsapp_messages: [...(c.whatsapp_messages ?? []), newMsg],
              }
            : c
        )
      );
      setReplyText("");
      refreshAll(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'envoi");
    } finally {
      setSending(false);
    }
  }

  const stats = overview?.stats ?? {
    conversations: conversations.length,
    botActive: conversations.filter(c => c.automation_enabled).length,
    humanMode: conversations.filter(c => !c.automation_enabled).length,
    leads: 0,
    newLeads: 0,
    unanswered: 0,
  };

  const modeInfo = MODE_OPTIONS.find(option => option.value === mode) ?? MODE_OPTIONS[0];

  const statusPill = !autoReply
    ? { label: "Réponse auto coupée", className: "border-gray-200 bg-gray-100 text-gray-600", dot: "bg-gray-400" }
    : mode === "AVAILABLE"
    ? { label: "Bot en pause", className: "border-amber-200 bg-amber-50 text-amber-700", dot: "bg-amber-500" }
    : { label: `Bot actif · ${modeInfo.shortLabel}`, className: "border-green-200 bg-green-50 text-green-700", dot: "bg-green-500" };

  const kpiCards = [
    {
      label: "Conversations",
      value: stats.conversations,
      hint: `${stats.botActive} avec bot · ${stats.humanMode} en humain`,
      icon: MessageCircle,
      iconClass: "bg-blue-50 text-blue-600",
    },
    {
      label: "Leads captés",
      value: stats.leads,
      hint: `${stats.newLeads} nouveau${stats.newLeads > 1 ? "x" : ""} à traiter`,
      icon: UserPlus,
      iconClass: "bg-green-50 text-green-600",
    },
    {
      label: "Questions à traiter",
      value: overview?.unansweredTableReady === false ? "—" : stats.unanswered,
      hint:
        overview?.unansweredTableReady === false
          ? "Migration 002 à exécuter"
          : "Questions sans réponse en attente",
      icon: HelpCircle,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      label: "Assistant",
      value: autoReply ? modeInfo.shortLabel : "Désactivé",
      hint: autoReply ? "Réponse automatique activée" : "Réponse automatique coupée",
      icon: Bot,
      iconClass: "bg-red-50 text-[#E30613]",
    },
  ];

  return (
    <div className="max-w-[1600px] mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#E30613] text-white flex items-center justify-center shadow-lg shadow-red-500/20 shrink-0">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900">Assistant WhatsApp</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Pilotez les conversations, les leads et les réglages de l&apos;assistant IA.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold ${statusPill.className}`}>
            <span className={`w-2 h-2 rounded-full ${statusPill.dot} ${statusPill.dot === "bg-green-500" ? "animate-pulse" : ""}`} />
            {statusPill.label}
          </span>
          <button
            type="button"
            onClick={() => refreshAll()}
            disabled={refreshing}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            Actualiser
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="flex-1">{error}</span>
          <button type="button" onClick={() => setError(null)} className="text-xs font-bold underline">
            Fermer
          </button>
        </div>
      )}

      {/* KPI cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {kpiCards.map(card => (
          <div key={card.label} className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm flex items-center gap-3 sm:gap-4">
            <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${card.iconClass}`}>
              <card.icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{card.label}</p>
              <p className="text-xl sm:text-2xl font-black text-gray-900 leading-tight truncate">{card.value}</p>
              <p className="text-[11px] text-gray-500 mt-0.5 truncate">{card.hint}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Paramètres globaux */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="lg:w-56 shrink-0">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Contrôle de l&apos;assistant</p>
            <p className="text-xs text-gray-500 mt-1">Le mode s&apos;applique à toutes les conversations avec bot.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
            {MODE_OPTIONS.map(option => {
              const active = mode === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateMode(option.value)}
                  className={`text-left rounded-xl border-2 px-3 py-2.5 transition-all ${
                    active
                      ? option.activeClass
                      : "border-gray-100 bg-white text-gray-600 hover:border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <span className="flex items-center gap-2 text-sm font-bold">
                    <option.icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{option.label}</span>
                    {active && <span className={`ml-auto w-2 h-2 rounded-full shrink-0 ${option.dot}`} />}
                  </span>
                  <span className={`block text-[11px] mt-1 leading-snug ${active ? "opacity-80" : "text-gray-400"}`}>
                    {option.description}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={autoReply}
            onClick={toggleAutoReply}
            className={`flex items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 shrink-0 transition-all ${
              autoReply
                ? "border-green-200 bg-green-50"
                : "border-gray-200 bg-gray-50"
            }`}
          >
            <span
              className={`relative w-9 h-5 rounded-full transition-colors ${autoReply ? "bg-green-500" : "bg-gray-300"}`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${
                  autoReply ? "left-[18px]" : "left-0.5"
                }`}
              />
            </span>
            <span className="text-left">
              <span className={`block text-xs font-bold ${autoReply ? "text-green-700" : "text-gray-500"}`}>
                Réponse automatique
              </span>
              <span className="block text-[10px] text-gray-400">
                {autoReply ? "Activée globalement" : "Coupée globalement"}
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Chat + insights */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Carte conversations + chat */}
        <section className="xl:col-span-8 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-[72dvh] min-h-[520px] xl:h-[calc(100dvh-25rem)] xl:min-h-[540px]">
          <div className="grid grid-cols-1 md:grid-cols-[300px_minmax(0,1fr)] flex-1 min-h-0">
            {/* Liste des conversations */}
            <div
              className={`${selected ? "hidden md:flex" : "flex"} flex-col min-h-0 min-w-0 border-r border-gray-100`}
            >
              <div className="p-3 border-b border-gray-100 shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-bold text-gray-900">Conversations</p>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                    {filteredConversations.length}
                  </span>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Rechercher un contact…"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]/40"
                  />
                </div>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain divide-y divide-gray-50">
                {loading ? (
                  <div className="p-8 flex items-center justify-center gap-2 text-gray-400 text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" /> Chargement…
                  </div>
                ) : filteredConversations.length === 0 ? (
                  <div className="p-8 text-center text-gray-400 text-sm">
                    {search ? "Aucun contact trouvé" : "Aucune conversation"}
                  </div>
                ) : (
                  filteredConversations.map(conv => {
                    const contact = conv.whatsapp_contacts;
                    const name = contact?.display_name || contact?.phone_number || "Contact";
                    const last = lastMessageOf(conv);
                    const isSelected = conv.id === selectedId;
                    const preview = last
                      ? `${last.direction === "outbound_human" ? "Vous : " : last.direction === "outbound_bot" ? "Bot : " : ""}${last.content}`
                      : "Aucun message";
                    return (
                      <button
                        key={conv.id}
                        type="button"
                        onClick={() => selectConversation(conv.id)}
                        className={`w-full text-left p-3 transition-colors border-l-4 ${
                          isSelected
                            ? "bg-red-50/70 border-l-[#E30613]"
                            : "border-l-transparent hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${avatarColor(name)}`}
                          >
                            {initialsOf(contact?.display_name, contact?.phone_number)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-bold text-gray-900 truncate flex-1">{name}</p>
                              {last && (
                                <span className="text-[10px] text-gray-400 shrink-0">
                                  {formatRelative(last.created_at)}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-gray-400 truncate mt-0.5">{preview}</p>
                            <div className="flex items-center gap-1.5 mt-1.5">
                              {!conv.automation_enabled ? (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-md">
                                  <User className="w-3 h-3" /> Humain
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-green-50 text-green-700 px-1.5 py-0.5 rounded-md">
                                  <Bot className="w-3 h-3" /> Bot
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Détail conversation */}
            <div className={`${selected ? "flex" : "hidden md:flex"} flex-col min-h-0 min-w-0`}>
              {!selected ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 p-8 text-center text-gray-400">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-gray-300" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-600">Sélectionnez une conversation</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Les messages et l&apos;historique du contact s&apos;afficheront ici.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Header conversation */}
                  <div className="px-3 sm:px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-3 bg-white shrink-0">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <button
                        type="button"
                        onClick={() => selectConversation(null)}
                        className="md:hidden p-1.5 -ml-1 rounded-lg text-gray-500 hover:bg-gray-100 shrink-0"
                        aria-label="Retour aux conversations"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${avatarColor(
                          selected.whatsapp_contacts?.display_name || selected.whatsapp_contacts?.phone_number || "contact"
                        )}`}
                      >
                        {initialsOf(
                          selected.whatsapp_contacts?.display_name,
                          selected.whatsapp_contacts?.phone_number
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-gray-900 truncate">
                          {selected.whatsapp_contacts?.display_name || selected.whatsapp_contacts?.phone_number}
                        </p>
                        <div className="flex items-center gap-2 text-[11px] text-gray-400 min-w-0">
                          <span className="truncate">{selected.whatsapp_contacts?.phone_number}</span>
                          {selected.whatsapp_contacts?.email && (
                            <span className="hidden sm:inline-flex items-center gap-1 truncate">
                              <Mail className="w-3 h-3 shrink-0" /> {selected.whatsapp_contacts.email}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleAutomation(selected)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all border shrink-0 ${
                        selected.automation_enabled
                          ? "border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
                          : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                      }`}
                    >
                      {selected.automation_enabled ? (
                        <>
                          <Bot className="w-3.5 h-3.5" /> Bot actif
                        </>
                      ) : (
                        <>
                          <User className="w-3.5 h-3.5" /> Mode humain
                        </>
                      )}
                    </button>
                  </div>

                  {/* Messages */}
                  <div
                    ref={messagesContainerRef}
                    className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-gray-50/80 px-3 sm:px-4 py-4"
                  >
                    {renderedMessages.length === 0 ? (
                      <div className="h-full flex items-center justify-center text-xs text-gray-400">
                        Aucun message pour le moment
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {renderedMessages.map(({ message: msg, showDay, dayLabel }) => {
                          const isInbound = msg.direction === "inbound";
                          const isHuman = msg.direction === "outbound_human";
                          return (
                            <Fragment key={msg.id}>
                              {showDay && (
                                <div className="flex justify-center py-1">
                                  <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400 bg-white border border-gray-100 px-2.5 py-1 rounded-full first-letter:uppercase">
                                    {dayLabel}
                                  </span>
                                </div>
                              )}
                              <div className={`flex ${isInbound ? "justify-start" : "justify-end"}`}>
                                <div
                                  className={`max-w-[82%] sm:max-w-[75%] px-3.5 py-2.5 rounded-2xl text-sm whitespace-pre-wrap break-words shadow-sm ${
                                    isInbound
                                      ? "bg-white text-gray-800 border border-gray-100 rounded-tl-md"
                                      : isHuman
                                      ? "bg-[#E30613] text-white rounded-tr-md"
                                      : "bg-gray-900 text-white rounded-tr-md"
                                  }`}
                                >
                                  {!isInbound && (
                                    <p className="text-[10px] opacity-70 mb-1 flex items-center gap-1 font-semibold">
                                      {isHuman ? (
                                        <>
                                          <User className="w-3 h-3" /> Vous
                                        </>
                                      ) : (
                                        <>
                                          <Bot className="w-3 h-3" /> Bot
                                        </>
                                      )}
                                    </p>
                                  )}
                                  {msg.content}
                                  <p className={`text-[10px] mt-1 text-right ${isInbound ? "text-gray-400" : "text-white/60"}`}>
                                    {formatTime(msg.created_at)}
                                  </p>
                                </div>
                              </div>
                            </Fragment>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Zone de réponse */}
                  <div className="p-3 border-t border-gray-100 bg-white shrink-0">
                    <div className="flex gap-2 items-end">
                      <textarea
                        value={replyText}
                        onChange={e => setReplyText(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            sendReply();
                          }
                        }}
                        placeholder="Répondre manuellement…"
                        rows={2}
                        className="flex-1 resize-none border border-gray-200 rounded-xl px-3 py-2 text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]/40"
                      />
                      <button
                        type="button"
                        onClick={sendReply}
                        disabled={sending || !replyText.trim()}
                        className="h-10 w-10 flex items-center justify-center bg-[#E30613] text-white rounded-xl hover:bg-[#c0040f] disabled:opacity-40 transition-colors shrink-0"
                        aria-label="Envoyer le message"
                      >
                        {sending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-2">
                      Entrée pour envoyer · Maj+Entrée pour une nouvelle ligne · le bot se met en pause après une réponse manuelle.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Panneau latéral : leads + questions */}
        <aside className="xl:col-span-4 flex flex-col gap-4">
          {/* Leads */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                  <UserPlus className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Derniers leads</h2>
                  <p className="text-[11px] text-gray-400">{stats.newLeads} nouveau{stats.newLeads > 1 ? "x" : ""} à traiter</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-lg bg-gray-50 text-gray-600">
                {stats.leads}
              </span>
            </div>

            {!overview ? (
              <div className="py-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                <Loader2 className="w-4 h-4 animate-spin" /> Chargement…
              </div>
            ) : overview.recentLeads.length === 0 ? (
              <div className="py-6 text-center text-xs text-gray-400">
                Aucun lead capté pour le moment.
              </div>
            ) : (
              <div className="space-y-2 max-h-[300px] overflow-y-auto overscroll-contain pr-1">
                {overview.recentLeads.map(lead => {
                  const contact = getLeadContact(lead);
                  const name = contact?.display_name || contact?.phone_number || "Contact";
                  const status = LEAD_STATUS_META[lead.status] ?? {
                    label: lead.status,
                    className: "bg-gray-100 text-gray-600",
                  };
                  const note = latestLeadNote(lead.notes);
                  return (
                    <div key={lead.id} className="rounded-xl border border-gray-100 bg-gray-50/60 p-2.5">
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${avatarColor(name)}`}
                        >
                          {initialsOf(contact?.display_name, contact?.phone_number)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="text-xs font-bold text-gray-900 truncate flex-1">{name}</p>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${status.className}`}>
                              {status.label}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-400 truncate">{contact?.phone_number}</p>
                          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                            {lead.service_interest && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white border border-gray-200 text-gray-600">
                                {lead.service_interest}
                              </span>
                            )}
                            <span className="text-[10px] text-gray-400 ml-auto">
                              {formatRelative(lead.updated_at || lead.created_at)}
                            </span>
                          </div>
                          {note && (
                            <p className="text-[11px] text-gray-500 mt-1.5 line-clamp-2">
                              {note}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Questions sans réponse */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Questions sans réponse</h2>
                  <p className="text-[11px] text-gray-400">À enrichir dans la base de connaissances</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-lg bg-gray-50 text-gray-600">
                {overview?.unansweredTableReady === false ? "—" : stats.unanswered}
              </span>
            </div>

            {overview && overview.unansweredTableReady === false ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 flex gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Journal non activé</p>
                  <p className="mt-1 leading-relaxed">
                    Exécutez <code className="font-mono text-[10px] bg-white/70 px-1 py-0.5 rounded">supabase/migrations/002_whatsapp_unanswered.sql</code> dans Supabase pour suivre les questions non couvertes.
                  </p>
                </div>
              </div>
            ) : !overview ? (
              <div className="py-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                <Loader2 className="w-4 h-4 animate-spin" /> Chargement…
              </div>
            ) : overview.recentUnanswered.length === 0 ? (
              <div className="py-6 text-center text-xs text-gray-400">
                Aucune question en attente. L&apos;assistant couvre les demandes actuelles.
              </div>
            ) : (
              <div className="space-y-2 max-h-[280px] overflow-y-auto overscroll-contain pr-1">
                {overview.recentUnanswered.map(item => (
                  <div key={item.id} className="rounded-xl border border-gray-100 bg-gray-50/60 p-2.5">
                    <p className="text-xs text-gray-700 leading-snug line-clamp-2">
                      « {item.question} »
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-1.5">
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-white border border-gray-200 text-gray-500">
                        {item.source === "fallback" ? "Fallback" : item.source === "llm" ? "IA incertaine" : item.source || "Inconnu"}
                      </span>
                      <span className="text-[10px] text-gray-400">{formatRelative(item.created_at)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
