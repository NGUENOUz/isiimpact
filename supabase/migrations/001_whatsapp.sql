-- ============================================================
-- ISI Impact — Tables WhatsApp
-- À exécuter dans le SQL Editor du Dashboard Supabase
-- ============================================================

-- 1. Paramètres globaux de l'assistant
CREATE TABLE IF NOT EXISTS whatsapp_settings (
  id            SERIAL PRIMARY KEY,
  mode          TEXT NOT NULL DEFAULT 'OFFLINE' CHECK (mode IN ('AVAILABLE','BUSY','OFFLINE')),
  auto_reply    BOOLEAN NOT NULL DEFAULT true,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Ligne unique de configuration
INSERT INTO whatsapp_settings (id, mode, auto_reply) VALUES (1, 'OFFLINE', true)
  ON CONFLICT (id) DO NOTHING;

-- 2. Contacts WhatsApp (un par numéro)
CREATE TABLE IF NOT EXISTS whatsapp_contacts (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number  TEXT NOT NULL UNIQUE,   -- format E.164 ex: +393751234567
  display_name  TEXT,
  email         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Conversations
CREATE TABLE IF NOT EXISTS whatsapp_conversations (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id           UUID NOT NULL REFERENCES whatsapp_contacts(id) ON DELETE CASCADE,
  status               TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','closed')),
  automation_enabled   BOOLEAN NOT NULL DEFAULT true,
  human_handoff_reason TEXT,
  last_message_at      TIMESTAMPTZ,
  last_inbound_at      TIMESTAMPTZ,   -- pour suivre la fenêtre 24h Meta
  created_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_wa_conv_contact ON whatsapp_conversations(contact_id);
CREATE INDEX IF NOT EXISTS idx_wa_conv_status  ON whatsapp_conversations(status);

-- 4. Messages
CREATE TABLE IF NOT EXISTS whatsapp_messages (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id     UUID NOT NULL REFERENCES whatsapp_conversations(id) ON DELETE CASCADE,
  external_message_id TEXT UNIQUE,    -- wamid de Meta — garantit l'idempotence
  direction           TEXT NOT NULL CHECK (direction IN ('inbound','outbound_bot','outbound_human')),
  content             TEXT NOT NULL,
  delivery_status     TEXT NOT NULL DEFAULT 'sent' CHECK (delivery_status IN ('sent','delivered','read','failed')),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_wa_msg_conv ON whatsapp_messages(conversation_id);

-- 5. Leads WhatsApp
CREATE TABLE IF NOT EXISTS whatsapp_leads (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id      UUID NOT NULL REFERENCES whatsapp_contacts(id) ON DELETE CASCADE,
  status          TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW','QUALIFIED','FOLLOW_UP','CONVERTED','LOST')),
  service_interest TEXT,
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_wa_leads_contact ON whatsapp_leads(contact_id);
CREATE INDEX IF NOT EXISTS idx_wa_leads_status  ON whatsapp_leads(status);

-- ============================================================
-- RLS : aucun accès public — uniquement via service_role
-- ============================================================
ALTER TABLE whatsapp_settings      ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_contacts      ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_messages      ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_leads         ENABLE ROW LEVEL SECURITY;

-- Pas de policy anon → seul le service_role (bypass RLS) peut lire/écrire
