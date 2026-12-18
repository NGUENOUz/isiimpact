// app/api/admin/whatsapp/reply/route.ts
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/app/lib/supabase";
import { sendTextMessage } from "@/app/lib/whatsapp/client";

export async function POST(req: Request) {
  const { conversationId, message } = await req.json();

  if (!conversationId || !message?.trim()) {
    return NextResponse.json({ error: "conversationId et message requis" }, { status: 400 });
  }

  const db = getSupabaseAdmin();

  // Récupérer le numéro du contact
  const { data: conv } = await db
    .from("whatsapp_conversations")
    .select("id, whatsapp_contacts ( phone_number )")
    .eq("id", conversationId)
    .single();

  if (!conv) return NextResponse.json({ error: "Conversation introuvable" }, { status: 404 });

  const phone = (conv as any).whatsapp_contacts?.phone_number;
  if (!phone) return NextResponse.json({ error: "Numéro introuvable" }, { status: 404 });

  // Envoyer via WhatsApp Cloud API
  const sent = await sendTextMessage(phone, message.trim());
  if (!sent) return NextResponse.json({ error: "Échec envoi WhatsApp" }, { status: 502 });

  // Stocker le message
  const { data, error } = await db.from("whatsapp_messages").insert({
    conversation_id: conversationId,
    direction: "outbound_human",
    content: message.trim(),
    delivery_status: "sent",
  }).select().single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Désactiver l'automation sur cette conversation (prise en main humaine)
  await db.from("whatsapp_conversations")
    .update({ automation_enabled: false, human_handoff_reason: "Réponse manuelle admin", updated_at: new Date().toISOString() })
    .eq("id", conversationId);

  return NextResponse.json({ success: true, message: data });
}
