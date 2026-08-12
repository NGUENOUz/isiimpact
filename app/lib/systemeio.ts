export async function fetchSystemeApi(endpoint: string, options: RequestInit = {}) {
  const apiKey = process.env.SYSTEMEIO_API_KEY;

  if (!apiKey) {
    throw new Error("La clé API Systeme.io n'est pas configurée dans les variables d'environnement.");
  }

  const response = await fetch(`https://api.systeme.io/api${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": apiKey,
      ...options.headers,
    },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let data: any = {};
  if (response.status !== 204) {
    data = await response.json().catch(() => ({}));
  }

  if (!response.ok) {
    return {
      success: false,
      status: response.status,
      error: (data as any).detail || (data as any).message || "Une erreur est survenue lors de l'appel API.",
      violations: (data as any).violations || [],
    };
  }

  return {
    success: true,
    status: response.status,
    data,
  };
}
