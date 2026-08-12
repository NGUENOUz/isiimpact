import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase";

// GET /api/admin/blocked — Récupérer les dates bloquées
export async function GET() {
  const { data, error } = await supabase
    .from("blocked_dates")
    .select("*")
    .order("blocked_date");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ blocked: data });
}

// POST /api/admin/blocked — Bloquer une date
export async function POST(request: Request) {
  const body = await request.json();
  const { blocked_date, reason } = body;

  if (!blocked_date) {
    return NextResponse.json({ error: "blocked_date est requis." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("blocked_dates")
    .insert({ blocked_date, reason: reason || null })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, blocked: data });
}

// DELETE /api/admin/blocked — Débloquer une date
export async function DELETE(request: Request) {
  const body = await request.json();
  const { id } = body;

  const { error } = await supabase.from("blocked_dates").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
