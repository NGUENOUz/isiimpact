// app/lib/whatsapp/client.ts
import { getWhatsAppCredentials, WHATSAPP_API_BASE } from "./config";

interface MetaErrorBody {
  error?: {
    message?: string;
    code?: number;
    error_subcode?: number;
    type?: string;
    fbtrace_id?: string;
  };
}

async function callApi(path: string, body: object, phoneNumberIdOverride?: string): Promise<boolean> {
  const { accessToken } = getWhatsAppCredentials(phoneNumberIdOverride);
  const res = await fetch(`${WHATSAPP_API_BASE}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as MetaErrorBody;
    console.error("[WhatsApp client] API error", res.status, err);

    if (res.status === 401 || err?.error?.code === 190) {
      console.error(
        "[WhatsApp client] Token WhatsApp invalide ou expiré (code 190). " +
        "Générez un nouveau WHATSAPP_ACCESS_TOKEN permanent (utilisateur système) " +
        "et mettez-le à jour dans les variables d'environnement Vercel, puis redéployez."
      );
    }
  }
  return res.ok;
}

export async function sendTextMessage(
  to: string,
  text: string,
  phoneNumberIdOverride?: string
): Promise<boolean> {
  const { phoneNumberId } = getWhatsAppCredentials(phoneNumberIdOverride);
  return callApi(
    `/${phoneNumberId}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body: text },
    },
    phoneNumberId
  );
}

export async function markMessageRead(
  messageId: string,
  phoneNumberIdOverride?: string
): Promise<boolean> {
  const { phoneNumberId } = getWhatsAppCredentials(phoneNumberIdOverride);
  return callApi(
    `/${phoneNumberId}/messages`,
    {
      messaging_product: "whatsapp",
      status: "read",
      message_id: messageId,
    },
    phoneNumberId
  );
}

export interface WhatsAppCheckResult {
  ok: boolean;
  status: number;
  phoneNumberId: string;
  data?: unknown;
  error?: MetaErrorBody["error"];
}

/**
 * Diagnostic : vérifie que le token permet bien d'accéder au numéro WhatsApp.
 * Ne renvoie jamais le token lui-même.
 */
export async function checkWhatsAppCredentials(): Promise<WhatsAppCheckResult> {
  const { accessToken, phoneNumberId } = getWhatsAppCredentials();
  const url =
    `${WHATSAPP_API_BASE}/${phoneNumberId}` +
    `?fields=verified_name,display_phone_number,quality_rating`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;

  if (!res.ok) {
    const err = (json as MetaErrorBody).error;
    return {
      ok: false,
      status: res.status,
      phoneNumberId,
      error: err ?? { message: "Réponse invalide de l'API Meta" },
    };
  }

  return { ok: true, status: res.status, phoneNumberId, data: json };
}
