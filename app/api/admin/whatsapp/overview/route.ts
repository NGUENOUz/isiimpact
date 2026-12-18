// app/api/admin/whatsapp/overview/route.ts
// Données du tableau de bord WhatsApp : réglages, statistiques, derniers leads,
// questions sans réponse. Ne bloque jamais si la migration 002 n'est pas passée.
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/app/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getSupabaseAdmin();

    const [
      settingsRes,
      conversationsRes,
      leadsCountRes,
      newLeadsCountRes,
      unansweredCountRes,
    ] = await Promise.all([
      db
        .from("whatsapp_settings")
        .select("mode, auto_reply, updated_at")
        .eq("id", 1)
        .maybeSingle(),
      db
        .from("whatsapp_conversations")
        .select("id, automation_enabled"),
      db
        .from("whatsapp_leads")
        .select("id", { count: "exact", head: true }),
      db
        .from("whatsapp_leads")
        .select("id", { count: "exact", head: true })
        .eq("status", "NEW"),
      db
        .from("whatsapp_unanswered_questions")
        .select("id", { count: "exact", head: true })
        .eq("resolved", false),
    ]);

    if (conversationsRes.error) {
      return NextResponse.json(
        { error: conversationsRes.error.message },
        { status: 500 }
      );
    }

    const conversations = conversationsRes.data ?? [];
    const botActive = conversations.filter(c => c.automation_enabled).length;

    let recentLeads: unknown[] = [];
    if (!leadsCountRes.error) {
      const { data, error } = await db
        .from("whatsapp_leads")
        .select(`
          id, status, service_interest, notes, created_at, updated_at,
          whatsapp_contacts ( display_name, phone_number, email )
        `)
        .order("updated_at", { ascending: false })
        .limit(6);
      if (!error && data) recentLeads = data;
    }

    const unansweredTableReady = !unansweredCountRes.error;
    let recentUnanswered: unknown[] = [];
    if (unansweredTableReady) {
      const { data, error } = await db
        .from("whatsapp_unanswered_questions")
        .select("id, question, source, created_at")
        .eq("resolved", false)
        .order("created_at", { ascending: false })
        .limit(6);
      if (!error && data) recentUnanswered = data;
    }

    return NextResponse.json({
      settings: {
        mode: settingsRes.data?.mode ?? "OFFLINE",
        auto_reply: settingsRes.data?.auto_reply ?? true,
        updated_at: settingsRes.data?.updated_at ?? null,
      },
      stats: {
        conversations: conversations.length,
        botActive,
        humanMode: conversations.length - botActive,
        leads: leadsCountRes.count ?? 0,
        newLeads: newLeadsCountRes.count ?? 0,
        unanswered: unansweredTableReady ? (unansweredCountRes.count ?? 0) : 0,
      },
      recentLeads,
      recentUnanswered,
      unansweredTableReady,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Erreur de chargement du tableau de bord",
      },
      { status: 500 }
    );
  }
}
