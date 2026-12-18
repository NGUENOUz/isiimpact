"use client";

import { useEffect, useState, useRef } from "react";
import {
  MessageCircle, Bot, User, RefreshCw, Send,
  ToggleLeft, ToggleRight, Wifi, WifiOff, Clock,
} from "lucide-react";

type Mode = "AVAILABLE" | "BUSY" | "OFFLINE";

interface Contact {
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

const MODE_LABELS: Record<Mode, { label: string; color: string; icon: React.ReactNode }> = {
  AVAILABLE: { label: "Disponible", color: "bg-green-500", icon: <Wifi className="w-4 h-4" /> },
  BUSY:      { label: "Occupé",     color: "bg-yellow-500", icon: <Clock className="w-4 h-4" /> },
  OFFLINE:   { label: "Hors ligne", color: "bg-gray-500",  icon: <WifiOff className="w-4 h-4" /> },
};

export default function WhatsAppAdminPage() {
  const [mode, setMode]               = useState<Mode>("OFFLINE");
  const [autoReply, setAutoReply]     = useState(true);
  const [conversations, setConvs]     = useState<Conversation[]>([]);
  const [selected, setSelected]       = useState<Conversation | null>(null);
  const [replyText, setReplyText]     = useState("");
  const [sending, setSending]         = useState(false);
  const [loading, setLoading]         = useState(true);
  const messagesEndRef                = useRef<HTMLDivElement>(null);

  async function loadSettings() {
    const res = await fetch("/api/admin/whatsapp/settings");
    if (res.ok) {
      const d = await res.json();
      setMode(d.mode);
      setAutoReply(d.auto_reply);
    }
  }

  async function loadConversations() {
    setLoading(true);
    const res = await fetch("/api/admin/whatsapp/conversations");
    if (res.ok) {
      const d = await res.json();
      setConvs(d.conversations ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadSettings();
    loadConversations();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selected]);

  async function updateMode(newMode: Mode) {
    setMode(newMode);
    await fetch("/api/admin/whatsapp/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: newMode }),
    });
  }

  async function toggleAutoReply() {
    const next = !autoReply;
    setAutoReply(next);
    await fetch("/api/admin/whatsapp/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ auto_reply: next }),
    });
  }

  async function toggleAutomation(conv: Conversation) {
    const next = !conv.automation_enabled;
    await fetch("/api/admin/whatsapp/conversations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: conv.id, automation_enabled: next }),
    });
    setConvs(prev => prev.map(c => c.id === conv.id ? { ...c, automation_enabled: next } : c));
    if (selected?.id === conv.id) setSelected(s => s ? { ...s, automation_enabled: next } : s);
  }

  async function sendReply() {
    if (!selected || !replyText.trim()) return;
    setSending(true);
    const res = await fetch("/api/admin/whatsapp/reply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationId: selected.id, message: replyText }),
    });
    if (res.ok) {
      const { message: newMsg } = await res.json();
      setSelected(s => s ? { ...s, automation_enabled: false, whatsapp_messages: [...s.whatsapp_messages, newMsg] } : s);
      setConvs(prev => prev.map(c => c.id === selected.id ? { ...c, automation_enabled: false } : c));
      setReplyText("");
    }
    setSending(false);
  }

  const sortedMessages = [...(selected?.whatsapp_messages ?? [])].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-[#E30613]" />
            Assistant WhatsApp
          </h1>
          <p className="text-sm text-gray-500 mt-1">Gestion des conversations et paramètres de l&apos;assistant</p>
        </div>
        <button onClick={loadConversations} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
          <RefreshCw className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {/* Paramètres globaux */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Paramètres globaux</h2>
        <div className="flex flex-wrap gap-4 items-center">
          {/* Sélecteur de mode */}
          <div className="flex gap-2">
            {(Object.keys(MODE_LABELS) as Mode[]).map(m => (
              <button
                key={m}
                onClick={() => updateMode(m)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all border-2 ${
                  mode === m
                    ? "border-[#E30613] bg-[#E30613] text-white"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${MODE_LABELS[m].color}`} />
                {MODE_LABELS[m].label}
              </button>
            ))}
          </div>

          {/* Toggle réponse auto */}
          <button
            onClick={toggleAutoReply}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-gray-200 text-sm font-bold text-gray-600 hover:border-gray-300 transition-all"
          >
            {autoReply
              ? <ToggleRight className="w-5 h-5 text-green-500" />
              : <ToggleLeft className="w-5 h-5 text-gray-400" />}
            Réponse automatique
          </button>
        </div>
      </div>

      {/* Conversations + Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[600px]">
        {/* Liste conversations */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-y-auto">
          <div className="p-4 border-b border-gray-100">
            <p className="text-sm font-bold text-gray-700">
              Conversations ({conversations.length})
            </p>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-400 text-sm">Chargement…</div>
          ) : conversations.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-sm">Aucune conversation</div>
          ) : (
            conversations.map(conv => (
              <button
                key={conv.id}
                onClick={() => setSelected(conv)}
                className={`w-full text-left p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                  selected?.id === conv.id ? "bg-red-50 border-l-4 border-l-[#E30613]" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-bold text-gray-900 truncate">
                    {conv.whatsapp_contacts?.display_name ?? conv.whatsapp_contacts?.phone_number}
                  </p>
                  {!conv.automation_enabled && (
                    <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-bold shrink-0 ml-1">
                      Humain
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400">{conv.whatsapp_contacts?.phone_number}</p>
                {conv.last_message_at && (
                  <p className="text-[10px] text-gray-300 mt-1">
                    {new Date(conv.last_message_at).toLocaleString("fr-FR")}
                  </p>
                )}
              </button>
            ))
          )}
        </div>

        {/* Détail conversation */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col">
          {!selected ? (
            <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
              Sélectionnez une conversation
            </div>
          ) : (
            <>
              {/* Header conversation */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-900">
                    {selected.whatsapp_contacts?.display_name ?? selected.whatsapp_contacts?.phone_number}
                  </p>
                  <p className="text-xs text-gray-400">{selected.whatsapp_contacts?.phone_number}</p>
                </div>
                <button
                  onClick={() => toggleAutomation(selected)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                    selected.automation_enabled
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-yellow-200 bg-yellow-50 text-yellow-700"
                  }`}
                >
                  {selected.automation_enabled
                    ? <><Bot className="w-3.5 h-3.5" /> Bot actif</>
                    : <><User className="w-3.5 h-3.5" /> Mode humain</>}
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {sortedMessages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.direction === "inbound" ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-wrap ${
                        msg.direction === "inbound"
                          ? "bg-gray-100 text-gray-800"
                          : msg.direction === "outbound_human"
                          ? "bg-[#E30613] text-white"
                          : "bg-gray-800 text-white"
                      }`}
                    >
                      {msg.direction !== "inbound" && (
                        <p className="text-[10px] opacity-70 mb-1 flex items-center gap-1">
                          {msg.direction === "outbound_human"
                            ? <><User className="w-3 h-3" /> Vous</>
                            : <><Bot className="w-3 h-3" /> Bot</>}
                        </p>
                      )}
                      {msg.content}
                      <p className="text-[10px] opacity-50 mt-1 text-right">
                        {new Date(msg.created_at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Zone de réponse */}
              <div className="p-4 border-t border-gray-100">
                <div className="flex gap-2">
                  <textarea
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendReply(); } }}
                    placeholder="Répondre manuellement… (Entrée pour envoyer)"
                    rows={2}
                    className="flex-1 resize-none border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30613]/30"
                  />
                  <button
                    onClick={sendReply}
                    disabled={sending || !replyText.trim()}
                    className="px-4 py-2 bg-[#E30613] text-white rounded-xl hover:bg-[#c0040f] disabled:opacity-40 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
