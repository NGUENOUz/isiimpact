// app/lib/whatsapp/config.ts
// Lecture stricte des variables d'environnement WhatsApp

/**
 * Nettoie une variable d'environnement :
 * - supprime les espaces / retours à la ligne autour de la valeur
 * - supprime les guillemets collés par erreur lors du copier-coller
 * - supprime un éventuel préfixe "Bearer "
 */
function readEnv(name: string): string | undefined {
  const raw = process.env[name];
  if (!raw) return undefined;

  const cleaned = raw
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/^Bearer\s+/i, "")
    .trim();

  return cleaned.length > 0 ? cleaned : undefined;
}

/**
 * Identifiants minimum requis pour appeler la Cloud API.
 * Utilisé aussi par le diagnostic /health.
 */
export function getWhatsAppCredentials(phoneNumberIdOverride?: string) {
  const defaultPhoneNumberId = readEnv("WHATSAPP_PHONE_NUMBER_ID");
  const accessToken   = readEnv("WHATSAPP_ACCESS_TOKEN");
  const phoneNumberId = phoneNumberIdOverride?.trim() || defaultPhoneNumberId;

  if (!phoneNumberId || !accessToken) {
    throw new Error(
      "Variables d'environnement WhatsApp manquantes : WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN"
    );
  }

  return { phoneNumberId, accessToken };
}

export function getWhatsAppConfig() {
  const { phoneNumberId, accessToken } = getWhatsAppCredentials();
  const appSecret   = readEnv("WHATSAPP_APP_SECRET");
  const verifyToken = readEnv("WHATSAPP_VERIFY_TOKEN");

  if (!appSecret || !verifyToken) {
    throw new Error(
      "Variables d'environnement WhatsApp manquantes : WHATSAPP_APP_SECRET, WHATSAPP_VERIFY_TOKEN"
    );
  }

  return { phoneNumberId, accessToken, appSecret, verifyToken };
}

export const WHATSAPP_API_VERSION = "v21.0";
export const WHATSAPP_API_BASE    = `https://graph.facebook.com/${WHATSAPP_API_VERSION}`;
