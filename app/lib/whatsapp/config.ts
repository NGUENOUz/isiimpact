// app/lib/whatsapp/config.ts
// Lecture stricte des variables d'environnement WhatsApp

export function getWhatsAppConfig() {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken   = process.env.WHATSAPP_ACCESS_TOKEN;
  const appSecret     = process.env.WHATSAPP_APP_SECRET;
  const verifyToken   = process.env.WHATSAPP_VERIFY_TOKEN;

  if (!phoneNumberId || !accessToken || !appSecret || !verifyToken) {
    throw new Error(
      "Variables d'environnement WhatsApp manquantes : WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN, WHATSAPP_APP_SECRET, WHATSAPP_VERIFY_TOKEN"
    );
  }

  return { phoneNumberId, accessToken, appSecret, verifyToken };
}

export const WHATSAPP_API_VERSION = "v21.0";
export const WHATSAPP_API_BASE    = `https://graph.facebook.com/${WHATSAPP_API_VERSION}`;
