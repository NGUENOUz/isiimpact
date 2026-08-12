import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase";

// GET /api/availability?date=2026-08-15
// Retourne les créneaux disponibles pour une date donnée (heure Rome → UTC → local visiteur)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date"); // format: YYYY-MM-DD

  if (!date) {
    return NextResponse.json({ error: "Le paramètre 'date' est requis." }, { status: 400 });
  }

  // Trouver le jour de la semaine (0=Lun, 1=Mar... 6=Dim)
  const d = new Date(date + "T12:00:00");
  const jsDay = d.getDay(); // 0=Dim, 1=Lun...
  const dayOfWeek = jsDay === 0 ? 6 : jsDay - 1; // Convertir en 0=Lun

  // 1. Vérifier si la date est bloquée
  const { data: blocked } = await supabase
    .from("blocked_dates")
    .select("id")
    .eq("blocked_date", date)
    .single();

  if (blocked) {
    return NextResponse.json({ slots: [], blocked: true });
  }

  // 2. Récupérer les créneaux du jour
  const { data: slots, error } = await supabase
    .from("availability_slots")
    .select("*")
    .eq("day_of_week", dayOfWeek)
    .eq("is_active", true)
    .order("start_time");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // 3. Récupérer les réservations déjà prises ce jour
  const { data: bookings } = await supabase
    .from("bookings")
    .select("start_time_rome")
    .eq("booking_date", date)
    .neq("status", "cancelled");

  const bookedTimes = new Set((bookings || []).map((b: any) => b.start_time_rome));

  // 4. Générer les créneaux individuels (en heure de Rome)
  const availableSlots: { time: string; sessionType: string; slotId: string }[] = [];

  for (const slot of slots || []) {
    const [startH, startM] = slot.start_time.split(":").map(Number);
    const [endH, endM] = slot.end_time.split(":").map(Number);
    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;
    const duration = slot.duration_minutes || 45;

    for (let m = startMinutes; m + duration <= endMinutes; m += duration) {
      const hh = String(Math.floor(m / 60)).padStart(2, "0");
      const mm = String(m % 60).padStart(2, "0");
      const timeStr = `${hh}:${mm}`;

      if (!bookedTimes.has(timeStr)) {
        availableSlots.push({
          time: timeStr,
          sessionType: slot.session_type,
          slotId: slot.id,
        });
      }
    }
  }

  return NextResponse.json({ slots: availableSlots, date, dayOfWeek });
}
