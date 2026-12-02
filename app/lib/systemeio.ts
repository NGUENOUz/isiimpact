const SYSTEME_API_BASE = "https://api.systeme.io/api";

export interface SystemeApiResult<T = unknown> {
  success: boolean;
  status: number;
  data: T;
  error?: string;
  violations?: unknown[];
}

export interface SystemeContactField {
  slug: string;
  value: string | number | null;
}

export interface SystemeContactFieldDefinition {
  slug: string;
  fieldName: string;
}

export interface SystemeContact {
  id: number | string;
  email?: string;
  fields?: { slug: string; value?: string | null }[];
  tags?: { id: number | string; name: string }[];
}

export interface SystemeSyncInput {
  email: string;
  fields?: SystemeContactField[];
  /** Tags ajoutés uniquement s'ils ne sont pas déjà présents (ex. newsletter). */
  tags?: string[];
  /** Tags retirés puis réajoutés pour déclencher à nouveau une automatisation. */
  retriggerTags?: string[];
}

export interface SystemeSyncResult {
  contact: SystemeContact | null;
  contactId: number | string | null;
  tagged: string[];
  failedTags: string[];
}

export class SystemeNotConfiguredError extends Error {
  constructor() {
    super(
      "La clé API Systeme.io n'est pas configurée. Ajoutez SYSTEMEIO_API_KEY dans les variables d'environnement."
    );
    this.name = "SystemeNotConfiguredError";
  }
}

export function isSystemeConfigured(): boolean {
  return Boolean(process.env.SYSTEMEIO_API_KEY);
}

export async function fetchSystemeApi<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<SystemeApiResult<T>> {
  const apiKey = process.env.SYSTEMEIO_API_KEY;

  if (!apiKey) {
    throw new SystemeNotConfiguredError();
  }

  const method = (options.method ?? "GET").toUpperCase();
  const defaultContentType =
    method === "PATCH" ? "application/merge-patch+json" : "application/json";

  const response = await fetch(`${SYSTEME_API_BASE}${endpoint}`, {
    ...options,
    cache: "no-store",
    headers: {
      "Content-Type": defaultContentType,
      "X-API-Key": apiKey,
      ...options.headers,
    },
  });

  let data: unknown = {};
  if (response.status !== 204) {
    data = await response.json().catch(() => ({}));
  }

  if (!response.ok) {
    const payload = data as { detail?: string; message?: string; violations?: unknown[] };
    return {
      success: false,
      status: response.status,
      data: data as T,
      error:
        payload?.detail ||
        payload?.message ||
        "Une erreur est survenue lors de l'appel à l'API Systeme.io.",
      violations: payload?.violations || [],
    };
  }

  return {
    success: true,
    status: response.status,
    data: data as T,
  };
}

// Cache mémoire : évite de recréer les tags/champs à chaque requête (par instance serverless).
const tagCache = new Map<string, number | string>();
let contactFieldsReady = false;

async function listTags(): Promise<{ id: number | string; name: string }[]> {
  const result = await fetchSystemeApi<{
    items?: { id: number | string; name: string }[];
  }>("/tags?limit=100");

  return result.success ? result.data?.items ?? [] : [];
}

export async function ensureTag(name: string): Promise<number | string | null> {
  const normalized = name.trim();
  const key = normalized.toLowerCase();

  if (tagCache.has(key)) return tagCache.get(key) ?? null;

  const tags = await listTags();
  const existing = tags.find(
    (tag) => tag.name.trim().toLowerCase() === key
  );

  if (existing) {
    tagCache.set(key, existing.id);
    return existing.id;
  }

  const created = await fetchSystemeApi<{ id: number | string }>("/tags", {
    method: "POST",
    body: JSON.stringify({ name: normalized }),
  });

  if (created.success && created.data?.id) {
    tagCache.set(key, created.data.id);
    return created.data.id;
  }

  return null;
}

export async function ensureContactFields(
  definitions: SystemeContactFieldDefinition[]
): Promise<void> {
  if (contactFieldsReady) return;

  const result = await fetchSystemeApi<{
    items?: SystemeContactFieldDefinition[];
  }>("/contact_fields");

  const existingSlugs = new Set(
    (result.success ? result.data?.items ?? [] : []).map((field) => field.slug)
  );

  for (const definition of definitions) {
    if (existingSlugs.has(definition.slug)) continue;

    const created = await fetchSystemeApi("/contact_fields", {
      method: "POST",
      body: JSON.stringify(definition),
    });

    if (created.success) existingSlugs.add(definition.slug);
  }

  contactFieldsReady = true;
}

export async function findContactByEmail(
  email: string
): Promise<SystemeContact | null> {
  const normalized = email.trim().toLowerCase();

  const result = await fetchSystemeApi<{ items?: SystemeContact[] }>(
    `/contacts?email=${encodeURIComponent(normalized)}&limit=10`
  );

  if (!result.success) return null;

  const items = result.data?.items ?? [];

  return (
    items.find(
      (contact) => contact.email?.trim().toLowerCase() === normalized
    ) ??
    items[0] ??
    null
  );
}

export async function upsertContact({
  email,
  fields = [],
}: {
  email: string;
  fields?: SystemeContactField[];
}): Promise<SystemeContact | null> {
  const normalized = email.trim().toLowerCase();
  const cleanFields = fields.filter(
    (field) =>
      field.value !== undefined &&
      field.value !== null &&
      String(field.value).trim() !== ""
  );

  const created = await fetchSystemeApi<SystemeContact>("/contacts", {
    method: "POST",
    body: JSON.stringify({
      email: normalized,
      locale: "fr",
      fields: cleanFields,
    }),
  });

  if (created.success && created.data?.id) {
    return created.data;
  }

  // Le contact existe déjà (ou la création a échoué) : on le retrouve par e-mail.
  const existing = await findContactByEmail(normalized);

  if (!existing) return null;

  if (cleanFields.length) {
    await fetchSystemeApi(`/contacts/${existing.id}`, {
      method: "PATCH",
      body: JSON.stringify({ fields: cleanFields }),
    });
  }

  return existing;
}

export function contactHasTag(
  contact: SystemeContact | null,
  name: string
): boolean {
  const key = name.trim().toLowerCase();

  return Boolean(
    contact?.tags?.some((tag) => tag.name.trim().toLowerCase() === key)
  );
}

export async function addTag(
  contactId: number | string,
  name: string
): Promise<boolean> {
  const tagId = await ensureTag(name);
  if (!tagId) return false;

  return addTagById(contactId, tagId);
}

export async function removeTag(
  contactId: number | string,
  name: string
): Promise<boolean> {
  const tagId = await ensureTag(name);
  if (!tagId) return false;

  return removeTagById(contactId, tagId);
}

export async function addTagById(
  contactId: number | string,
  tagId: number | string
): Promise<boolean> {
  const result = await fetchSystemeApi(`/contacts/${contactId}/tags`, {
    method: "POST",
    body: JSON.stringify({ tagId }),
  });

  return result.success;
}

export async function removeTagById(
  contactId: number | string,
  tagId: number | string
): Promise<boolean> {
  const result = await fetchSystemeApi(
    `/contacts/${contactId}/tags/${tagId}`,
    { method: "DELETE" }
  );

  return result.success || result.status === 404;
}

/**
 * Synchronise un contact Systeme.io puis applique les tags.
 * - `tags` : ajoutés une seule fois (pas de doublon).
 * - `retriggerTags` : retirés puis réajoutés pour relancer l'automatisation
 *   (confirmation de rendez-vous, accusé de réception, etc.).
 */
export async function syncContact(
  input: SystemeSyncInput
): Promise<SystemeSyncResult> {
  const contact = await upsertContact({
    email: input.email,
    fields: input.fields,
  });

  if (!contact) {
    return {
      contact: null,
      contactId: null,
      tagged: [],
      failedTags: [...(input.tags ?? []), ...(input.retriggerTags ?? [])],
    };
  }

  const tagged: string[] = [];
  const failedTags: string[] = [];

  for (const tag of input.tags ?? []) {
    if (contactHasTag(contact, tag)) {
      tagged.push(tag);
      continue;
    }

    const ok = await addTag(contact.id, tag);
    (ok ? tagged : failedTags).push(tag);
  }

  for (const tag of input.retriggerTags ?? []) {
    // On retire le tag pour pouvoir le réajouter et déclencher l'automatisation
    // même si le contact l'avait déjà (ex. deuxième rendez-vous).
    await removeTag(contact.id, tag);
    const ok = await addTag(contact.id, tag);
    (ok ? tagged : failedTags).push(tag);
  }

  return {
    contact,
    contactId: contact.id,
    tagged,
    failedTags,
  };
}

export function splitFullName(fullName: string): {
  firstName: string;
  lastName: string;
} {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return { firstName: "", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };

  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
}
