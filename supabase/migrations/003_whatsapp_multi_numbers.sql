-- ============================================================
-- ISI Impact — Support multi-numéros WhatsApp
-- À exécuter dans le SQL Editor du Dashboard Supabase
-- (après 002_whatsapp_unanswered.sql)
-- ============================================================

-- Mémorise le numéro business (phone_number_id Meta) qui a reçu le dernier message.
-- Permet de répondre depuis le bon numéro quand plusieurs numéros sont rattachés
-- à la même application / au même WhatsApp Business Account.
ALTER TABLE whatsapp_conversations
  ADD COLUMN IF NOT EXISTS whatsapp_phone_number_id TEXT;

CREATE INDEX IF NOT EXISTS idx_wa_conv_phone_number_id
  ON whatsapp_conversations(whatsapp_phone_number_id);
