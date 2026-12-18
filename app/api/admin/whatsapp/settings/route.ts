// app/api/admin/whatsapp/settings/route.ts
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/app/lib/supabase";

export async function GET() {
  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("whatsapp_settings")
    .select("*")
    .eq("id", 1)
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { mode, auto_reply } = body;

  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (mode !== undefined) update.mode = mode;
  if (auto_reply !== undefined) update.auto_reply = auto_reply;

  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("whatsapp_settings")
    .update(update)
    .eq("id", 1)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
