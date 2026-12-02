import { NextResponse } from "next/server";
export const dynamic = 'force-dynamic';
import { getSupabaseAdmin } from "@/app/lib/supabase";

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();

    const [
      { count: pendingBookings },
      { count: confirmedBookings },
      { count: activeSlots },
      { count: totalWebinars },
      { count: activeWebinars },
      { count: webinarParticipants },
      { count: totalEbooks },
      { count: activeEbooks },
      { count: ebookParticipants }
    ] = await Promise.all([
      supabase.from("bookings").select("*", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("bookings").select("*", { count: "exact", head: true }).eq("status", "confirmed"),
      supabase.from("weekly_slots").select("*", { count: "exact", head: true }).eq("is_active", true),
      
      supabase.from("webinars").select("*", { count: "exact", head: true }),
      supabase.from("webinars").select("*", { count: "exact", head: true }).eq("is_active", true),
      supabase.from("webinar_participants").select("*", { count: "exact", head: true }),
      
      supabase.from("lead_magnets").select("*", { count: "exact", head: true }),
      supabase.from("lead_magnets").select("*", { count: "exact", head: true }).eq("is_active", true),
      supabase.from("lead_magnet_participants").select("*", { count: "exact", head: true })
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        bookings: {
          pending: pendingBookings || 0,
          confirmed: confirmedBookings || 0,
        },
        slots: {
          active: activeSlots || 0,
        },
        webinars: {
          total: totalWebinars || 0,
          active: activeWebinars || 0,
          participants: webinarParticipants || 0,
        },
        ebooks: {
          total: totalEbooks || 0,
          active: activeEbooks || 0,
          downloads: ebookParticipants || 0,
        }
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
