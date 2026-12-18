// app/lib/whatsapp/engine.ts
import { getSupabaseAdmin } from "@/app/lib/supabase";
import { sendTextMessage, markMessageRead } from "./client";
import { buildWelcomeMessage, detectServiceInterest, findDirectAnswer } from "./knowledge";
import { generateLLMReply, type ChatMessage } from "./llm";

export type ConversationMode = "AVAILABLE" | "BUSY" | "OFFLINE";

interface InboundMessage {
  from: string;
  messageId: string;
  text: string;
  displayName?: string;
  /** phone_number_id Meta du numéro business qui a reçu le message (multi-numéros). */
  phoneNumberId?: string;
}

interface ConversationRow {
  id: string;
  automation_enabled: boolean;
  whatsapp_phone_number_id?: string | null;
}

function normalizePhone(phone: string): string {
  return phone.startsWith("+") ? phone : `+${phone}`;
}

// Convertit les messages Supabase en format ChatMessage pour Groq
function toHistory(messages: { direction: string; content: string }[]): ChatMessage[] {
  return messages.map(m => ({
    role: m.direction === "inbound" ? "user" : "assistant",
    content: m.content,
  }));
}

type AdminDb = ReturnType<typeof getSupabaseAdmin>;
type ReplySource = "welcome" | "llm" | "faq" | "fallback";

interface ReplyResult {
  text: string;
  source: ReplySource;
}

// Réponses du LLM qui traduisent une information manquante ou un transfert humain.
const UNCERTAIN_REPLY_PATTERNS = [
  /je transmets (votre|ta|la|cette) (message|question|demande)/i,
  /je (vais )?transmets? (votre|ta) (message|question)/i,
  /je n'ai pas (cette|cet|cette information|ces informations)/i,
  /je ne dispose pas de (cette|l'information)/i,
  /je ne peux pas répondre/i,
];

function isUncertainReply(reply: string): boolean {
  return UNCERTAIN_REPLY_PATTERNS.some(re => re.test(reply));
}

/**
 * Enregistre ou met à jour le lead WhatsApp du contact.
 * Non bloquant : une erreur ici ne doit jamais empêcher la réponse au prospect.
 */
async function captureLead(db: AdminDb, contactId: string, text: string): Promise<void> {
  try {
    const serviceInterest = detectServiceInterest(text);
    const noteLine = `[${new Date().toISOString()}] ${text.replace(/\s+/g, " ").trim().slice(0, 500)}`;

    const { data: existing, error: findErr } = await db
      .from("whatsapp_leads")
      .select("id, service_interest, notes")
      .eq("contact_id", contactId)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (findErr) {
      console.warn("[engine] captureLead lecture:", findErr.message);
      return;
    }

    if (existing) {
      const notes = `${existing.notes ? `${existing.notes}\n` : ""}${noteLine}`.slice(-4000);
      const { error } = await db
        .from("whatsapp_leads")
        .update({
          service_interest: serviceInterest ?? existing.service_interest,
          notes,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existing.id);
      if (error) console.warn("[engine] captureLead update:", error.message);
      return;
    }

    const { error } = await db.from("whatsapp_leads").insert({
      contact_id: contactId,
      status: "NEW",
      service_interest: serviceInterest,
      notes: noteLine,
    });
    if (error) console.warn("[engine] captureLead insert:", error.message);
  } catch (err) {
    console.warn("[engine] captureLead exception:", err);
  }
}

/**
 * Journalise une question non couverte par la base de connaissances.
 * La table peut ne pas encore exister (migration 002) : on ignore l'erreur.
 */
async function logUnansweredQuestion(
  db: AdminDb,
  data: {
    contactId: string;
    conversationId: string;
    question: string;
    reply: string;
    source: ReplySource;
  }
): Promise<void> {
  try {
    const { error } = await db.from("whatsapp_unanswered_questions").insert({
      contact_id: data.contactId,
      conversation_id: data.conversationId,
      question: data.question.slice(0, 2000),
      reply: data.reply.slice(0, 4000),
      source: data.source,
    });
    if (error) console.warn("[engine] logUnansweredQuestion:", error.message);
  } catch (err) {
    console.warn("[engine] logUnansweredQuestion exception:", err);
  }
}

export async function processInboundMessage(msg: InboundMessage): Promise<void> {
  const db    = getSupabaseAdmin();
  const phone = normalizePhone(msg.from);

  console.log("[engine] début processInboundMessage", phone);
  console.log("[engine] SUPABASE_URL:", process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "MANQUANTE");

  // 1. Mode global
  const { data: settings, error: settingsErr } = await db
    .from("whatsapp_settings")
    .select("mode, auto_reply")
    .eq("id", 1)
    .single();

  console.log("[engine] settings:", settings, "error:", settingsErr?.message);

  const mode: ConversationMode = settings?.mode ?? "OFFLINE";
  const autoReply: boolean     = settings?.auto_reply ?? true;

  // 2. Upsert contact
  const { data: contact, error: contactErr } = await db
    .from("whatsapp_contacts")
    .upsert(
      { phone_number: phone, display_name: msg.displayName ?? null },
      { onConflict: "phone_number" }
    )
    .select("id")
    .single();

  console.log("[engine] contact:", contact, "error:", contactErr?.message);

  if (!contact) {
    console.log("[engine] contact null, abandon");
    return;
  }

  // 3. Upsert conversation (+ mémoriser le numéro business utilisé, si dispo)
  const now = new Date().toISOString();
  const convBase = {
    contact_id: contact.id,
    last_message_at: now,
    last_inbound_at: now,
  };

  let conv: ConversationRow | null = null;

  if (msg.phoneNumberId) {
    const { data, error } = await db
      .from("whatsapp_conversations")
      .upsert(
        { ...convBase, whatsapp_phone_number_id: msg.phoneNumberId },
        { onConflict: "contact_id" }
      )
      .select("id, automation_enabled, whatsapp_phone_number_id")
      .single();
    if (data) conv = data as ConversationRow;
    if (error) {
      // Migration 003 pas encore exécutée : on continue sans casser le flux.
      console.warn("[engine] phone_number_id non enregistré (migration 003 ?):", error.message);
    }
  }

  if (!conv) {
    const { data, error } = await db
      .from("whatsapp_conversations")
      .upsert(convBase, { onConflict: "contact_id" })
      .select("id, automation_enabled")
      .single();
    if (error) console.warn("[engine] upsert conversation:", error.message);
    if (data) conv = data as ConversationRow;
  }

  console.log("[engine] conv:", conv, "error si absent");
  if (!conv) {
    console.log("[engine] conv null, abandon");
    return;
  }

  const replyPhoneNumberId = conv.whatsapp_phone_number_id || msg.phoneNumberId || undefined;

  // 4. Stocker le message entrant (idempotence)
  const { error: insertErr } = await db.from("whatsapp_messages").insert({
    conversation_id:     conv.id,
    external_message_id: msg.messageId,
    direction:           "inbound",
    content:             msg.text,
    delivery_status:     "delivered",
  });

  if (insertErr?.code === "23505") return; // déjà traité

  // 4bis. Alimenter le lead (même en mode humain, pour ne rien perdre)
  await captureLead(db, contact.id, msg.text);

  await markMessageRead(msg.messageId, replyPhoneNumberId).catch(() => null);

  // 5. Mode AVAILABLE → silence
  if (mode === "AVAILABLE") return;

  // 6. Automation désactivée → silence (prise en main humaine)
  if (!conv.automation_enabled || !autoReply) return;

  // 7. Récupérer l'historique de la conversation (20 derniers messages,
  //    sans le message entrant courant qui vient d'être inséré)
  const { data: historyRows } = await db
    .from("whatsapp_messages")
    .select("external_message_id, direction, content")
    .eq("conversation_id", conv.id)
    .order("created_at", { ascending: false })
    .limit(21);

  const history = (historyRows ?? [])
    .slice()
    .reverse()
    .filter(m => m.external_message_id !== msg.messageId)
    .slice(-20);

  // 8. Générer la réponse
  const result = await buildReply(msg.text, mode, toHistory(history));
  if (!result) return;
  const reply = result.text;

  // 8bis. Journaliser les questions non couvertes (fallback ou LLM incertain)
  if (result.source === "fallback" || (result.source === "llm" && isUncertainReply(reply))) {
    await logUnansweredQuestion(db, {
      contactId: contact.id,
      conversationId: conv.id,
      question: msg.text,
      reply,
      source: result.source,
    });
  }

  // 9. Envoyer
  console.log("[engine] envoi réponse:", reply.substring(0, 50));
  const sent = await sendTextMessage(phone, reply, replyPhoneNumberId);
  console.log("[engine] envoi résultat:", sent);
  if (!sent) return;

  // 10. Stocker la réponse bot
  await db.from("whatsapp_messages").insert({
    conversation_id: conv.id,
    direction:       "outbound_bot",
    content:         reply,
    delivery_status: "sent",
  });
}

async function buildReply(
  text: string,
  mode: ConversationMode,
  history: ChatMessage[]
): Promise<ReplyResult | null> {
  const lower = text.toLowerCase().trim();

  // Salutation sur premier message (historique vide) → accueil statique rapide
  if (history.length === 0 && /^(bonjour|bonsoir|salut|hello|hi|coucou|bjr)/.test(lower)) {
    return {
      text: buildWelcomeMessage(mode === "AVAILABLE" ? "BUSY" : mode),
      source: "welcome",
    };
  }

  // LLM Groq pour tout le reste
  const llmMode = mode === "AVAILABLE" ? "BUSY" : mode;
  const llmReply = await generateLLMReply(text, history, llmMode);
  if (llmReply) return { text: llmReply, source: "llm" };

  // Secours local : réponse directe de la base de connaissances (sans LLM)
  const direct = findDirectAnswer(text);
  if (direct) return { text: direct.answer, source: "faq" };

  // Dernier recours si Groq est indisponible et la question inconnue
  return {
    text:
      mode === "OFFLINE"
        ? "Merci pour votre message 🙏 Jean-Noël Géhy vous répondra dès que possible. Vous pouvez aussi prendre RDV en ligne : https://isiimpact.com/rendez-vous"
        : "Je transmets votre message à l'équipe ISI Impact 📨 Pour une réponse rapide : https://isiimpact.com/contact",
    source: "fallback",
  };
}

export function isHumanEcho(entry: Record<string, unknown>): boolean {
  try {
    const changes = (entry as { changes?: unknown }).changes;
    if (!Array.isArray(changes)) return false;
    for (const change of changes) {
      const messages = (change as { value?: { messages?: unknown } })?.value?.messages;
      if (!Array.isArray(messages)) continue;
      for (const m of messages) {
        const message = m as { context?: { from?: string }; type?: string };
        if (message?.context?.from && message?.type) return true;
      }
    }
  } catch { /* */ }
  return false;
}
