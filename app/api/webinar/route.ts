import { NextResponse } from "next/server";
import { fetchSystemeApi } from "@/app/lib/systemeio";
import { supabase } from "@/app/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, role, tagId: bodyTagId, webinarId } = body;

    if (!firstName || !email || !phone) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires (prénom, email, WhatsApp)." },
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

    // 1. Enregistrer le contact sur Systeme.io
    const contactPayload = {
      email,
      locale: "fr",
      fields: [
        { slug: "first_name", value: firstName },
        { slug: "surname", value: lastName || "" },
        { slug: "phone_number", value: phone },
        ...(role ? [{ slug: "situation", value: role }] : []),
      ],
    };

    const contactResult = await fetchSystemeApi("/contacts", {
      method: "POST",
      body: JSON.stringify(contactPayload),
    });

    // 2. Taguer le contact comme "Webinaire - Inscription"
    if (contactResult.success && contactResult.data?.id) {
      const contactId = contactResult.data.id;

      let tagId = bodyTagId;

      if (!tagId) {
        const tagsRes = await fetchSystemeApi("/tags");
        tagId = tagsRes.data?.items?.find(
          (t: any) => t.name.toLowerCase() === "webinaire - inscription"
        )?.id;

        if (!tagId) {
          const newTagRes = await fetchSystemeApi("/tags", {
            method: "POST",
            body: JSON.stringify({ name: "Webinaire - Inscription" }),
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
      message: "Inscription au webinaire réussie !",
    });
  } catch (error) {
    console.error("Webinar API Error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'inscription au webinaire." },
      { status: 500 }
    );
  }
}
