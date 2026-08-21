import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase";
import { fetchSystemeApi } from "@/app/lib/systemeio";

// POST /api/bookings — Créer une réservation
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      visitorName,
      visitorEmail,
      visitorPhone,
      visitorTimezone,
      sessionType,
      bookingDate,
      startTimeRome,
      message,
    } = body;

    if (!visitorName || !visitorEmail || !bookingDate || !startTimeRome) {
      return NextResponse.json(
        { error: "Champs obligatoires manquants (nom, email, date, heure)." },
        { status: 400 }
      );
    }

    // Vérifier que le créneau n'est pas déjà pris
    const { data: existing } = await supabase
      .from("bookings")
      .select("id")
      .eq("booking_date", bookingDate)
      .eq("start_time_rome", startTimeRome)
      .neq("status", "cancelled")
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "Ce créneau vient d'être réservé par quelqu'un d'autre. Veuillez en choisir un autre." },
        { status: 409 }
      );
    }

    // Créer la réservation
    const { data, error } = await supabase
      .from("bookings")
      .insert({
        visitor_name: visitorName,
        visitor_email: visitorEmail,
        visitor_phone: visitorPhone || null,
        visitor_timezone: visitorTimezone || "Europe/Rome",
        session_type: sessionType || "Coaching individuel",
        booking_date: bookingDate,
        start_time_rome: startTimeRome,
        message: message || null,
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // --- SYSTEME.IO INTEGRATION ---
    try {
      // 1. Inscrire le contact sur Systeme.io
      const contactPayload = {
        email: visitorEmail,
        locale: "fr",
        fields: [
          { slug: "first_name", value: visitorName },
          ...(visitorPhone ? [{ slug: "phone_number", value: visitorPhone }] : []),
        ],
      };

      const contactResult = await fetchSystemeApi("/contacts", {
        method: "POST",
        body: JSON.stringify(contactPayload),
      });

      // 2. Taguer le contact comme "Rendez-vous - Réservé"
      if (contactResult.success && contactResult.data?.id) {
        const contactId = contactResult.data.id;

        const tagsRes = await fetchSystemeApi("/tags");
        let tagId = tagsRes.data?.items?.find(
          (t: any) => t.name.toLowerCase() === "rendez-vous - réservé"
        )?.id;

        if (!tagId) {
          const newTagRes = await fetchSystemeApi("/tags", {
            method: "POST",
            body: JSON.stringify({ name: "Rendez-vous - Réservé" }),
          });
          tagId = newTagRes.data?.id;
        }

        if (tagId) {
          await fetchSystemeApi(`/contacts/${contactId}/tags`, {
            method: "POST",
            body: JSON.stringify({ tagId }),
          });
        }
      }
    } catch (sysErr) {
      console.error("Erreur synchronisation Systeme.io (Booking):", sysErr);
      // On ne bloque pas la réponse si Systeme.io échoue, le rdv est quand même pris dans Supabase.
    }
    // ------------------------------

    return NextResponse.json({
      success: true,
      message: "Votre rendez-vous a été enregistré avec succès !",
      booking: data,
    });
  } catch (err) {
    console.error("Booking error:", err);
    return NextResponse.json({ error: "Erreur interne." }, { status: 500 });
  }
}

// GET /api/bookings — Liste des réservations (admin)
export async function GET() {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("booking_date", { ascending: true })
    .order("start_time_rome", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bookings: data });
}

// PATCH /api/bookings — Mettre à jour le statut d'une réservation (admin)
export async function PATCH(request: Request) {
  const body = await request.json();
  const { id, status } = body;

  if (!id || !status) {
    return NextResponse.json({ error: "id et status requis." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, booking: data });
}
