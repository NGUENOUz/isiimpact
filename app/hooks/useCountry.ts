"use client";

import { useState, useEffect } from "react";

export type CountryInfo = {
  countryCode: string | null;
  isHaiti: boolean;
  loading: boolean;
  error: boolean;
};

/**
 * Détecte le pays du visiteur via l'API ipapi.co
 * Retourne isHaiti = true si le visiteur est en Haïti (code: HT)
 */
export function useCountry(): CountryInfo {
  const [state, setState] = useState<CountryInfo>({
    countryCode: null,
    isHaiti: false,
    loading: true,
    error: false,
  });

  useEffect(() => {
    // On utilise ipapi.co (gratuit, 1000 req/jour sans clé)
    fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(4000) })
      .then((res) => res.json())
      .then((data) => {
        const code = data?.country_code ?? null;
        setState({
          countryCode: code,
          isHaiti: code === "HT",
          loading: false,
          error: false,
        });
      })
      .catch(() => {
        // En cas d'échec → comportement par défaut (Chariow)
        setState({ countryCode: null, isHaiti: false, loading: false, error: true });
      });
  }, []);

  return state;
}
