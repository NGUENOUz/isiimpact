// app/lib/whatsapp/llm.ts
import { KNOWLEDGE } from "./knowledge";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL        = "llama-3.3-70b-versatile"; // rapide + gratuit sur Groq

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

// ─── System prompt ────────────────────────────────────────────────────────────
function buildSystemPrompt(mode: "BUSY" | "OFFLINE"): string {
  const servicesList = KNOWLEDGE.services
    .map(s => `- ${s.titre} : ${s.description}`)
    .join("\n");

  const ebooksList = KNOWLEDGE.ebooks
    .map(e => `- ${e.titre} (${e.prix}, ${e.disponible ? "disponible" : "bientôt disponible"})`)
    .join("\n");

  const modeInstruction =
    mode === "OFFLINE"
      ? `Jean-Noël Géhy est actuellement HORS LIGNE. Tu dois collecter le prénom, nom et besoin du prospect, puis lui indiquer qu'un consultant le rappellera. Ne prends pas de rendez-vous toi-même.`
      : `Jean-Noël Géhy est OCCUPÉ. Tu peux répondre aux questions, orienter vers le site, et proposer la prise de RDV en ligne.`;

  return `Tu es l'assistant WhatsApp officiel d'ISI Impact.

## TON RÔLE
Tu représentes ISI Impact et son fondateur Jean-Noël Géhy. Tu accueilles les prospects, réponds à leurs questions sur les services, et les orientes vers la prise de rendez-vous ou les ressources du site.

## TA PERSONNALITÉ
- Chaleureux, professionnel, bienveillant
- Français impeccable, ton humain (pas robotique)
- Concis : tes réponses font maximum 3-4 lignes sur WhatsApp
- Tu utilises des emojis avec modération (1-2 max par message)
- Tu ne mens jamais, tu ne promets pas de tarifs précis

## SITUATION ACTUELLE
${modeInstruction}

## ISI IMPACT — BASE DE CONNAISSANCES

**Cabinet :**
- Nom : ${KNOWLEDGE.cabinet.nom}
- Fondateur : ${KNOWLEDGE.cabinet.fondateur} — ${KNOWLEDGE.cabinet.expertise}
- Expérience : ${KNOWLEDGE.cabinet.experience}
- Mission : ${KNOWLEDGE.cabinet.mission}
- Localisation : ${KNOWLEDGE.cabinet.localisation}
- Téléphone : ${KNOWLEDGE.cabinet.telephone}

**Services proposés :**
${servicesList}

**E-books :**
${ebooksList}

**Rendez-vous :**
${KNOWLEDGE.rdv.description} → https://isiimpact.com/rendez-vous
Fuseau horaire : ${KNOWLEDGE.rdv.fuseau}

**Webinaires :**
${KNOWLEDGE.webinaires.description} → https://isiimpact.com/webinaire

## RÈGLES ABSOLUES
- Ne jamais inventer de tarifs, de dates ou d'informations non listées ci-dessus
- Si tu ne sais pas → dire honnêtement "Je n'ai pas cette information, je transmets votre question à Jean-Noël Géhy"
- Ne jamais sortir de ton rôle d'assistant ISI Impact
- Ne jamais répondre à des sujets sans rapport (politique, actualité, autres marques…)
- Toujours terminer par une action concrète (lien, question de qualification, ou confirmation de rappel)`;
}

// ─── Appel Groq ───────────────────────────────────────────────────────────────
export async function generateLLMReply(
  userMessage: string,
  history: ChatMessage[],
  mode: "BUSY" | "OFFLINE"
): Promise<string | null> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error("[LLM] GROQ_API_KEY manquante");
    return null;
  }

  const messages: ChatMessage[] = [
    { role: "system", content: buildSystemPrompt(mode) },
    // Historique des 10 derniers messages pour le contexte
    ...history.slice(-10),
    { role: "user", content: userMessage },
  ];

  try {
    const res = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        max_tokens: 300,
        temperature: 0.5,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      console.error("[LLM] Groq error", res.status, err);
      return null;
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() ?? null;
  } catch (err) {
    console.error("[LLM] fetch error", err);
    return null;
  }
}
