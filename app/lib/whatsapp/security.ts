// app/lib/whatsapp/security.ts
import { createHmac, timingSafeEqual } from "crypto";
import { getWhatsAppConfig } from "./config";

export function verifyWebhookSignature(
  rawBody: string,
  signature: string | null
): boolean {
  if (!signature) return false;

  const { appSecret } = getWhatsAppConfig();
  const expected = "sha256=" + createHmac("sha256", appSecret)
    .update(rawBody, "utf8")
    .digest("hex");

  try {
    return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  } catch {
    return false;
  }
}
