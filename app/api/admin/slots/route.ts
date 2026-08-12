import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase";

// GET /api/admin/slots — Récupérer tous les créneaux de disponibilité
export async function GET() {
  const { data, error } = await supabase
    .from("availability_slots")
    .select("*")
    .order("day_of_week")
    .order("start_time");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ slots: data });
}

// POST /api/admin/slots — Créer un nouveau créneau
export async function POST(request: Request) {
  const body = await request.json();
  const { day_of_week, start_time, end_time, duration_minutes, session_type } = body;

  if (day_of_week === undefined || !start_time || !end_time) {
    return NextResponse.json({ error: "day_of_week, start_time et end_time sont requis." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("availability_slots")
    .insert({
      day_of_week,
      start_time,
      end_time,
      duration_minutes: duration_minutes || 45,
      session_type: session_type || "Coaching individuel",
      is_active: true,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, slot: data });
}

// PATCH /api/admin/slots — Activer/désactiver un créneau
export async function PATCH(request: Request) {
  const body = await request.json();
  const { id, is_active } = body;

  const { data, error } = await supabase
    .from("availability_slots")
    .update({ is_active })
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, slot: data });
}

// DELETE /api/admin/slots — Supprimer un créneau
export async function DELETE(request: Request) {
  const body = await request.json();
  const { id } = body;

  const { error } = await supabase.from("availability_slots").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
