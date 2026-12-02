import { NextResponse } from "next/server";
import { fetchSystemeApi } from "@/app/lib/systemeio";

interface SystemeTag {
  name: string;
}

interface SystemeContact {
  id: number;
  email?: string;
  registeredAt?: string;
  tags?: { name: string }[];
}

export async function GET() {
  const apiKey = process.env.SYSTEMEIO_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      configured: false,
      error: "Clé API Systeme.io non configurée",
    });
  }

  try {
    // Récupérer les tags
    const tagsResult = await fetchSystemeApi<SystemeTag[]>(`/tags?limit=100`);
    const tags = tagsResult.success ? tagsResult.data ?? [] : [];

    // Compter par tag
    const tagCounts: Record<string, number> = {};
    tags.forEach((tag) => {
      tagCounts[tag.name] = (tagCounts[tag.name] ?? 0) + 1;
    });

    // Identifier les tags pertinents
    const newsletterTagName = "Newsletter ISI Impact";
    const contactTagName = "Contact - Formulaire";

    let newsletterCount = 0;
    let contactFormCount = 0;

    if (newsletterTagName in tagCounts) {
      newsletterCount = tagCounts[newsletterTagName];
    }
    if (contactTagName in tagCounts) {
      contactFormCount = tagCounts[contactTagName];
    }

    // Récupérer les contacts récents
    const contactsResult = await fetchSystemeApi<SystemeContact[]>(`/contacts?limit=50`);
    const contacts = contactsResult.success ? contactsResult.data ?? [] : [];

    // Formater les récents contacts
    const recentContacts = contacts
      .sort((a: SystemeContact, b: SystemeContact) =>
        (Number(b.registeredAt) ?? 0) - (Number(a.registeredAt) ?? 0)
      )
      .slice(0, 10)
      .map((c: SystemeContact) => ({
        id: c.id,
        email: c.email || "Anonyme",
        tags: c.tags?.map((t: { name: string }) => t.name) || [],
        registeredAt: c.registeredAt,
      }));

    // Récupérer les stats Supabase
    const { supabase } = await import("@/app/lib/supabase");
    const { data: bookingsData, error: bookingsError } = await supabase
      .from("bookings")
      .select("status")
      .eq("status", "confirmed");
    const confirmedBookings = bookingsError ? 0 : (bookingsData?.length ?? 0);

    const { data: webinarData, error: webinarError } = await supabase
      .from("webinar_participants")
      .select("*");
    const webinarParticipants = webinarError ? 0 : (webinarData?.length ?? 0);

    const { data: ebookData, error: ebookError } = await supabase
      .from("lead_magnet_participants")
      .select("*");
    const leadMagnetParticipants = ebookError ? 0 : (ebookData?.length ?? 0);

    return NextResponse.json({
      configured: true,
      stats: {
        newsletterSubscribers: newsletterCount,
        bookingsConfirmed: confirmedBookings,
        webinarParticipants,
        leadMagnetDownloads: leadMagnetParticipants,
        contactFormSubmissions: contactFormCount,
      },
      tags: tagCounts,
      recentContacts,
    });
  } catch (error) {
    console.error("Erreur API admin email:", error);
    return NextResponse.json({
      configured: Boolean(apiKey),
      error: "Impossible de récupérer les statistiques",
    }, { status: 500 });
  }
}