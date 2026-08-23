import { NextResponse } from "next/server";
import { fetchSystemeApi } from "@/app/lib/systemeio";
import { supabase } from "@/app/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, situation, tagId: bodyTagId, leadMagnetId } = body;

    if (!firstName || !email || !phone) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires (prénom, email, WhatsApp)." },
        { status: 400 }
      );
    }

    if (leadMagnetId) {
      const { error: dbError } = await supabase
        .from("lead_magnet_participants")
        .insert({
          lead_magnet_id: leadMagnetId,
          first_name: firstName,
          last_name: lastName || null,
          email,
          phone,
          situation: situation || null,
        });

      if (dbError) {
        console.error("Erreur insertion base de données locale:", dbError);
      }
    }

    // 1. Inscrire le contact sur Systeme.io
    const contactPayload = {
      email,
      locale: "fr",
      fields: [
        { slug: "first_name", value: firstName },
        { slug: "surname", value: lastName || "" },
        { slug: "phone_number", value: phone },
        ...(situation ? [{ slug: "situation", value: situation }] : []),
      ],
    };

    const contactResult = await fetchSystemeApi("/contacts", {
      method: "POST",
      body: JSON.stringify(contactPayload),
    });

    // 2. Taguer le contact comme "Lead Magnet"
    if (contactResult.success && contactResult.data?.id) {
      const contactId = contactResult.data.id;

      // Récupérer ou créer le tag Lead Magnet
      let tagId = bodyTagId;

      if (!tagId) {
        const tagsRes = await fetchSystemeApi("/tags");
        tagId = tagsRes.data?.items?.find(
          (t: any) => t.name.toLowerCase() === "lead magnet - téléchargement"
        )?.id;

        if (!tagId) {
          const newTagRes = await fetchSystemeApi("/tags", {
            method: "POST",
            body: JSON.stringify({ name: "Lead Magnet - Téléchargement" }),
          });
          tagId = newTagRes.data?.id;
        }
      }

      if (tagId) {
        await fetchSystemeApi(`/contacts/${contactId}/tags`, {
          method: "POST",
          body: JSON.stringify({ tagId }),
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: "Lead enregistré avec succès !",
    });
  } catch (error) {
    console.error("Lead Magnet API Error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'enregistrement de votre demande." },
      { status: 500 }
    );
  }
}
