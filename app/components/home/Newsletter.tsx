"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "loading") return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "newsletter" }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "Une erreur est survenue. Veuillez réessayer."
        );
      }

      setStatus("success");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue. Veuillez réessayer."
      );
    }
  };

  return (
    <section id="newsletter" className="py-16 bg-white border-t border-gray-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-[#1a0304] rounded-3xl px-8 sm:px-12 py-12 flex flex-col sm:flex-row items-center justify-between gap-8 relative overflow-hidden">
          {/* Decorative red circle */}
          <div
            className="absolute -top-10 -right-10 rounded-full bg-[#E30613] opacity-10 pointer-events-none"
            style={{ width: 260, height: 260 }}
          />
          <div
            className="absolute -bottom-16 -left-10 rounded-full bg-[#E30613] opacity-5 pointer-events-none"
            style={{ width: 200, height: 200 }}
          />

          {/* Icon + Text */}
          <div className="flex items-center gap-5 z-10">
            <div className="w-14 h-14 rounded-full bg-[#E30613] flex items-center justify-center shrink-0 shadow-lg">
              <Send className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">
                Restez inspiré. Recevez nos conseils &amp; actualités.
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Inscrivez-vous à notre newsletter et ne manquez rien.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="z-10 shrink-0 w-full sm:w-auto">
            {status === "success" ? (
              <div className="bg-green-500/20 border border-green-500/30 text-green-400 rounded-xl px-6 py-3 text-sm font-medium text-center">
                ✓ Merci ! Votre inscription est confirmée.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre adresse e-mail"
                    autoComplete="email"
                    disabled={status === "loading"}
                    className="bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E30613] transition-colors min-w-0 w-full sm:w-64 disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="bg-[#E30613] hover:bg-[#c0040f] text-white px-5 py-3 rounded-lg font-bold text-sm transition-colors shrink-0 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? (
                      <span className="inline-flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Inscription...
                      </span>
                    ) : (
                      "S'abonner"
                    )}
                  </button>
                </div>

                {status === "error" && (
                  <p className="text-xs text-red-300 leading-relaxed">
                    {errorMessage}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
