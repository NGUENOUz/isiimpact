// app/api/webhooks/whatsapp/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getWhatsAppConfig } from "@/app/lib/whatsapp/config";
import { verifyWebhookSignature } from "@/app/lib/whatsapp/security";
import { processInboundMessage } from "@/app/lib/whatsapp/engine";

// GET — Vérification du webhook par Meta
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const mode      = searchParams.get("hub.mode");
  const token     = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const { verifyToken } = getWhatsAppConfig();

  if (mode === "subscribe" && token === verifyToken && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

interface WhatsAppWebhookMessage {
  id: string;
  from: string;
  type: string;
  text?: { body?: string };
}

interface WhatsAppWebhookContact {
  wa_id?: string;
  profile?: { name?: string };
}

interface WhatsAppWebhookValue {
  metadata?: { phone_number_id?: string; display_phone_number?: string };
  messages?: WhatsAppWebhookMessage[];
  contacts?: WhatsAppWebhookContact[];
}

interface WhatsAppWebhookPayload {
  entry?: { changes?: { value?: WhatsAppWebhookValue }[] }[];
}

// POST — Réception des événements WhatsApp
export async function POST(req: NextRequest) {
  const rawBody   = await req.text();
  const signature = req.headers.get("x-hub-signature-256");

  // Bypass signature si SKIP_WEBHOOK_SIGNATURE=true (debug uniquement)
  const skipSig = process.env.SKIP_WEBHOOK_SIGNATURE === "true";
  if (!skipSig && !verifyWebhookSignature(rawBody, signature)) {
    console.error("[WhatsApp webhook] Invalid signature", { signature });
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: WhatsAppWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as WhatsAppWebhookPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  console.log("[WhatsApp webhook] payload reçu:", JSON.stringify(payload, null, 2));

  // Traitement direct (sans after() pour compatibilité Vercel)
  try {
    const entries = payload?.entry ?? [];
    for (const entry of entries) {
      const changes = entry?.changes ?? [];
      for (const change of changes) {
        const value    = change?.value;
        const messages = value?.messages ?? [];
        const contacts = value?.contacts ?? [];
        const metadata = value?.metadata;
        const phoneNumberId = metadata?.phone_number_id;

        console.log("[WhatsApp webhook] messages trouvés:", messages.length);

        for (const message of messages) {
          console.log("[WhatsApp webhook] traitement message:", message.id, message.type, message.from);

          if (message.type !== "text") {
            console.log("[WhatsApp webhook] type ignoré:", message.type);
            continue;
          }

          const displayName = contacts.find(
            (c: WhatsAppWebhookContact) => c.wa_id === message.from
          )?.profile?.name;

          console.log("[WhatsApp webhook] appel processInboundMessage pour:", message.from, "via", phoneNumberId);

          await processInboundMessage({
            from:          message.from,
            messageId:     message.id,
            text:          message.text?.body ?? "",
            displayName,
            phoneNumberId,
          });

          console.log("[WhatsApp webhook] processInboundMessage terminé");
        }
      }
    }
  } catch (err) {
    console.error("[WhatsApp webhook] processing error:", err);
  }

  return NextResponse.json({ status: "ok" }, { status: 200 });
}
