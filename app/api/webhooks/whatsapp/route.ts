// app/api/webhooks/whatsapp/route.ts
import { NextRequest, NextResponse } from "next/server";
import { after } from "next/server";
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

// POST — Réception des événements WhatsApp
export async function POST(req: NextRequest) {
  const rawBody  = await req.text();
  const signature = req.headers.get("x-hub-signature-256");

  // Valider la signature HMAC (bypass si SKIP_WEBHOOK_SIGNATURE=true pour debug)
  const skipSig = process.env.SKIP_WEBHOOK_SIGNATURE === "true";
  if (!skipSig && !verifyWebhookSignature(rawBody, signature)) {
    console.error("[WhatsApp webhook] Invalid signature", { signature });
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: any;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // ACK immédiat à Meta (< 5s requis)
  // Traitement asynchrone via after()
  after(async () => {
    try {
      console.log("[WhatsApp webhook] payload reçu:", JSON.stringify(payload, null, 2));
      const entries = payload?.entry ?? [];
      for (const entry of entries) {
        const changes = entry?.changes ?? [];
        for (const change of changes) {
          const value    = change?.value;
          const messages = value?.messages ?? [];
          const contacts = value?.contacts ?? [];

          for (const message of messages) {
            if (message.type !== "text") continue;

            const displayName = contacts.find(
              (c: any) => c.wa_id === message.from
            )?.profile?.name;

            await processInboundMessage({
              from: message.from,
              messageId: message.id,
              text: message.text?.body ?? "",
              displayName,
            });
          }
        }
      }
    } catch (err) {
      console.error("[WhatsApp webhook] processing error:", err);
    }
  });

  return NextResponse.json({ status: "ok" }, { status: 200 });
}
