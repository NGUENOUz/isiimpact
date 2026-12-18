// app/api/admin/whatsapp/conversations/route.ts
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/app/lib/supabase";

// GET — Liste des conversations avec contact + dernier message
export async function GET() {
  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("whatsapp_conversations")
    .select(`
      id, status, automation_enabled, human_handoff_reason,
      last_message_at, last_inbound_at, created_at,
      whatsapp_contacts ( id, phone_number, display_name, email ),
      whatsapp_messages ( id, direction, content, delivery_status, created_at )
    `)
    .order("last_message_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ conversations: data });
}

// PATCH — Toggle automation_enabled sur une conversation
export async function PATCH(req: Request) {
  const { id, automation_enabled, status } = await req.json();
  if (!id) return NextResponse.json({ error: "id requis" }, { status: 400 });

  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (automation_enabled !== undefined) update.automation_enabled = automation_enabled;
  if (status !== undefined) update.status = status;

  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("whatsapp_conversations")
    .update(update)
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
