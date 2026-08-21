import { NextResponse } from "next/server";
import { fetchSystemeApi } from "@/app/lib/systemeio";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, situation } = body;

    if (!firstName || !email || !phone) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires (prénom, email, WhatsApp)." },
        { status: 400 }
      );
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
      const tagsRes = await fetchSystemeApi("/tags");
      let tagId = tagsRes.data?.items?.find(
        (t: any) => t.name.toLowerCase() === "lead magnet - guide gratuit"
      )?.id;

      if (!tagId) {
        const newTagRes = await fetchSystemeApi("/tags", {
          method: "POST",
          body: JSON.stringify({ name: "Lead Magnet - Guide Gratuit" }),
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
