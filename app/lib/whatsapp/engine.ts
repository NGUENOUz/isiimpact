// app/lib/whatsapp/engine.ts
import { getSupabaseAdmin } from "@/app/lib/supabase";
import { sendTextMessage, markMessageRead } from "./client";
import { buildWelcomeMessage } from "./knowledge";
import { generateLLMReply, type ChatMessage } from "./llm";

export type ConversationMode = "AVAILABLE" | "BUSY" | "OFFLINE";

interface InboundMessage {
  from: string;
  messageId: string;
  text: string;
  displayName?: string;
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

  // 3. Upsert conversation
  const { data: conv } = await db
    .from("whatsapp_conversations")
    .upsert(
      {
        contact_id: contact.id,
        last_message_at: new Date().toISOString(),
        last_inbound_at: new Date().toISOString(),
      },
      { onConflict: "contact_id" }
    )
    .select("id, automation_enabled")
    .single();

  console.log("[engine] conv:", conv, "error si absent");
  if (!conv) {
    console.log("[engine] conv null, abandon");
    return;
  }

  // 4. Stocker le message entrant (idempotence)
  const { error: insertErr } = await db.from("whatsapp_messages").insert({
    conversation_id:     conv.id,
    external_message_id: msg.messageId,
    direction:           "inbound",
    content:             msg.text,
    delivery_status:     "delivered",
  });

  if (insertErr?.code === "23505") return; // déjà traité

  await markMessageRead(msg.messageId).catch(() => null);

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
  const reply = await buildReply(msg.text, mode, toHistory(history));
  if (!reply) return;

  // 9. Envoyer
  console.log("[engine] envoi réponse:", reply.substring(0, 50));
  const sent = await sendTextMessage(phone, reply);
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
): Promise<string | null> {
  const lower = text.toLowerCase().trim();

  // Salutation sur premier message (historique vide) → accueil statique rapide
  if (history.length === 0 && /^(bonjour|bonsoir|salut|hello|hi|coucou|bjr)/.test(lower)) {
    return buildWelcomeMessage(mode === "AVAILABLE" ? "BUSY" : mode);
  }

  // LLM Groq pour tout le reste
  const llmMode = mode === "AVAILABLE" ? "BUSY" : mode;
  const llmReply = await generateLLMReply(text, history, llmMode);
  if (llmReply) return llmReply;

  // Fallback si Groq indisponible
  return mode === "OFFLINE"
    ? "Merci pour votre message 🙏 Jean-Noël Géhy vous répondra dès que possible. Vous pouvez aussi prendre RDV en ligne : https://isiimpact.com/rendez-vous"
    : "Je transmets votre message à l'équipe ISI Impact 📨 Pour une réponse rapide : https://isiimpact.com/contact";
}

export function isHumanEcho(entry: Record<string, unknown>): boolean {
  try {
    const changes = (entry as any).changes ?? [];
    for (const change of changes) {
      for (const m of change?.value?.messages ?? []) {
        if (m?.context?.from && m?.type) return true;
      }
    }
  } catch { /* */ }
  return false;
}
