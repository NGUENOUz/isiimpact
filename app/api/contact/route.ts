import { NextResponse } from "next/server";
import {
  ensureContactFields,
  splitFullName,
  syncContact,
} from "@/app/lib/systemeio";

const CONTACT_TAG = "Contact - Formulaire";

const CONTACT_FIELDS = [
  { slug: "sujet_contact", fieldName: "Sujet du message" },
  { slug: "message_contact", fieldName: "Message du formulaire" },
];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const subject =
      typeof body.subject === "string" ? body.subject.trim() : "";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (!fullName || !email || !subject || !message) {
      return NextResponse.json(
        {
          error:
            "Veuillez remplir tous les champs obligatoires (nom, e-mail, objet, message).",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Veuillez saisir une adresse e-mail valide." },
        { status: 400 }
      );
    }

    await ensureContactFields(CONTACT_FIELDS);

    const { firstName, lastName } = splitFullName(fullName);

    const result = await syncContact({
      email,
      fields: [
        { slug: "first_name", value: firstName },
        { slug: "last_name", value: lastName },
        { slug: "phone_number", value: phone },
        { slug: "sujet_contact", value: subject },
        { slug: "message_contact", value: message },
      ],
      // Retiré puis réajouté : chaque nouveau message déclenche l'accusé de
      // réception et la notification à l'équipe ISI Impact.
      retriggerTags: [CONTACT_TAG],
    });

    if (!result.contactId) {
      return NextResponse.json(
        {
          error:
            "Impossible d'envoyer votre message pour le moment. Réessayez ou contactez-nous par WhatsApp.",
        },
        { status: 502 }
      );
    }

    if (result.failedTags.length > 0) {
      console.error("Contact Systeme.io : tag non appliqué", result.failedTags);
    }

    return NextResponse.json({
      success: true,
      message: "Votre message a bien été enregistré.",
      emailConfirmation: result.failedTags.length === 0,
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      {
        error:
          "Le service de contact est momentanément indisponible. Réessayez plus tard.",
      },
      { status: 500 }
    );
  }
}
