"use client";

import { useEffect } from "react";
import { Clock, X } from "lucide-react";

interface ComingSoonModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
}

export function ComingSoonModal({ open, onClose, title }: ComingSoonModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coming-soon-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
          <Clock className="h-8 w-8" />
        </div>

        <h2 id="coming-soon-title" className="text-2xl font-black text-gray-900">
          Bientôt disponible
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          {title ? (
            <>
              «&nbsp;<strong>{title}</strong>&nbsp;» n&apos;est pas encore
              disponible à la vente. Il sera bientôt en ligne.
            </>
          ) : (
            "Cette ressource n'est pas encore disponible à la vente. Elle sera bientôt en ligne."
          )}{" "}
          Merci de votre patience&nbsp;!
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-[#E30613] py-3 text-sm font-bold text-white transition-colors hover:bg-[#c0040f]"
        >
          Compris
        </button>
      </div>
    </div>
  );
}
