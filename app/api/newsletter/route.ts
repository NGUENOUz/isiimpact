import { NextResponse } from "next/server";
import { syncContact } from "@/app/lib/systemeio";

const NEWSLETTER_TAG = "Newsletter ISI Impact";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Veuillez saisir une adresse e-mail valide." },
        { status: 400 }
      );
    }

    const result = await syncContact({
      email,
      // On ajoute le tag sans le retirer : un contact déjà inscrit ne reçoit pas
      // à nouveau l'e-mail de bienvenue à chaque soumission du formulaire.
      tags: [NEWSLETTER_TAG],
    });

    if (!result.contactId) {
      return NextResponse.json(
        {
          error:
            "Impossible d'enregistrer votre e-mail pour le moment. Réessayez plus tard.",
        },
        { status: 502 }
      );
    }

    if (result.failedTags.length > 0) {
      console.error(
        "Newsletter Systeme.io : tag non appliqué",
        result.failedTags
      );
    }

    return NextResponse.json({
      success: true,
      message: "Inscription confirmée.",
      emailConfirmation: result.failedTags.length === 0,
    });
  } catch (error) {
    console.error("Newsletter API Error:", error);

    return NextResponse.json(
      {
        error:
          "Le service d'inscription est momentanément indisponible. Réessayez plus tard.",
      },
      { status: 500 }
    );
  }
}
