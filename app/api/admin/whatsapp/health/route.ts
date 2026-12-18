// app/api/admin/whatsapp/health/route.ts
// Diagnostic de la configuration WhatsApp (token + numéro) et de l'assistant.
// Ne renvoie jamais les secrets. Ouvrir /api/admin/whatsapp/health dans le navigateur.
import { NextResponse } from "next/server";
import { checkWhatsAppCredentials } from "@/app/lib/whatsapp/client";

export const dynamic = "force-dynamic";

const ASSISTANT_VERSION = "kb-2026-12-18";
const DEFAULT_GROQ_MODEL = "openai/gpt-oss-120b";

function assistantInfo() {
  return {
    assistantVersion: ASSISTANT_VERSION,
    groqConfigured: Boolean(process.env.GROQ_API_KEY?.trim()),
    groqModel: process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_MODEL,
    whatsappEnvPresent: Boolean(
      process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() &&
      process.env.WHATSAPP_ACCESS_TOKEN?.trim()
    ),
  };
}

export async function GET() {
  try {
    const result = await checkWhatsAppCredentials();
    return NextResponse.json(
      { ...assistantInfo(), ...result },
      { status: result.ok ? 200 : 502 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ...assistantInfo(),
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}
