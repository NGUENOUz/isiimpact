// app/api/admin/whatsapp/health/route.ts
// Diagnostic de la configuration WhatsApp (token + numéro).
// Ne renvoie jamais le token. Ouvrir /api/admin/whatsapp/health dans le navigateur.
import { NextResponse } from "next/server";
import { checkWhatsAppCredentials } from "@/app/lib/whatsapp/client";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await checkWhatsAppCredentials();
    return NextResponse.json(result, { status: result.ok ? 200 : 502 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}
