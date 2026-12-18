-- ============================================================
-- ISI Impact — Questions WhatsApp non couvertes
-- À exécuter dans le SQL Editor du Dashboard Supabase
-- (après 001_whatsapp.sql)
-- ============================================================

-- Journal des questions auxquelles l'assistant n'a pas su répondre
-- (fallback local ou réponse incertaine du LLM).
CREATE TABLE IF NOT EXISTS whatsapp_unanswered_questions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id      UUID REFERENCES whatsapp_contacts(id) ON DELETE SET NULL,
  conversation_id UUID REFERENCES whatsapp_conversations(id) ON DELETE SET NULL,
  question        TEXT NOT NULL,
  reply           TEXT,
  source          TEXT,                       -- fallback | llm | faq | welcome
  resolved        BOOLEAN NOT NULL DEFAULT false,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_wa_unanswered_created
  ON whatsapp_unanswered_questions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_wa_unanswered_resolved
  ON whatsapp_unanswered_questions(resolved);
CREATE INDEX IF NOT EXISTS idx_wa_unanswered_contact
  ON whatsapp_unanswered_questions(contact_id);

-- RLS : aucun accès public — uniquement via service_role
ALTER TABLE whatsapp_unanswered_questions ENABLE ROW LEVEL SECURITY;
