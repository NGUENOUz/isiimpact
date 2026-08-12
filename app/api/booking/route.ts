import { NextResponse } from "next/server";
import { fetchSystemeApi } from "@/app/lib/systemeio";

// Helper pour s'assurer qu'un champ personnalisé existe dans Systeme.io
async function ensureCustomFields() {
  const customFieldsToEnsure = [
    { slug: "service_souhaite", fieldName: "Service souhaité" },
    { slug: "date_rendez_vous", fieldName: "Date du rendez-vous" },
    { slug: "heure_rendez_vous", fieldName: "Heure du rendez-vous" },
    { slug: "notes_objectif", fieldName: "Objectif de l'échange" },
  ];

  // Récupérer les champs existants
  const existingFieldsRes = await fetchSystemeApi("/contact_fields");
  const existingSlugs = new Set(
    existingFieldsRes.data?.items?.map((f: any) => f.slug) || []
  );

  for (const field of customFieldsToEnsure) {
    if (!existingSlugs.has(field.slug)) {
      await fetchSystemeApi("/contact_fields", {
        method: "POST",
        body: JSON.stringify(field),
      });
    }
  }
}

// Helper pour s'assurer qu'un Tag existe et obtenir son ID
async function ensureTag(tagName: string): Promise<number | null> {
  const tagsRes = await fetchSystemeApi("/tags");
  const existingTags = tagsRes.data?.items || [];
  
  const found = existingTags.find((t: any) => t.name.toLowerCase() === tagName.toLowerCase());
  if (found) return found.id;

  // Créer le tag s'il n'existe pas
  const newTagRes = await fetchSystemeApi("/tags", {
    method: "POST",
    body: JSON.stringify({ name: tagName }),
  });

  return newTagRes.data?.id || null;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, firstName, lastName, phone, serviceId, serviceName, date, time, notes } = body;

    if (!email || !firstName || !lastName) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires (prénom, nom, email)." },
        { status: 400 }
      );
    }

    // 1. S'assurer que les champs personnalisés nécessaires existent dans Systeme.io
    await ensureCustomFields();

    // 2. Préparer le payload avec tous les champs standard + personnalisés
    const contactPayload = {
      email,
      locale: "fr",
      fields: [
        { slug: "first_name", value: firstName },
        { slug: "surname", value: lastName },
        ...(phone ? [{ slug: "phone_number", value: phone }] : []),
        { slug: "service_souhaite", value: serviceName },
        { slug: "date_rendez_vous", value: date },
        { slug: "heure_rendez_vous", value: time },
        ...(notes ? [{ slug: "notes_objectif", value: notes }] : []),
      ],
    };

    // 3. Créer ou mettre à jour le contact
    const contactResult = await fetchSystemeApi("/contacts", {
      method: "POST",
      body: JSON.stringify(contactPayload),
    });

    if (!contactResult.success) {
      return NextResponse.json(
        { 
          error: `Erreur Systeme.io (${contactResult.status}): ${contactResult.error}`,
          details: contactResult.violations 
        },
        { status: contactResult.status || 400 }
      );
    }

    const contactId = contactResult.data?.id;

    // 4. Assigner le tag du service au contact
    if (contactId) {
      const tagName = `RDV - ${serviceName}`;
      const tagId = await ensureTag(tagName);

      if (tagId) {
        await fetchSystemeApi(`/contacts/${contactId}/tags`, {
          method: "POST",
          body: JSON.stringify({ tagId }),
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: "Rendez-vous réservé avec succès !",
      booking: {
        contactId,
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
