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

const WEBINAR_TAG = "Webinaire - Inscription";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      role,
      tagId: bodyTagId,
      webinarId,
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

    if (webinarId) {
      const { error: dbError } = await supabase
        .from("webinar_participants")
        .insert({
          webinar_id: webinarId,
          first_name: firstName,
          last_name: lastName || null,
          email,
          phone,
          role: role || null,
        });

      if (dbError) {
        console.error("Erreur insertion base de données locale:", dbError);
        // On continue même s'il y a une erreur locale pour assurer l'inscription Systeme.io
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
        { slug: "situation", value: role || "" },
      ],
    });

    let emailConfirmation = false;

    // 2. Taguer le contact comme "Webinaire - Inscription"
    if (result.contactId) {
      if (bodyTagId) {
        // Tag spécifique au webinaire configuré en base : on le retire puis le
        // réajoute pour déclencher l'automatisation à chaque inscription.
        await removeTagById(result.contactId, bodyTagId);
        emailConfirmation = await addTagById(result.contactId, bodyTagId);
      } else {
        await removeTag(result.contactId, WEBINAR_TAG);
        emailConfirmation = await addTag(result.contactId, WEBINAR_TAG);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Inscription au webinaire réussie !",
      emailConfirmation,
    });
  } catch (error) {
    console.error("Webinar API Error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'inscription au webinaire." },
      { status: 500 }
    );
  }
}
