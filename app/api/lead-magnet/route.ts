import { NextResponse } from "next/server";
import {
  addTag,
  addTagById,
  ensureContactFields,
  removeTag,
  removeTagById,
  syncContact,
} from "@/app/lib/systemeio";
import { supabase } from "@/app/lib/supabase";

const LEAD_MAGNET_TAG = "Lead Magnet - Téléchargement";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      situation,
      tagId: bodyTagId,
      leadMagnetId,
    } = body;

    if (!firstName || !email || !phone) {
      return NextResponse.json(
        {
          error:
            "Veuillez remplir tous les champs obligatoires (prénom, email, WhatsApp).",
        },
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

    await ensureContactFields([
      { slug: "situation", fieldName: "Situation professionnelle" },
    ]);

    // 1. Créer ou mettre à jour le contact sur Systeme.io
    const result = await syncContact({
      email,
      fields: [
        { slug: "first_name", value: firstName },
        { slug: "last_name", value: lastName || "" },
        { slug: "phone_number", value: phone },
        { slug: "situation", value: situation || "" },
      ],
    });

    let emailConfirmation = false;

    // 2. Taguer le contact comme "Lead Magnet"
    if (result.contactId) {
      if (bodyTagId) {
        await removeTagById(result.contactId, bodyTagId);
        emailConfirmation = await addTagById(result.contactId, bodyTagId);
      } else {
        await removeTag(result.contactId, LEAD_MAGNET_TAG);
        emailConfirmation = await addTag(result.contactId, LEAD_MAGNET_TAG);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Lead enregistré avec succès !",
      emailConfirmation,
    });
  } catch (error) {
    console.error("Lead Magnet API Error:", error);
    return NextResponse.json(
      {
        error: "Erreur lors de l'enregistrement de votre demande.",
      },
      { status: 500 }
    );
  }
}
