// app/lib/whatsapp/client.ts
import { getWhatsAppConfig, WHATSAPP_API_BASE } from "./config";

async function callApi(path: string, body: object): Promise<boolean> {
  const { accessToken } = getWhatsAppConfig();
  const res = await fetch(`${WHATSAPP_API_BASE}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    console.error("[WhatsApp client] API error", res.status, err);
  }
  return res.ok;
}

export async function sendTextMessage(to: string, text: string): Promise<boolean> {
  const { phoneNumberId } = getWhatsAppConfig();
  return callApi(`/${phoneNumberId}/messages`, {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body: text },
  });
}

export async function markMessageRead(messageId: string): Promise<boolean> {
  const { phoneNumberId } = getWhatsAppConfig();
  return callApi(`/${phoneNumberId}/messages`, {
    messaging_product: "whatsapp",
    status: "read",
    message_id: messageId,
  });
}
