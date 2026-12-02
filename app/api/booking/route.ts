import { NextResponse } from "next/server";
import { ensureContactFields, syncContact } from "@/app/lib/systemeio";

const BOOKING_FIELDS = [
  { slug: "service_souhaite", fieldName: "Service souhaité" },
  { slug: "date_rendez_vous", fieldName: "Date du rendez-vous" },
  { slug: "heure_rendez_vous", fieldName: "Heure du rendez-vous" },
  { slug: "notes_objectif", fieldName: "Objectif de l'échange" },
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      email,
      firstName,
      lastName,
      phone,
      serviceName,
      date,
      time,
      notes,
    } = body;

    if (!email || !firstName || !lastName) {
      return NextResponse.json(
        {
          error:
            "Veuillez remplir tous les champs obligatoires (prénom, nom, email).",
        },
        { status: 400 }
      );
    }

    await ensureContactFields(BOOKING_FIELDS);

    const result = await syncContact({
      email,
      fields: [
        { slug: "first_name", value: firstName },
        { slug: "last_name", value: lastName },
        { slug: "phone_number", value: phone || "" },
        { slug: "service_souhaite", value: serviceName || "" },
        { slug: "date_rendez_vous", value: date || "" },
        { slug: "heure_rendez_vous", value: time || "" },
        { slug: "notes_objectif", value: notes || "" },
      ],
      retriggerTags: ["Rendez-vous - Réservé"],
      tags: serviceName ? [`RDV - ${serviceName}`] : [],
    });

    if (!result.contactId) {
      return NextResponse.json(
        {
          error:
            "Impossible d'enregistrer la réservation sur Systeme.io. Réessayez plus tard.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Rendez-vous réservé avec succès !",
      emailConfirmation: result.failedTags.length === 0,
      booking: {
        contactId: result.contactId,
        firstName,
        lastName,
        email,
        serviceName,
        date,
        time,
      },
    });
  } catch (error) {
    console.error("Booking API Error:", error);
    return NextResponse.json(
      { error: "Erreur interne lors de la réservation." },
      { status: 500 }
    );
  }
}
